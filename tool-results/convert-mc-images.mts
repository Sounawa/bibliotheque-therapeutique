/**
 * Mission images — les 54 fichiers .png de public/images/mc/ sont en réalité des JPEG.
 * Conversion en VRAIS PNG (decode JPEG → encode PNG) en gardant le même nom de fichier,
 * pour qu'aucune référence de code ne change.
 * Usage : bunx tsx tool-results/convert-mc-images.mts (depuis la racine du projet)
 */
import sharp from "sharp";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DIR = "public/images/mc";

async function main() {
  const files = readdirSync(DIR).filter((f) => f.toLowerCase().endsWith(".png")).sort();
  console.log(`Fichiers à convertir : ${files.length}`);
  const failures: string[] = [];
  let ok = 0;

  for (const f of files) {
    const p = join(DIR, f);
    try {
      const buf = readFileSync(p);
      const png = await sharp(buf).png({ compressionLevel: 9 }).toBuffer();
      writeFileSync(p, png);
      ok++;
      if (ok % 10 === 0 || ok === files.length) console.log(`  … ${ok}/${files.length} convertis`);
    } catch (e) {
      failures.push(f);
      console.error(`  FAIL ${f}: ${(e as Error).message}`);
    }
  }

  console.log(`\nConvertis : ${ok}/${files.length} — échecs : ${failures.length}${failures.length ? " → " + failures.join(", ") : ""}`);
  if (failures.length) process.exit(2);
}

main();
