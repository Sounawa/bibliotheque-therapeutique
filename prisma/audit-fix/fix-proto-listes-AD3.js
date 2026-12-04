/**
 * Task 3-P2 — Protocole AD3 (Ados — Colère et Impulsivité, voie ados).
 * Phase 4 : « il écrit ses cinq lignes sur un incident récent » — les cinq
 * lignes du canal écrit sont utilisées sans que leur structure soit donnée
 * (le protocole adulte Y donne la structure ligne par ligne ; AD3 non).
 * → Insertion de la structure des cinq lignes, fonctionnelle, adaptée à l'âge,
 *   sans vocabulaire religieux nouveau (règle ados).
 * Idempotent : skip si la structure est déjà présente.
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

const ID = "AD3";
const PHASE_INDEX = 3; // phase 4 (0-based)
const ANCHOR = "la demande. » « Règle : pas de noms complets";
const INSERT =
  "« Les cinq lignes, toujours dans l'ordre : ligne 1, le fait — ce qui s'est passé, sans interprétation ; ligne 2, ce que ça a fait dans le corps — mains chaudes, mâchoire serrée, ventre noué ; ligne 3, ce qui brûle — la plainte, telle quelle ; ligne 4, la demande — ce que tu veux à la place ; ligne 5, le premier geste pour demain — un essai, une phrase, ou l'adulte référent à qui en parler. » ";
const MARKER = "Les cinq lignes, toujours dans l'ordre";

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

  phases[PHASE_INDEX].corps = corps.replace(
    ANCHOR,
    "la demande. » " + INSERT + "« Règle : pas de noms complets",
  );
  const deroule = JSON.stringify(phases);
  const derouleTexte = phases.map((ph) => `${ph.nom} ${ph.corps}`).join(" ");
  const search =
    norm([proto.nom, proto.consigne, proto.objectif, proto.materiel, proto.securite, derouleTexte].join(" ")) +
    " " +
    proto.search;

  await db.protocole.update({ where: { id: ID }, data: { deroule, search } });
  console.log(`✓ ${ID} : phase ${PHASE_INDEX + 1} corrigée — structure des cinq lignes insérée.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
