/** Task 1 — exploration : podcasts, formats de meta par show */
import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();
async function main() {
  const shows = await db.podcastShow.findMany({ include: { episodes: { orderBy: { order: 'asc' } } }, orderBy: { order: 'asc' } });
  for (const s of shows) {
    const vide = s.episodes.filter(e => e.meta.trim().length === 0);
    const reduite = s.episodes.filter(e => e.meta.trim().length > 0 && e.meta.trim().length <= 12);
    const bonne = s.episodes.filter(e => e.meta.trim().length > 12);
    console.log(`\n### ${s.slug} (${s.title}) — ${s.episodes.length} épisodes | vides: ${vide.length} | ≤12c: ${reduite.length} | informatives: ${bonne.length}`);
    console.log('  formats:', s.format);
    console.log('  codes:', s.episodes.map(e => e.code).join(', '));
    console.log('  --- exemples meta informatives (jusqu\u2019à 4):');
    for (const e of bonne.slice(0, 4)) console.log(`    ${e.code} (${e.meta.length}c): ${e.meta}`);
    console.log('  --- metas réduites (jusqu\u2019à 4):');
    for (const e of reduite.slice(0, 4)) console.log(`    ${e.code}: "${e.meta}"`);
  }
}
main().then(() => db.$disconnect());
