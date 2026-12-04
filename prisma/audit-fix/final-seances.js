const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
async function main() {
  const total = await db.seance.count();
  const byVoie = await db.seance.groupBy({ by: ['voie'], _count: true });
  console.log('Total séances:', total, JSON.stringify(byVoie));
  // paires croisées partout
  const all = await db.seance.findMany();
  const withPaire = all.filter(s => s.paire).length;
  console.log('Séances avec paire:', withPaire, '/', total);
  // contrôle final universelles 1-24
  const uni = all.filter(s => s.voie === 'universel');
  const bad = uni.filter(s => /allah|sourate|coran|prière|dhikr|hadith|prophèt/i.test(s.html));
  console.log('Universelles avec religieux:', bad.length, '/ 24');
  const lens = all.map(s => s.html.length);
  console.log('Longueur min/max:', Math.min(...lens), Math.max(...lens));
}
main().finally(()=>process.exit(0));
