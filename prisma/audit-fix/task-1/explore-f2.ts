/** Task 1 — exploration : F2 levels vs table FormationEpisode */
import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();
async function main() {
  const f2 = await db.formation.findUnique({ where: { code: 'formation-2-musulman-professionnel' } });
  console.log('=== F2 levels (brut) ===');
  console.log(f2?.levels);
  console.log('');
  const eps = await db.formationEpisode.findMany({ where: { formationCode: 'formation-2-musulman-professionnel' }, orderBy: [{ level: 'asc' }, { num: 'asc' }] });
  console.log('=== F2 episodes:', eps.length, '===');
  for (const e of eps) console.log(`${e.level} | ${e.levelTitle} | n${e.num} | ${e.title}`);
  console.log('');
  const f1 = await db.formation.findUnique({ where: { code: 'formation-1-musulman' } });
  console.log('=== F1 levels (format de référence) ===');
  console.log(f1?.levels);
  console.log('');
  const f3 = await db.formation.findUnique({ where: { code: 'formation-3-tout-public' } });
  console.log('=== F3 levels ===');
  console.log(f3?.levels);
  console.log('');
  const f4 = await db.formation.findUnique({ where: { code: 'formation-4-universel-pro' } });
  console.log('=== F4 levels (si existe) ===');
  console.log(f4?.levels ?? '(absent)');
}
main().then(() => db.$disconnect());
