/**
 * Task 3-P1 — Vérification protocole E (Estime de soi — Le Miroir Intérieur).
 * Triage : AUCUNE insertion requise :
 *   - « feuille A4 préparée en deux colonnes » (phase 0) : préparation matérielle,
 *     les intitulés sont tracés en phase 2 (« Ce que Dieu dit » / « Ce que la spirale dit ») ;
 *   - phase 2 : intitulés + contenu de chaque colonne + exemples remplis donnés
 *     (faits vérifiables : nourrir ses enfants, tenir un poste cinq ans, promesse).
 * Ce script ne modifie RIEN : il vérifie que le contenu est bien présent.
 */
import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();

const PROTO_ID = "E";

const CHECKS = [
  { s: "Tracez la feuille en deux colonnes : « Ce que Dieu dit » / « Ce que la spirale dit ».", desc: "intitulés des deux colonnes (phase 2)" },
  { s: "des faits — nourrir ses enfants, tenir un poste cinq ans, une promesse jamais trahie", desc: "exemples remplis colonne gauche (phase 2)" },
  { s: "Colonne droite : votre phrase de l'accueil, mot pour mot, puis toutes ses variantes", desc: "contenu colonne droite (phase 2)" },
  { s: "capacité mesurée, vie bonne attachée à l'œuvre croyante", desc: "contenu versets colonne gauche (phase 2)" },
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
