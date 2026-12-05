/**
 * AUDIT — Masterclass : bonus « replay », boilerplate inter-MC, Q&R manquants, pauses manquantes.
 * Exécution : cd /home/z/my-project && bun prisma/audit-fix/audit-mc-bonus-qr-pauses.ts
 * Sortie : prisma/audit-fix/out-audit-mc.json (données) + stdout (résumé).
 */
import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const db = new PrismaClient();

const BOILERPLATE_RE =
  /Si vous avez une tradition spirituelle[\s\S]{0,200}?(?=<\/p>|$)/i;
const BOILER_KEY = 'Si vous avez une tradition spirituelle';

interface Seg { t: string; title: string; objective?: string; content: string }
interface Mc {
  id: string; slug: string; title: string; duration: number;
  promise: string; tagline: string; audience: string;
  bonus: string[]; segments: Seg[];
}

function minutesFromHHMM(s: string): number {
  const m = s.trim().match(/^(\d{1,2}):(\d{2})$/);
  if (!m) throw new Error(`Format t invalide: "${s}"`);
  return parseInt(m[1], 10) * 60 + parseInt(m[2], 10);
}

async function main() {
  const rows = await db.masterclass.findMany({
    select: {
      id: true, slug: true, title: true, duration: true,
      promise: true, tagline: true, audience: true,
      bonus: true, segments: true,
    },
    orderBy: { id: 'asc' },
  });

  const report: any[] = [];
  let bonusReplayCount = 0;
  let boilerCount = 0;
  let missingQR: string[] = [];
  let missingPause: string[] = [];

  for (const r of rows as any[]) {
    const mc = {
      ...r,
      segments: JSON.parse(r.segments) as Seg[],
      bonus: JSON.parse(r.bonus || '[]') as string[],
    } as Mc;
    const segs = mc.segments;
    const bonus = mc.bonus || [];

    // 1. bonus avec « replay » ou « PDF »
    const replayLines = bonus.filter((b) => /replay/i.test(b));
    const pdfLines = bonus.filter((b) => /PDF/i.test(b));
    if (replayLines.length) bonusReplayCount++;

    // 2. boilerplate dans segments.content
    const boilerSegs = segs
      .map((s, i) => ({ i, title: s.title, hit: s.content.includes(BOILER_KEY) }))
      .filter((x) => x.hit);

    // 3. Q&R dans le dernier segment ?
    const last = segs[segs.length - 1];
    const hasQR = segs.some((s) =>
      /Questions[- ]r[ée]ponses/i.test(s.title) || /Questions[- ]r[ée]ponses/i.test(s.content)
    );

    // 4. pause
    const hasPause = segs.some((s) => /pause/i.test(s.title) || /pause/i.test(s.content.slice(0, 400)));

    // 5. timing : trous/chevauchements + fin exacte
    const timings: Array<{ i: number; start: number; end: number; t: string }> = [];
    for (let i = 0; i < segs.length; i++) {
      const m = segs[i].t.match(/(\d{1,2}:\d{2})\s*—\s*(\d{1,2}:\d{2})/);
      if (!m) throw new Error(`${mc.slug} seg ${i}: t illisible "${segs[i].t}"`);
      timings.push({ i, start: minutesFromHHMM(m[1]), end: minutesFromHHMM(m[2]), t: segs[i].t });
    }
    let gaps = 0, overlaps = 0;
    for (let i = 1; i < timings.length; i++) {
      if (timings[i].start < timings[i - 1].end) overlaps++;
      if (timings[i].start > timings[i - 1].end) gaps++;
    }
    const endM = timings[timings.length - 1].end;
    const endExact = endM === mc.duration * 60;

    report.push({
      slug: mc.slug,
      title: mc.title,
      duration: mc.duration,
      nSegs: segs.length,
      bonus,
      replayLines,
      pdfLines,
      boilerSegs,
      hasQR,
      lastSegTitle: last.title,
      hasPause,
      gaps,
      overlaps,
      endM,
      endExact,
      promise: mc.promise,
      tagline: mc.tagline,
      audience: mc.audience,
    });

    if (boilerSegs.length) boilerCount++;
    if (!hasQR) missingQR.push(mc.slug);
    if (!hasPause) missingPause.push(mc.slug);
  }

  const out = {
    total: rows.length,
    bonusReplayCount,
    boilerCount,
    missingQR,
    missingPause,
    masterclasses: report,
  };
  fs.writeFileSync(path.join(__dirname, 'out-audit-mc.json'), JSON.stringify(out, null, 2), 'utf-8');

  console.log('=== AUDIT MASTERCLASS ===');
  console.log('Total MC:', rows.length);
  console.log('MC avec bonus « replay » :', bonusReplayCount);
  console.log('MC avec boilerplate « tradition spirituelle » :', boilerCount);
  console.log('MC sans Q&R (' + missingQR.length + ') :', missingQR.join(', '));
  console.log('MC sans pause (' + missingPause.length + ') :', missingPause.join(', '));
  const badTiming = report.filter((r) => r.gaps || r.overlaps || !r.endExact);
  console.log('MC avec problème de timing :', badTiming.length);
  for (const b of badTiming) {
    console.log('  -', b.slug, 'gaps:', b.gaps, 'overlaps:', b.overlaps, 'end:', b.endM, 'attendu:', b.duration * 60);
  }
  const totalSegs = report.reduce((a, r) => a + r.nSegs, 0);
  console.log('Total segments:', totalSegs);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => db.$disconnect());
