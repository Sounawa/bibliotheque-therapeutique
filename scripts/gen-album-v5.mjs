// Album v4 + héros accueil — même direction « peinture premium semi-réaliste » que mc/podcast v4.
// 41 images : 40 pochettes album (10 formations + 22 niveaux + 8 thérapies) + hero.png accueil.
// ZÉRO personne/visage/main/texte. Scènes ancrées dans le contenu réel (noms DB).
// 2 candidats par image (a/b) → sélection visuelle ensuite.
// Reprise : relancer la même commande — les fichiers OK sont ignorés.
// Usage : node scripts/gen-album-v4.mjs [clé...]   (sans arg = tout)
import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';

const OUT = '/home/z/my-project/repos/bibliotheque-therapeutique/scripts/../.ai-v5-alb';
const LOG = `${OUT}/gen-alb.log`;
fs.mkdirSync(`${OUT}/a`, { recursive: true });
fs.mkdirSync(`${OUT}/b`, { recursive: true });
const log = (m) => { const line = `[${new Date().toISOString().slice(11, 19)}] ${m}`; console.log(line); fs.appendFileSync(LOG, line + '\n'); };

const BASE_SQ = 'An award-winning masterpiece of premium painterly digital illustration, museum-grade craftsmanship, ultra-refined oil brushwork with exquisite fine detail throughout, cinematic realism, deep multi-layered atmospheric perspective, masterful volumetric moonlight and golden god-rays, luminous mist with delicate gradations, dramatic chiaroscuro depth, rich yet restrained palette: deep midnight navy (#0a0f1c), warm antique gold (#c9a227), soft cream (#f2e8cf), subtle ornamental arabesque details woven naturally into architecture objects and nature, boutique book-cover artwork of exceptional elegance, balanced square composition with one luminous focal point and calm open space at the bottom, flawless rendering without artifacts or stray marks, luminous night atmosphere, absolutely no people, no silhouettes, no faces, no hands, no body parts, no anthropomorphic faces on any object, plain featureless sun and moon without any face, only objects architecture and nature, no text, no letters, no words, no calligraphy, no glyphs or characters of any script, plain pages plain banners plain surfaces, no flags, no pennants, no framed pictures, no portraits, no curtains, no watermark, no border, no frame';

const BASE_W = 'An award-winning masterpiece of premium painterly digital illustration, museum-grade craftsmanship, ultra-refined oil brushwork with exquisite fine detail throughout, cinematic realism, deep multi-layered atmospheric perspective, masterful volumetric moonlight and golden god-rays, luminous mist with delicate gradations, dramatic chiaroscuro depth, rich yet restrained palette: deep midnight navy (#0a0f1c), warm antique gold (#c9a227), soft cream (#f2e8cf), subtle ornamental arabesque details woven naturally into architecture objects and nature, boutique website hero artwork of exceptional elegance, wide landscape composition filling the entire frame edge to edge with calm open space in the lower third, flawless rendering without artifacts or stray marks, luminous night atmosphere, absolutely no people, no silhouettes, no faces, no hands, no body parts, no anthropomorphic faces on any object, plain featureless sun and moon without any face, only objects architecture and nature, no text, no letters, no words, no calligraphy, no glyphs or characters of any script, plain pages plain banners plain surfaces, no flags, no pennants, no framed pictures, no portraits, no curtains, no watermark, no border, no frame';

