const { PrismaClient } = require('@prisma/client');
const fs = require('fs');
const db = new PrismaClient();
async function main() {
  const livres = await db.livre.findMany({ orderBy: { id: 'asc' } });
  const out = livres.map(l => ({ id: l.id, cat: l.cat, titre: l.titre, statut: l.statut, resume: l.resume }));
  fs.writeFileSync('prisma/audit-fix/livres-26.json', JSON.stringify(out, null, 1), 'utf8');
  console.log('Écrit livres-26.json avec', out.length, 'livres');
  // une séance modèle complète
  const s1 = await db.seance.findFirst({ where: { num: 2 } });
  fs.writeFileSync('prisma/audit-fix/seance-modele.html', s1.html, 'utf8');
  console.log('Écrit seance-modele.html (num 2:', s1.titre, ',', s1.html.length, 'c)');
}
main().finally(()=>process.exit(0));
