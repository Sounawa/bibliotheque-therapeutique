/**
 * Task 3-P1 — Vérification protocole D (Colère — Le Miroir Relationnel).
 * Triage : AUCUNE insertion requise :
 *   - « Il écrit cinq lignes » (phase 3) : la structure ligne par ligne est donnée
 *     dans le Dites de la même phase (Ligne 1 louange, 2-3 plainte, 4 demande, 5 remise) ;
 *   - « note la prescription » (phase 4) : prescription donnée dans le Dites
 *     (munajat 5 lignes + plan sortir-eau-respirer-revenir).
 * Ce script ne modifie RIEN : il vérifie que le contenu est bien présent.
 */
import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();

const PROTO_ID = "D";

const CHECKS = [
  { s: "Ligne 1, une louange qui reste vraie. Lignes 2 et 3, la plainte exacte — sans injure contre autrui. Ligne 4, la demande. Ligne 5, la remise : le compte est entre Tes mains.", desc: "structure des 5 lignes de la munajat (phase 3)" },
  { s: "Cinq lignes, pas plus. La munajat a une structure : louange vraie, plainte entière, demande précise.", desc: "résumé de la structure (phase 3)" },
  { s: "Une munajat de cinq lignes à chaque montée réelle, sur papier, jamais dans un message.", desc: "prescription écrite (phase 4)" },
  { s: "Le plan — sortir, eau, respirer, revenir — avant la première ligne.", desc: "plan en 4 gestes (phase 4)" },
  { s: "Quelle limite précise a été franchie ? Quel besoin de vous est resté sans voix ? Quelle peur sous-jacente ?", desc: "les trois questions de la source (phase 2)" },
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
