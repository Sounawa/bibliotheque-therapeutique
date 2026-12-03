/** Validation globale des livrables v2. bun scripts/validate-all-v2.ts */
import fs from "fs";
import path from "path";

const SRC = "/home/z/my-project/data-source";
const V2 = "/home/z/my-project/data-source-v2";
const shows = JSON.parse(fs.readFileSync(path.join(SRC, "podcasts.json"), "utf8"));

const POD_FILES: Record<string, string[]> = {
  "comptabilite-podcast": ["podcast-comptabilite.ts"],
  "qalb-salim-podcast": ["podcast-qalb-salim.ts"],
  "madarij-podcast": ["podcast-madarij.ts"],
  "alchimie-podcast": ["podcast-alchimie-a.ts", "podcast-alchimie-cd.ts"],
};

async function main() {
  let fails = 0;
  for (const [slug, files] of Object.entries(POD_FILES)) {
    const SCRIPTS: Record<string, string> = {};
    for (const f of files) {
      const mod = await import(path.join(V2, f));
      Object.assign(SCRIPTS, mod.SCRIPTS);
    }
    const eps = shows.episodes[slug];
    const lens: number[] = [];
    const problems: string[] = [];
    for (const e of eps) {
      const sc = SCRIPTS[String(e.order)];
      if (!sc) { problems.push(`ordre ${e.order} (${e.code}) manquant`); continue; }
      lens.push(sc.length);
      for (const f of ["Plongeons", "il est important de", "En conclusion"]) if (sc.includes(f)) problems.push(`${e.code}: "${f}"`);
      if (sc.includes("${")) problems.push(`${e.code}: interpolation`);
    }
    if (problems.length) { fails++; console.log(`❌ ${slug}: ${problems.slice(0,8).join(' · ')}`); }
    else console.log(`✅ ${slug}: ${lens.length} ép., min=${Math.min(...lens)} avg=${Math.round(lens.reduce((a,b)=>a+b,0)/lens.length)} max=${Math.max(...lens)}`);
  }
  console.log(fails === 0 ? "PODCASTS V2 OK" : `${fails} SHOWS EN ÉCHEC`);
}
main();
