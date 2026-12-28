// v6b — passe de boost dirigée sur les 42 images notées 9,5 : même métaphore, un élément
// narratif renforcé par scène (trajectoire de lumière, reflet parfait, halo narratif).
// 2 candidats par image, reprise sur interruption. Échange uniquement si la candidate gagne.
import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';

const OUT = '/home/z/my-project/bt-v6b/.ai-v6b';
const LOG = `${OUT}/gen6b.log`;
fs.mkdirSync(`${OUT}/a`, { recursive: true });
fs.mkdirSync(`${OUT}/b`, { recursive: true });
const log = (m) => { const line = `[${new Date().toISOString().slice(11, 19)}] ${m}`; console.log(line); fs.appendFileSync(LOG, line + '\n'); };

const ANTI = 'The scene is the real boundless world filling the entire image edge to edge: it is NOT a painting on a wall, NOT a picture hanging anywhere, NOT inside any frame, and there is no ornamental border of any kind; landscape sky and water extend naturally beyond every edge';

const BASE_SQ = 'An award-winning masterpiece of premium painterly digital illustration, museum-grade craftsmanship, ultra-refined oil brushwork with exquisite fine detail throughout, cinematic realism, deep multi-layered atmospheric perspective, masterful volumetric moonlight and golden god-rays, luminous mist with delicate gradations, dramatic chiaroscuro depth, rich yet restrained palette: deep midnight navy (#0a0f1c), warm antique gold (#c9a227), soft cream (#f2e8cf), subtle ornamental arabesque details woven naturally into architecture objects and nature, boutique book-cover artwork of exceptional elegance, balanced square composition with one luminous focal point and calm open space at the bottom, flawless rendering without artifacts or stray marks, luminous night atmosphere, absolutely no people, no silhouettes, no faces, no hands, no body parts, no anthropomorphic faces on any object, plain featureless sun and moon without any face, only objects architecture and nature, no text, no letters, no words, no calligraphy, no glyphs or characters of any script, completely blank pages completely blank paper, plain pages plain banners plain surfaces, no flags, no pennants, no framed pictures, no portraits, no curtains, no watermark, no border, no frame';

const BASE_MC = 'An award-winning masterpiece of premium painterly digital illustration, museum-grade craftsmanship, ultra-refined oil brushwork with exquisite fine detail throughout, cinematic realism, deep multi-layered atmospheric perspective, masterful volumetric moonlight and golden god-rays, luminous mist with delicate gradations, dramatic chiaroscuro depth, rich yet restrained palette: deep midnight navy (#0a0f1c), warm antique gold (#c9a227), soft cream (#f2e8cf), subtle ornamental arabesque details woven naturally into architecture objects and nature, boutique book-cover artwork of exceptional elegance, wide landscape composition with ONE glowing focal point in the upper half and calm open space in the lower third, flawless rendering without artifacts or stray marks, luminous night atmosphere, absolutely no people, no silhouettes, no faces, no hands, no body parts, no anthropomorphic faces on any object, plain featureless sun and moon without any face, only objects architecture and nature, no text, no letters, no words, no calligraphy, no glyphs or characters of any script, plain pages plain banners plain surfaces, no flags, no pennants, no framed pictures, no portraits, no curtains, no watermark, no border, no frame';

const BASE_W = 'An award-winning masterpiece of premium painterly digital illustration, museum-grade craftsmanship, ultra-refined oil brushwork with exquisite fine detail throughout, cinematic realism, deep multi-layered atmospheric perspective, masterful volumetric moonlight and golden god-rays, luminous mist with delicate gradations, dramatic chiaroscuro depth, rich yet restrained palette: deep midnight navy (#0a0f1c), warm antique gold (#c9a227), soft cream (#f2e8cf), subtle ornamental arabesque details woven naturally into architecture objects and nature, boutique website hero artwork of exceptional elegance, wide landscape composition filling the entire frame edge to edge with calm open space in the lower third, flawless rendering without artifacts or stray marks, luminous night atmosphere, absolutely no people, no silhouettes, no faces, no hands, no body parts, no anthropomorphic faces on any object, plain featureless sun and moon without any face, only objects architecture and nature, no text, no letters, no words, no calligraphy, no glyphs or characters of any script, plain pages plain banners plain surfaces, no flags, no pennants, no framed pictures, no portraits, no curtains, no watermark, no border, no frame';

