/**
 * TASK 6-b — Dump des 48 séances (id, num, voie, titre, 400 premiers chars)
 * + état FormationEpisode ep1 de F9 et F10.
 *
 * Run : bun prisma/audit-fix/task-6b/dump-seances.ts
 */
import { PrismaClient } from '@prisma/client';

const db = new PrismaClient();

function strip(html: string): string {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

async function main() {
  const seances = await db.seance.findMany({ orderBy: [{ voie: 'asc' }, { num: 'asc' }] });
  console.log(`=== SEANCES: ${seances.length} ===`);
  for (const s of seances) {
    const txt = strip(s.html);
    console.log(`\n--- [id=${s.id}] num=${s.num} voie=${s.voie} paire=${s.paire} — ${s.titre}`);
    console.log(`(${s.html.length} c.) ${txt.slice(0, 400)}`);
  }

  const f9 = await db.formation.findUnique({ where: { code: 'formation-9-enfants-musulmans-9-12' }, include: { episodes: true } });
  const f10 = await db.formation.findUnique({ where: { code: 'formation-10-enfants-tout-public-9-12' }, include: { episodes: true } });
  for (const [label, f] of [['F9', f9], ['F10', f10]] as const) {
    const eps = f!.episodes.sort((a, b) => a.num - b.num);
    console.log(`\n=== ${label} (${f!.code}) — ${eps.length} épisodes ===`);
    const ep1 = eps.find((e) => e.num === 1);
    if (ep1) {
      console.log(`EP1 id=${ep1.id} level=${ep1.level} titre="${ep1.title}" html=${ep1.html.length} c.`);
      console.log(`HTML: ${ep1.html}`);
    }
  }
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(() => db.$disconnect());
