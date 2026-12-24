// Masterclasses v5 — toutes les 56 covers, prompt-mère masterpiece, 2 candidats a/b, reprise sur interruption.
// Usage : node scripts/gen-mc-v5.mjs [slug...]
import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';

const OUT = '/home/z/my-project/repos/bibliotheque-therapeutique/.ai-v5-mc';
const LOG = `${OUT}/gen5.log`;
fs.mkdirSync(`${OUT}/a`, { recursive: true });
fs.mkdirSync(`${OUT}/b`, { recursive: true });
const log = (m) => { const line = `[${new Date().toISOString().slice(11, 19)}] ${m}`; console.log(line); fs.appendFileSync(LOG, line + '\n'); };

const BASE = 'An award-winning masterpiece of premium painterly digital illustration, museum-grade craftsmanship, ultra-refined oil brushwork with exquisite fine detail throughout, cinematic realism, deep multi-layered atmospheric perspective, masterful volumetric moonlight and golden god-rays, luminous mist with delicate gradations, dramatic chiaroscuro depth, rich yet restrained palette: deep midnight navy (#0a0f1c), warm antique gold (#c9a227), soft cream (#f2e8cf), subtle ornamental arabesque details woven naturally into architecture objects and nature, boutique book-cover artwork of exceptional elegance, wide landscape composition with ONE glowing focal point in the upper half and calm open space in the lower third, flawless rendering without artifacts or stray marks, luminous night atmosphere, absolutely no people, no silhouettes, no faces, no hands, no body parts, no anthropomorphic faces on any object, plain featureless sun and moon without any face, only objects architecture and nature, no text, no letters, no words, no calligraphy, no glyphs or characters of any script, plain pages plain banners plain surfaces, no flags, no pennants, no framed pictures, no portraits, no curtains, no watermark, no border, no frame';

