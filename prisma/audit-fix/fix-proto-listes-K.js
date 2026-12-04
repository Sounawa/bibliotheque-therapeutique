/**
 * Task 3-P1 — Fix supports protocole K (Culpabilité — Le Poids du Passé).
 * Fixes :
 *   1. Phase 0 — « feuille en deux colonnes prête » : renvoi explicite aux intitulés
 *      (« Responsabilité utile » / « Rumination »), tracés en fin de séance (phase 5).
 *   2. Phase 5 — les deux colonnes brèves : ajout d'un exemple rempli (gauche/droite)
 *      pour que la feuille tienne sans autre document.
 *
 * NOTE RÉPARATION : la v1 de ce script n'était pas idempotente pour l'édition 2
 * (la cible était un préfixe du remplacement → l'insertion a été doublée lors d'une
 * seconde exécution). Cette v2 : (a) ramène l'insertion à UNE instance, (b) ancre
 * l'édition sur « un point de moins » pour qu'elle devienne réellement idempotente,
 * (c) restaure search à orig(7585 car.) + norm(état propre) — la v1 ayant concaténé
 * deux fois, dont une fois l'état dupliqué.
 * Idempotent. Recalcule search (concat before.search + nouveau).
 */
import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();

const PROTO_ID = "K";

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

// Longueur du search original (avant toute édition de ce script) — 1re exécution v1 :
// « search 7585→15485 car. ». Sert uniquement à la réparation ponctuelle du search.
const SEARCH_ORIGINAL_LEN = 7585;

const INSERT =
  ` « La feuille tient en deux colonnes : “Responsabilité utile” à gauche, “Rumination” à droite. Exemple rempli : à gauche “réparation — rendre le bien samedi ; excuse prononcée dimanche” ; à droite “rejouer la scène de mardi — aucune action due, à remettre les mains ouvertes”. »`;

const EDITS = [
  {
    phase: 0,
    find: `feuille en deux colonnes prête, verre d'eau.`,
    replace: `feuille en deux colonnes prête — intitulés tracés en fin de séance : « Responsabilité utile » / « Rumination » —, verre d'eau.`,
    desc: "phase 0 — renvoi explicite aux intitulés de la feuille en deux colonnes",
  },
  {
    phase: 5,
    // ancré sur le texte qui suit : après insertion, cette séquence n'existe plus → idempotent
    find: `refuser le pardon reçu. » « Un point de moins`,
    replace: `refuser le pardon reçu.${INSERT} « Un point de moins`,
    desc: "phase 5 — intitulés + exemple rempli pour les deux colonnes brèves",
  },
];

const SIGNATURES = [
  "intitulés tracés en fin de séance : « Responsabilité utile » / « Rumination »",
  "Exemple rempli : à gauche",
  "à droite “rejouer la scène de mardi",
  "le regret remis, la réparation promise, la demande d'être tenu ferme", // 3 lignes de la remise (déjà présent, phase 4)
];

async function main() {
  const before = await db.protocole.findUnique({ where: { id: PROTO_ID } });
  if (!before) throw new Error(`Protocole ${PROTO_ID} introuvable`);
  const phases = JSON.parse(before.deroule);
  const allCorps = phases.map((p) => p.corps).join("\n");

  let applied = 0, skipped = 0, repaired = false;

  // — Réparation v1 : collapsér le double bloc d'insertion en un seul —
  const doubledBlock = INSERT + INSERT;
  if (allCorps.includes(doubledBlock)) {
    const corps5 = phases[5].corps;
    if (!corps5.includes(doubledBlock)) throw new Error("bloc doublé attendu en phase 5, introuvable");
    if (corps5.split(doubledBlock).length - 1 !== 1) throw new Error("bloc doublé non unique");
    phases[5].corps = corps5.replace(doubledBlock, INSERT);
    repaired = true;
    console.log(`✓ ${PROTO_ID} — RÉPARATION : double insertion phase 5 ramenée à une instance`);
  }

  let appliedOrRepaired = repaired ? 1 : 0;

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

  if (applied + appliedOrRepaired === 0) {
    console.log(`• ${PROTO_ID} : aucune modification (déjà conforme)`);
    await db.$disconnect();
    return;
  }

  const after = phases.map((p) => p.corps).join("\n");
  for (const s of SIGNATURES) {
    if (!after.includes(s)) throw new Error(`signature manquante après édition : ${s}`);
  }
  // garde-fou anti-doublon
  if (after.split("Exemple rempli : à gauche").length - 1 !== 1) {
    throw new Error("l'exemple rempli apparaît plus d'une fois");
  }

  const deroule = JSON.stringify(phases);
  const texteDeroule = phases.map((p) => `${p.nom} ${p.duree} ${p.corps}`).join(" ");
  const nouveau = norm([before.nom, before.consigne, before.objectif, before.materiel, before.securite, texteDeroule].join(" "));
  // search : après réparation v1, on repart du search original (préfixe de longueur connue)
  const baseSearch = repaired ? before.search.slice(0, SEARCH_ORIGINAL_LEN) : before.search;
  if (repaired && baseSearch.length !== SEARCH_ORIGINAL_LEN) {
    throw new Error(`réparation search : préfixe inattendu (${baseSearch.length})`);
  }
  const search = (baseSearch + " " + nouveau).replace(/\s+/g, " ").trim();

  await db.protocole.update({ where: { id: PROTO_ID }, data: { deroule, search } });
  console.log(`✓ ${PROTO_ID} : ${applied} édition(s), ${repaired ? 1 : 0} réparation, ${skipped} skip — deroule ${deroule.length} car., search ${before.search.length}→${search.length} car.`);
  await db.$disconnect();
}
main().catch((e) => { console.error(e); process.exit(1); });
