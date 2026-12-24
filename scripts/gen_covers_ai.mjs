// Génère les 18 fonds de pochettes en AI (10 formations + 8 thérapies).
// Style album verrouillé : illustration vectorielle plate, nuit profonde, lumière dorée,
// UN focal point, motifs discrets, AUCUN texte (le titre sera composé en SVG par-dessus).
import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';

const OUT = '/home/z/my-project/repos/bibliotheque-therapeutique/.ai-covers';
fs.mkdirSync(OUT, { recursive: true });

const BASE = 'Elegant flat vector illustration, album cover background, deep midnight navy blue (#0a0f1c) dominant, warm golden light (#c9a227) accents, serene spiritual atmosphere, minimalist composition with ONE strong focal point, subtle geometric ornamental patterns, soft glow, premium quality, clean shapes, no text, no letters, no words, no watermark';

const JOBS = [
  // ─── 10 formations ───
  ['f1', 'An open Quran on a carved wooden rehal stand, a soft radiant light rising above the pages, deep night sky with few stars, serene mosque arch silhouette far behind'],
  ['f2', 'A modern professional desk at night, closed laptop, a small open book and a fountain pen, golden dawn light through a window, ordered and calm'],
  ['f3', 'A vast starry night sky over calm desert dunes, a single luminous path of stars leading to the horizon, a tiny contemplative human silhouette'],
  ['f4', 'A quiet city balcony at night overlooking distant skyline, a small telescope, an open journal with pen, gentle starlight and warm lamp glow'],
  ['f5', 'Parent hands holding a glowing golden lantern above a sleeping child bed, crescent moon at the window, warm protective home interior'],
  ['f6', 'Family silhouettes stargazing on a meadow hill, glowing fireflies around, a large protective tree, night sky full of stars'],
  ['f7', 'A child reading a softly glowing book under a blanket tent, crescent moon visible through a window, golden sparks floating in the air'],
  ['f8', 'A child reading a softly glowing book under a blanket tent, shooting stars through the window, warm golden sparks floating'],
  ['f9', 'A joyful young child launching a paper plane toward a luminous crescent moon, playful stars, sense of wonder'],
  ['f10', 'A happy child flying a kite among stars at night, midnight blue palette with golden kite tail, dreamlike and bright'],
  // ─── 8 thérapies ───
  ['t-anxiete-musulman', 'A small boat with a single glowing lantern on a calm night sea, gentle waves, crescent moon, distant mosque silhouette on the shore'],
  ['t-anxiete-universel', 'A small boat with a single glowing lantern on a calm night sea, gentle waves, vast open starry sky'],
  ['t-colere-musulman', 'Extinguished embers and soft smoke rising from a golden fire bowl in a peaceful night garden, a calm fountain nearby'],
  ['t-colere-universel', 'A mirror-calm mountain lake after a storm, last clouds dissolving, stars appearing over snowy peaks'],
  ['t-culpabilite-musulman', 'A luminous bridge of light over a dark river at dawn, white flowers on the far bank, minaret silhouette, hope'],
  ['t-culpabilite-universel', 'A luminous bridge of light over a dark river at dawn, a forest path opening on the far bank, first light'],
  ['t-tristesse-musulman', 'First warm light after a long night over a snowy valley, a single glowing window, minaret silhouette far away'],
  ['t-tristesse-universel', 'First warm light after a long night over a snowy pine valley, a single glowing cabin window, dawn breaking'],
];

async function gen(key, prompt, tries = 3) {
  const out = `${OUT}/${key}.png`;
  if (fs.existsSync(out) && fs.statSync(out).size > 100000) { console.log(`${key}: déjà présent, sauté`); return true; }
  for (let t = 1; t <= tries; t++) {
    try {
      const zai = await ZAI.create();
      const r = await zai.images.generations.create({ prompt: `${BASE}, ${prompt}`, size: '1024x1024' });
      const b = Buffer.from(r.data[0].base64, 'base64');
      if (b.length < 100000) throw new Error(`taille ${b.length}`);
      fs.writeFileSync(out, b);
      console.log(`${key}: OK (${Math.round(b.length / 1024)} Ko)`);
      return true;
    } catch (e) {
      console.log(`${key}: essai ${t} échoué — ${String(e).slice(0, 90)}`);
      await new Promise(res => setTimeout(res, 2500));
    }
  }
  return false;
}

const only = process.argv[2] ? JOBS.filter(([k]) => k === process.argv[2]) : JOBS;
let ok = 0, fail = [];
for (const [k, p] of only) {
  if (await gen(k, p)) ok++; else fail.push(k);
}
console.log(`\nGénéré: ${ok}/${only.length}`);
if (fail.length) console.log('ÉCHECS:', fail.join(', '));
process.exit(fail.length ? 1 : 0);