const S = {
  'mc-confiance-assertivite-travail': 'a majestic ancient oak tree standing firmly on a rocky hilltop, roots gripping the stone, crown full of golden leaves catching moonlight, a slim straight path leading to it',
  'mc-colere-miroir-relationnel': 'an ornate standing bronze mirror on a stone ledge, reflecting a calm starry sky instead of the viewer, soft smoke of incense curling beside it, quiet chamber',
  'mc-couple-et-baraka': 'two ceramic cups of steaming tea side by side on a carved wooden tray, a crescent moon glowing through an arched window behind, dates in a small bowl, warmth and blessing',
  'mc-elever-un-enfant-serein': 'a warm elegant interior at golden hour: a soft rug with neatly arranged wooden toys and a small rocking horse, a tall arched window with warm light, potted plants, peaceful harmony',
  'mc-deuil-traverser-la-perte': 'a solitary evergreen tree inside a tall ornamental arch, gentle snow of falling petals, a narrow path continuing beyond the arch into soft morning light, quiet dignity',
  'mc-dhikr-du-coeur-methode': 'an ornate geometric heart-shaped medallion of gold filigree radiating concentric rings of light, fine arabesque patterns echoing outward like ripples, deep navy night',
  'mc-ecrans-sans-esclavage': 'a butterfly emerging from an open ornate cage on a windowsill, dawn light flooding in, the cage door wide, freedom and lightness, soft golden mist',
  'mc-estime-de-soi-solide': 'a mountain summit with a small stack of balanced stones on its peak, vast steady landscape below, one warm sun disc rising without face, bedrock solidity',
  'mc-estime-miroir-interieur': 'an ornate gold mirror standing in a garden courtyard, reflecting a serene fountain and domes rather than a person, flowers framing the scene, gentle dignity',
  'mc-etudiants-focus-et-sens': 'a majestic library hall with towering bookshelves of closed plain-spined books, one radiant geometric window casting a star pattern of light on the floor, deep focus',
  'mc-burnout-rallumer-la-flamme': 'a stone dome under a vast night sky, one vertical beam of golden starlight falling onto a small eternal flame burning in a brazier at its base, rebirth of fire',
  'mc-burnout-recuperer-l-energie': 'a luminous flower opening on a hillside at dawn, small villages waking below with warm lit windows, soft golden mist restoring the land, gentle renewal',
  'mc-burnout-travail-energie-baraka': 'a two-tier wooden study shelf at night: a glowing brass oil lamp radiating calm golden light on the upper tier, neatly arranged closed books and folded plain papers below, ordered serenity',
  'mc-anxiete-apaisee-respirer-nommer': 'a tall arched window at night with one lit candle on the sill, a delicate ribbon of glowing breath curling upward toward stars, quieting breath, calm',
  'mc-colere-apaiser-le-feu': 'a stone brazier with gentle controlled flames in a desert courtyard at dusk, a carved stone wall behind, embers rising like calm sparks, tamed fire',
  'mc-couple-connexion-profonde': 'a single golden rope tied in an elegant knot joining two lanterns lit on two stone posts, a path between them, deep night sky, union and warmth',
  'mc-culpabilite-auto-compassion': 'a folded soft blanket and a steaming cup of tea on a low wooden table, one warm candle, a gentle sun disc rising through mist without face, self-kindness',
  'mc-culpabilite-tawba-trois-actes': 'three ascending stone steps leading to a door left ajar with radiant golden light pouring through, a small lantern waiting on the first step, return and hope',
  'mc-anxiete-presence-apaisante': 'a still lake at night reflecting a full moon in perfect concentric ripples, reeds at the shore, profound calm, immense quiet sky',
  'hero-musulman': 'a majestic serene mosque courtyard at dawn with grand elegant arches, a still reflecting pool mirroring a radiant crescent moon, soft golden mist drifting between columns, fine stars fading into morning',
  'hero-universel': 'a vast calm valley at sunrise filling the entire wide frame edge to edge, rolling soft hills, gentle fog in the hollows, one winding path of golden light, a few thin stars fading in the upper sky, no picture frame, no ornamental border, no edges around the scene, the landscape continues beyond every edge',
  'mc-abondance-mental-argent': 'an open carved wooden chest overflowing with golden wheat and glowing coins, standing in a field of wheat under a warm moon, provision and peace',
  'mc-decider-clarte-mentale': 'a misty valley with two diverging paths, one illuminated by a soft golden beam of light, standing stones marking the way, clarity emerging from fog',
  'mc-decisions-et-silence': 'a solitary stone arch in a quiet garden, one hanging lantern glowing steadily beneath it, a still reflecting pool, wisdom in stillness',
  'mc-deuil-mer-de-l-ame': 'a small wooden barque with a single lit lantern drifting on a calm dark sea toward a soft horizon glow, petals on the water, gentle passage',
  'mc-dormir-en-paix-nuit-apaisee': 'a serene night bedroom with a neatly made bed, soft moonlight falling through a lattice window directly onto the sheets, a small brass oil lamp dimming on the nightstand, deep quiet',
  'mc-ecrans-presence-numerique': 'a quiet desk at night: a closed laptop, a lit candle, a small lattice window with a crescent moon, a sprig of jasmine, conscious rest from screens',
  'mc-energie-pro-prevenir-burnout': 'a clear river flowing steadily through green prairies toward distant mountains, steady rhythm of water, soft dawn, sustainable flow',
  'mc-habitudes-40-jours': 'a spiral stone staircase ascending toward a door of radiant light, each step slightly glowing, forty small stars along the railing, patient ascent',
  'mc-habitudes-baraka-40-jours': 'a garden gate left open onto a path lined with small lit lanterns receding into mist, morning dew, blessed routine, gentle light',
  'mc-jeune-trente-jours-clarte': 'a sun rising over a calm sea, a graceful arc of thirty stars fading above the horizon, dawn clarity, serene sky',
  'mc-jeunes-focus-et-baraka': 'a wooden desk with a stack of closed books with plain spines, a glowing brass lamp, a paper plane resting, quiet ambition at night',
  'mc-khushu-priere-vivante': 'a serene mosque interior with slender columns, shafts of volumetric golden light falling from high windows onto a woven carpet, reverent stillness',
  'mc-lacher-prise-art-d-accepter': 'an autumn river letting its leaves drift over a small waterfall, amber and gold tones, soft mist, grace of acceptance',
  'mc-leadership-conscient': 'a great tree on a hill overlooking a valley of small villages, its canopy sheltering birds nests, dawn light, guidance and care',
  'mc-leadership-du-coeur': 'a serene courtyard with a carved fountain at its center, water catching golden light, arches framing the scene, serving leadership',
  'mc-meditation-construire-sa-pratique': 'a stack of balanced zen stones on a mossy ledge in morning mist, a subtle golden ornament glowing behind, patience and practice',
  'mc-pardon-liberation-du-coeur': 'an ancient wooden door with a golden key turning in its lock, light bursting from the opening seam, minarets silhouetted beyond, release',
  'mc-pardon-se-liberer': 'a white dove taking flight from an open gilded cage on a windowsill, feathers catching moonlight, chains undone, freedom of forgiveness',
  'mc-parent-serenite-education': 'a family table set for tea with three chairs and gentle steam rising in the shape of a heart, warm lamp light, ordered home, patience',
  'mc-parler-en-public-baraka': 'an open book on a carved wooden stand in an ornate hall, one hanging lantern glowing above it, villages visible through tall windows, blessed voice',
  'mc-parler-en-public-presence': 'a graceful wooden podium beneath a stone arch lit by a single warm spotlight, quiet auditorium of empty carved seats, presence and dignity',
  'mc-qiyam-batir-ses-nuits': 'a mosque framed inside a tall ornamental arch under dense stars, its windows glowing warm gold, a lamp lit at the threshold, nights built in worship',
  'mc-ramadan-preparer-son-coeur': 'an ornate door with a crescent moon above it, lanterns hanging on both sides slowly swinging, a heart-shaped ornament of gold filigree on the door, preparation',
  'mc-reussir-sans-se-perdre': 'an antique brass balance on a scholar desk, one pan holding a glowing star, the other a folded plain paper, tall window with dawn, ambition with ethics',
  'mc-reussite-equilibre-ambition': 'a bow resting with a single arrow laid across it on a stone ledge, target far on the horizon under a steady star, calm mastery',
  'mc-rituel-matin-soir-ancrage': 'a plain featureless golden sun disc on the left and a slim plain crescent moon on the right, both without any face, flanking a small altar bowl with one lit candle, sky split between dawn and dusk, geometric rays',
  'mc-rizq-provision-et-confiance': 'an orange tree heavy with fruit beside a woven basket filled with harvest, soft lantern light on a garden wall, quiet trust in provision',
  'mc-silence-et-presence-initiation': 'a quiet stone garden with moss, a small still pool and balanced stones, thin mist, one subtle golden ornament glowing faintly, primordial silence',
  'mc-sommeil-retrouver-la-nuit': 'a peaceful bedroom with a round porthole window showing a full moon over calm sea, soft navy bedding, a single dim lantern, restoration',
  'mc-stress-au-travail-sakina': 'calm mountains mirrored in a still lake, a lotus flower floating near the shore, thin mist, profound serenity after the storm',
  'mc-stress-travail-tawakkul': 'a two-tier wooden study shelf at night with a glowing brass oil lamp on the upper tier, neatly arranged closed books and folded plain papers below, act then entrust',
  'mc-tawakkul-au-travail': 'a tall arched window overlooking a quiet city at dawn, a small bird resting on the sill, warm light entering, work entrusted',
  'mc-tawakkul-lacher-prise': 'a small bird gliding over golden desert dunes toward a nest glowing on a lone tree, vast serene sky, trust in the wind',
  'mc-tristesse-aube-apres-nuit': 'mountain ridges emerging from night as dawn breaks, domes of a quiet town below catching first golden light, thin stars fading, after the night comes dawn',
  'mc-tristesse-retrouver-la-lumiere': 'a forest of tall trees with golden rays of light breaking through the canopy in columns, luminous mist, light found again',
};

