// v8 — « ENCORE MIEUX, TE SURPASSER » : tour final sur les 30 images encore notées 9,5.
// Méthode éprouvée v6b/v7 : 2 candidats par image, sélection VISUELLE stricte, aucun remplacement automatique.
// Élévations visées : un seul point focal lumineux, faisceau narratif, reflets parfaits,
// livres FERMÉS (le texte parasite sur pages ouvertes a déjà éliminé 3 candidates),
// métaphore lisible en un regard, matériaux précis (laiton, bois, pierre).
import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';

const OUT = '/home/z/my-project/repos/bibliotheque-therapeutique/.ai-v8';
const LOG = `${OUT}/gen8.log`;
fs.mkdirSync(`${OUT}/a`, { recursive: true });
fs.mkdirSync(`${OUT}/b`, { recursive: true });
const log = (m) => { const line = `[${new Date().toISOString().slice(11, 19)}] ${m}`; console.log(line); fs.appendFileSync(LOG, line + '\n'); };

const ANTI = 'The scene is the real boundless world filling the entire image edge to edge: it is NOT a painting on a wall, NOT a picture hanging anywhere, NOT inside any frame, and there is no ornamental border of any kind; landscape sky and water extend naturally beyond every edge; absolutely no corner ornaments, no decorative flourishes in the four corners, no map-style border, no antique map aesthetics, no golden filigree at the image edges';

const BASE_SQ = 'An award-winning masterpiece of premium painterly digital illustration, museum-grade craftsmanship, ultra-refined oil brushwork with exquisite fine detail throughout, cinematic realism, deep multi-layered atmospheric perspective, masterful volumetric moonlight and golden god-rays, luminous mist with delicate gradations, dramatic chiaroscuro depth, precise single-source lighting, flawless material rendering of brass patina wood grain and stone texture, refined color harmony, gallery-print quality, rich yet restrained palette: deep midnight navy (#0a0f1c), warm antique gold (#c9a227), soft cream (#f2e8cf), subtle ornamental arabesque details woven naturally into architecture objects and nature, boutique book-cover artwork of exceptional elegance, balanced square composition with one luminous focal point and calm open space at the bottom, flawless rendering without artifacts or stray marks, luminous night atmosphere, absolutely no people, no silhouettes, no faces, no hands, no body parts, no anthropomorphic faces on any object, plain featureless sun and moon without any face, only objects architecture and nature, no text, no letters, no words, no calligraphy, no glyphs or characters of any script, completely blank pages completely blank paper, plain pages plain banners plain surfaces, no flags, no pennants, no framed pictures, no portraits, no curtains, no watermark, no border, no frame';

const BASE_MC = 'An award-winning masterpiece of premium painterly digital illustration, museum-grade craftsmanship, ultra-refined oil brushwork with exquisite fine detail throughout, cinematic realism, deep multi-layered atmospheric perspective, masterful volumetric moonlight and golden god-rays, luminous mist with delicate gradations, dramatic chiaroscuro depth, precise single-source lighting, flawless material rendering of brass patina wood grain and stone texture, refined color harmony, gallery-print quality, rich yet restrained palette: deep midnight navy (#0a0f1c), warm antique gold (#c9a227), soft cream (#f2e8cf), subtle ornamental arabesque details woven naturally into architecture objects and nature, boutique book-cover artwork of exceptional elegance, wide landscape composition with ONE glowing focal point in the upper half and calm open space in the lower third, flawless rendering without artifacts or stray marks, luminous night atmosphere, absolutely no people, no silhouettes, no faces, no hands, no body parts, no anthropomorphic faces on any object, plain featureless sun and moon without any face, only objects architecture and nature, no text, no letters, no words, no calligraphy, no glyphs or characters of any script, completely blank pages completely blank paper, plain pages plain banners plain surfaces, no flags, no pennants, no framed pictures, no portraits, no curtains, no watermark, no border, no frame';

