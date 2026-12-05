/**
 * A7 — Recadrage 16:9 des covers masterclass.
 * Source : 1152x864 (4:3) → cible 1152x648 (16:9), crop centré avec biais léger vers le haut
 * (les visages/sujets générés sont en général dans la moitié haute de l'image).
 * Idempotent : ne traite que les images dont le ratio n'est pas déjà 16:9 (±1%).
 */
import sharp from "sharp";
import fs from "fs";
import path from "path";

const DIR = "public/images/mc";
const files = fs.readdirSync(DIR).filter((f) => f.endsWith(".png"));

let done = 0, skipped = 0;
for (const f of files) {
  const p = path.join(DIR, f);
  const meta = await sharp(p).metadata();
  const ratio = meta.width / meta.height;
  // déjà 16:9 (1.777) → skip
  if (Math.abs(ratio - 16 / 9) < 0.02) { skipped++; continue; }

  const targetH = Math.round(meta.width * 9 / 16);
  const top = Math.max(0, Math.round((meta.height - targetH) * 0.38)); // léger biais haut
  const buf = await sharp(p)
    .extract({ left: 0, top, width: meta.width, height: Math.min(targetH, meta.height) })
    .png({ compressionLevel: 9 })
    .toBuffer();
  fs.writeFileSync(p, buf);
  done++;
  console.log(`✓ ${f}: ${meta.width}x${meta.height} → ${meta.width}x${targetH}`);
}
console.log(`\nTerminé : ${done} recadrées, ${skipped} déjà 16:9.`);
