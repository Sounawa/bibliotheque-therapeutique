/**
 * Task 3-P1 — Vérification protocole L (Fana standard — l'assise centrale).
 * Triage : AUCUNE insertion requise :
 *   - « pas un tableau que vous fabriquez » (phase 3) : métaphore, pas un support ;
 *   - « deux lignes de carnet » (phase 4) : leur contenu est donné dans le Dites de
 *     la même phase (« ce qui s'est passé, ce qui a résisté »).
 * Ce script ne modifie RIEN : il vérifie que le contenu est bien présent.
 */
import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();

const PROTO_ID = "L";

const CHECKS = [
  { s: "Notez deux lignes : ce qui s'est passé, ce qui a résisté.", desc: "contenu des deux lignes de carnet (phase 4)" },
  { s: "pas un tableau que vous fabriquez", desc: "métaphore du tableau — non support (phase 3)" },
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
