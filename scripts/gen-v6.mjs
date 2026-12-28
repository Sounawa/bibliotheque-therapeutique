// v6 — corrections chirurgicales des 5 vraies faiblesses détectées à l'audit visuel du 28 déc.
// 4 images étaient enfermées dans un cadre doré (charte : aucun cadre) + 1 livre avec texte sur pages.
// 2 candidats par image, reprise sur interruption. Usage : node scripts/gen-v6.mjs
import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';

const OUT = '/home/z/my-project/repo/.ai-v6';
const LOG = `${OUT}/gen6.log`;
fs.mkdirSync(`${OUT}/a`, { recursive: true });
fs.mkdirSync(`${OUT}/b`, { recursive: true });
const log = (m) => { const line = `[${new Date().toISOString().slice(11, 19)}] ${m}`; console.log(line); fs.appendFileSync(LOG, line + '\n'); };

const ANTI = 'The scene is the real boundless world filling the entire image edge to edge: it is NOT a painting on a wall, NOT a picture hanging anywhere, NOT inside any frame, and there is no ornamental border of any kind, no enclosing wall, no surrounding window edging the whole view; water sky and landscape extend naturally beyond every edge';

const BASE_SQ = 'An award-winning masterpiece of premium painterly digital illustration, museum-grade craftsmanship, ultra-refined oil brushwork with exquisite fine detail throughout, cinematic realism, deep multi-layered atmospheric perspective, masterful volumetric moonlight and golden god-rays, luminous mist with delicate gradations, dramatic chiaroscuro depth, rich yet restrained palette: deep midnight navy (#0a0f1c), warm antique gold (#c9a227), soft cream (#f2e8cf), subtle ornamental arabesque details woven naturally into architecture objects and nature, boutique book-cover artwork of exceptional elegance, balanced square composition with one luminous focal point and calm open space at the bottom, flawless rendering without artifacts or stray marks, luminous night atmosphere, absolutely no people, no silhouettes, no faces, no hands, no body parts, no anthropomorphic faces on any object, plain featureless sun and moon without any face, only objects architecture and nature, no text, no letters, no words, no calligraphy, no glyphs or characters of any script, completely blank pages completely blank paper completely blank scrolls, plain pages plain banners plain surfaces, no flags, no pennants, no framed pictures, no portraits, no curtains, no watermark, no border, no frame';

const BASE_MC = 'An award-winning masterpiece of premium painterly digital illustration, museum-grade craftsmanship, ultra-refined oil brushwork with exquisite fine detail throughout, cinematic realism, deep multi-layered atmospheric perspective, masterful volumetric moonlight and golden god-rays, luminous mist with delicate gradations, dramatic chiaroscuro depth, rich yet restrained palette: deep midnight navy (#0a0f1c), warm antique gold (#c9a227), soft cream (#f2e8cf), subtle ornamental arabesque details woven naturally into architecture objects and nature, boutique book-cover artwork of exceptional elegance, wide landscape composition with ONE glowing focal point in the upper half and calm open space in the lower third, flawless rendering without artifacts or stray marks, luminous night atmosphere, absolutely no people, no silhouettes, no faces, no hands, no body parts, no anthropomorphic faces on any object, plain featureless sun and moon without any face, only objects architecture and nature, no text, no letters, no words, no calligraphy, no glyphs or characters of any script, plain pages plain banners plain surfaces, no flags, no pennants, no framed pictures, no portraits, no curtains, no watermark, no border, no frame';

// clé → [taille, base, scène corrigée]
const S = {
  // Album f3-n2 : la voix des textes = anneaux de lumière ; pages STRICTEMENT vierges (texte détecté en v5)
  'f3-n2': ['1024x1024', BASE_SQ, 'a closed gilded book with an elegant arabesque medallion on its plain cover, resting on a carved dark wooden lectern, soft concentric rings of golden light radiating outward from the closed book like luminous ripples filling the night chamber, delicate arcs of warm light rising gently into the air, the voice of the texts made visible as pure radiant light around the silent book'],

  // Album t-anxiete-musulman : même scène (mosquée, barque à lanternon) mais SANS cadre doré
  't-anxiete-musulman': ['1024x1024', BASE_SQ, `a serene mosque with dome and minaret under a large radiant full moon and a thin crescent beside it, a small boat with a lit lantern resting on a mirror-calm sea in the foreground, profound reassurance, ${ANTI}`],

  // Album f4-n3 : barque au large immobile, même scène mais VASTE et sans encadrement carré
  'f4-n3': ['1024x1024', BASE_SQ, `a small boat at anchor on a mirror-calm lake under a full moon, its rope steady, immense unshakeable calm, wide boundless vista with distant low shores, ${ANTI}`],

  // Album f10 : cerf-volant étoile dans un ciel immense, SANS médaillon circulaire
  'f10': ['1024x1024', BASE_SQ, `a graceful star-shaped golden kite flying high in a vast open night sky full of gentle golden stars above soft rolling hills, a thin luminous string descending toward the lower edge, joyful wonder, ${ANTI}`],

  // MC mc-jeune-trente-jours-clarte : mer et lever de soleil SANS cadre doré
  'mc-jeune-trente-jours-clarte': ['1152x864', BASE_MC, `a radiant golden sun rising over a calm boundless sea, a graceful arc of thirty faint stars fading above the horizon in the dawn clarity, serene luminous sky, ${ANTI}`],
};

const KEYS = process.argv.length > 2 ? process.argv.slice(2) : Object.keys(S);

async function gen(key, cand, tries = 12) {
  const out = `${OUT}/${cand}/${key}.png`;
  for (let t = 1; t <= tries; t++) {
    try {
      const zai = await ZAI.create();
      const [size, base, scene] = S[key];
      const r = await zai.images.generations.create({ prompt: `${base}. Scene: ${scene}`, size });
      const b = Buffer.from(r.data[0].base64, 'base64');
      if (b.length < 50000) throw new Error(`trop petit: ${b.length}`);
      fs.writeFileSync(out, b);
      log(`${key} [${cand}]: OK essai ${t} (${Math.round(b.length / 1024)} Ko)`);
      return true;
    } catch (e) {
      log(`${key} [${cand}]: essai ${t} — ${String(e).slice(0, 70)}`);
      await new Promise(res => setTimeout(res, Math.min(90000, 8000 * t)));
    }
  }
  return false;
}

let ok = 0; const fail = [];
for (const k of KEYS) for (const c of ['a', 'b']) {
  if (fs.existsSync(`${OUT}/${c}/${k}.png`)) continue;
  if (await gen(k, c)) ok++; else fail.push(`${k}/${c}`);
}
log(`\nGénéré: ${ok} | ÉCHECS: ${fail.length ? fail.join(', ') : 'aucun'}`);
process.exit(fail.length ? 1 : 0);
