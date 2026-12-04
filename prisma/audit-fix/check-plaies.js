const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
async function main() {
  const plaies = await db.seance.findMany({ where: { num: { gte: 13 } }, orderBy: [{ num: 'asc' }, { voie: 'asc' }] });
  console.log('Séances num >= 13 :', plaies.length);
  plaies.forEach(s => console.log(s.num, '|', s.voie, '|', s.titre, '|', s.html.length, 'c'));
}
main().finally(()=>process.exit(0));