// clé → [taille, scène A, scène B]
const S = {
  // ── Masterclasses (1152x864)
  'mc-abondance-mental-argent': ['1152x864',
    'a heavy open wooden chest glowing with golden wheat ears and shining coins, standing alone in a vast moonlit wheat field, the wheat flowing softly to every edge, a single generous moonbeam falling on the chest, serene abundance filling the quiet night',
    'a moonlit date palm grove at night, clusters of ripe golden dates heavy on the palms, a woven basket glowing with harvest beneath, a gentle moonbeam descending on the basket, generous quiet abundance, soft sand below'],
  'mc-burnout-rallumer-la-flamme': ['1152x864',
    'a single eternal flame freshly relit inside an elegant stone niche beneath a carved dome, a vertical beam of pale starlight descending exactly onto the flame, a few fine golden sparks rising gently, warmth reawakening in the quiet night sanctuary',
    'a small stone sanctuary at night with a single golden flame burning calmly in a bronze brazier, thin sparks ascending through a round oculus toward the crescent moon, cool shadows giving way to warm light'],
  'mc-burnout-recuperer-l-energie': ['1152x864',
    'a luminous golden flower slowly opening its petals on a hilltop at first light, a small village waking below with warm windows, the last full moon fading gently into a dawn sky, quiet renewed energy',
    'a hillside garden of flowers unfurling glowing golden petals at dawn, terracotta village rooftops below, soft warm mist lifting, moon still visible in the clearing sky'],
  'mc-colere-apaiser-le-feu': ['1152x864',
    'a stone brazier holding a tamed low fire with soft settling golden embers in a twilight courtyard, beside a still basin reflecting the moon, the heat become gentle light, cool and warm balanced',
    'a hearth fire calming into glowing amber embers at night, a steaming teapot resting beside it on stone, deep cool shadows settling around the room, the fire at peace'],
  'mc-couple-connexion-profonde': ['1152x864',
    'two lit brass lanterns standing on two carved stone columns in a night courtyard, a delicate golden cord gently drawn between them like a bond, their warm halos meeting in the middle air, crescent moon above',
    'two glowing lanterns resting close together on one stone bench in a moonlit garden, their halos of light merging into a single warm glow above them, fine mist and stars'],
  'mc-couple-et-baraka': ['1152x864',
    'two steaming porcelain cups side by side on an engraved brass tray with a small bowl of dates, gentle steam curling upward into warm light, an arched window showing a slim crescent, blessed calm household',
    'a warm tea table by an arched window at night, two cups steaming softly beside a closed book shared between their seats, moonlight over distant rooftops, quiet domestic baraka'],
  'mc-culpabilite-auto-compassion': ['1152x864',
    'a small round bird nest sheltered in the crook of a leafy branch directly beneath a glowing brass lantern, a bird tucked asleep inside, warm light wrapping the nest, soft moon above, tenderness and safety',
    'a soft folded cream blanket with a steaming cup of tea and a single lit candle inside a vaulted stone alcove, gentle moonbeam entering, self-kindness held in warmth and quiet'],
  'mc-dhikr-du-coeur-methode': ['1152x864',
    'a golden filigree heart suspended in the night air above a perfectly still lake, concentric luminous rings rippling outward from beneath it like remembrance, its reflection aligned below in the water, moon high above',
    'an arabesque heart-shaped medallion carved into a dark stone wall with gold inlay, luminous concentric rings engraved around it pulsing outward, a single candle glowing below, still night air'],
  'mc-dormir-en-paix-nuit-apaisee': ['1152x864',
    'a serene canopy bed with cream linens, a moonbeam falling through a carved lattice window exactly onto the pillow, a bedside lamp dimming to a soft ember glow, deep quiet sleep returning',
    'a peaceful bedroom with an arched window showing a crescent moon over a calm night sea, a lantern dimmed to a whisper of light, folded cream linens, stillness'],
  'mc-ecrans-presence-numerique': ['1152x864',
    'a slim elegant laptop closed face-down at the far edge of a dark wooden desk, a single lit candle glowing at the center with white jasmine sprigs beside it, moonlight entering through an arched window, reclaimed presence',
    'a smartphone resting face-down beside a glowing candle and a closed leather book on a wooden desk at night, white jasmine flowers scattered nearby, moonbeam through the lattice window'],
  'mc-habitudes-baraka-40-jours': ['1152x864',
    'a long moonlit garden alley lined with evenly spaced lit brass lanterns receding gently toward an open golden gate far ahead, each lantern a steady small flame, dew on leaves, the patient rhythm of days',
    'terraced moonlit garden beds with young golden seedlings growing taller row by row, a small lit lantern at the head of each row, soft mist, an open gate glowing far in the distance'],
  'mc-lacher-prise-art-d-accepter': ['1152x864',
    'one single golden leaf just released from a serene tree branch, drifting slowly above calm dark water toward a low gentle waterfall, the moon lighting its path, the tree at peace behind, acceptance and flow',
    'a few golden leaves floating downstream past smooth stones over a low weir into a widening calm lake, one leaf held in a soft moonbeam, the current easy and unhurried, letting go'],
  'mc-leadership-conscient': ['1152x864',
    'a majestic great tree standing on a gentle hill at dawn, its wide crown sheltering glowing village lights below and small nests in its branches, soft mist, the moon fading, protection and quiet strength',
    'an elegant lantern tower standing on a stone pier over a calm bay at night, small boats resting safely at anchor in its light, still water, stars above, watchful care'],
  'mc-parent-serenite-education': ['1152x864',
    'a round wooden table with three steaming cups, a closed book and a warm lamp casting a soft halo, in a cozy moonlit room with an arched window, patient gentle parenting',
    'a cozy reading corner at night with wooden toys neatly arranged on a low shelf, a glowing lantern, a rocking horse resting still, crescent moon at the window, serene home'],
  'mc-parler-en-public-baraka': ['1152x864',
    'a closed book with gilded page edges resting on an ornate carved wooden rehal, radiant in a single warm beam descending from a high window, a hanging brass lantern glowing above, a grand quiet hall, dignity and blessing',
    'an elegant carved wooden lectern in a moonlit hall holding a closed gilded book, one warm lantern hanging above it, soft beam of light from vaulted windows, calm dignified presence'],
  'mc-reussir-sans-se-perdre': ['1152x864',
    'an antique brass balance scale on a scholar desk at dawn, a softly glowing golden star resting in one pan, neatly folded papers in the other pan, the beam perfectly level, first light at the window',
    'a precise brass balance weighing a radiant golden star against a single folded paper map on a midnight desk, city lights fading outside the arched window at dawn, ambition held true'],
  'mc-sommeil-retrouver-la-nuit': ['1152x864',
    'a peaceful bedroom with a round window opening on a moonlit calm sea, a low lantern resting dim beside cream linen bedding, deep restful night restored',
    'a canopy bed facing an arched window where the full moon hangs over a still sea, a bedside lantern dimming low, soft shadows folding the room into sleep'],
  'mc-tawakkul-au-travail': ['1152x864',
    'a small bird resting calmly on a stone windowsill beside a vaulted window overlooking a waking city at first light, its feathers relaxed, the moon fading behind rooftops, quiet trust',
    'a calm bird perched on a sill beside a closed book, dawn rising over city rooftops through the vaulted window, a thin crescent moon still pale in the sky, effortless trust'],
  'mc-tawakkul-lacher-prise': ['1152x864',
    'a bird gliding trustfully on open wings over golden moonlit dunes toward a warm glowing nest on a stone ledge far ahead, a path of moonlight on the sand, serene surrender',
    'a bird in serene open flight above a vast moonlit desert, below on an acacia branch a small nest holding a warm light, stars and moon above, complete trust in the journey'],
  'mc-tristesse-retrouver-la-lumiere': ['1152x864',
    'a tall misty night forest where golden columns of light pierce the canopy and reach the mossy ground, a small clearing holding a stream that catches the light, hope returning through the trees',
    'a series of gentle golden beams leading through a dark forest toward one glowing clearing ahead, thin mist, moon above the canopy, light patiently coming back'],
  // ── Album formations & thérapies (1024x1024)
  'f1-n1': ['1024x1024',
    'a closed leather book resting firmly on a large riverside rock, a generous moonbeam landing exactly on the book, arched courtyard walls framing the calm water on both sides, fine mist, initiation begins',
    'a closed book resting on a stone bench beside a still water basin in an elegant arched courtyard at night, the moon reflected in the basin, a soft beam touching the book cover'],
  'f1-n2': ['1024x1024',
    'a brass inkwell with a quill resting beside a closed leather book with gilded page edges on a study desk at night, a crescent moon in the window, warm lamp glow, deepening study',
    'an inkwell and golden quill on a midnight desk beside a closed book, a narrow moonbeam crossing the desk wood grain, an arched window with stars, mastery deepening'],
  'f2': ['1024x1024',
    'an oil lamp glowing radiantly at the center of a midnight desk with closed leather books and neatly folded papers, first dawn light rising in the arched window behind, understanding beginning',
    'a closed ornate leather book with gilded page edges resting on a carved wooden rehal under a radiant oil lamp at night, a crescent moon in the lattice window, fine golden dust drifting in the warm beam, profound reflection'],
  'f2-n1': ['1024x1024',
    'a carved stone bench beneath an ornate arch with a lit brass lantern beside it, a straight paved path arriving exactly at the bench, dawn mist over a quiet courtyard, the firm seat of the active life',
    'a stone bench under a lantern-lit archway at dawn, small fountain murmuring beside it, mist rising from the garden, steady and grounded rest'],
  'f2-n2': ['1024x1024',
    'a brass lantern glowing radiantly over a wooden workbench with closed books and a neat row of small tools, a thriving plant on the sill, crescent moon at the window, presence at work',
    'a radiant brass lantern at the center of a study desk, a stack of closed leather books on one side, a flowering plant on the other, moonbeam entering, work made sacred'],
  'f4-n1': ['1024x1024',
    'a golden hourglass with fine glowing sand standing alone on a bare elegant desk, a moonbeam crossing it, a single lit candle, an arched window with the full moon, time held with clarity',
    'a brass hourglass resting on a windowsill overlooking a moonlit sea, curtains drawn aside, bare calm wood below, nothing superfluous, the agenda of a clear mind'],
  'f5-n1': ['1024x1024',
    'a lit lantern glowing beside a thriving jasmine plant on a stone sill inside an ornate archway, dawn mist over a garden beyond, the plant watered and flourishing, self-care first',
    'a warm lantern and a flourishing potted plant sharing a windowsill in an arched alcove, soft mist and first light over distant rooftops, quiet tenderness toward oneself'],
  'f8-n1': ['1024x1024',
    'a closed book and a warm glowing lamp on a small table set between two comfortable chairs facing each other, a crescent moon at the window, the shared evening ritual',
    'two armchairs facing each other across a low table holding a closed gilded book and a lit candle, moonbeam entering the room, warm family ritual'],
  'f10-n1': ['1024x1024',
    'an antique brass compass standing upright on a windowsill pointing toward the full moon, a plain unmarked parchment and a closed book beside it, a sky full of fine golden stars, the map of stars',
    'a brass compass resting on a desk beside a celestial chart showing only golden stars and thin constellation lines on plain parchment, moonlight at the arched window, wonder and direction'],
  't-tristesse-universel': ['1024x1024',
    'a cozy wooden cottage with warmly lit golden windows in fresh untouched snow under a full moon, a clean path of lantern light leading to its door, smoke curling gently from the chimney, comfort after grief',
    'a wooden cabin with glowing golden windows in a snowy pine forest at night, a warm dawn glow rising behind the mountains, thin smoke rising from the chimney, gentle hope restored'],
};

