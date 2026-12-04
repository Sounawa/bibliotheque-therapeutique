/** Task 1 — exploration : protocoles A et V */
import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();
async function main() {
  const A = await db.protocole.findUnique({ where: { id: 'A' } });
  const V = await db.protocole.findUnique({ where: { id: 'V' } });
  console.log('=== A :', A?.nom, '| public:', A?.publicCible, '| paire:', A?.paire, '===');
  console.log('materiel:', A?.materiel);
  const aPh = JSON.parse(A?.deroule || '[]');
  console.log('A phases:', aPh.map((p: any) => p.nom + ' (' + p.duree + ')').join(' | '));
  console.log('');
  console.log('=== V :', V?.nom, '| public:', V?.publicCible, '| paire:', V?.paire, '===');
  console.log('materiel:', V?.materiel);
  console.log('consigne:', V?.consigne);
  console.log('objectif:', V?.objectif);
  const vPh = JSON.parse(V?.deroule || '[]');
  console.log('V phases:', vPh.map((p: any) => p.nom + ' (' + p.duree + ')').join(' | '));
  console.log('');
  // cherche la liste de A commençant par « Mes mains deviennent moites »
  for (const p of aPh) {
    const idx = p.corps.indexOf('Mes mains');
    if (idx >= 0) {
      console.log('=== Liste trouvée dans phase A :', p.nom, '===');
      console.log(p.corps);
    }
  }
}
main().then(() => db.$disconnect());
