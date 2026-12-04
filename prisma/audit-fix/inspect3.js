const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
async function main() {
  // Chercher les mentions de "liste" / "grille" / "tableau" / "échelle" dans les déroulés de protocoles
  const protos = await db.protocole.findMany();
  console.log('=== PROTOCOLES:', protos.length);
  const suspects = [];
  for (const p of protos) {
    const phases = JSON.parse(p.deroule || '[]');
    for (const ph of phases) {
      const corps = ph.corps || '';
      // Détecter les références à un support non fourni
      const regex = /(lit la liste|marque d'une croix|la liste suivante|la liste ci-dessous|sur la grille|dans la grille|le tableau ci-dessous|l'échelle ci-dessous|coche|entoure|sur la fiche|dans le tableau)/i;
      if (regex.test(corps)) {
        suspects.push({ proto: p.id, phase: ph.nom, extrait: corps.slice(0, 200) });
      }
    }
  }
  console.log('=== SUSPECTS (référence à un support absent):', suspects.length);
  suspects.forEach((s, i) => console.log(i+1, '|', s.proto, '|', s.phase, '|', s.extrait.replace(/\n/g, ' ').slice(0, 180)));
}
main().finally(()=>process.exit(0));