const ORDER = [
  // ─── Violations (personnes visibles dans la version stock nocturne) ───
  'mc-confiance-assertivite-travail', 'mc-colere-miroir-relationnel', 'mc-couple-et-baraka',
  'mc-elever-un-enfant-serein', 'mc-deuil-traverser-la-perte', 'mc-dhikr-du-coeur-methode',
  'mc-ecrans-sans-esclavage', 'mc-estime-de-soi-solide', 'mc-estime-miroir-interieur',
  'mc-etudiants-focus-et-sens', 'mc-burnout-rallumer-la-flamme', 'mc-burnout-recuperer-l-energie',
  'mc-burnout-travail-energie-baraka', 'mc-anxiete-apaisee-respirer-nommer',
  'mc-colere-apaiser-le-feu', 'mc-couple-connexion-profonde', 'mc-culpabilite-auto-compassion',
  'mc-culpabilite-tawba-trois-actes', 'mc-anxiete-presence-apaisante',
  // ─── Héros ───
  'hero-musulman', 'hero-universel',
  // ─── Le reste : tout en v4 cohérent ───
  'mc-abondance-mental-argent', 'mc-decider-clarte-mentale', 'mc-decisions-et-silence',
  'mc-deuil-mer-de-l-ame', 'mc-dormir-en-paix-nuit-apaisee', 'mc-ecrans-presence-numerique',
  'mc-energie-pro-prevenir-burnout', 'mc-habitudes-40-jours', 'mc-habitudes-baraka-40-jours',
  'mc-jeune-trente-jours-clarte', 'mc-jeunes-focus-et-baraka', 'mc-khushu-priere-vivante',
  'mc-lacher-prise-art-d-accepter', 'mc-leadership-conscient', 'mc-leadership-du-coeur',
  'mc-meditation-construire-sa-pratique', 'mc-pardon-liberation-du-coeur', 'mc-pardon-se-liberer',
  'mc-parent-serenite-education', 'mc-parler-en-public-baraka', 'mc-parler-en-public-presence',
  'mc-qiyam-batir-ses-nuits', 'mc-ramadan-preparer-son-coeur', 'mc-reussir-sans-se-perdre',
  'mc-reussite-equilibre-ambition', 'mc-rituel-matin-soir-ancrage', 'mc-rizq-provision-et-confiance',
  'mc-silence-et-presence-initiation', 'mc-sommeil-retrouver-la-nuit', 'mc-stress-au-travail-sakina',
  'mc-stress-travail-tawakkul', 'mc-tawakkul-au-travail', 'mc-tawakkul-lacher-prise',
  'mc-tristesse-aube-apres-nuit', 'mc-tristesse-retrouver-la-lumiere',
];

const CANDS = (process.env.CANDS || 'a,b').split(',');
const KEYS = process.argv.length > 2 ? process.argv.slice(2) : ORDER;

async function gen(key, cand, tries = 12) {
  const out = `${OUT}/${cand}/${key}.png`;
  for (let t = 1; t <= tries; t++) {
    try {
      const zai = await ZAI.create();
      const r = await zai.images.generations.create({ prompt: `${BASE}. Scene: ${S[key]}`, size: '1152x864' });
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
for (const k of KEYS) for (const c of CANDS) {
  if (fs.existsSync(`${OUT}/${c}/${k}.png`)) continue;
  if (await gen(k, c)) ok++; else fail.push(`${k}/${c}`);
}
log(`\nGénéré: ${ok} | ÉCHECS: ${fail.length ? fail.join(', ') : 'aucun'}`);
process.exit(fail.length ? 1 : 0);
