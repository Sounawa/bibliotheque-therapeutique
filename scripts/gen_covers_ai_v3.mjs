// Fond v3 — direction artistique « poster oriental sérigraphié » : aplats élégants, fines
// lignes, grain papier, palette stricte nuit/or/crème. 48 scènes UNIQUEMENT distinctes
// (aucun recadrage-doublon : chaque niveau a SA propre scène symbolique).
// Usage : node scripts/gen_covers_ai_v3.mjs <cle...>   (sans arg = tous)
import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';

const OUT = '/home/z/my-project/repos/bibliotheque-therapeutique/.ai-covers';
const LOG = `${OUT}/gen3.log`;
fs.mkdirSync(OUT, { recursive: true });
const log = (m) => { const line = `[${new Date().toISOString().slice(11, 19)}] ${m}`; console.log(line); fs.appendFileSync(LOG, line + '\n'); };

const BASE = 'Modern orientalist poster illustration, boutique album cover artwork, screen-print style with subtle paper grain, bold symbolic composition, strict limited palette: deep midnight navy (#0a0f1c), warm antique gold (#c9a227), soft cream (#f2e8cf), elegant flat shapes with delicate fine linework, ornamental geometric arabesque details woven subtly, hand-crafted artisan design feel, sophisticated and timeless, luminous night atmosphere, ONE glowing focal point, no text, no letters, no words, no watermark, no border';

