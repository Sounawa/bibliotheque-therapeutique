/**
 * Task 3-P1 — Vérification protocole M (Tajalli guidé — la seule question).
 * Triage : AUCUNE insertion requise :
 *   - « mus'haf ou fiche bilingue » (phase 0) : matériel ; son contenu est défini dans
 *     le Fait de la même phase (« Choisissez le passage AVANT la séance ») ;
 *   - « Il écrit sa phrase » (phase 3) : la consigne d'écriture est donnée dans le
 *     Dites de la même phase (« Écrivez ce que le verset vous a dit... Une phrase ») ;
 *   - mentions de carnet : matériel bénin / contenu déjà donné.
 * Ce script ne modifie RIEN : il vérifie que le contenu est bien présent.
 */
import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();

const PROTO_ID = "M";

const CHECKS = [
  { s: "Choisissez le passage AVANT la séance : un verset ou trois versets courts, jamais une page entière.", desc: "contenu du mus'haf / fiche bilingue (phase 0)" },
  { s: "Écrivez ce que le verset vous a dit, à vous, maintenant. Une phrase.", desc: "consigne d'écriture de la phrase (phase 3)" },
  { s: "Pas une paraphrase du verset : vos mots, même maladroits.", desc: "précision sur la phrase (phase 3)" },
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
