const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
async function main() {
  const livres = await db.livre.findMany({ orderBy: { id: 'asc' } });
  let chTotal = 0, chOk = 0;
  for (const l of livres) {
    const ch = JSON.parse(l.chapitres || '[]');
    chTotal += ch.length;
    if (ch.length >= 4 && ch.every(c => c.html.length >= 1000)) chOk++;
  }
  console.log('Livres:', livres.length, '| avec chapitres complets:', chOk, '| total chapitres:', chTotal);
  const sc = await db.seance.groupBy({ by: ['voie'], _count: true });
  console.log('Séances:', JSON.stringify(sc));
  const mc = await db.masterclass.count();
  console.log('Masterclass:', mc);
  const protos = await db.protocole.count();
  console.log('Protocoles:', protos);
  // vérifie qu'aucune séance universelle ne contient de mots religieux
  const uni = await db.seance.findMany({ where: { voie: 'universel' } });
  const bad = uni.filter(s => /allah|sourate|coran|prière|dhikr|duʿā|hadith|prophèt/i.test(s.html));
  console.log('Séances universelles avec vocabulaire religieux:', bad.length);
  // longueur des chapitres min
  let minCh = Infinity;
  for (const l of livres) for (const c of JSON.parse(l.chapitres || '[]')) minCh = Math.min(minCh, c.html.length);
  console.log('Chapitre le plus court:', minCh, 'c');
}
main().finally(()=>process.exit(0));
