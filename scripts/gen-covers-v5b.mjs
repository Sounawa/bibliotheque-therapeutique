// Re-tirages v5 covers : journal-de-bord (pages vierges absolues) + qalb-salim (cœur géométrique ornemental).
// 2 candidats chacun, écrase les rejetés. Exécution UNIQUEMENT en flux unique (après le chaînage).
import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';

const OUT = '/home/z/my-project/repos/bibliotheque-therapeutique/.ai-v5-cov';
const BASE = 'An award-winning masterpiece of premium painterly digital illustration, museum-grade craftsmanship, ultra-refined oil brushwork with exquisite fine detail throughout, cinematic realism, deep multi-layered atmospheric perspective, masterful volumetric moonlight and golden god-rays, luminous mist with delicate gradations, dramatic chiaroscuro depth, rich yet restrained palette: deep midnight navy (#0a0f1c), warm antique gold (#c9a227), soft cream (#f2e8cf), subtle ornamental arabesque details woven naturally into architecture objects and nature, boutique book-cover artwork of exceptional elegance, balanced square composition with one luminous focal point and calm open space at the bottom, flawless rendering without artifacts or stray marks, luminous night atmosphere, absolutely no people, no silhouettes, no faces, no hands, no body parts, no anatomical organs, no biological shapes, plain featureless sun and moon without any face, only objects architecture and nature, no text, no letters, no words, no calligraphy, no glyphs or characters of any script, no handwriting, no ink lines, completely blank pages with nothing written on them, plain surfaces, no flags, no pennants, no framed pictures, no portraits, no curtains, no watermark, no border, no frame';

const JOBS = {
  'journal-de-bord-podcast': 'an open leather journal lying on a midnight study desk with completely blank empty cream pages, nothing written on them, pure empty paper, a golden quill resting beside it not touching the page, three moon phases waxing crescent half and full aligned in a graceful arc in the sky above, warm brass lamp glow, quiet night',
  'qalb-salim-podcast': 'a majestic geometric ornamental heart-shaped emblem made of polished gold with fine arabesque filigree engraved across it, a pure decorative jewelry piece like an ottoman tughra medallion, one luminous seam of flowing molten gold healing across it, radiant light glowing gently from the repaired line, deep navy background with soft golden mist, absolutely not anatomical, not biological, a stylized symmetrical ornament',
};

const log = (m) => console.log(`[${new Date().toISOString().slice(11, 19)}] ${m}`);
let fail = [];
for (const [key, scene] of Object.entries(JOBS)) {
  for (const c of ['c1', 'c2']) {
    const out = `${OUT}/${key}-${c}.png`;
    if (fs.existsSync(out) && process.argv[2] !== '--force') { log(`${key}-${c}: déjà présent`); continue; }
    let done = false;
    for (let t = 1; t <= 12 && !done; t++) {
      try {
        const zai = await ZAI.create();
        const r = await zai.images.generations.create({ prompt: `${BASE}. Scene: ${scene}`, size: '1024x1024' });
        const b = Buffer.from(r.data[0].base64, 'base64');
        if (b.length < 50000) throw new Error('trop petit');
        fs.writeFileSync(out, b); log(`${key}-${c}: OK (${Math.round(b.length / 1024)} Ko)`); done = true;
      } catch (e) { log(`${key}-${c}: essai ${t} — ${String(e).slice(0, 60)}`); await new Promise(r => setTimeout(r, Math.min(90000, 8000 * t))); }
    }
    if (!done) fail.push(`${key}-${c}`);
  }
}
console.log(fail.length ? `ÉCHECS: ${fail.join(', ')}` : 'Re-tirages OK');
process.exit(fail.length ? 1 : 0);
