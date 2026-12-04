/** Task 1 — exploration : déroulé V complet (état actuel) */
import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();
async function main() {
  const V = await db.protocole.findUnique({ where: { id: 'V' } });
  const ph = JSON.parse(V?.deroule || '[]') as { nom: string; duree: string; corps: string }[];
  for (const p of ph) {
    const txt = p.corps.replace(/<[^>]+>/g, ' ');
    console.log(`--- ${p.nom} (${p.duree}) — corps ${p.corps.length} c / texte ${txt.length} c`);
    console.log(p.corps);
    console.log('');
  }
  // toute référence à « drapeau » ou « fiche » dans V
  console.log('=== occurrences drapeau/fiche/liste ===');
  for (const p of ph) {
    for (const kw of ['drapeau', 'fiche', 'liste', 'signal']) {
      if (p.corps.toLowerCase().includes(kw)) console.log(`${kw} → ${p.nom}`);
    }
  }
}
main().then(() => db.$disconnect());