const JOBS = {
  // ═══════ 10 formations ═══════
  'f1': 'a majestic open gilded book resting on a carved wooden rehal stand beneath a huge radiant crescent moon, delicate golden calligraphy ribbons flowing upward from the pages into scattered stars',
  'f2': 'a refined quiet desk at night seen from the side: a small brass lamp glowing over a closed laptop and a slim open book, tall arched window with crescent moon, ordered geometric stillness',
  'f3': 'a wide luminous band of stars arcing over smooth minimalist desert dunes, one tiny lone seated figure silhouetted on a dune crest, a single golden trail of stars descending to the horizon, vast empty night sky, absolutely nothing else, no buildings, no signs, no structures',
  'f4': 'an elegant brass telescope on a wooden tripod standing on a quiet grassy hilltop, aimed at an enormous luminous ringed planet filling the upper sky, soft clouds drifting below the hill, scattered fine stars, profound contemplation, nothing built by human hands anywhere',
  'f5': 'two gentle parent hands cupped around one radiant glowing lantern, above a sleeping child silhouette curled under a blanket, crescent moon in a small window',
  'f6': 'a family of three small silhouettes holding hands walking toward a majestic tree whose crown is made of connected golden stars, rolling hills below',
  'f7': 'a cozy blanket tent glowing warmly from within, an open radiant book inside, a slim crescent moon and three stars through a round window',
  'f8': 'a child silhouette seated on a wide window sill reading a softly glowing book, elegant shooting stars streaking diagonally across the tall window, warm and cool contrast',
  'f9': 'a joyful child silhouette launching a large glowing paper airplane toward an enormous crescent moon, a dotted flight path curving upward among stars',
  'f10': 'a small child silhouette on a hilltop flying a diamond-shaped luminous kite whose tail flows as golden ribbon waves among stars',

  // ═══════ 22 niveaux — chaque scène est unique ═══════
  'f1-n1': 'a single radiant star just igniting above a calm mirror sea horizon, one tiny open book silhouette resting on the shore in the foreground, immense quiet sky',
  'f1-n2': 'an ornate golden inkwell and reed pen on a low wooden stand, a flowing ribbon of luminous calligraphy spiraling up into a crescent moon and dense fine stars',
  'f1-n3': 'a perfect full golden moon high over the serene silhouette of a great dome and slender minaret, a single lantern held aloft by one arm at the bottom',
  'f2-n1': 'one glowing keystone held by two careful hands beneath an elegant arch of dark stones, dawn gold seeping through the joints, geometric precision',
  'f2-n2': 'one small lit lantern standing at the center of a tidy geometric desk with stylized office objects arranged in ordered rows around it, deep calm night',
  'f2-n3': 'an ornate compass whose needle is a small glowing heart pointing toward one brilliant north star over an abstract low city skyline',
  'f3-n1': 'a single extinguished candle with one graceful wisp of smoke curling upward, vast silent starfield beyond, profound stillness',
  'f3-n2': 'an open book at the bottom emitting smooth concentric waves of golden light rising into a sky of fine stars, like sound made visible',
  'f3-n3': 'one small warm-lit arched window alone in a vast deep night landscape of soft hills, enduring gentle glow, immense quiet',
  'f4-n1': 'an elegant hourglass with luminous golden sand framed by fine geometric lines, a few disciplined stars around it, deep navy background',
  'f4-n2': 'one large radiant golden star shining directly above a peaceful sleeping village of small geometric rooftops, a gentle soft beam of warm light reaching down toward the quiet houses like a watchful guardian, a few fine stars around, serene protection',
  'f4-n3': 'a perfectly still lake mirroring a geometric night sky, one small anchored boat with a single steady lantern, absolute established calm',
  'f5-n1': 'one single hand holding up one radiant lantern beside a quiet garden gate, a path of tiny gold lights beginning underfoot',
  'f5-n2': 'an ornate oval mirror reflecting a radiant crescent moon, a small golden handprint resting at the mirror base, delicate filigree frame',
  'f5-n3': 'a warm home silhouette with one radiant door and glowing windows, a slender tree strung with tiny golden lights beside it, gentle evening sky',
  'f6-n1': 'an elegant golden chalice on a stone ledge in a dark lush garden, a thin stream of glowing light pouring down into it from one small bright star above, the chalice nearly full and radiant, quiet self-replenishing moment',
  'f6-n2': 'a small child silhouette seen from behind gazing up at one enormous protective glowing star filling the upper sky, sense of wonder and safety',
  'f6-n3': 'a glowing hearth fire inside a warm circular home shape, surrounded by a ring of small family silhouettes holding the circle, stars above',
  'f7-n1': 'an adult hand and a small child hand jointly holding a loop of glowing golden prayer beads draped over both their palms, a small lit lantern resting below on a low table, slim crescent moon in the background, tender sacred evening ritual',
  'f8-n1': 'a parent and child silhouette seated side by side reading one shared glowing book, two small twin lanterns flanking them, warm cozy symmetry',
  'f9-n1': 'a small child silhouette walking along a path of glowing mirror shards that lead toward a luminous crescent moon on the horizon',
  'f10-n1': 'a young explorer silhouette holding a star-map scroll, above them a huge ornate compass rose drawn in gold lines among scattered stars',

  // ═══════ 8 thérapies — paires à compositions radicalement différentes ═══════
  't-anxiete-musulman': 'a small boat with one glowing lantern drifting on a mirror-calm sea, a serene dome silhouette and slim minaret far on the horizon under a wide crescent, horizontal composition',
  't-anxiete-universel': 'a single tall candle burning steadily on a cliff edge overlooking an immense calm sea, vertical composition, vast empty sky with few distant stars, monumental stillness',
  't-colere-musulman': 'a golden fire bowl with embers just extinguished and one elegant smoke wisp, beside it a calm stone fountain with still water, night garden with jasmine silhouettes',
  't-colere-universel': 'heavy storm clouds parting in two halves above a mirror-still mountain lake, the last lightning fading far away, one brilliant star appearing in the opening sky',
  't-culpabilite-musulman': 'a luminous arched bridge of golden light crossing a dark flowing river, white wildflowers on the far bank, one slender minaret silhouette in dawn mist',
  't-culpabilite-universel': 'a dawn forest path passing through successive ornate gates that open one after another, warm light flooding through each gate deeper into the woods',
  't-tristesse-musulman': 'a snow-covered valley at the very first golden light of dawn, one warm glowing window in a quiet house, a crescent moon and minaret silhouette fading into morning',
  't-tristesse-universel': 'a cozy cabin with one golden window among tall snow-laden pine trees, the first sliver of sun rising between the mountains, gentle ending snowfall',

  // ═══════ 8 podcasts — carrés album, un symbole fort chacun ═══════
  'madarij-podcast': 'a staircase of crescent-moon steps ascending diagonally toward one radiant full moon, tiny stars marking each step, majestic and hopeful',
  'qalb-salim-podcast': 'an ornate heart shape drawn as delicate golden arabesque filigree, one crack repaired with a seam of radiant gold like kintsugi, glowing gently',
  'comptabilite-podcast': 'three stacked closed ledger books with fine gold trim, above them a balanced scale holding a crescent and a star in its two pans, precise and serene',
  'alchimie-podcast': 'one large round ornate mirror with alchemical geometric engravings, reflecting a radiant crescent and stars, small glass vials with glowing liquid at its base',
  'le-port-interieur-podcast': 'a lighthouse sweeping a warm beam across a calm harbor at night, one small anchored boat, geometric quay lines, protecting presence',
  'route-des-etapes-podcast': 'a winding golden road marked by twelve small milestone stars traveling through stylized night hills toward a bright horizon',
  'journal-de-bord-podcast': 'an open journal with a quill pen, above it three aligned icons: a small sun, a radiant crescent and a star representing morning, day and evening',
  'cap-long-podcast': 'a ship wheel overlapped with a fine compass rose, an arc of twenty-one small golden stars spanning the sky above a calm dark ocean',
};

const KEYS = Object.keys(JOBS);

async function gen(key, tries = 4) {
  const out = `${OUT}/${key}.png`;
  for (let t = 1; t <= tries; t++) {
    try {
      const zai = await ZAI.create();
      const r = await zai.images.generations.create({ prompt: `${BASE}. Scene: ${JOBS[key]}`, size: '1024x1024' });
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
