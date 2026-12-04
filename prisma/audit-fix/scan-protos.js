const { PrismaClient } = require('@prisma/client');
const fs = require('fs');
const db = new PrismaClient();
async function main() {
  const protos = await db.protocole.findMany({ orderBy: { id: 'asc' } });
  const report = [];
  const regex = /(liste|grille|feuille|tableau|fiche|échelle|bracelet|carnet|carte|papiers?|colonnes)/i;
  for (const p of protos) {
    const phases = JSON.parse(p.deroule || '[]');
    const hits = [];
    phases.forEach((ph, idx) => {
      const corps = ph.corps || '';
      // toutes les phrases contenant une mention de support
      const sentences = corps.split(/(?<=[.!?])\s+/);
      for (const s of sentences) {
        if (regex.test(s)) hits.push({ phase: idx + 1, nom: ph.nom, phrase: s.trim().slice(0, 300) });
      }
    });
    if (hits.length) report.push({ id: p.id, nom: p.nom, famille: p.famille, public: p.publicCible, hits });
  }
  fs.writeFileSync('prisma/audit-fix/protos-supports.json', JSON.stringify(report, null, 1), 'utf8');
  console.log('Écrit protos-supports.json :', report.length, 'protocoles avec mentions de supports');
  // Compte total de mentions
  const total = report.reduce((a, r) => a + r.hits.length, 0);
  console.log('Total mentions à traiter:', total);
}
main().finally(()=>process.exit(0));
