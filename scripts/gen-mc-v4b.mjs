// Masterclasses v4b — relance des 18 covers notées « Très bon »/« Bon » pour tout porter à Excellent.
// 8 scènes réécrites (littérales depuis le titre), 10 recompositions (même scène, nouveau tirage).
// Même charte v4 stricte. 2 candidats par slug (a/b). Reprise : relancer — les OK sont ignorés.
// Usage : node scripts/gen-mc-v4b.mjs [slug...]
import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';

const OUT = '/home/z/my-project/repos/bibliotheque-therapeutique/.ai-mc-v4b';
const LOG = `${OUT}/gen-mc-v4b.log`;
fs.mkdirSync(`${OUT}/a`, { recursive: true });
fs.mkdirSync(`${OUT}/b`, { recursive: true });
const log = (m) => { const line = `[${new Date().toISOString().slice(11, 19)}] ${m}`; console.log(line); fs.appendFileSync(LOG, line + '\n'); };

const BASE = 'Premium painterly digital illustration of museum-quality craftsmanship, cinematic realism with deep atmospheric perspective, rich volumetric moonlight and soft god-rays, luminous mist, subtle oil-painting texture and fine brushwork detail, dramatic chiaroscuro depth, strict elegant palette: deep midnight navy (#0a0f1c), warm antique gold (#c9a227), soft cream (#f2e8cf), refined ornamental arabesque details woven subtly, boutique book-cover artwork, wide landscape composition, ONE glowing focal point in the upper half, calm open space in the lower third, luminous night atmosphere, absolutely no people, no silhouettes, no faces, no hands, no body parts, no anthropomorphic objects, plain featureless sun and moon without any face, only objects architecture and nature, no text, no letters, no words, no calligraphy, no glyphs or characters of any script, plain pages plain banners plain surfaces, no watermark, no border';

// 8 scènes réécrites (lien littéral renforcé) + 10 scènes conservées (recomposition qualité)
const S = {
  // ── scènes réécrites ──
  'mc-confiance-assertivite-travail': 'a tall firm obelisk of warm polished stone standing perfectly straight on a pedestal at the center of a grand vaulted hall, one straight golden ray falling on it from a high window, steady unshakable presence, thin luminous mist at the floor',
  'mc-energie-pro-prevenir-burnout': 'a brass oil lamp burning steadily on a study desk, beside it a glowing golden oil jug and a small funnel ready to refill the reservoir, tall arched window with soft dawn light — the energy carefully maintained before it ever runs low',
  'mc-jeunes-focus-et-baraka': 'a student desk at night with a small stack of closed books with plain spines, one glowing brass lamp casting a tight warm circle of light, a young green sprout growing straight in a small pot just at the edge of the light, quiet blessed ambition',
  'mc-leadership-du-coeur': 'an elegant carved stone fountain in a serene courtyard whose water arcs join into a heart-shaped crown of golden spray at its center, slender arches framing the scene, water catching warm light, leadership that serves from the heart',
  'mc-stress-travail-tawakkul': 'a sturdy wooden desk with a glowing brass lamp and neatly closed ledgers in the foreground, beyond the tall lattice window a calm harbor with a lantern-lit boat resting on mirror-still water, do the work then entrust the rest',
  'mc-habitudes-baraka-40-jours': 'a long garden alley lined with forty small lit lanterns in perfect receding rows leading to an open wrought gate, golden mist, morning dew sparkling, the blessed power of a daily routine',
  'mc-deuil-traverser-la-perte': 'an elegant stone bridge with one graceful tall arch crossing dark still water toward warm dawn light on the far shore, soft petals drifting on the water below, the crossing made possible, quiet dignity',
  'mc-parent-serenite-education': 'a round family table set with three cups of steaming tea and a small closed book, a hanging lamp above casting a warm heart-shaped glow on the table, ordered peaceful home interior at evening, patient serene parenting',
  // ── scènes conservées (recomposition) ──
  'mc-anxiete-apaisee-respirer-nommer': 'a tall arched window at night with one lit candle on the sill, a delicate ribbon of glowing breath curling upward toward stars, quieting breath, calm',
  'mc-burnout-recuperer-l-energie': 'a luminous flower opening on a hillside at dawn, small villages waking below with warm lit windows, soft golden mist restoring the land, gentle renewal',
  'mc-burnout-travail-energie-baraka': 'a two-tier wooden study shelf at night: a glowing brass oil lamp radiating calm golden light on the upper tier, neatly arranged closed books and folded plain papers below, ordered serenity',
  'mc-culpabilite-auto-compassion': 'a folded soft blanket and a steaming cup of tea on a low wooden table, one warm candle, a gentle sun disc rising through mist without face, self-kindness',
  'mc-decider-clarte-mentale': 'a misty valley with two diverging paths, one illuminated by a soft golden beam of light, standing stones marking the way, clarity emerging from fog',
  'mc-ecrans-presence-numerique': 'a quiet desk at night: a closed laptop, a lit candle, a small lattice window with a crescent moon, a sprig of jasmine, conscious rest from screens',
  'mc-elever-un-enfant-serein': 'a warm elegant interior at golden hour: a soft rug with neatly arranged wooden toys and a small rocking horse, a tall arched window with warm light, potted plants, peaceful harmony',
  'mc-parler-en-public-baraka': 'an open book on a carved wooden stand in an ornate hall, one hanging lantern glowing above it, villages visible through tall windows, blessed voice',
  'mc-reussite-equilibre-ambition': 'a bow resting with a single arrow laid across it on a stone ledge, target far on the horizon under a steady star, calm mastery',
  'mc-silence-et-presence-initiation': 'a quiet stone garden with moss, a small still pool and balanced stones, thin mist, one subtle golden ornament glowing faintly, primordial silence',
};

const KEYS = process.argv.length > 2 ? process.argv.slice(2) : Object.keys(S);

async function gen(key, cand, tries = 4) {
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
      await new Promise(res => setTimeout(res, 4000 * t));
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
