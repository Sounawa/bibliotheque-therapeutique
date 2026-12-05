/**
 * VÉRIFICATION TASK 2-bis — replay/PDF, boilerplate, Q&R, pauses + checker de timing complet.
 * Exécution : cd /home/z/my-project && bun prisma/audit-fix/verify-task-2bis-mc.ts
 * Extrait les textes cibles directement du script de fix (source de vérité) et contrôle la base.
 */
import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const db = new PrismaClient();
const A1 = '\u2019';
const A2 = '\u0027';

interface Seg { t: string; title: string; objective?: string; content: string }
interface Mc {
  slug: string; title: string; voie: string; duration: number;
  bonus: string[]; segments: Seg[];
}

/* extraction des textes de référence depuis le script de fix */
const fixSrc = fs.readFileSync(path.join(__dirname, 'fix-task-2bis-mc.ts'), 'utf-8');
function extractBlock(name: string): Record<string, string> {
  const start = fixSrc.indexOf('const ' + name);
  const end = fixSrc.indexOf('\n};', start);
  const block = fixSrc.slice(start, end);
  const re = /'(mc-[a-z0-9-]+)':\s*(?:\/\/[^\n]*\n)?\s*'((?:[^'\\]|\\.)*)',/g;
  const out: Record<string, string> = {};
  let m: RegExpExecArray | null;
  while ((m = re.exec(block))) {
    out[m[1]] = JSON.parse('"' + m[2] + '"');
  }
  return out;
}
const BOILER_NEW = extractBlock('BOILER_NEW');
const QR_TEXTS = extractBlock('QR_TEXTS');

const BOILER_SLUGS = Object.keys(BOILER_NEW);
const QR_SLUGS = Object.keys(QR_TEXTS);
const PAUSE_SLUGS = [
  'mc-parler-en-public-presence', 'mc-confiance-assertivite-travail', 'mc-energie-pro-prevenir-burnout',
  'mc-abondance-mental-argent', 'mc-decider-clarte-mentale', 'mc-parent-serenite-education',
];
const UNTOUCHABLE = ['mc-stress-travail-tawakkul', 'mc-jeune-trente-jours-clarte'];

const failures: string[] = [];
function check(cond: boolean, label: string, detail?: string) {
  if (cond) console.log('  OK   ' + label);
  else { console.log('  FAIL ' + label + (detail ? ' — ' + detail : '')); failures.push(label); }
}
const variantOf = (t: string) => [t, t.split(A1).join(A2)];

