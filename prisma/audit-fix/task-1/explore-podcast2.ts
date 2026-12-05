/** Task 1 — exploration fine : quels épisodes sont sous le seuil, dump des scripts */
import { PrismaClient } from "@prisma/client";
import { writeFileSync } from 'fs';
const db = new PrismaClient();
const strip = (h: string) => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
async function main() {
  const shows = await db.podcastShow.findMany({ include: { episodes: { orderBy: { order: 'asc' } } }, orderBy: { order: 'asc' } });
  for (const s of shows) {
    const target = s.episodes.filter(e => e.meta.trim().length <= 25);
    console.log(`${s.slug}: ${target.length}/${s.episodes.length} épisodes à corriger (meta ≤ 25c)`);
    const lines: string[] = [];
    for (const e of target) {
      lines.push(`### ${e.code} | ${e.title} | ${e.audience} | meta="${e.meta}" (${e.meta.length}c) | script ${e.script.length}c`);
      lines.push(strip(e.script).slice(0, 620));
      lines.push('');
    }
    writeFileSync(`prisma/audit-fix/task-1/dumps/${s.slug}.txt`, lines.join('\n'));
  }
  // les 19 bonnes de qalb-salim : toutes > 25 ?
  const qs = shows.find(s => s.slug === 'qalb-salim-podcast')!;
  for (const e of qs.episodes) if (e.meta.trim().length > 25) console.log(`OK qalb ${e.code} (${e.meta.length}c): ${e.meta}`);
}
main().then(() => db.$disconnect());
