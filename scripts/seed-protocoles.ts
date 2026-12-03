/**
 * Seed des protocoles — 48 protocoles (A-U musulman · V-AG universel ·
 * AH-AK pratiques · AD1-AD6 ados · EN1-EN6 enfants), tous avec déroulé complet.
 * Source de vérité : scripts/protocoles-data/*.ts
 *
 * Standalone :  bun scripts/seed-protocoles.ts
 * Appelé aussi par scripts/seed.ts (reseed complet).
 */
import { PrismaClient } from "@prisma/client";
import { PROTOCOLE_A, ProtocoleDef } from "./protocoles-data/types";
import { PROTOCOLES_P1 } from "./protocoles-data/protocoles-p1";
import { PROTOCOLES_P2 } from "./protocoles-data/protocoles-p2";
import { PROTOCOLES_P3 } from "./protocoles-data/protocoles-p3";
import { PROTOCOLES_P4 } from "./protocoles-data/protocoles-p4";
import { PROTOCOLES_P5 } from "./protocoles-data/protocoles-p5";
import { PROTOCOLES_P6 } from "./protocoles-data/protocoles-p6";

/* Déroulés v2 (réécriture « script praticien ») — source de vérité pour le corps des phases */
import { DEROULES as DEROULES_AU } from "../data-source-v2/protocoles-a-u";
import { DEROULES as DEROULES_VEN } from "../data-source-v2/protocoles-v-en";

export const ALL_PROTOCOLES: ProtocoleDef[] = [
  PROTOCOLE_A,
  ...PROTOCOLES_P1,
  ...PROTOCOLES_P2,
  ...PROTOCOLES_P3,
  ...PROTOCOLES_P4,
  ...PROTOCOLES_P5,
  ...PROTOCOLES_P6,
];

/* Overlay : les déroulés v2 remplacent le corps des phases (noms/durées v2 conservés) */
const DEROULES_V2: Record<string, { nom: string; duree: string; corps: string }[]> = {
  ...DEROULES_AU,
  ...DEROULES_VEN,
};
for (const p of ALL_PROTOCOLES) {
  const v = DEROULES_V2[p.id];
  if (v && Array.isArray(v) && v.length > 0) {
    p.deroule = v;
  }
}

const ORDER: Record<string, number> = Object.fromEntries(ALL_PROTOCOLES.map((p, i) => [p.id, i]));

export function protocoleSearch(p: ProtocoleDef, norm: (s: string) => string): string {
  return norm(
    [
      p.id,
      p.nom,
      p.objectif,
      p.consigne,
      p.materiel,
      p.securite,
      p.verset,
      p.famille,
      p.publicCible,
      p.trancheAge,
      p.deroule.map((ph) => `${ph.nom} ${ph.corps}`).join(" "),
    ].join(" ")
  );
}

export async function seedProtocoles(db: PrismaClient, norm: (s: string) => string) {
  await db.protocole.deleteMany();
  for (const p of ALL_PROTOCOLES) {
    await db.protocole.create({
      data: {
        id: p.id,
        nom: p.nom,
        famille: p.famille,
        verset: p.verset ?? "",
        duree: p.duree,
        consigne: p.consigne,
        objectif: p.objectif,
        materiel: p.materiel,
        securite: p.securite,
        publicCible: p.publicCible,
        trancheAge: p.trancheAge,
        paire: p.paire,
        deroule: JSON.stringify(p.deroule),
        search: protocoleSearch(p, norm),
      },
    });
  }
  console.log(`  protocoles: ${ALL_PROTOCOLES.length} (déroulés complets)`);
}

/* ── Exécution standalone ─────────────────────────────────────────── */
const isMain = process.argv[1]?.includes("seed-protocoles");
if (isMain) {
  const db = new PrismaClient();
  const norm = (s: string): string =>
    (s ?? "")
      .toLowerCase()
      .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
      .replace(/[أإآ]/g, "ا")
      .replace(/[ۀه]/g, "ه")
      .replace(/[ىي]/g, "ي")
      .replace(/<[^>]+>/g, " ")
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 8000);
  seedProtocoles(db, norm)
    .then(() => console.log("Protocoles seedés."))
    .catch((e) => {
      console.error(e);
      process.exit(1);
    })
    .finally(() => db.$disconnect());
}
