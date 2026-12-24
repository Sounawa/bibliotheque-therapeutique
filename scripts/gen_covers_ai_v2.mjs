// Régénère les 18 fonds de pochettes en AI — niveau pochette d'album professionnelle.
// Style : peinture numérique riche, lumière volumétrique dorée sur nuit profonde,
// profondeur atmosphérique, UN focal point lumineux. AUCUN texte (titre composé en SVG).
// Overwrite systématique : node gen_covers_ai_v2.mjs [cle1 cle2 ...]  (sans arg = les 18)
import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';

const OUT = '/home/z/my-project/repos/bibliotheque-therapeutique/.ai-covers';
const LOG = `${OUT}/gen.log`;
fs.mkdirSync(OUT, { recursive: true });
const log = (m) => { const line = `[${new Date().toISOString().slice(11, 19)}] ${m}`; console.log(line); fs.appendFileSync(LOG, line + '\n'); };

const BASE = 'Breathtaking album cover artwork, masterful digital painting, richly detailed, atmospheric depth and haze, cinematic volumetric golden light glowing against a deep midnight navy night sky (#0a0f1c), warm gold (#c9a227) luminous accents, elegant spiritual serene mood, fine art quality, subtle intricate ornamental details, dramatic yet peaceful composition with ONE luminous focal point, soft glow and gentle gradients, no text, no letters, no words, no watermark, no border';

const JOBS = [
  // ─── 10 formations ───
  ['f1', 'A magnificent ancient illuminated book with gilded ornate pages resting open on a carved wooden rehal stand, luminous golden light rays rising softly from the glowing pages into a starry night sky, distant elegant crescent arches silhouettes, floating golden dust particles, deep shadows with warm rim light, sacred and serene'],
  ['f2', 'A refined modern desk by a tall arched window at dawn, closed sleek laptop beside a small open book with a golden pen, first golden sunlight streaming through the window glass onto the desk, calm ordered workspace, city silhouette far away in blue mist, warm and cool light contrast'],
  ['f3', 'A vast breathtaking starry night sky with a luminous milky way over endless calm desert dunes, a glowing trail of stars leading to the horizon, a tiny lone contemplative figure silhouetted on a dune ridge, profound silence and vastness, deep blues with golden starlight'],
  ['f4', 'A quiet city balcony at night high above a distant glowing skyline, a brass telescope pointing at brilliant stars, an open journal with a fountain pen on a small table beside a warm lamp, gentle wind, cinematic depth of field, navy sky with golden city lights below'],
  ['f5', 'Tender parent hands cradling a glowing golden lantern above a peacefully sleeping child in a warm bedroom, crescent moon visible through the window curtains, soft protective warm glow filling the room, floating light particles, intimate and sacred atmosphere'],
  ['f6', 'A family silhouettes stargazing together on a meadow hilltop under a breathtaking starry sky, a large majestic protective tree with golden fireflies dancing around its crown, warm togetherness, rolling hills in blue mist, magical serene night'],
  ['f7', 'A child reading a wondrous glowing book inside a cozy blanket tent by the window, golden sparks and tiny stars floating up from the pages, crescent moon and stars outside the window, warm amber light against deep blue night, magical childhood wonder'],
  ['f8', 'A child reading a softly glowing book under a blanket tent at night, brilliant shooting stars streaking across the deep blue sky outside, golden dust motes drifting in the warm lamplight, dreamlike cozy magical atmosphere'],
  ['f9', 'A joyful child launching a glowing paper airplane toward a large luminous crescent moon among sparkling stars, sense of flight and wonder, gentle clouds catching moonlight, deep midnight blues with brilliant golden highlights, dreamlike and uplifting'],
  ['f10', 'A delighted child flying a luminous golden kite that dances among the stars at night, the kite tail trailing stardust ribbons, rolling moonlit meadow below, joyful dreamlike wonder, rich midnight blue palette with radiant gold'],
  // ─── 8 thérapies ───
  ['t-anxiete-musulman', 'A small wooden boat carrying a single glowing lantern gliding on a perfectly calm night sea like liquid glass, gentle luminous ripples, crescent moon and a distant serene mosque silhouette on the shore, profound peace and stillness, deep navy water reflecting golden light'],
  ['t-anxiete-universel', 'A small wooden boat with one warm glowing lantern drifting on a mirror-calm infinite night sea, gentle luminous ripples, vast open starry sky above and reflected below, absolute serenity and vastness, deep blues and soft gold'],
  ['t-colere-musulman', 'Embers softly extinguishing with delicate wisps of smoke rising from a golden fire bowl in a peaceful night garden, a calm stone fountain and still water nearby, night jasmine flowers, cool night air settling the last warmth, transition from fire to peace'],
  ['t-colere-universel', 'A mirror-calm mountain lake just after a storm, last storm clouds dissolving at the horizon while brilliant stars appear over snowy peaks, the lake perfectly reflecting the clearing sky, air washed clean, profound calm after turbulence'],
  ['t-culpabilite-musulman', 'A luminous bridge of golden light crossing a dark flowing river at first dawn, white wildflowers blooming on the far bank, a graceful minaret silhouette against the brightening sky, forgiveness and hope, transition from dark to light'],
  ['t-culpabilite-universel', 'A luminous golden bridge of light over a dark river at dawn, a gentle forest path opening onto the far bank bathed in first warm light, mist rising, renewal and self-compassion, deep blues melting into golden dawn'],
  ['t-tristesse-musulman', 'The first warm light of dawn after the longest night spreading over a snow-covered valley, a single window glowing with warm golden light in a quiet house, distant minaret silhouette, gentle snowfall ending, tender hope emerging from sorrow'],
  ['t-tristesse-universel', 'First warm dawn light breaking over a snowy pine valley after the longest night, one cozy cabin window glowing gold through the blue morning mist, soft last snowflakes, quiet hope and gentle comfort, deep blue warming into gold'],
];

async function gen(key, prompt, tries = 4) {
  const out = `${OUT}/${key}.png`;
  for (let t = 1; t <= tries; t++) {
    try {
      const zai = await ZAI.create();
      const r = await zai.images.generations.create({ prompt: `${BASE}. Scene: ${prompt}`, size: '1024x1024' });
      const b = Buffer.from(r.data[0].base64, 'base64');
      if (b.length < 60000) throw new Error(`trop petit: ${b.length}`);
      fs.renameSync(out, `${out}.bak`);
      fs.writeFileSync(out, b);
      log(`${key}: OK essai ${t} (${Math.round(b.length / 1024)} Ko)`);
      return true;
    } catch (e) {
      log(`${key}: essai ${t} échoué — ${String(e).slice(0, 100)}`);
      await new Promise(res => setTimeout(res, 3000 * t));
    }
  }
  return false;
}

const only = process.argv.slice(2);
const list = only.length ? JOBS.filter(([k]) => only.includes(k)) : JOBS;
let ok = 0; const fail = [];
for (const [k, p] of list) {
  if (await gen(k, p)) ok++; else fail.push(k);
}
log(`\nGénéré: ${ok}/${list.length}`);
if (fail.length) log('ÉCHECS: ' + fail.join(', '));
process.exit(fail.length ? 1 : 0);
