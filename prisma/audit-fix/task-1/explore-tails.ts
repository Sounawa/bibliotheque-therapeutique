/** Task 1 — dump fin de script + références pour chaque épisode cible (meta ≤ 25c) */
import { PrismaClient } from "@prisma/client";
import { writeFileSync } from 'fs';
const db = new PrismaClient();
const strip = (h: string) => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
async function main() {
  const shows = await db.podcastShow.findMany({ include: { episodes: { orderBy: { order: 'asc' } } }, orderBy: { order: 'asc' } });
  for (const s of shows) {
    const target = s.episodes.filter(e => e.meta.trim().length <= 25);
    const lines: string[] = [];
    for (const e of target) {
      const txt = strip(e.script);
      const refs = [...new Set(txt.match(/\d+:\d+(?:-\d+)?/g) || [])];
      const rules = [...new Set(txt.match(/règle [A-Z]?R?\d+\b|[Rr][0-9]+\b(?=[^0-9])/g) || [])];
      lines.push(`### id=${e.id} | ${e.code} | ${e.audience} | refs:[${refs.join(' ')}] | règles:[${rules.join(' ')}] | ${e.title}`);
      lines.push('…FIN: ' + txt.slice(-640));
      lines.push('');
    }
    writeFileSync(`prisma/audit-fix/task-1/dumps/tails-${s.slug}.txt`, lines.join('\n'));
  }
  console.log('dumps écrits');
}
main().then(() => db.$disconnect());
