// Masterclass covers v2 — style sérigraphie unifié (même famille que l'album : nuit/or/crème),
// scènes liées au CONTENU réel de chaque masterclass, AUCUN personnage ni visage.
// Format : mc 1152x864, héros 1344x768. Usage : node scripts/gen-mc-v2.mjs <slug...> (sans arg = tous)
import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';

const OUT = '/home/z/my-project/repos/bibliotheque-therapeutique/.ai-mc';
const LOG = `${OUT}/gen2.log`;
fs.mkdirSync(OUT, { recursive: true });
const log = (m) => { const line = `[${new Date().toISOString().slice(11, 19)}] ${m}`; console.log(line); fs.appendFileSync(LOG, line + '\n'); };

// Le style de la série + garde-fous anti-personnage et anti-texte
const BASE = 'Modern orientalist poster illustration, boutique album cover artwork, screen-print style with subtle paper grain, bold symbolic composition, strict limited palette: deep midnight navy (#0a0f1c), warm antique gold (#c9a227), soft cream (#f2e8cf), elegant flat shapes with delicate fine linework, ornamental arabesque details woven subtly, hand-crafted artisan design feel, luminous night atmosphere, ONE glowing focal point placed in the upper half, calm open space in the lower third, wide landscape composition, absolutely no people, no human figures, no silhouettes, no faces, no hands, no body parts, only objects architecture and nature, no anthropomorphic objects, plain featureless sun and moon without any face, no text, no letters, no words, no calligraphy, no writing of any kind, no glyphs or characters of any script, plain pages plain banners plain surfaces, no watermark, no border';

