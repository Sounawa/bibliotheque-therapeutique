const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
async function main() {
  const ids = [1,2,3,4,5,6,7,101,102,103,104,105,106,107];
  const livres = await db.livre.findMany({ where: { id: { in: ids } }, orderBy: { id: 'asc' } });
  for (const l of livres) {
    let ch = [];
    try { ch = JSON.parse(l.chapitres || '[]'); } catch (e) {}
    const lens = ch.map(c => { const n = (c.html||'').replace(/<[^>]+>/g,'').length; return n; });
    console.log(JSON.stringify({ id: l.id, titre: l.titre, cat: l.cat, voie: l.voie, statut: l.statut, paire: l.paire, nch: ch.length, lens, resume: (l.resume||'').slice(0, 120) }));
  }
  const cats = await db.livre.groupBy({ by: ['cat','voie'], _count: true });
  console.log(cats.map(c => `${c.cat}/${c.voie}: ${c._count}`).join('\n'));
}
main().finally(() => process.exit(0));
