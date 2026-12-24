// Covers podcasts v4 — « peinture premium semi-réaliste » : profondeur atmosphérique,
// lumière volumétrique, matière picturale — identité nuit/or/crème conservée.
// 2 candidats par cover → sélection visuelle du meilleur → recompose des titres.
// Usage : node scripts/gen-covers-v4.mjs [cle...]   (sans arg = les 8)
import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';

const OUT = '/home/z/my-project/repos/bibliotheque-therapeutique/.ai-covers';
const LOG = `${OUT}/gen4.log`;
fs.mkdirSync(OUT, { recursive: true });
const log = (m) => { const line = `[${new Date().toISOString().slice(11, 19)}] ${m}`; console.log(line); fs.appendFileSync(LOG, line + '\n'); };

const BASE = 'Premium painterly digital illustration of museum-quality craftsmanship, cinematic realism with deep atmospheric perspective, rich volumetric moonlight and soft god-rays, luminous mist, subtle oil-painting texture and fine brushwork detail, dramatic chiaroscuro depth, strict elegant palette: deep midnight navy (#0a0f1c), warm antique gold (#c9a227), soft cream (#f2e8cf), refined ornamental arabesque details woven subtly into the scene, boutique book-cover artwork, one glowing focal point, luminous night atmosphere, absolutely no people, no silhouettes, no faces, no hands, no body parts, no anthropomorphic objects, plain featureless sun and moon, only objects architecture and nature, no text, no letters, no words, no calligraphy, no glyphs or characters of any script, plain pages plain banners plain surfaces, no watermark, no border';

const JOBS = {
  'madarij-podcast': 'a majestic marble stairway of seven ascending steps climbing through an ornate archway toward a radiant crescent moon, each step catching a higher degree of golden light, fine arabesque carvings on the arch, deep night sky dense with stars',
  'qalb-salim-podcast': 'a majestic golden geometric heart with fine arabesque filigree, one luminous crack across it being healed with flowing molten gold, radiant light bursting gently from the repaired seam, deep navy background with soft golden mist',
  'comptabilite-podcast': 'an elegant antique brass balance scale resting on a stack of three closed leather registers with plain spines, the scale pans holding a small glowing star and a folded plain paper, warm candle glow over a dark wooden desk, fine stars through a lattice window',
  'alchimie-podcast': 'an ornate oval gold mirror reflecting a luminous crescent moon, flanked by three tall apothecary bottles glowing softly from within like captured starlight, delicate silver dust particles drifting in a beam of moonlight, dark alchemist study with arabesque shelves',
  'le-port-interieur-podcast': 'a steadfast stone lighthouse on a curved pier of a calm harbor, its warm golden beam sweeping over still water, one small sailboat resting peacefully at anchor inside the harbor while distant dark storm clouds remain far beyond the breakwater, deep serenity',
  'route-des-etapes-podcast': 'a winding golden path crossing rolling dark hills toward a radiant dawn horizon, twelve small glowing milestone stones marking the way one by one, fine mist in the hollows, thin stars fading in the upper sky',
  'journal-de-bord-podcast': 'an open leather journal with plain blank cream pages and a golden quill resting on it, three moon phases — waxing crescent, half, full — aligned in a graceful arc above the desk, warm brass lamp glow, quiet midnight study',
  'cap-long-podcast': 'a grand brass ship rudder and compass rose mounted as one emblem, glowing softly over a calm open sea at night, a long golden horizon line stretching far ahead, dense fine stars above, sense of steady direction and enduring voyage',
};

const KEYS = process.argv.length > 2 ? Object.keys(JOBS).filter(k => process.argv.slice(2).includes(k)) : Object.keys(JOBS);

async function gen(key, cand, tries = 4) {
  const out = `${OUT}/${key}-c${cand}.png`;
  for (let t = 1; t <= tries; t++) {
    try {
      const zai = await ZAI.create();
      const r = await zai.images.generations.create({ prompt: `${BASE}. Scene: ${JOBS[key]}`, size: '1024x1024' });
      const b = Buffer.from(r.data[0].base64, 'base64');
      if (b.length < 50000) throw new Error(`trop petit: ${b.length}`);
      fs.writeFileSync(out, b);
      log(`${key}-c${cand}: OK essai ${t} (${Math.round(b.length / 1024)} Ko)`);
      return true;
    } catch (e) {
      log(`${key}-c${cand}: essai ${t} — ${String(e).slice(0, 70)}`);
      await new Promise(res => setTimeout(res, 3000 * t));
    }
  }
  return false;
}

let ok = 0; const fail = [];
for (const k of KEYS) for (const c of [1, 2]) {
  if (fs.existsSync(`${OUT}/${k}-c${c}.png`)) { log(`${k}-c${c}: déjà présent, sauté`); continue; }
  if (await gen(k, c)) ok++; else fail.push(`${k}-c${c}`);
}
log(`\nGénéré: ${ok}/${KEYS.length * 2}`);
if (fail.length) log('ÉCHECS: ' + fail.join(', '));
process.exit(fail.length ? 1 : 0);
