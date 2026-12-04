const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
async function main() {
  const seances = await db.seance.findMany({ where: { voie: 'universel' }, orderBy: { num: 'asc' } });
  console.log('SEANCES UNI:', seances.map(s => `#${s.num} ${s.titre}`).join(' | '));
  const mc = await db.masterclass.findMany({ where: { voie: 'universel' }, orderBy: { id: 'asc' } });
  console.log('MASTERCLASSES UNI:', mc.map(m => `${m.id} ${m.titre}`).join(' | '));
  const l5 = await db.livre.findUnique({ where: { id: 5 } });
  console.log('RESUME 5:', l5.resume);
  const l7 = await db.livre.findUnique({ where: { id: 7 } });
  console.log('RESUME 7:', l7.resume);
  const l6 = await db.livre.findUnique({ where: { id: 6 } });
  console.log('RESUME 6:', l6.resume);
}
main().finally(() => process.exit(0));
