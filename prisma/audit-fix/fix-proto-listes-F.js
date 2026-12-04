/**
 * Task 3-P1 — Vérification protocole F (Deuil — La Mer de l'Âme).
 * Triage : AUCUNE insertion requise :
 *   - « Cartez en une question... » (phase 0) : verbe, pas un support ;
 *   - munajat en quatre lignes (phase 2) : les quatre lignes sont énumérées dans le
 *     Dites de la même phase (miséricorde / fautes pardonnées / place élargie / calme) ;
 *   - « Il note les trois outils » (phase 5) : les trois outils sont énumérés dans le
 *     Dites de la même phase (souvenir dosé / invocation en sa faveur / dhikr offert).
 * Ce script ne modifie RIEN : il vérifie que le contenu est bien présent.
 */
import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();

const PROTO_ID = "F";

const CHECKS = [
  { s: "Quatre lignes : sa miséricorde demandée, ses fautes pardonnées, sa place élargie, le calme demandé aux vivants.", desc: "structure des 4 lignes de la munajat (phase 2)" },
  { s: "Trois outils pour la semaine : le souvenir dosé — un par jour au maximum, choisi, refermé", desc: "outil 1 (phase 5)" },
  { s: "l'invocation en faveur du défunt aux heures du manque", desc: "outil 2 (phase 5)" },
  { s: "le dhikr offert — trois séries de dix cycles quand les images poussent", desc: "outil 3 (phase 5)" },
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
