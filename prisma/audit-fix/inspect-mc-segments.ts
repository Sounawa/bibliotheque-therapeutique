/**
 * INSPECT — titres de tous les segments de chaque masterclass + présence Q&R/Pause.
 * Exécution : cd /home/z/my-project && bun prisma/audit-fix/inspect-mc-segments.ts > prisma/audit-fix/out-segments.txt
 */
import { PrismaClient } from '@prisma/client';

const db = new PrismaClient();

async function main() {
  const rows = await db.masterclass.findMany({
    select: { slug: true, voie: true, duration: true, segments: true, bonus: true },
    orderBy: { slug: 'asc' },
  });
  for (const r of rows as any[]) {
    const segs = JSON.parse(r.segments) as Array<{ t: string; title: string; content: string }>;
    const bonus = JSON.parse(r.bonus || '[]') as string[];
    const last = segs[segs.length - 1];
    const hasQRAnywhere = segs.some((s) => /Questions[-\s]?r[ée]ponses/i.test(s.title + ' ' + s.content));
    const lastIsQR = /Questions[-\s]?r[ée]ponses|Q\s*&\s*R|cl[ôo]ture/i.test(last.title);
    const pauseSegs = segs.filter((s) => /pause/i.test(s.title));
    console.log(`\n### ${r.slug} (${r.voie}, ${r.duration}h, ${segs.length} segs)`);
    console.log(`  QR anywhere: ${hasQRAnywhere} | last title: « ${last.title} » | lastIsQR/Clôture: ${lastIsQR}`);
    console.log(`  pause segs: ${pauseSegs.length}${pauseSegs.length ? ' -> ' + pauseSegs.map((p) => `«${p.title}» ${p.t}`).join(' ; ') : ''}`);
    for (const s of segs) console.log(`    ${s.t}  ${s.title}`);
    console.log(`  BONUS (${bonus.length}):`);
    for (const b of bonus) console.log(`    - ${b}`);
  }
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => db.$disconnect());
