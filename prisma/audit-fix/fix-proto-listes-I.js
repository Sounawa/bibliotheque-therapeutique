/**
 * Task 3-P1 — Fix supports protocole I (Addictions — La Soif de l'Âme).
 * Fixes :
 *   1. Phase 1 — « Reprenez la carte du participant » : renvoi à un support qui
 *      n'existe pas encore à ce stade (la cartographie écrite vient en phase 2).
 *      Remplacé par « le fil du participant » pour supprimer la référence pendante.
 *   2. Phase 5 — « l'échelle d'envie de départ » : renvoi explicite au chiffre
 *      d'envie sur 10 noté à l'accueil (phase 0).
 * Idempotent. Recalcule search (concat before.search + nouveau).
 */
import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();

const PROTO_ID = "I";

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
    phase: 1,
    find: `Reprenez la carte du participant : une seule valeur cherchée, nommée.`,
    replace: `Reprenez le fil du participant : une seule valeur cherchée, nommée.`,
    desc: "phase 1 — suppression de la référence pendante « la carte du participant » (cartographie écrite seulement en phase 2)",
  },
  {
    phase: 5,
    find: `Reprenez l'échelle d'envie de départ, notez celle de fin sans commenter l'écart.`,
    replace: `Reprenez l'échelle d'envie de départ — le chiffre d'envie sur 10 noté à l'accueil —, notez celle de fin sans commenter l'écart.`,
    desc: "phase 5 — renvoi explicite au chiffre d'envie sur 10 noté à l'accueil",
  },
];

const SIGNATURES = [
  "Reprenez le fil du participant",
  "le chiffre d'envie sur 10 noté à l'accueil",
  "Notez le niveau d'envie actuel sur 10", // contenu réel de l'échelle d'envie (phase 0)
  "heure, lieu, déclencheur", // contenu réel de la feuille de cartographie (phase 2)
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