async function main() {
  const rows = await db.masterclass.findMany({ orderBy: { order: 'asc' } });
  const mcs: Mc[] = rows.map((r: any) => ({
    slug: r.slug, title: r.title, voie: r.voie, duration: r.duration,
    bonus: JSON.parse(r.bonus || '[]'), segments: JSON.parse(r.segments),
  }));
  const bySlug = new Map(mcs.map((m) => [m.slug, m]));
  console.log('Total masterclass : ' + mcs.length + ' — segments : ' + mcs.reduce((a, m) => a + m.segments.length, 0));

  /* (a) replay & PDF */
  console.log('\n(a) REPLAY / PDF');
  let replayHits = 0;
  const pdfKept: string[] = [];
  for (const m of mcs) {
    m.bonus.forEach((b, i) => {
      if (/replay/i.test(b)) { replayHits++; console.log('    replay bonus: ' + m.slug + ' [' + i + '] ' + b); }
      if (/pdf/i.test(b)) pdfKept.push(m.slug + ' bonus[' + i + '] : ' + b);
    });
    m.segments.forEach((s, i) => {
      if (/replay/i.test(s.content)) { replayHits++; console.log('    replay segments: ' + m.slug + ' seg[' + i + '] ' + s.title); }
      if (/pdf/i.test(s.content)) pdfKept.push(m.slug + ' seg[' + i + '] (' + s.title + ') : mention PDF');
    });
  }
  check(replayHits === 0, '0 « replay » dans bonus et segments des 54 MC', replayHits + ' restant(s)');
  check(pdfKept.length === 1 && pdfKept[0].startsWith('mc-ramadan-preparer-son-coeur bonus[0]'),
    'PDF gardé uniquement pour le livret participant (mc-ramadan-preparer-son-coeur bonus[0])', pdfKept.join(' | ') || 'aucun');

  /* (b) boilerplate */
  console.log('\n(b) BOILERPLATE « tradition spirituelle »');
  let boiler = 0;
  for (const m of mcs) {
    const hay = m.bonus.join(' ') + ' ' + m.segments.map((s) => s.content).join(' ');
    if (/tradition spirituelle/i.test(hay)) { boiler++; console.log('    restant : ' + m.slug); }
  }
  check(boiler === 0, '0 « tradition spirituelle » restant', boiler + ' MC concernée(s)');

  /* (c) 21 variantes uniques */
  console.log('\n(c) 21 VARIANTES D\u2019INCLUSION — unicité et présence');
  const sentences: string[] = [];
  for (const slug of BOILER_SLUGS) {
    const m = bySlug.get(slug)!;
    const whole = m.segments.map((s) => s.content).join('\n@@\n');
    const variants = variantOf(BOILER_NEW[slug]);
    const n = Math.max(...variants.map((v) => whole.split(v).length - 1));
    const found = variants.find((v) => whole.includes(v));
    check(n === 1 && !!found, 'variante présente exactement 1 fois : ' + slug, found ? 'occurrences=' + n : 'ABSENTE');
    if (found) sentences.push(found);
  }
  check(sentences.length === 21, '21 variantes collectées', sentences.length + ' collectées');
  check(new Set(sentences).size === sentences.length, 'les 21 phrases sont toutes différentes',
    'doublons : ' + (sentences.length - new Set(sentences).size));
  const uniqPrefix = new Set(sentences.map((s) => s.slice(0, 38)));
  check(uniqPrefix.size === sentences.length, 'aucun préfixe de 38 caractères partagé', (sentences.length - uniqPrefix.size) + ' collision(s)');

  /* (d) sections Q&R */
  console.log('\n(d) SECTIONS Q&R — 13 MC, dernier segment');
  for (const slug of QR_SLUGS) {
    const m = bySlug.get(slug)!;
    const last = m.segments[m.segments.length - 1];
    const hasMark = /<strong>Questions-r[ée]ponses\.<\/strong>/.test(last.content);
    const qCount = (last.content.match(/«[^»]{4,200}\? »/g) || []).length;
    const textIn = variantOf(QR_TEXTS[slug]).some((v) => last.content.includes(v));
    check(hasMark && textIn && qCount >= 3 && /question/i.test(last.content.slice(-1600)),
      'Q&R dans le dernier segment (' + m.segments.length + ' segs, titre « ' + last.title + ' ») : ' + slug,
      'mark=' + hasMark + ' texte=' + textIn + ' questions=' + qCount);
  }

  /* (e) pauses + checker de timing complet (54 MC × segments) */
  console.log('\n(e) PAUSES (6 MC) — insertion avant le dernier segment');
  for (const slug of PAUSE_SLUGS) {
    const m = bySlug.get(slug)!;
    const idx = m.segments.findIndex((s) => /^pause/i.test(s.title.trim()));
    const pauseCount = m.segments.filter((s) => /^pause/i.test(s.title.trim())).length;
    const okIdx = idx === m.segments.length - 2;
    let dur10 = false;
    if (idx >= 0) {
      const mm = m.segments[idx].t.trim().match(/^(\d{1,2}):(\d{2})\s*—\s*(\d{1,2}):(\d{2})$/);
      if (mm) dur10 = (parseInt(mm[3], 10) * 60 + parseInt(mm[4], 10)) - (parseInt(mm[1], 10) * 60 + parseInt(mm[2], 10)) === 10;
    }
    check(pauseCount === 1 && okIdx && dur10,
      '1 pause de 10 min en avant-dernier segment : ' + slug + (idx >= 0 ? ' (« ' + m.segments[idx].title + ' », ' + m.segments[idx].t + ')' : ''),
      'count=' + pauseCount + ' index=' + idx + ' (attendu ' + (m.segments.length - 2) + ') durée10=' + dur10);
  }

  console.log('\nCHECKER DE TIMING — 54 MC × tous les segments');
  let okMC = 0;
  const timingIssues: string[] = [];
  for (const m of mcs) {
    const endTotal = m.duration * 60;
    let cursor = 0;
    let mcOk = true;
    m.segments.forEach((s, i) => {
      const mm = s.t.trim().match(/^(\d{2}):(\d{2})\s*—\s*(\d{2}):(\d{2})$/);
      if (!mm) { mcOk = false; timingIssues.push(m.slug + ' seg[' + i + '] format t : "' + s.t + '"'); return; }
      const a = parseInt(mm[1], 10) * 60 + parseInt(mm[2], 10);
      const b = parseInt(mm[3], 10) * 60 + parseInt(mm[4], 10);
      if (i === 0 && a !== 0) { mcOk = false; timingIssues.push(m.slug + ' : ne commence pas à 00:00'); }
      if (a !== cursor) {
        mcOk = false;
        timingIssues.push(m.slug + ' seg[' + i + '] (' + s.title.slice(0, 40) + ') : ' + (a > cursor ? 'TROU ' : 'CHEVAUCHEMENT ') + cursor + '→' + a);
      }
      if (b <= a) { mcOk = false; timingIssues.push(m.slug + ' seg[' + i + '] : durée nulle ou négative'); }
      cursor = b;
    });
    if (cursor !== endTotal) { mcOk = false; timingIssues.push(m.slug + ' : fin ' + Math.floor(cursor / 60) + 'h' + String(cursor % 60).padStart(2, '0') + ' ≠ durée ' + m.duration + 'h00'); }
    if (mcOk) okMC++; else console.log('    ' + m.slug + ' : ' + timingIssues.filter((x) => x.startsWith(m.slug)).join(' ; '));
  }
  check(okMC === 54, '54/54 MC : 0 trou, 0 chevauchement, début 00:00, fin exacte = durée', okMC + '/54 — ' + timingIssues.join(' ; '));

  /* intangibles */
  console.log('\nINTANGIBLES (ne pas toucher) + intégrité');
  for (const slug of UNTOUCHABLE) {
    const m = bySlug.get(slug)!;
    const hay = m.bonus.join(' ') + ' ' + m.segments.map((s) => s.content).join(' ');
    check(!/replay|tradition spirituelle/i.test(hay) && m.segments.length > 0, slug + ' : intact et propre');
  }
  let jsonOk = true;
  for (const m of mcs) {
    if (!Array.isArray(m.bonus) || !Array.isArray(m.segments)) jsonOk = false;
    if (m.segments.some((s) => typeof s.content !== 'string' || typeof s.t !== 'string' || typeof s.title !== 'string')) jsonOk = false;
  }
  check(jsonOk, 'bonus = arrays de strings, segments = array {t,title,objective,content} — JSON valide partout');

  console.log('\n========== RÉSULTAT : ' + (failures.length === 0 ? 'TOUT EST VERT (' + BOILER_SLUGS.length + ' variantes, ' + QR_SLUGS.length + ' Q&R, ' + PAUSE_SLUGS.length + ' pauses, timing 54/54)' : failures.length + ' ÉCHEC(S)') + ' ==========');
  if (failures.length) process.exit(1);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => db.$disconnect());
