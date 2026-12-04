/**
 * Task 3-P2 — Protocole S (Istighfār matin/soir, musulman).
 * Phase 2 : le client « écrit sa porte à risque et sa coupure du jour » —
 * la carte est décrite en phase 1 (question en tête, trois portes avec heure
 * et décor), mais le FORMAT de la coupure du jour n'est donné nulle part.
 * → Insertion d'un exemple réel de coupure, juste là où il est écrit.
 * Idempotent : skip si la phrase insérée est déjà présente.
 */
const { PrismaClient } = require("@prisma/client");
const db = new PrismaClient();

const norm = (s) =>
  s
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x27;|&#39;|&quot;|&amp;/g, " ")
    .toLowerCase()
    .replace(/['’]/g, " ")
    .replace(/[^a-zà-öø-ÿ0-9]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const ID = "S";
const PHASE_INDEX = 1; // phase 2 (0-based)
const ANCHOR = "On ne prédit pas la chute, on prépare la coupure. »";
const INSERT =
  " « La coupure tient en une ligne, concrète et datée : “ce soir, écran coupé à 22 h 30, téléphone chargé hors de la chambre.” Une porte, une coupure — pas dix. »";
const MARKER = "La coupure tient en une ligne";

async function main() {
  const proto = await db.protocole.findUnique({ where: { id: ID } });
  if (!proto) throw new Error(`Protocole ${ID} introuvable`);
  const phases = JSON.parse(proto.deroule);
  const corps = phases[PHASE_INDEX].corps;

  if (corps.includes(MARKER)) {
    console.log(`✓ ${ID} : déjà corrigé (marqueur présent) — skip.`);
    return;
  }
  const count = corps.split(ANCHOR).length - 1;
  if (count !== 1) throw new Error(`Ancre non unique ou absente (${count} occurrence(s))`);

  phases[PHASE_INDEX].corps = corps.replace(ANCHOR, ANCHOR + INSERT);
  const deroule = JSON.stringify(phases);
  const derouleTexte = phases.map((ph) => `${ph.nom} ${ph.corps}`).join(" ");
  const search =
    norm([proto.nom, proto.consigne, proto.objectif, proto.materiel, proto.securite, derouleTexte].join(" ")) +
    " " +
    proto.search;

  await db.protocole.update({ where: { id: ID }, data: { deroule, search } });
  console.log(`✓ ${ID} : phase ${PHASE_INDEX + 1} corrigée — exemple de coupure du jour inséré.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
