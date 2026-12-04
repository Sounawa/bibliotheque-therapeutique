const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
async function main() {
  // 1) Chercher la phrase exacte citée par l'utilisateur
  const protos = await db.protocole.findMany();
  for (const p of protos) {
    const hay = (p.deroule || '') + (p.consigne || '') + (p.materiel || '') + (p.objectif || '');
    if (hay.includes("lit la liste") || hay.includes("marque d'une croix")) {
      console.log('>>> TROUVÉ dans protocole', p.id, '-', p.nom);
      const phases = JSON.parse(p.deroule || '[]');
      phases.forEach(ph => {
        if (ph.corps && (ph.corps.includes("lit la liste") || ph.corps.includes("marque d'une croix"))) {
          console.log('  Phase:', ph.nom);
          console.log('  Corps:', ph.corps.slice(0, 800));
        }
      });
    }
  }
  // 2) Mention large : supports matériels référencés dans les déroulés
  console.log('\n=== Mentions de supports dans déroulés (par protocole) ===');
  const mat = /(liste|feuille|grille|tableau|fiche|carte|carnet|échelle|bracelet|journal)/i;
  for (const p of protos) {
    const phases = JSON.parse(p.deroule || '[]');
    const found = phases.filter(ph => ph.corps && mat.test(ph.corps)).length;
    if (found > 0) console.log(p.id, '-', found, 'phase(s) avec support matériel');
  }
}
main().finally(()=>process.exit(0));
