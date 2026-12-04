const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
async function main() {
  const livres = await db.livre.findMany({ orderBy: { id: 'asc' } });
  for (const l of livres) {
    const ch = JSON.parse(l.chapitres || '[]');
    console.log(l.id, '|', l.statut, '|', ch.length, 'chapitres |', ch.reduce((a,c)=>a+(c.html||'').length,0), 'c |', l.titre);
  }
  const sc = await db.seance.groupBy({ by: ['voie'], _count: true });
  console.log('Séances par voie:', JSON.stringify(sc));
}
main().finally(()=>process.exit(0));