// clé → [taille, scène]
const S = {
  // ─── Héros accueil (1344x768) ───
  'hero-accueil': ['1344x768', 'a majestic nocturnal library hall with towering wooden shelves of closed plain-spined books receding into depth, golden volumetric light beams falling from high arched windows, one warm brass lantern glowing on a central reading table with a closed book, one shelf niche radiating a soft heart-shaped golden glow, thin luminous mist on the floor, stars visible through the tall window'],

  // ─── 10 formations ───
  'f1': ['1024x1024', 'an open gilded book resting on a carved wooden rehal, a radiant crescent moon glowing above it, subtle arabesque ornament on the cover edges, serene night chamber'],
  'f2': ['1024x1024', 'a refined night study desk by an arched window with dawn light: a glowing brass oil lamp, one closed book with plain spine, neatly folded papers, quiet professional devotion'],
  'f3': ['1024x1024', 'a vast desert of smooth moonlit dunes under a graceful arc of golden stars spanning the sky, a soft glow on the far horizon, immense contemplative silence'],
  'f4': ['1024x1024', 'an antique brass telescope on a grassy hilltop aimed at a large ringed planet and dense stars, low mist, cosmic wonder and clarity'],
  'f5': ['1024x1024', 'a warm cozy nursery corner at night: a small neatly made bed with navy blanket, a wooden rocking horse, toys arranged in order, a glowing lantern, crescent moon at the arched window, tenderness without any person'],
  'f6': ['1024x1024', 'a great tree beside a cozy cottage, golden stars hanging like fruit in its branches, warm lit windows, a soft path to the door, protected family home'],
  'f7': ['1024x1024', 'a glowing reading tent of navy fabric with golden trim, a radiant open book inside on a small cushion, crescent moon above, pillows arranged for a shared story'],
  'f8': ['1024x1024', 'a cozy window seat at night with an open book and a small warm lamp, shooting stars and a crescent moon outside the tall lattice window, gentle evening ritual'],
  'f9': ['1024x1024', 'a paper plane gliding gracefully through an open arched window toward a radiant crescent moon, deep starry night, childhood aspiration'],
  'f10': ['1024x1024', 'a graceful star-shaped kite flying high in a night sky full of gentle golden stars above soft rolling hills, a thin string leading down out of frame, joyful wonder'],

  // ─── 22 niveaux ───
  'f1-n1': ['1024x1024', 'a single radiant star igniting over a calm night sea, a closed book resting on the shore rocks, the very beginning of the journey'],
  'f1-n2': ['1024x1024', 'a brass inkwell with a feather quill on a carved wooden desk, an open book with blank plain pages, crescent moonlight through a lattice window, deepening study'],
  'f1-n3': ['1024x1024', 'an elegant mosque silhouette under a large golden full moon, dome and slender minaret, serene mastery of the night'],
  'f2-n1': ['1024x1024', 'a solid stone bench under an ornate arch with one lit lantern hanging steady beside it, dawn mist, the worker\u2019s foundation before the day'],
  'f2-n2': ['1024x1024', 'a workplace shelf at night with a glowing brass lantern, neatly stacked closed books and a small potted plant, focused presence'],
  'f2-n3': ['1024x1024', 'an ornate golden compass rose with a radiant heart-shaped medallion at its center, a quiet city skyline of domes and minarets below, leading from the heart'],
  'f3-n1': ['1024x1024', 'a single lit candle on a stone ledge, one elegant curl of thin smoke rising, deep silence swallowing all noise'],
  'f3-n2': ['1024x1024', 'an open book with blank plain pages radiating concentric rings of soft golden light, the voice of the texts made visible'],
  'f3-n3': ['1024x1024', 'a small house with one warm lit window built into moonlit sand dunes, enduring presence, quiet perseverance'],
  'f4-n1': ['1024x1024', 'an antique golden hourglass with luminous sand on a scholar desk, ordered agenda of the day, stars at the window'],
  'f4-n2': ['1024x1024', 'a small village sleeping under one wide beam of golden starlight from above, watchful benevolent eye of the night sky'],
  'f4-n3': ['1024x1024', 'a small boat at anchor on a mirror-calm lake under a full moon, rope steady, unshakeable calm that establishes everything'],
  'f5-n1': ['1024x1024', 'a lit lantern resting gently on a windowsill beside a small potted plant, dawn mist outside, filling one\u2019s own light first'],
  'f5-n2': ['1024x1024', 'an ornate oval gold mirror reflecting a starry night sky and a crescent moon instead of any person, seeing the child through gentle light'],
  'f5-n3': ['1024x1024', 'a cottage with warm lit windows beside a tree adorned with delicate golden garlands, blessed household abundance'],
  'f6-n1': ['1024x1024', 'a golden chalice being filled by a thin stream of light from a radiant star above, filling oneself before giving'],
  'f6-n2': ['1024x1024', 'an antique brass spyglass resting on a windowsill aimed at a large radiant golden star, the wonder of a child\u2019s gaze, no person'],
  'f6-n3': ['1024x1024', 'a stone cottage at dusk with a warm hearth glow through its windows, firewood neatly stacked, the family hearth firmly placed'],
  'f7-n1': ['1024x1024', 'two prayer bead strands laid side by side on a carved wooden tray beside one lit lantern, crescent moon at the lattice window, a ritual shared by two'],
  'f8-n1': ['1024x1024', 'an open book on a low table between two small empty chairs, a warm lamp glowing, stars at the window, a shared evening ritual'],
  'f9-n1': ['1024x1024', 'a winding cobblestone path passing under an ornate arch toward a glowing mirror-like pool reflecting the moon, the inner journey'],
  'f10-n1': ['1024x1024', 'an antique celestial map spread on a desk with a brass astrolabe beside it, constellations glowing softly, learning to read the stars'],

  // ─── 8 thérapies ───
  't-anxiete-musulman': ['1024x1024', 'a serene mosque with dome and minaret under both a crescent and a full moon, a small boat with a lit lantern resting on a mirror-calm sea in the foreground, profound reassurance'],
  't-anxiete-universel': ['1024x1024', 'a single lit candle standing on a seaside rock, calm dark water all around, thin mist, a vast quiet sky with faint stars, anxiety dissolved into stillness'],
  't-colere-musulman': ['1024x1024', 'a stone incense brazier with gentle fragrant smoke rising beside a carved fountain and white flowers in an ornate courtyard, fire transformed into perfume'],
  't-colere-universel': ['1024x1024', 'a distant storm with one lightning bolt over dark hills, while a single steady star shines above a mirror-calm lake in the foreground, the anger passing far away'],
  't-culpabilite-musulman': ['1024x1024', 'an elegant golden arched bridge crossing misty water toward a slender minaret with warm light, the way back is open'],
  't-culpabilite-universel': ['1024x1024', 'a tall stone archway standing deep in a forest, a doorway of warm radiant light opening at its center, a clear path leading to it, guilt released'],
  't-tristesse-musulman': ['1024x1024', 'mountain ridges at dawn with a slender minaret catching the first golden light, a winding path descending into a valley waking up, after the night comes dawn'],
  't-tristesse-universel': ['1024x1024', 'a warm cabin with golden lit windows in a quiet snowy pine forest under a full moon, deep navy night, gold light on soft snow, shelter and gentle hope'],
};

const KEYS = process.argv.length > 2 ? process.argv.slice(2) : Object.keys(S);

async function gen(key, cand, tries = 12) {
  const out = `${OUT}/${cand}/${key}.png`;
  for (let t = 1; t <= tries; t++) {
    try {
      const zai = await ZAI.create();
      const [size, scene] = S[key];
      const base = size === '1344x768' ? BASE_W : BASE_SQ;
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
