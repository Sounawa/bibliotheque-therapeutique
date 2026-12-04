/**
 * Task 3-P2 — Protocole X (Dépression — Reconstruire le Fil, voie universelle).
 * Phase 4 : « Sortez la liste graduée de micro-actions » — support préfabriqué
 * que le praticien sort et sur lequel le client choisit ; seul un triple exemple
 * était donné, la graduation n'était jamais écrite.
 * → Insertion de la liste graduée réelle (<ol>, du plus léger au plus lourd).
 * Voie universelle : zéro vocabulaire religieux. Idempotent (marqueur <ol>).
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

const ID = "X";
const PHASE_INDEX = 3; // phase 4 (0-based)
const ANCHOR =
  "<strong>Fait.</strong> Sortez la liste graduée de micro-actions. Choisissez-en UNE : la plus petite qui bouge quelque chose — ouvrir la fenêtre deux minutes, remplir un verre d'eau, envoyer un message d'un mot. Si elle se fait dans la pièce";
const REPLACEMENT =
  "<strong>Fait.</strong> Sortez la liste graduée de micro-actions et posez-la sous ses yeux : " +
  "<ol><li>ouvrir la fenêtre deux minutes ;</li>" +
  "<li>remplir un verre d'eau et le boire ;</li>" +
  "<li>envoyer un message d'un mot à quelqu'un ;</li>" +
  "<li>faire tourner une machine de linge ou sortir la poubelle ;</li>" +
  "<li>se doucher et s'habiller comme pour sortir ;</li>" +
  "<li>dix minutes dehors, jusqu'au bout de la rue.</li></ol> " +
  "Choisissez-en UNE : la plus petite qui bouge encore quelque chose aujourd'hui. Si elle se fait dans la pièce";
const MARKER = "<li>dix minutes dehors";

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

  phases[PHASE_INDEX].corps = corps.replace(ANCHOR, REPLACEMENT);
  const deroule = JSON.stringify(phases);
  const derouleTexte = phases.map((ph) => `${ph.nom} ${ph.corps}`).join(" ");
  const search =
    norm([proto.nom, proto.consigne, proto.objectif, proto.materiel, proto.securite, derouleTexte].join(" ")) +
    " " +
    proto.search;

  await db.protocole.update({ where: { id: ID }, data: { deroule, search } });
  console.log(`✓ ${ID} : phase ${PHASE_INDEX + 1} corrigée — liste graduée de micro-actions insérée.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