async function gen(zai, key, variant, [size, sceneA, sceneB]) {
  const scene = variant === 'a' ? sceneA : sceneB;
  const out = `${OUT}/${variant}/${key}.png`;
  if (fs.existsSync(out) && fs.statSync(out).size > 10000) { log(`${key} ${variant}: déjà présent, ignoré`); return; }
  const base = size === '1024x1024' ? BASE_SQ : BASE_MC;
  const prompt = `${base} Scene: ${scene}, ${ANTI}`;
  for (let attempt = 1; attempt <= 12; attempt++) {
    try {
      const r = await zai.images.generations.create({ prompt, size });
      const b64 = r?.data?.[0]?.base64;
      if (!b64) throw new Error('réponse sans image');
      fs.writeFileSync(out, Buffer.from(b64, 'base64'));
      log(`${key} ${variant}: OK (${fs.statSync(out).size} octets)`);
      return;
    } catch (e) {
      log(`${key} ${variant}: essai ${attempt} échoué (${e.message})`);
      await new Promise(res => setTimeout(res, Math.min(30000, 2000 * attempt)));
    }
  }
  log(`${key} ${variant}: ABANDONNÉ après 12 essais`);
}

async function main() {
  const zai = await ZAI.create();
  const keys = Object.keys(S);
  const args = process.argv.slice(2);
  const only = args[0] ? args[0].split(',') : null;
  log(`v8 démarré — ${keys.length} images × 2 candidats${only ? ` (filtre: ${only.join(', ')})` : ''}`);
  for (const key of keys) {
    if (only && !only.includes(key)) continue;
    await gen(zai, key, 'a', S[key]);
    await gen(zai, key, 'b', S[key]);
  }
  log('v8 terminé');
}

main().catch(e => { log(`FATAL: ${e.message}`); process.exit(1); });
