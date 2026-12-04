/**
 * Task 3-P1 — Vérification protocole H (Solitude — Le Retour à Soi).
 * Triage : AUCUNE insertion requise :
 *   - « carte des heures » (phase 0) : son contenu est donné par la question posée
 *     dans le Dites de la même phase (« heure, lieu, jour ? ») ;
 *   - « trois questions écrites » (phase 2) : les trois questions sont énumérées
 *     dans le Dites de la même phase.
 * Ce script ne modifie RIEN : il vérifie que le contenu est bien présent.
 */
import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();

const PROTO_ID = "H";

const CHECKS = [
  { s: "À quels moments la solitude pèse-t-elle le plus — heure, lieu, jour ?", desc: "contenu de la carte des heures (phase 0)" },
  { s: "à qui voudriez-vous parler, en vérité ? De quoi ? Qu'est-ce qui a barré la route jusqu'à cette personne ?", desc: "les trois questions écrites (phase 2)" },
  { s: "Écrivez sa phrase — mot pour mot. Pas “je me sens seul”", desc: "consigne de la phrase de solitude (phase 2)" },
  { s: "Une personne : la moins coûteuse à contacter, pas la plus idéale. Un créneau : jour et heure exacts", desc: "contenu du plan horizontal (phase 3)" },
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
