/**
 * Task 3-P1 — Vérification protocole C (Dépression — L'Aube après la Nuit).
 * Triage : AUCUNE insertion requise — chaque mention de support a déjà son contenu
 * dans le déroulé :
 *   - « feuille de travail vierge » (phase 0) : matériel bénin, feuille vierge sans
 *     contenu à fournir ;
 *   - mentions de carnet (phases 2-4) : matériel bénin ;
 *   - « Il écrit six minutes, ajoute sa demande en une phrase » : instruction donnée
 *     dans le Dites de la même phase (12:86 + « et ce que je demande à Dieu ») ;
 *   - « Il note les trois items » : les trois items sont énumérés dans le Dites de la
 *     même phase (sourate 93 / micro-action / écriture de plainte).
 * Ce script ne modifie RIEN : il vérifie que le contenu est bien présent.
 */
import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();

const PROTO_ID = "C";

const CHECKS = [
  { s: "La semaine porte trois items écrits : lecture lente de la sourate 93 une fois", desc: "les trois items de la semaine sont énumérés (phase 5)" },
  { s: "la micro-action à son heure exacte, avec note après coup", desc: "item 2 — micro-action datée (phase 5)" },
  { s: "l'écriture de plainte une fois, jamais relue pour être jolie", desc: "item 3 — écriture de plainte (phase 5)" },
  { s: "Sous le texte, une seule ligne : et ce que je demande à Dieu pour la prochaine étape", desc: "contenu de la ligne de demande (phase 2)" },
  { s: "Écrivez tout ce que la nuit dit en vous", desc: "consigne d'écriture de la plainte (phase 2)" },
];

async function main() {
  const p = await db.protocole.findUnique({ where: { id: PROTO_ID } });
  if (!p) throw new Error(`Protocole ${PROTO_ID} introuvable`);
  const all = JSON.parse(p.deroule).map((ph) => ph.corps).join("\n");
  let ok = 0;
  for (const c of CHECKS) {
    if (all.includes(c.s)) { ok++; console.log(`✓ ${PROTO_ID} — ${c.desc}`); }
    else throw new Error(`✗ ${PROTO_ID} — contenu manquant : ${c.desc} (${c.s.slice(0, 60)})`);
  }
  console.log(`• ${PROTO_ID} : conforme sans modification (${ok}/${CHECKS.length} vérifications) — aucun write`);
  await db.$disconnect();
}
main().catch((e) => { console.error(e); process.exit(1); });
