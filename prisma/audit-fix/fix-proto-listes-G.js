/**
 * Task 3-P1 — Vérification protocole G (Peur — Le Spectre).
 * Triage : AUCUNE insertion requise :
 *   - fiche « identification du spectre » (phase 0, préparation) : les 5 questions
 *     sont énumérées dans le Dites de la phase 1, où la fiche est remplie ;
 *   - échelle orale en cinq marches (phase 3) : exemple de marches donné dans le
 *     Dites de la même phase ;
 *   - mentions ultérieures de la fiche : renvois au contenu déjà donné (phase 1).
 * Ce script ne modifie RIEN : il vérifie que le contenu est bien présent.
 */
import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();

const PROTO_ID = "G";

const CHECKS = [
  { s: "De quoi exactement ? Que dit-il qu'il va arriver ? Quand a-t-il eu raison la dernière fois — date réelle ? Que fait-il interdire dans votre vie aujourd'hui ? Quelle est sa vraisemblance en pourcentage ?", desc: "les 5 questions de la fiche (phase 1)" },
  { s: "Voici votre spectre : il a un nom, une prophétie, un taux de réussite, un périmètre d'interdiction.", desc: "lecture de la fiche remplie (phase 1)" },
  { s: "Exemple de marches : prononcer le mot, le visualiser une minute, regarder une image, entrer dans le lieu, y rester.", desc: "exemple des 5 marches de l'échelle (phase 3)" },
  { s: "Encerclez la phrase la plus coûteuse — celle qui interdit le plus de vie : c'est notre cible.", desc: "consigne d'encerclage de la cible (phase 1)" },
];

async function main() {
  const p = await db.protocole.findUnique({ where: { id: PROTO_ID } });
  if (!p) throw new Error(`Protocole ${PROTO_ID} introuvable`);
  const all = JSON.parse(p.deroule).map((ph) => ph.corps).join("\n");
  let ok = 0;
  for (const c of CHECKS) {
    if (all.includes(c.s)) { ok++; console.log(`✓ ${PROTO_ID} — ${c.desc}`); }
    else throw new Error(`✗ ${PROTO_ID} — contenu manquant : ${c.desc}`);
  }
  console.log(`• ${PROTO_ID} : conforme sans modification (${ok}/${CHECKS.length} vérifications) — aucun write`);
  await db.$disconnect();
}
main().catch((e) => { console.error(e); process.exit(1); });
