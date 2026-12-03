/**
 * Merge des livrables v2 dans les data-source JSON, puis régénération des sources TS.
 * - podcasts.json      : scripts remplacés (clé = order), retitres Alchimie C/D, corrections typos
 * - episodes.json      : html remplacés (formation-2..10)
 * - maladies.json      : description/remede approfondis
 * - livres.json        : statuts éditoriaux + résumés réécrits
 * - seances.json       : html séance accompagnée praticien
 * - prisma/seed-f1.ts  : régénéré avec le contenu v2
 * - scripts/seed-protocoles.ts : overlay des déroulés v2 (patch séparé)
 * bun scripts/merge-v2.ts
 */
import fs from "fs";
import path from "path";

const SRC = "/home/z/my-project/data-source";
const V2 = "/home/z/my-project/data-source-v2";

const POD_FILES: Record<string, string[]> = {
  "comptabilite-podcast": ["podcast-comptabilite.ts"],
  "qalb-salim-podcast": ["podcast-qalb-salim.ts"],
  "madarij-podcast": ["podcast-madarij.ts"],
  "alchimie-podcast": ["podcast-alchimie-a.ts", "podcast-alchimie-cd.ts"],
};

/** Nouveaux titres + metas pour la série C/D d'Alchimie (ordre 21-38), contenu REGISTRE 2/3 */
const ALCHIMIE_CD_TITLES: Record<number, { title: string; meta: string }> = {
  21: { title: "LA MÉTÉO DU CŒUR : PRENDRE LE RELEVÉ", meta: "13:28" },
  22: { title: "LA TRISTESSE DÉGUISE EN FATIGUE", meta: "12:86" },
  23: { title: "LA COLÈRE QUI SORT PAR LES OBJETS", meta: "3:134" },
  24: { title: "LA PEUR DU DIMANCHE SOIR", meta: "9:40" },
  25: { title: "LA HONTE DERRIÈRE L'HUMOUR", meta: "7:23" },
  26: { title: "L'ENVIE : LA CARTOGRAPHE DE TES MANQUES", meta: "4:32" },
  27: { title: "LA JOIE CACHÉE", meta: "10:58" },
  28: { title: "LA BRUME : QUAND RIEN NE SE SENT", meta: "93:3" },
  29: { title: "L'INQUIÉTUDE QUI PORTE UN PRÉNOM", meta: "28:7" },
  30: { title: "LA CRUE : QUAND TOUT ARRIVE EN MÊME TEMPS", meta: "2:286" },
  31: { title: "L'INVENTAIRE DES DETTES INVISIBLES", meta: "59:18" },
  32: { title: "LA DEMANDE PROPRE : TROIS PHRASES", meta: "al-Bukhârî" },
  33: { title: "LA RÉPARATION DÉPLACÉE", meta: "39:53" },
  34: { title: "LES PAROLES JAMAIS DITES", meta: "17:24" },
  35: { title: "CE QU'ON NOUS DOIT", meta: "42:40" },
  36: { title: "PARDONNER SANS EXCUSE NI RÉCONCILIATION", meta: "24:22" },
  37: { title: "LA DETTE ENVERS SOI", meta: "91:9-10" },
  38: { title: "LA CLÔTURE : POSER LE LIVRE", meta: "59:10" },
};

