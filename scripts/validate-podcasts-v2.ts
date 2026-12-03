/**
 * Validation des scripts podcasts v2 — clés, longueurs, phrases interdites.
 * bun scripts/validate-podcasts-v2.ts
 */
import fs from "fs";
import path from "path";

const SRC = "/home/z/my-project/data-source";
const V2 = "/home/z/my-project/data-source-v2";

type Ep = { code: string; num: string; title: string; meta?: string; script: string; order: number };

const shows = JSON.parse(fs.readFileSync(path.join(SRC, "podcasts.json"), "utf8"));

const FILES: Record<string, string> = {
  "comptabilite-podcast": "podcast-comptabilite.ts",
  "qalb-salim-podcast": "podcast-qalb-salim.ts",
  "madarij-podcast": "podcast-madarij.ts",
  "alchimie-podcast": "podcast-alchimie-cd.ts",
};

const RANGE: Record<string, [number, number]> = {
  "comptabilite-podcast": [1800, 4400],
  "qalb-salim-podcast": [1800, 4600],
  "madarij-podcast": [2800, 4700],
  "alchimie-podcast": [3200, 4400],
};

const FORBIDDEN = [
  "Plongeons",
  "il est important de",
  "Il est important de",
  "En conclusion",
  "en conclusion",
  "il convient de",
  "Il convient de",
  "Premièrement,",
  "Deuxièmement,",
  "nous allons explorer",
  "Nous allons explorer",
  "cet article",
  "dans cet épisode, nous",
];

function stripBacktickNoise(s: string): string {
  return s;
}

async function main() {
  let totalFail = 0;
  for (const [slug, file] of Object.entries(FILES)) {
    const modPath = path.join(V2, file);
    if (!fs.existsSync(modPath)) {
      console.log(`❌ ${slug}: fichier manquant ${file}`);
      totalFail++;
      continue;
    }
    const mod = await import(modPath);
    const SCRIPTS: Record<string, string> = mod.SCRIPTS;
    const eps: Ep[] = shows.episodes[slug];
    const lens: number[] = [];
    const problems: string[] = [];

    for (const e of eps) {
      const key = String(e.order);
      const sc = SCRIPTS[key];
      if (!sc) { problems.push(`ordre ${key} (${e.code}) manquant`); continue; }
      const len = sc.length;
      lens.push(len);
      const [min, max] = RANGE[slug];
      if (len < min) problems.push(`${e.code} (ordre ${key}) trop court: ${len}`);
      if (len > max) problems.push(`${e.code} (ordre ${key}) trop long: ${len}`);
      for (const f of FORBIDDEN) {
        if (sc.includes(f)) problems.push(`${e.code}: phrase interdite "${f}"`);
      }
      if (sc.includes("`") || sc.includes("${")) problems.push(`${e.code}: backtick ou ${"$"}{ dans le texte`);
      const emoji = sc.match(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu);
      if (emoji) problems.push(`${e.code}: emoji détectée ${emoji[0]}`);
    }

    const missingKeys = eps.filter((e) => SCRIPTS[String(e.order)] === undefined).length;
    const extraKeys = Object.keys(SCRIPTS).filter((k) => !eps.some((e) => String(e.order) === k));

    if (problems.length === 0 && extraKeys.length === 0) {
      console.log(`✅ ${slug}: ${lens.length} épisodes, min=${Math.min(...lens)} avg=${Math.round(lens.reduce((a, b) => a + b, 0) / lens.length)} max=${Math.max(...lens)}`);
    } else {
      totalFail++;
      console.log(`❌ ${slug}: ${problems.length} problème(s)`);
      for (const p of problems.slice(0, 40)) console.log("   -", p);
      if (extraKeys.length) console.log("   clés en trop:", extraKeys.join(","));
    }
  }
  console.log(totalFail === 0 ? "\nTOUT CONFORME" : `\n${totalFail} show(s) non conforme(s)`);
  process.exit(totalFail === 0 ? 0 : 1);
}
main();
