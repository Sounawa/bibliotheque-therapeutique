/**
 * Task 3-P1 — Fix supports protocole A (Trauma — Le Refuge Sécurisant).
 * Problème : « liste écrite des trois signaux d'arrêt sur la table » — la liste
 * n'existe nulle part dans le déroulé ; le client « lit la liste, marque d'une
 * croix les signaux qui le décrivent » sans savoir lesquels.
 * Fix :
 *   1. Phase 0 — insertion de la liste réelle (<ol>, 3 signaux observables,
 *      cohérents avec MATERIEL « mains moites, souffle court, bruit blanc dans
 *      la tête » et avec les Observez des phases 2 et 3).
 *   2. Phase 1 — ancrage des niveaux de l'échelle 1 à 10 (comparable à la clôture).
 *   3. Phase 5 — renvoi explicite « échelle de 1 à 10 notée à l'accueil ».
 * Idempotent : si la cible est absente mais la signature déjà présente → skip.
 * Recalcule search : before.search + " " + norm(nom+consigne+objectif+materiel+securite+deroule).
 */
import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();

const PROTO_ID = "A";

function norm(s) {
  return s
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/[’'`]/g, " ")
    .replace(/[^0-9A-Za-zÀ-ÖØ-öø-ÿŒœ]+/g, " ")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

const LISTE_SIGNAUX = `<ol><li>« Mes mains deviennent moites ou froides, alors que la pièce est tempérée. »</li><li>« Mon souffle raccourcit et monte haut dans la poitrine. »</li><li>« Un bruit blanc monte dans ma tête — les voix autour de moi s'éloignent. »</li></ol>`;

const EDITS = [
  {
    phase: 0,
    find: `liste écrite des trois signaux d'arrêt sur la table. Dos soutenu, mains visibles.`,
    replace: `liste écrite des trois signaux d'arrêt sur la table. La liste, à écrire lisiblement en trois lignes :${LISTE_SIGNAUX} Dos soutenu, mains visibles.`,
    desc: "phase 0 — insertion de la liste des 3 signaux d'arrêt (ol, 3 items observables)",
  },
  {
    phase: 1,
    find: `sur une échelle de 1 à 10 ? Pas la bonne réponse : le chiffre réel.`,
    replace: `sur une échelle de 1 à 10 — 1 : la mémoire ne vous touche presque pas aujourd'hui ; 10 : le maximum que vous ayez porté depuis l'événement ? Pas la bonne réponse : le chiffre réel.`,
    desc: "phase 1 — ancrage des niveaux de l'échelle 1 à 10",
  },
  {
    phase: 5,
    find: `Reprenez l'échelle notée à l'accueil et comparez à voix haute.`,
    replace: `Reprenez l'échelle de 1 à 10 notée à l'accueil et comparez à voix haute.`,
    desc: "phase 5 — renvoi explicite à l'échelle de 1 à 10 de l'accueil",
  },
];

// Signatures attendues après édition (idempotence + auto-vérification)
const SIGNATURES = [
  "Mes mains deviennent moites ou froides",
  "Mon souffle raccourcit et monte haut dans la poitrine",
  "Un bruit blanc monte dans ma tête",
  "1 : la mémoire ne vous touche presque pas aujourd'hui",
  "Reprenez l'échelle de 1 à 10 notée à l'accueil",
];

async function main() {
  const before = await db.protocole.findUnique({ where: { id: PROTO_ID } });
  if (!before) throw new Error(`Protocole ${PROTO_ID} introuvable`);
  const phases = JSON.parse(before.deroule);
  const allCorps = phases.map((p) => p.corps).join("\n");

  let applied = 0, skipped = 0;
  for (const e of EDITS) {
    const corps = phases[e.phase].corps;
    if (corps.includes(e.find)) {
      const n = corps.split(e.find).length - 1;
      if (n !== 1) throw new Error(`cible non unique (${n}) : ${e.find.slice(0, 60)}`);
      phases[e.phase].corps = corps.replace(e.find, e.replace);
      applied++;
      console.log(`✓ ${PROTO_ID} — ${e.desc}`);
    } else if (SIGNATURES.every((s) => allCorps.includes(s))) {
      skipped++;
      console.log(`• ${PROTO_ID} — déjà fait, skip : ${e.desc}`);
    } else {
      throw new Error(`cible introuvable et signatures absentes : ${e.find.slice(0, 60)}`);
    }
  }

  if (applied === 0) {
    console.log(`• ${PROTO_ID} : aucune modification (déjà conforme)`);
    await db.$disconnect();
    return;
  }

  // Vérification post-édition : toutes les signatures présentes
  const after = phases.map((p) => p.corps).join("\n");
  for (const s of SIGNATURES) {
    if (!after.includes(s)) throw new Error(`signature manquante après édition : ${s}`);
  }

  const deroule = JSON.stringify(phases);
  const texteDeroule = phases.map((p) => `${p.nom} ${p.duree} ${p.corps}`).join(" ");
  const nouveau = norm([before.nom, before.consigne, before.objectif, before.materiel, before.securite, texteDeroule].join(" "));
  const search = (before.search + " " + nouveau).replace(/\s+/g, " ").trim();

  await db.protocole.update({ where: { id: PROTO_ID }, data: { deroule, search } });
  console.log(`✓ ${PROTO_ID} : ${applied} édition(s), ${skipped} skip — deroule ${deroule.length} car., search ${before.search.length}→${search.length} car.`);
  await db.$disconnect();
}
main().catch((e) => { console.error(e); process.exit(1); });
