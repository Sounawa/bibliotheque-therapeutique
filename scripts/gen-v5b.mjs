// v5b — re-tirage ciblé : 20 mc v4b conservées (scènes inédites) + 6 v5 notées avec réserves (scènes corrigées).
// Candidat unique 'c' : .ai-v5-mc/c/*.png et .ai-v5-alb/c/*.png. Reprise sur interruption.
// Usage : node scripts/gen-v5b.mjs [slug...]
import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';

const R = '/home/z/my-project/repos/bibliotheque-therapeutique';
const OUT = { mc: `${R}/.ai-v5-mc/c`, alb: `${R}/.ai-v5-alb/c` };
for (const d of Object.values(OUT)) fs.mkdirSync(d, { recursive: true });
const LOG = `${R}/.ai-v5-mc/gen5b.log`;
const log = (m) => { const line = `[${new Date().toISOString().slice(11, 19)}] ${m}`; console.log(line); fs.appendFileSync(LOG, line + '\n'); };

const BASE = 'An award-winning masterpiece of premium painterly digital illustration, museum-grade craftsmanship, ultra-refined oil brushwork with exquisite fine detail throughout, cinematic realism, deep multi-layered atmospheric perspective, masterful volumetric moonlight and golden god-rays, luminous mist with delicate gradations, dramatic chiaroscuro depth, rich yet restrained palette: deep midnight navy (#0a0f1c), warm antique gold (#c9a227), soft cream (#f2e8cf), subtle ornamental arabesque details woven naturally into architecture objects and nature, boutique book-cover artwork of exceptional elegance, wide landscape composition with ONE glowing focal point in the upper half and calm open space in the lower third, flawless rendering without artifacts or stray marks, luminous night atmosphere, absolutely no people, no silhouettes, no faces, no hands, no body parts, no anthropomorphic faces on any object, plain featureless sun and moon without any face, only objects architecture and nature, no text, no letters, no words, no calligraphy, no glyphs or characters of any script, plain pages plain banners plain surfaces, no flags, no pennants, no framed pictures, no portraits, no curtains, no watermark, no border, no frame';

