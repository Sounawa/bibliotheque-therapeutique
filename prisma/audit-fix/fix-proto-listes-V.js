/**
 * Task 3-P2 — Protocole V (Trauma — Le Port Sécurisant, voie universelle).
 * Deux corrections :
 *  1. Phase 1 : la « fiche cartonnée des trois drapeaux rouges » est lue par la
 *     cliente (« parcourt la fiche, entoure les drapeaux qui la décrivent »)
 *     sans que le contenu des trois drapeaux soit jamais écrit.
 *     → Insertion des trois signaux d'arrêt, tels qu'ils figurent sur la fiche.
 *  2. Phase 6 : la « carte des cinq lieux sûrs » est remplie par la cliente —
 *     la règle générale était donnée, mais pas les cinq cases.
 *     → Insertion des cinq cases et de leur règle de remplissage.
 * Voie universelle : zéro vocabulaire religieux. Idempotent (marqueurs).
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

const ID = "V";

// ── Phase 1 : les trois drapeaux rouges ─────────────────────────────────────
const P1 = 0;
const A1 = "aucun motif à fournir. » « Nous allons bâtir";
const INSERT1 =
  "« Les trois drapeaux, tels qu'ils sont écrits sur la fiche : un — le souvenir s'impose en images complètes, ou en sensation de revivre ; deux — le corps décroche : souffle bloqué, vertige, nausée, tremblements qui ne redescendent pas ; trois — la pièce s'éloigne comme derrière une vitre, ou l'envie de tout arrêter d'un coup et de fuir. » ";
const M1 = "tels qu'ils sont écrits sur la fiche";

// ── Phase 6 : la carte des cinq lieux sûrs ──────────────────────────────────
const P6 = 5;
const A6 =
  "cinq endroits réels où votre corps s'est déjà senti en sécurité. Le port se répète";
const INSERT6 =
  "Les cinq cases et leur règle de remplissage : case un, un lieu de jour à moins de dix minutes de chez vous ; case deux, un lieu de nuit ; case trois, un lieu où quelqu'un de sûr était présent ; case quatre, un lieu où vous étiez seule ; case cinq, un lieu d'eau, de nature ou de grand dehors — un lieu réel, déjà vécu, jamais imaginé, un seul par case, avec un détail sensoriel qui le rend présent : une odeur, une lumière, un son. ";
const M6 = "Les cinq cases et leur règle de remplissage";

async function main() {
  const proto = await db.protocole.findUnique({ where: { id: ID } });
  if (!proto) throw new Error(`Protocole ${ID} introuvable`);
  const phases = JSON.parse(proto.deroule);
  let done = 0;

  // Phase 1 — drapeaux rouges
  const c1 = phases[P1].corps;
  if (c1.includes(M1)) {
    console.log(`  ${ID} P1 : déjà corrigé — skip.`);
  } else {
    const n1 = c1.split(A1).length - 1;
    if (n1 !== 1) throw new Error(`P1 : ancre non unique ou absente (${n1})`);
    phases[P1].corps = c1.replace(
      A1,
      "aucun motif à fournir. » " + INSERT1 + "« Nous allons bâtir",
    );
    done++;
    console.log(`  ${ID} P1 : contenu des trois drapeaux rouges inséré.`);
  }

  // Phase 6 — carte des cinq lieux sûrs
  const c6 = phases[P6].corps;
  if (c6.includes(M6)) {
    console.log(`  ${ID} P6 : déjà corrigé — skip.`);
  } else {
    const n6 = c6.split(A6).length - 1;
    if (n6 !== 1) throw new Error(`P6 : ancre non unique ou absente (${n6})`);
    phases[P6].corps = c6.replace(
      A6,
      "cinq endroits réels où votre corps s'est déjà senti en sécurité. " +
        INSERT6 +
        "Le port se répète",
    );
    done++;
    console.log(`  ${ID} P6 : les cinq cases de la carte des lieux sûrs insérées.`);
  }

  if (done === 0) {
    console.log(`✓ ${ID} : rien à faire (déjà corrigé).`);
    return;
  }

  const deroule = JSON.stringify(phases);
  const derouleTexte = phases.map((ph) => `${ph.nom} ${ph.corps}`).join(" ");
  const search =
    norm([proto.nom, proto.consigne, proto.objectif, proto.materiel, proto.securite, derouleTexte].join(" ")) +
    " " +
    proto.search;

  await db.protocole.update({ where: { id: ID }, data: { deroule, search } });
  console.log(`✓ ${ID} : ${done} phase(s) corrigée(s), deroule + search recalculés.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
