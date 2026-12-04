/**
 * Task 3-P1 — Fix supports protocole B (Anxiété — La Présence Apaisante).
 * Fixes :
 *   1. Phase 0 — ancrage des niveaux de l'échelle 0 à 10 (repère réutilisé à la clôture).
 *   2. Phase 2 — « trois questions d'échelle » : renvoi explicite aux trois questions
 *      énumérées plus bas dans la même phase (probabilité / reste à faire / temps).
 *   3. Phase 5 — renvoi explicite « échelle de 0 à 10 notée à l'accueil ».
 * Idempotent. Recalcule search (concat before.search + nouveau).
 */
import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();

const PROTO_ID = "B";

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

const EDITS = [
  {
    phase: 0,
    find: `Sur une échelle de 0 à 10, à quel point l'anxiété vous traverse cette semaine ? »`,
    replace: `Sur une échelle de 0 à 10, à quel point l'anxiété vous traverse cette semaine ? 0 : elle a à peine parlé ; 10 : elle n'a presque pas cessé. »`,
    desc: "phase 0 — ancrage des niveaux de l'échelle 0 à 10",
  },
  {
    phase: 2,
    find: `Faites poser trois questions d'échelle à l'inquiétude écrite.`,
    replace: `Faites poser les trois questions d'échelle énumérées ci-dessous à l'inquiétude écrite.`,
    desc: "phase 2 — renvoi explicite aux trois questions d'échelle (probabilité, reste à faire, temps)",
  },
  {
    phase: 5,
    find: `Reprenez l'échelle de départ, comparez sans exagérer.`,
    replace: `Reprenez l'échelle de 0 à 10 notée à l'accueil, comparez sans exagérer.`,
    desc: "phase 5 — renvoi explicite à l'échelle de 0 à 10 de l'accueil",
  },
];

const SIGNATURES = [
  "0 : elle a à peine parlé",
  "les trois questions d'échelle énumérées ci-dessous",
  "Reprenez l'échelle de 0 à 10 notée à l'accueil",
  "quelle probabilité réelle sur 100", // contenu réel de la carte (déjà présent, phase 2)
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