const S = {
  // ─── 20 mc v4b conservées : scènes inédites (ni v4b ni v5 déjà vues) ───
  'mc-anxiete-presence-apaisante': ['mc', 'a cozy reading corner at night: a woven wicker armchair with a folded plain blanket, a steaming cup on a small wooden stool, a tall arched window with a warm full moon and drifting mist outside, comforting stillness'],
  'mc-colere-apaiser-le-feu': ['mc', 'a calm stone basin of still water at night with a few small floating candles glowing gently, the moon high above, no flames at all, the fire become quiet light, serenity after heat'],
  'mc-colere-miroir-relationnel': ['mc', 'two ornate bronze mirrors standing face to face on a stone floor, a single glowing crescent moon floating between them in the air, quiet chamber, gentle dialogue of reflections'],
  'mc-culpabilite-auto-compassion': ['mc', 'a small round nest resting on a thick branch under a softly glowing lantern, one peaceful sleeping bird inside, fine mist and moonlight warmth, tenderness toward oneself'],
  'mc-decider-clarte-mentale': ['mc', 'a quiet crossroads of two stone paths at night, one straight and clearly lit by a tall brass lantern post, the other fading into mist, the moon high above, decisiveness'],
  'mc-decisions-et-silence': ['mc', 'a scholar night chamber: one closed book resting alone on a wide windowsill, a small brass oil lamp glowing steadily beside it, the moon high over distant rooftops beyond the window, ripened decision in silence'],
  'mc-deuil-traverser-la-perte': ['mc', 'a gentle stone passage of three arches leading from darkness to a luminous opening where a full moon glows over calm water, petals drifting on the floor, the way through grief'],
  'mc-elever-un-enfant-serein': ['mc', 'a sturdy small wooden birdhouse hanging on a solid branch of an old tree, a soft nest visible at its round door, warm lantern glow from a nearby cottage window, steady shelter under moonlight'],
  'mc-energie-pro-prevenir-burnout': ['mc', 'an ancient olive tree resting on a stone terrace, its gnarled trunk calm and full, a small stone bench beside it, moonlit orchard rows fading into mist, preserved energy'],
  'mc-estime-de-soi-solide': ['mc', 'two intact stone columns of an ancient edifice standing side by side on a hilltop under a golden full moon, a firm entablature above them, unwavering dignity, deep night sky'],
  'mc-estime-miroir-interieur': ['mc', 'a small round brass mirror resting on a wooden nightstand, reflecting a single crescent moon through the window, a tiny candle glowing beside it, intimate worth'],
  'mc-habitudes-baraka-40-jours': ['mc', 'neat raised beds of a night garden aligned in perfect rows under a full moon, a small glowing lantern at the head of each bed, dew on the leaves, the quiet reward of daily care'],
  'mc-khushu-priere-vivante': ['mc', 'a plain woven prayer rug laid flat on a stone slab at the shore of a still lake at night, a small brass lantern glowing beside it, the full moon doubled in the water, living devotion in nature'],
  'mc-lacher-prise-art-d-accepter': ['mc', 'a single golden leaf floating down a gentle stream toward a wide calm lake, smooth round stones along the banks, moon glow on the water, the art of letting go'],
  'mc-leadership-conscient': ['mc', 'a warm lantern glowing on a wooden jetty over calm night water, three small empty boats resting quietly at their moorings nearby, gentle guidance without haste, moon above'],
  'mc-leadership-du-coeur': ['mc', 'three stone basins cascading gently one into another in a night garden, water catching golden moonlight at each step, olive trees framing the scene, service that flows downward'],
  'mc-rituel-matin-soir-ancrage': ['mc', 'a serene stone house facade with two lit windows side by side, one glowing soft dawn gold, the other cool moonlight blue, one shared lantern above the door between them, the rhythm of morning and evening'],
  'mc-silence-et-presence-initiation': ['mc', 'a spare quiet room at night with one round floor cushion, a small brass singing bowl resting before it on the floor, a lattice window with a high moon, thin incense smoke rising straight up, first steps in stillness'],
  'mc-stress-au-travail-sakina': ['mc', 'a cleared wooden desk at night with only a steaming cup and a folded plain cloth, a wide open window revealing a calm sea under moonlight, serenity after the storm of tasks'],
  'mc-stress-travail-tawakkul': ['mc', 'a small harbor at night with two boats resting at anchor on glassy water, their small lanterns dimmed, a crescent moon over the silent quay, work done and entrusted'],
  // ─── 6 v5 notées avec réserves : scènes corrigées ───
  't-anxiete-musulman': ['mc', 'a serene domed mosque glowing warm at the edge of still water at night, a single full moon high above with its reflection doubling only in the water, a moored boat with a small lantern, refuge and peace'],
  'mc-jeune-trente-jours-clarte': ['mc', 'a bright golden crescent moon in a deep night sky where stars grow sparse toward one clean bright horizon over a calm sea, clarity earned night after night, fully nocturnal'],
  'mc-parler-en-public-presence': ['mc', 'a majestic brass lantern on a stone pedestal in a vast quiet hall, one strong warm beam of light rising from it toward the vaulted ceiling, generous open space around, the voice that carries'],
  'f1-n2': ['alb', 'an Arab scholar study at night: a brass inkwell and a slender reed pen laid beside a closed book with plain covers on a low carved desk, an arched lattice window with a crescent moon, refined arabesque woodwork'],
  'f4-n1': ['alb', 'a single antique brass hourglass on a plain wooden table, no papers at all, a tall window behind it revealing a full moon over a calm lake, steady patience'],
  'f6-n1': ['alb', 'a golden watering can resting beside a row of small potted plants on a stone sill at night, the nearest pot brimming with soft glowing light, a crescent moon above, fill yourself first to give'],
};

const KEYS = process.argv.length > 2 ? process.argv.slice(2) : Object.keys(S);

async function gen(key) {
  const [fam, scene] = S[key];
  const out = `${OUT[fam]}/${key}.png`;
  for (let t = 1; t <= 8; t++) {
    try {
      const zai = await ZAI.create();
      const r = await zai.images.generations.create({ prompt: `${BASE}. Scene: ${scene}`, size: '1152x864' });
      const b = Buffer.from(r.data[0].base64, 'base64');
      if (b.length < 50000) throw new Error(`trop petit: ${b.length}`);
      fs.writeFileSync(out, b);
      log(`${key}: OK essai ${t} (${Math.round(b.length / 1024)} Ko)`);
      return true;
    } catch (e) {
      log(`${key}: essai ${t} — ${String(e).slice(0, 70)}`);
      await new Promise(res => setTimeout(res, Math.min(90000, 8000 * t)));
    }
  }
  return false;
}

let ok = 0; const fail = [];
for (const k of KEYS) {
  const fam = S[k][0];
  if (fs.existsSync(`${OUT[fam]}/${k}.png`)) continue;
  if (await gen(k)) ok++; else fail.push(k);
}
log(`\nGénéré: ${ok} | ÉCHECS: ${fail.length ? fail.join(', ') : 'aucun'}`);
process.exit(fail.length ? 1 : 0);
