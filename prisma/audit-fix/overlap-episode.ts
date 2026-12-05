/**
 * Outil de mesure — overlap de trigrammes entre deux épisodes de formation.
 * Usage : bun prisma/audit-fix/overlap-episode.ts
 * Lecture seule : n'écrit jamais en base.
 */
import { PrismaClient } from '@prisma/client';

const db = new PrismaClient();

const F9 = { code: 'formation-9-enfants-musulmans-9-12', num: 1 };
const F10 = { code: 'formation-10-enfants-tout-public-9-12', num: 1 };

function trigrams(text: string): Set<string> {
  const clean = text
    .replace(/<[^>]+>/g, ' ')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  const set = new Set<string>();
  for (let i = 0; i + 3 <= clean.length; i++) set.add(clean.slice(i, i + 3));
  return set;
}

function report(a: string, b: string): void {
  const A = trigrams(a);
  const B = trigrams(b);
  let inter = 0;
  for (const g of A) if (B.has(g)) inter++;
  const jaccard = inter / (A.size + B.size - inter);
  const containmentA = inter / A.size;
  const containmentB = inter / B.size;
  console.log(`trigrammes A=${A.size} B=${B.size} communs=${inter}`);
  console.log(`  jaccard=${(jaccard * 100).toFixed(1)}%  contenance A∩B/|A|=${(containmentA * 100).toFixed(1)}%  contenance B∩A/|B|=${(containmentB * 100).toFixed(1)}%`);
}

async function main() {
  const [f9, f10] = await Promise.all([
    db.formationEpisode.findFirst({ where: { formationCode: F9.code, num: F9.num } }),
    db.formationEpisode.findFirst({ where: { formationCode: F10.code, num: F10.num } }),
  ]);
  if (!f9 || !f10) throw new Error('épisodes introuvables');
  console.log(`F9 « ${f9.title} » (${f9.html.length} c.)  vs  F10 « ${f10.title} » (${f10.html.length} c.)`);
  report(f10.html, f9.html);
  await db.$disconnect();
}
main();
