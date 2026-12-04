/**
 * Task 3-P2 — Protocole AM (Le Relevé — rituel matin/soir, universel, jumeau laïque de S).
 * Phase 2 : « la porte la plus à risque aujourd'hui, nommée à l'avance... On ne
 * prédit pas la chute, on prépare la coupure » — la coupure/plan de coupure est
 * ensuite relitué en phase 3 mais son FORMAT n'est jamais donné.
 * → Insertion d'un exemple réel de coupure, laïque, juste là où elle est préparée.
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

const ID = "AM";
const PHASE_INDEX = 1; // phase 2 (0-based)
const ANCHOR = "On ne prédit pas la chute, on prépare la coupure. En auto-pratique";
const INSERT =
  "La coupure s'écrit sur la même ligne, concrète et datée : « ce soir, écran coupé à 22 h 30, téléphone chargé hors de la chambre. » Une porte, une coupure — pas dix. ";
const MARKER = "La coupure s'écrit sur la même ligne";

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

  phases[PHASE_INDEX].corps = corps.replace(ANCHOR, ANCHOR.replace(". En auto-pratique", ". " + INSERT + "En auto-pratique"));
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
