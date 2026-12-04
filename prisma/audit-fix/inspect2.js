const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
async function main() {
  const livres = await db.livre.findMany({ orderBy: { id: 'asc' } });
  console.log('=== LIVRES:', livres.length);
  const l = livres[0];
  console.log('Exemple livre id', l.id, '|', l.titre, '| cat:', l.cat, '| statut:', l.statut);
  console.log('resume (600c):', l.resume.slice(0, 600));
  console.log('longueur resume:', l.resume.length);
  const lens = livres.map(x => x.resume.length);
  console.log('longueurs résumés min/max/moy:', Math.min(...lens), Math.max(...lens), Math.round(lens.reduce((a,b)=>a+b,0)/lens.length));
  const stats = await db.livre.groupBy({ by: ['statut'], _count: true });
  console.log('statuts:', JSON.stringify(stats));

  const seances = await db.seance.findMany({ orderBy: { num: 'asc' }, select: { num: true, titre: true, arabe: true, html: true } });
  console.log('=== SEANCES:', seances.length);
  seances.forEach(s => console.log(s.num, '|', s.titre, '|', s.arabe, '| html:', s.html.length, 'c'));
  console.log('--- meta de la première:', seances[0].html.slice(0, 300));
}
main().finally(()=>process.exit(0));
