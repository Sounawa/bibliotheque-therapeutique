/**
 * Task 3-P1 — Fix supports protocole J (Burnout — Rallumer la Flamme).
 * Fix : phase 0 — la feuille en deux colonnes (vide/remplit) donne les intitulés
 * mais aucun exemple rempli ; ajout de 2-3 exemples concrets à ajuster pour que
 * la feuille tienne sans autre document.
 * Idempotent. Recalcule search (concat before.search + nouveau).
 */
import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();

const PROTO_ID = "J";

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
    find: `Deux colonnes, huit minutes d'honnêteté. »`,
    replace: `Deux colonnes, huit minutes d'honnêteté. Si la main bloque, partez d'exemples à ajuster : à gauche “la réunion du lundi matin, les messages professionnels après 21 h, la course de 7 h 30” ; à droite “le café avec un ami, dix minutes de lecture le soir, marcher après le dîner”. »`,
    desc: "phase 0 — exemples remplis pour la feuille en deux colonnes (vide / remplit)",
  },
];

const SIGNATURES = [
  "Si la main bloque, partez d'exemples à ajuster",
  "la réunion du lundi matin",
  "le café avec un ami",
  "heure de fin de journée, jours sans consultation des messages professionnels, téléphone hors de la chambre", // règles d'arrêt (déjà présent, phase 2)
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