const JOBS = {
  // ─── Héros (2) ───
  'hero-musulman': { size: '1344x768', s: 'a majestic serene mosque courtyard at dawn with grand elegant arches, a still reflecting pool mirroring a radiant crescent moon, soft golden mist drifting between columns, fine stars fading into morning' },
  'hero-universel': { size: '1344x768', s: 'a vast calm valley at sunrise, rolling soft hills, gentle fog in the hollows, one winding path of golden light, a few thin stars fading in the upper sky' },

  // ─── Musulman cœur (8) ───
  'mc-anxiete-presence-apaisante': { size: '1152x864', s: 'a perfectly still pond at night where concentric golden ripples spread gently from one single water drop, a lotus leaf at the edge, low crescent moon, deep calm' },
  'mc-anxiete-apaisee-respirer-nommer': { size: '1152x864', s: 'a wide open window at night from which a soft golden ribbon of breath-like mist curls peacefully upward into the starry sky, a small glowing candle resting on the sill, exhale made visible' },
  'mc-tristesse-aube-apres-nuit': { size: '1152x864', s: 'the very first golden dawn light breaking over a dark misty valley, a thin crescent moon still fading in the morning sky, night gently yielding to light' },
  'mc-colere-miroir-relationnel': { size: '1152x864', s: 'an ornate round mirror on a stone pedestal reflecting a calm starry night sky, beside it a small golden fire bowl with embers just cooled and one thin smoke wisp' },
  'mc-culpabilite-tawba-trois-actes': { size: '1152x864', s: 'three ascending stone steps leading up to a radiant open gate of warm light, night garden with white flowers on each step, honest return' },
  'mc-deuil-mer-de-l-ame': { size: '1152x864', s: 'a small boat with one glowing lantern crossing a wide dark calm sea toward a faint golden shore far on the horizon, immense quiet sky with dense stars' },
  'mc-estime-miroir-interieur': { size: '1152x864', s: 'an ornate golden mirror in a dark garden receiving a soft beam of light descending from one bright star above, the mirror glowing warmly from within' },
  'mc-burnout-rallumer-la-flamme': { size: '1152x864', s: 'a single candle flame being relit by a slender beam of golden light descending from one small star through a dark quiet room, warm glow slowly rising' },
  'mc-dhikr-du-coeur-methode': { size: '1152x864', s: 'a glowing arabesque medallion shaped like a heart radiating smooth concentric rings of golden light, like a pulse made visible, fine stars between the rings' },

  // ─── Musulman pratiques / pro / famille (19) ───
  'mc-qiyam-batir-ses-nuits': { size: '1152x864', s: 'a mosque silhouette under a dense starfield, one arched window glowing warm, a rolled prayer rug and a lit lantern resting at the door step' },
  'mc-tawakkul-lacher-prise': { size: '1152x864', s: 'a small bird gliding freely with wide open wings above golden desert dunes under vast stars, a safe round nest resting on a low branch in the corner' },
  'mc-habitudes-baraka-40-jours': { size: '1152x864', s: 'a garden path lined with forty small golden lamps lighting up one by one in sequence, leading to a radiant open gate, quiet persistence' },
  'mc-ramadan-preparer-son-coeur': { size: '1152x864', s: 'elegant hanging lanterns of varied shapes glowing at twilight around an ornate open door, one large radiant crescent moon above, gentle anticipation' },
  'mc-reussir-sans-se-perdre': { size: '1152x864', s: 'an antique brass scale on a dark wooden desk holding a small radiant star in one pan and a rolled document in the other, perfectly balanced, arched starry window behind' },
  'mc-tawakkul-au-travail': { size: '1152x864', s: 'a tidy night desk by an arched window at dusk, closed ledger and inkwell ordered neatly, one small bird perched on the windowsill facing the open starry sky' },
  'mc-burnout-travail-energie-baraka': { size: '1152x864', s: 'a quiet workshop table at night where a nearly dead ember lamp is regaining its warm golden flame, artisan tools resting in ordered rows nearby' },
  'mc-leadership-du-coeur': { size: '1152x864', s: 'a serene fountain at the center of an elegant courtyard flowing in perfect order into four narrow water channels, soft gold reflections on stone' },
  'mc-rizq-provision-et-confiance': { size: '1152x864', s: 'an abundant date palm heavy with glowing golden dates against a starry sky, a woven basket of fruit resting beneath it, warm generous light' },
  'mc-decisions-et-silence': { size: '1152x864', s: 'a quiet stone corridor where two arches open onto two different night skies, one single lit lantern hanging at the crossroads, deep stillness before choosing' },
  'mc-elever-un-enfant-serein': { size: '1152x864', s: 'a warm elegant home interior at golden hour: a soft rug with neatly arranged wooden toys and a small rocking horse, a tall arched window with warm light, potted plants, peaceful harmony, muted palette of navy gold and cream' },
  'mc-couple-et-baraka': { size: '1152x864', s: 'two steaming cups of tea side by side on a wooden table beside a window with crescent moonlight, shared quiet intimacy, thin golden steam curling' },
  'mc-khushu-priere-vivante': { size: '1152x864', s: 'a serene mosque interior with neat rows of prayer rugs, soft beams of light falling through lattice windows, fine dust motes glowing in the light' },
  'mc-pardon-liberation-du-coeur': { size: '1152x864', s: 'an ornate golden key turning in an ancient door that opens onto a radiant dawn garden, a small broken chain falling to the ground, light flooding out' },
  'mc-ecrans-presence-numerique': { size: '1152x864', s: 'a quiet wooden desk at night with a single glowing candle and an open book with plain blank pages, an arched window showing a slim crescent moon, mindful presence away from every screen' },
  'mc-dormir-en-paix-nuit-apaisee': { size: '1152x864', s: 'a serene night bedroom with a neatly made bed, soft moonlight falling through a lattice window directly onto the sheets, a small brass oil lamp dimming on the nightstand, deep quiet calm, no view of any skyline' },
  'mc-parler-en-public-baraka': { size: '1152x864', s: 'an elegant wooden lectern with one glowing open book on it, warm hall with geometric hanging lamps, dignified calm, no audience visible' },
  'mc-jeunes-focus-et-baraka': { size: '1152x864', s: 'a focused study desk at night with a warm brass lamp, neat stacked books and tidy notes, one small glowing star pinned on the wall above them' },
  'mc-stress-travail-tawakkul': { size: '1152x864', s: 'a two-tier wooden study shelf at night: on the upper tier a glowing brass oil lamp radiating calm golden light, on the lower tier neatly arranged closed books and folded plain papers, orderly serenity, warm gold on navy' },

  // ─── Universel (27) ───
  'mc-silence-et-presence-initiation': { size: '1152x864', s: 'a zen raked-sand garden in morning mist with three smooth stones and one thin crescent-shaped leaf, immense quiet' },
  'mc-stress-au-travail-sakina': { size: '1152x864', s: 'a serene mountain lake at warm golden dawn, two soft peaks glowing quietly, thin bands of morning mist, one lotus leaf floating near the shore, profound tranquil stillness, empty sky with only a few plain stars' },
  'mc-sommeil-retrouver-la-nuit': { size: '1152x864', s: 'soft cloud-like bedding bathed in gentle moonlight through a round window, deep blue calm, a warm dim lamp turned low' },
  'mc-etudiants-focus-et-sens': { size: '1152x864', s: 'a library desk with a warm lamp, an open notebook and a fountain pen, tall bookshelves receding into shadow, focused calm' },
  'mc-tristesse-retrouver-la-lumiere': { size: '1152x864', s: 'warm sunbeams breaking through tall forest mist, golden light reaching a soft mossy path below, gentle hope' },
  'mc-colere-apaiser-le-feu': { size: '1152x864', s: 'gentle embers settling in a stone hearth with one thin smoke curl, cool blue shadows around the warm dying fire' },
  'mc-culpabilite-auto-compassion': { size: '1152x864', s: 'a soft knitted blanket folded beside a steaming cup of tea on a windowsill in gentle morning light, quiet kindness to oneself' },
  'mc-deuil-traverser-la-perte': { size: '1152x864', s: 'a lone tree on a gentle hill at dusk with soft fog below, the very first star appearing above its crown, quiet dignity of loss' },
  'mc-estime-de-soi-solide': { size: '1152x864', s: 'a steady mountain peak at first light, solid rock face glowing warmly, a small stone cairn standing firm on the summit' },
  'mc-burnout-recuperer-l-energie': { size: '1152x864', s: 'a dark night garden where a single flower slowly opens and glows from within, tiny fireflies drifting around it, energy returning' },
  'mc-meditation-construire-sa-pratique': { size: '1152x864', s: 'a stack of smooth balancing stones on a wooden platform in morning mist, subtle concentric ripples of light spreading around them' },
  'mc-rituel-matin-soir-ancrage': { size: '1152x864', s: 'a plain featureless golden sun disc on the left and a slim plain crescent moon on the right, both without any face, flanking a small altar bowl with one lit candle, the sky split between dawn and dusk, symmetric balance, geometric rays' },
  'mc-lacher-prise-art-d-accepter': { size: '1152x864', s: 'autumn leaves drifting slowly down a calm golden stream, one leaf resting at peace on still water, soft acceptance' },
  'mc-habitudes-40-jours': { size: '1152x864', s: 'a spiral stairway of light ascending around a small hill at dawn, forty tiny golden marks engraved along the rail, a radiant gate at the top' },
  'mc-parler-en-public-presence': { size: '1152x864', s: 'a warm auditorium stage with one microphone in a single spotlight, elegant empty seats fading into soft darkness, quiet anticipation' },
  'mc-reussite-equilibre-ambition': { size: '1152x864', s: 'an elegant drawn bow at rest beside a single arrow on a dark desk by a dawn window, disciplined power held calmly, fine geometric lines' },
  'mc-confiance-assertivite-travail': { size: '1152x864', s: 'a majestic oak tree standing firm in an open field at dawn, its deep roots visible in a golden cutaway of earth, calm unshakeable strength' },
  'mc-energie-pro-prevenir-burnout': { size: '1152x864', s: 'a clear spring feeding a series of three small pools overflowing gently one into the next, dawn light, orderly renewal cycle' },
  'mc-leadership-conscient': { size: '1152x864', s: 'a large glowing tree sheltering smaller saplings arranged in a circle beneath its canopy, generous warm light from above, servant guidance' },
  'mc-abondance-mental-argent': { size: '1152x864', s: 'an old wooden chest slightly open glowing with soft light instead of coins, golden wheat growing generously around it, calm abundance' },
  'mc-decider-clarte-mentale': { size: '1152x864', s: 'dense morning fog parting over a wide valley to reveal one single clear radiant path, fine golden lines tracing the way forward' },
  'mc-parent-serenite-education': { size: '1152x864', s: 'a warm kitchen table in morning light with two adult chairs and one small chair, a cup of tea with a heart shape drawn in the rising steam, gentle firmness' },
  'mc-couple-connexion-profonde': { size: '1152x864', s: 'two golden threads intertwined into one strong luminous knot floating above two small lanterns on a windowsill, deep night calm' },
  'mc-pardon-se-liberer': { size: '1152x864', s: 'a white dove flying free from an open birdcage into a warm dawn sky, the cage door swinging open, radiant lightness' },
  'mc-ecrans-sans-esclavage': { size: '1152x864', s: 'a delicate butterfly leaving a dim glowing rectangular screen and flying toward a wide radiant window of real dawn light' },
  'mc-jeune-trente-jours-clarte': { size: '1152x864', s: 'a wide dawn horizon over a calm sea, thirty small stars arcing in a graceful curve toward the rising sun, clean minimal clarity' },
};