async function main() {
  /* ── 1. Podcasts ─────────────────────────────────────────── */
  const podsPath = path.join(SRC, "podcasts.json");
  const pods = JSON.parse(fs.readFileSync(podsPath, "utf8"));
  let podCount = 0;
  for (const [slug, files] of Object.entries(POD_FILES)) {
    const SCRIPTS: Record<string, string> = {};
    for (const f of files) Object.assign(SCRIPTS, (await import(path.join(V2, f))).SCRIPTS);
    for (const e of pods.episodes[slug]) {
      const sc = SCRIPTS[String(e.order)];
      if (!sc) throw new Error(`script manquant: ${slug} order ${e.order}`);
      e.script = sc;
      podCount++;
    }
  }
  // Retitres Alchimie C/D + typos
  for (const e of pods.episodes["alchimie-podcast"]) {
    const t = ALCHIMIE_CD_TITLES[e.order];
    if (t) { e.title = t.title; e.meta = t.meta; }
  }
  for (const e of pods.episodes["comptabilite-podcast"]) {
    if (e.title === "L'INSPECTION DES CODES : LES DEUXIÈMES REGARDs DU VENDREDI")
      e.title = "L'INSPECTION DES CODES : LES DEUXIÈMES REGARDS DU VENDREDI";
  }
  for (const e of pods.episodes["qalb-salim-podcast"]) {
    if (typeof e.meta === "string" && e.meta.includes("uḥāsabah"))
      e.meta = e.meta.replace("uḥāsabah", "muḥāsabah");
  }
  fs.writeFileSync(podsPath, JSON.stringify(pods, null, 2), "utf8");
  console.log(`podcasts.json: ${podCount} scripts remplacés`);

  /* ── 2. Formations (formation-2..10) — structure { code: { N1: { titre, eps: [[title, html]] } } } ── */
  const epPath = path.join(SRC, "episodes.json");
  const eps = JSON.parse(fs.readFileSync(epPath, "utf8"));
  const FORM_FILES = ["formations-f1f2.ts", "formations-f3f4.ts", "formations-f5f6.ts", "formations-f6.ts", "formations-f7f10.ts"];
  const EPISODES_V2: Record<string, string> = {};
  for (const f of FORM_FILES) Object.assign(EPISODES_V2, (await import(path.join(V2, f))).EPISODES);
  let epCount = 0;
  const missing: string[] = [];
  for (const [code, levels] of Object.entries(eps)) {
    for (const [lvl, lvlData] of Object.entries<any>(levels)) {
      const epsArr = lvlData.eps ?? [];
      for (let k = 0; k < epsArr.length; k++) {
        const key = `${code}/${lvl}/${k + 1}`;
        const html = EPISODES_V2[key];
        if (html) { epsArr[k][1] = html; epCount++; }
        else missing.push(key);
      }
    }
  }
  fs.writeFileSync(epPath, JSON.stringify(eps, null, 2), "utf8");
  console.log(`episodes.json: ${epCount} html remplacés, ${missing.length} non couverts`);
  if (missing.length) console.log("  non couverts:", missing.slice(0, 12).join(" · "));

  /* ── 3. Maladies ─────────────────────────────────────────── */
  const malPath = path.join(SRC, "maladies.json");
  const mal = JSON.parse(fs.readFileSync(malPath, "utf8"));
  const MAL_V2 = (await import(path.join(V2, "maladies.ts"))).MALADIES;
  const malByNum = Object.fromEntries(MAL_V2.map((m: any) => [m.num, m]));
  let malCount = 0;
  for (const m of mal) {
    const v = malByNum[m.num];
    if (v) { m.description = v.description; m.remede = v.remede; malCount++; }
  }
  fs.writeFileSync(malPath, JSON.stringify(mal, null, 2), "utf8");
  console.log(`maladies.json: ${malCount}/27 fiches approfondies`);

  /* ── 4. Livres ───────────────────────────────────────────── */
  const livPath = path.join(SRC, "livres.json");
  const liv = JSON.parse(fs.readFileSync(livPath, "utf8"));
  const LIV_V2 = (await import(path.join(V2, "livres.ts"))).LIVRES;
  const livById = Object.fromEntries(LIV_V2.map((l: any) => [l.id, l]));
  let livCount = 0;
  for (const l of liv.livres) {
    const v = livById[l.id];
    if (v) { l.statut = v.statut; l.resume = v.resume; livCount++; }
  }
  fs.writeFileSync(livPath, JSON.stringify(liv, null, 2), "utf8");
  console.log(`livres.json: ${livCount}/26 fiches réécrites`);

  /* ── 5. Séances ──────────────────────────────────────────── */
  const seaPath = path.join(SRC, "seances.json");
  const sea = JSON.parse(fs.readFileSync(seaPath, "utf8"));
  const SEA_V2 = (await import(path.join(V2, "seances.ts"))).SEANCES;
  const seaByNum = Object.fromEntries(SEA_V2.map((s: any) => [s.num, s]));
  let seaCount = 0;
  for (const s of sea) {
    const v = seaByNum[s.num];
    if (v) { s.html = v.html; seaCount++; }
  }
  fs.writeFileSync(seaPath, JSON.stringify(sea, null, 2), "utf8");
  console.log(`seances.json: ${seaCount}/12 html remplacés`);

  /* ── 6. seed-f1.ts régénéré ──────────────────────────────── */
  const oldF1 = fs.readFileSync("/home/z/my-project/prisma/seed-f1.ts", "utf8");
  const titles: Record<string, string[]> = {};
  for (const level of ["N1", "N2", "N3"]) {
    const re = new RegExp(`const ${level}: Ep\\[\\] = \\[([\\s\\S]*?)\\n\\];`);
    const match = oldF1.match(re);
    if (!match) throw new Error(`niveau ${level} introuvable dans seed-f1.ts`);
    const found: string[] = [];
    const epRe = /num:\s*(\d+),\s*\n\s*title:\s*"([^"]+)"/g;
    let m2: RegExpExecArray | null;
    while ((m2 = epRe.exec(match[1])) !== null) found[Number(m2[1]) - 1] = m2[2];
    titles[level] = found;
  }
  const f1Arr = ["N1", "N2", "N3"].flatMap((level) =>
    titles[level].map((title, i) => {
      const num = i + 1;
      const html = EPISODES_V2[`formation-1-musulman/${level}/${num}`];
      if (!html) throw new Error(`F1 v2 manquant: N${level}/${num}`);
      return { level, num, title, html };
    })
  );
  const newF1 = `/**
 * Seed des 24 épisodes de la formation F1 · Méditer le Coran — Musulmans.
 * Contenu v2 (réécriture éditoriale) importé de data-source-v2/formations-f1f2.ts.
 * Idempotent : upsert par (formationCode, level, num).
 */
import { PrismaClient } from "@prisma/client";
import { EPISODES as F12 } from "../data-source-v2/formations-f1f2";

const db = new PrismaClient();

const norm = (s: string) =>
  s
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x27;|&#39;|&quot;|&amp;/g, " ")
    .toLowerCase()
    .replace(/['’"]/g, " ")
    .replace(/[^a-zà-öø-ÿ0-9]+/g, " ")
    .replace(/\\s+/g, " ")
    .trim();

interface Ep {
  level: string;
  num: number;
  title: string;
  html: string;
}

const EPISODES: Ep[] = [
${f1Arr
  .map((e) => `  { level: "${e.level}", num: ${e.num}, title: ${JSON.stringify(e.title)}, html: F12["formation-1-musulman/${e.level}/${e.num}"] },`)
  .join("\n")}
];

async function main() {
  console.log("Seed F1 — 24 épisodes v2…");
  for (const e of EPISODES) {
    const existing = await db.formationEpisode.findFirst({
      where: { formationCode: "formation-1-musulman", level: e.level, num: e.num },
    });
    const data = {
      formationCode: "formation-1-musulman",
      level: e.level,
      num: e.num,
      title: e.title,
      html: e.html,
      search: norm(\`\${e.title} \${e.html}\`),
    };
    if (existing) {
      await db.formationEpisode.update({ where: { id: existing.id }, data });
    } else {
      await db.formationEpisode.create({ data });
    }
  }
  console.log("F1 terminé.");
}

main().finally(() => process.exit(0));
`;
  fs.writeFileSync("/home/z/my-project/prisma/seed-f1.ts", newF1, "utf8");
  console.log("prisma/seed-f1.ts régénéré avec contenu v2");

  console.log("\nMERGE TERMINÉ — lancer: bun scripts/seed.ts && bun prisma/seed-f1.ts");
}
main();