// clé = nom du fichier déployé → [taille, base, scène affinée]
const S = {
  // ─── Vague 1 : héros + covers podcasts ───
  'hero.png': ['1344x768', BASE_W, 'a vast majestic nocturnal library hall, towering wooden shelves of closed plain-spined books receding into deep atmospheric perspective on both sides, a long navy carpet leading to a central reading table where one warm brass lantern glows over a closed gilded book, one shelf niche radiating a soft heart-shaped golden glow above the table, tall arched windows revealing a starry night sky, golden god-rays falling from the high windows across the hall, thin luminous mist floating on the floor'],
  'cover-alchimie.png': ['1024x1024', BASE_SQ, 'an ornate oval gold mirror glowing like a luminous portal, a radiant crescent moon reflected inside its glass, three tall apothecary bottles glowing softly from within like captured starlight in a graduated row, delicate silver dust particles drifting through one diagonal beam of moonlight, dark alchemist study with arabesque shelves receding into depth'],
  'cover-cap-long.png': ['1024x1024', BASE_SQ, 'a grand brass ship rudder mounted with a glowing compass rose at its center, floating above a calm open sea at night, a long golden horizon line stretching to the far edge, a subtle luminous wake trail of light marking the voyage behind the emblem, dense fine stars above, steady direction and enduring voyage'],
  'cover-comptabilite.png': ['1024x1024', BASE_SQ, 'an elegant antique brass balance scale glowing warmly on a stack of three closed leather registers with plain spines, one pan holding a small radiant golden star, the other pan holding a plain folded paper, the beam perfectly balanced, one lit candle beside, fine stars through a lattice window, dark wooden desk'],
  'cover-qalb.png': ['1024x1024', BASE_SQ, 'a majestic golden geometric heart with fine arabesque filigree, one luminous crack across it healed with flowing molten gold catching the light with tiny golden sparks, radiant light bursting gently from the repaired seam, a thin crescent moon above, deep navy background with soft golden mist'],
  'cover-journal-de-bord.png': ['1024x1024', BASE_SQ, 'an open leather journal with plain blank cream pages, a golden quill resting on it as if just set down, three moon phases aligned in a graceful arc above the desk glowing softly each in turn, warm brass lamp glow, fine stars at the window, quiet midnight study'],
  'hero-musulman.png': ['1152x864', BASE_MC, 'a majestic serene mosque courtyard at dawn, grand elegant arches framing the scene on both sides, a long still reflecting pool stretching toward a graceful dome and minaret glowing with the first golden light, a radiant crescent moon floating above the dome mirrored perfectly in the pool, fine mist over the water, perfect one-point symmetry'],
  'hero-universel.png': ['1152x864', BASE_MC, 'a vast calm valley at sunrise filling the entire wide frame edge to edge, a single radiant sun cresting the far ridge with long golden god-rays sweeping across soft rolling hills, a winding gentle river catching the light and leading the eye through the valley, thin luminous mist in the hollows, deep navy-to-gold gradient sky with fading stars'],

  // ─── Vague 2 : albums 9,5/9,5 ───
  'f1-n1.png': ['1024x1024', BASE_SQ, 'a single radiant star igniting over a calm night sea, its light path shimmering on the water toward the viewer, a closed book resting on the shore rocks in the foreground, the very beginning of the journey'],
  'f2.png': ['1024x1024', BASE_SQ, 'a refined night study desk by an arched window with dawn light, a glowing brass oil lamp casting a warm pool of light over one closed book with plain spine and neatly folded plain papers, a thin crescent moon rising over distant rooftops seen through the arch, quiet professional devotion'],
  'f2-n1.png': ['1024x1024', BASE_SQ, 'a solid stone bench under an ornate arch with one lit lantern hanging steady beside it, a long shaft of dawn light falling exactly on the empty bench seat, mist receding down a silent street, the worker\u2019s foundation before the day'],
  'f2-n2.png': ['1024x1024', BASE_SQ, 'a workplace shelf at night with a glowing brass lantern casting a soft cone of light over a neat row of closed books with plain spines and one small potted plant, deep calm focus'],
  'f3-n3.png': ['1024x1024', BASE_SQ, 'a small house with one warm lit window built into moonlit sand dunes under one bright star, a gentle path of lantern light leading to the door, enduring presence, quiet perseverance'],
  'f4-n2.png': ['1024x1024', BASE_SQ, 'a small village sleeping under one wide beam of golden starlight falling from a single radiant star, warm windows glowing softly, mist in the valley, watchful benevolent eye of the night sky'],
  'f5.png': ['1024x1024', BASE_SQ, 'a warm cozy nursery corner at night, a small neatly made bed with navy blanket, a wooden rocking horse, toys arranged in order on a soft rug, a glowing lantern casting gentle light, crescent moon at the arched window, tenderness without any person'],
  'f5-n1.png': ['1024x1024', BASE_SQ, 'a lit lantern resting gently on a windowsill beside a small potted plant, its warm glow softly reflected in the window glass, dawn mist softening the world outside, filling one\u2019s own light first'],
  'f5-n3.png': ['1024x1024', BASE_SQ, 'a cottage with warm lit windows beside a great tree adorned with delicate golden garlands of light, a soft path of small glowing lanterns leading to the door, blessed household abundance'],
  'f6-n1.png': ['1024x1024', BASE_SQ, 'a golden chalice being filled by a thin stream of luminous light pouring from a radiant star above, the light rippling gently where it lands, filling oneself before giving'],
  'f6-n3.png': ['1024x1024', BASE_SQ, 'a stone cottage at dusk with a warm hearth glow through its windows, firewood neatly stacked under the eave, a thin curl of smoke rising into the night, the family hearth firmly placed'],
  'f8-n1.png': ['1024x1024', BASE_SQ, 'an open book with blank pages on a low table between two small empty chairs facing each other, a warm lamp glowing between them, stars at the window, a shared evening ritual'],
  't-anxiete-universel.png': ['1024x1024', BASE_SQ, 'a single lit candle standing on a seaside rock, a small perfect circle of warm light around the flame, calm dark water all around, thin mist, a vast quiet sky with faint stars, anxiety dissolved into stillness'],
  't-colere-musulman.png': ['1024x1024', BASE_SQ, 'a stone incense brazier with a gentle curl of fragrant smoke rising beside a carved fountain whose flowing water catches golden light, white flowers floating on the basin, fire transformed into perfume'],
  't-culpabilite-universel.png': ['1024x1024', BASE_SQ, 'a tall stone archway standing deep in a misty forest, a doorway of warm radiant light opening at its center, a clear path of soft light leading to it between mossy stones, guilt released'],
  't-tristesse-musulman.png': ['1024x1024', BASE_SQ, 'mountain ridges at dawn with a slender minaret catching the very first golden light of the sun cresting the ridge, a winding path descending into the waking valley below, thin mist lifting, after the night comes dawn'],

  // ─── Vague 3 : masterclass 9,5/9,5 ───
  'mc-anxiete-apaisee-respirer-nommer.png': ['1152x864', BASE_MC, 'a tall arched window at night with one lit candle on the sill, a delicate ribbon of glowing breath light flowing gently outward from the candle toward the crescent moon, soft mist, naming what breathes'],
  'mc-anxiete-presence-apaisante.png': ['1152x864', BASE_MC, 'a still lake at night reflecting a full moon in perfect concentric ripples of light, reeds at the shore, a single lotus glowing softly near the water edge, profound calming presence'],
  'mc-burnout-travail-energie-baraka.png': ['1152x864', BASE_MC, 'a two-tier wooden study shelf at night, a glowing brass oil lamp radiating a rich cone of golden light over neatly arranged closed books with plain spines, a small vase with golden wheat ears on the lower tier, the baraka of steady work'],
  'mc-decider-clarte-mentale.png': ['1152x864', BASE_MC, 'a misty valley with two diverging paths, one illuminated by a soft golden beam of light while the other fades into mist, a standing stone at the junction glowing gently, clarity of decision'],
  'mc-decisions-et-silence.png': ['1152x864', BASE_MC, 'a solitary stone arch in a quiet garden, one hanging lantern glowing steadily beneath it casting a perfect circle of light on the ground, a still reflecting pool behind, silence before decisions'],
  'mc-elever-un-enfant-serein.png': ['1152x864', BASE_MC, 'a warm elegant interior at golden hour, a soft rug with neatly arranged wooden toys and a small rocking horse, low golden sunlight through the lattice window, a serene protected space for growing'],
  'mc-energie-pro-prevenir-burnout.png': ['1152x864', BASE_MC, 'a clear river flowing steadily through green-gold prairies toward distant mountains under a rising sun, the water catching light in a steady rhythm, enduring energy'],
  'mc-estime-miroir-interieur.png': ['1152x864', BASE_MC, 'an ornate gold mirror standing in a garden courtyard at night, reflecting a serene fountain and a crescent moon instead of any person, gentle light around the mirror frame, the inner mirror'],
  'mc-etudiants-focus-et-sens.png': ['1152x864', BASE_MC, 'a majestic library hall with towering bookshelves of closed plain-spined books, one radiant geometric lantern of light glowing above the central desk, shafts of moonlight through tall windows, focus and meaning'],
  'mc-jeunes-focus-et-baraka.png': ['1152x864', BASE_MC, 'a wooden desk at night with a stack of closed books with plain spines, a glowing brass lamp, a paper plane resting ready on the edge, a crescent moon rising outside the window, youth in steady motion'],
  'mc-lacher-prise-art-d-accepter.png': ['1152x864', BASE_MC, 'an autumn river letting golden leaves drift gently over a small waterfall, amber and gold tones under a soft moon, mist rising, the grace of letting go'],
  'mc-leadership-du-coeur.png': ['1152x864', BASE_MC, 'a serene courtyard with a carved fountain of flowing water at its center catching golden light, arches framing a crescent moon above, leading from the heart'],
  'mc-meditation-construire-sa-pratique.png': ['1152x864', BASE_MC, 'a stack of balanced zen stones on a mossy ledge in morning mist, one subtle golden ornament glowing between the stones, a thin ray of light falling on the stack, building day after day'],
  'mc-parler-en-public-baraka.png': ['1152x864', BASE_MC, 'an open book with blank pages on a carved wooden stand in an ornate hall, one hanging lantern glowing warmly above it, gentle rays of light spreading from the open book, words that carry blessing'],
  'mc-parler-en-public-presence.png': ['1152x864', BASE_MC, 'a graceful wooden podium beneath a stone arch lit by a single warm spotlight from above, elegant empty seats in soft shadow, quiet confident presence'],
  'mc-silence-et-presence-initiation.png': ['1152x864', BASE_MC, 'a quiet stone garden with moss, a small still pool holding a perfect reflection of the crescent moon, balanced stones at the water edge, thin mist, initiation into silence'],
  'mc-stress-au-travail-sakina.png': ['1152x864', BASE_MC, 'calm mountains mirrored perfectly in a still lake, a lotus flower glowing softly near the shore, thin mist, one wide beam of serene light from above, profound sakina'],
  'mc-stress-travail-tawakkul.png': ['1152x864', BASE_MC, 'a two-tier wooden study shelf at night with a glowing brass oil lamp on the upper tier casting a calm golden cone of light, neatly arranged closed books with plain spines below, a crescent moon visible through the small window beside, trust after effort'],
};

const KEYS = process.argv.length > 2 ? process.argv.slice(2) : Object.keys(S);

async function gen(key, cand, tries = 10) {
  const out = `${OUT}/${cand}/${key}`;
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
  if (fs.existsSync(`${OUT}/${c}/${k}`)) continue;
  if (await gen(k, c)) ok++; else fail.push(`${k}/${c}`);
}
log(`\nGénéré: ${ok} | ÉCHECS: ${fail.length ? fail.join(', ') : 'aucun'}`);