const KEYS = Object.keys(JOBS);

async function gen(key, tries = 4) {
  const out = `${OUT}/${key}.png`;
  for (let t = 1; t <= tries; t++) {
    try {
      const zai = await ZAI.create();
      const r = await zai.images.generations.create({ prompt: `${BASE}. Scene: ${JOBS[key].s}`, size: JOBS[key].size });
      const b = Buffer.from(r.data[0].base64, 'base64');
      if (b.length < 50000) throw new Error(`trop petit: ${b.length}`);
      fs.writeFileSync(out, b);
      log(`${key}: OK essai ${t} (${Math.round(b.length / 1024)} Ko)`);
      return true;
    } catch (e) {
      log(`${key}: essai ${t} échoué — ${String(e).slice(0, 90)}`);
      await new Promise(res => setTimeout(res, 2500 * t));
    }
  }
  return false;
}

const args = process.argv.slice(2);
const list = args.length ? KEYS.filter(k => args.includes(k)) : KEYS;
let ok = 0; const fail = [];
for (const k of list) {
  if (await gen(k)) ok++; else fail.push(k);
}
log(`\nGénéré: ${ok}/${list.length}`);
if (fail.length) log('ÉCHECS: ' + fail.join(', '));
process.exit(fail.length ? 1 : 0);
