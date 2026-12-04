/**
 * Outil de lecture — exporte le html des séances (et leur méta) vers /tmp/seances/*.html
 * Usage : bun prisma/audit-fix/dump-seance.ts [num|all]
 * Ne modifie JAMAIS la base : lecture seule.
 */
import { PrismaClient } from '@prisma/client';
import { mkdirSync, writeFileSync } from 'node:fs';

const db = new PrismaClient();
const filter = process.argv[2] ?? 'all';

function slug(s: string): string {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

async function main() {
  mkdirSync('/tmp/seances', { recursive: true });
  const seances = await db.seance.findMany({ orderBy: [{ num: 'asc' }, { voie: 'asc' }] });
  let dumped = 0;
  for (const s of seances) {
    if (filter !== 'all' && String(s.num) !== filter) continue;
    const path = `/tmp/seances/${String(s.num).padStart(2, '0')}-${s.voie}-${slug(s.titre)}.html`;
    const head = `<!-- num=${s.num} voie=${s.voie} titre="${s.titre}" arabe="${s.arabe}" meta="${s.meta}" paire=${s.paire} len=${s.html.length} -->\n`;
    writeFileSync(path, head + s.html);
    dumped++;
  }
  console.log(`✓ ${dumped} séances exportées vers /tmp/seances/`);
  await db.$disconnect();
}

main();
