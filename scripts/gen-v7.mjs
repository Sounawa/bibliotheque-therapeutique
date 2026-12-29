// v7 — tour de qualité dirigé sur 4 images encore notées 9,5 avec un défaut réel vu à l'œil :
//   1. cover-journal-de-bord : triple lune (symbole ambigu) → une seule lune + arc d'étoiles
//   2. mc-deuil-mer-de-l-ame : ornements dorés aux 4 coins (cadre interdit par la charte)
//   3. mc-reussite-equilibre-ambition : arc posé illisible → tour au reflet parfait (ambition équilibrée)
//   4. t-colere-universel : éclair central menaçant → orage qui S'ÉLOIGNE, lune qui revient
// 2 candidats par image, reprise sur interruption. Aucun remplacement automatique : sélection visuelle.
import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';

const OUT = '/home/z/my-project/repo/.ai-v7';
const LOG = `${OUT}/gen7.log`;
fs.mkdirSync(`${OUT}/a`, { recursive: true });
fs.mkdirSync(`${OUT}/b`, { recursive: true });
const log = (m) => { const line = `[${new Date().toISOString().slice(11, 19)}] ${m}`; console.log(line); fs.appendFileSync(LOG, line + '\n'); };

const ANTI = 'The scene is the real boundless world filling the entire image edge to edge: it is NOT a painting on a wall, NOT a picture hanging anywhere, NOT inside any frame, and there is no ornamental border of any kind; landscape sky and water extend naturally beyond every edge';
const ANTI_COINS = ANTI + '; absolutely no corner ornaments, no decorative flourishes in the four corners, no map-style border, no antique map aesthetics, no golden filigree at the image edges';

const BASE_SQ = 'An award-winning masterpiece of premium painterly digital illustration, museum-grade craftsmanship, ultra-refined oil brushwork with exquisite fine detail throughout, cinematic realism, deep multi-layered atmospheric perspective, masterful volumetric moonlight and golden god-rays, luminous mist with delicate gradations, dramatic chiaroscuro depth, rich yet restrained palette: deep midnight navy (#0a0f1c), warm antique gold (#c9a227), soft cream (#f2e8cf), subtle ornamental arabesque details woven naturally into architecture objects and nature, boutique book-cover artwork of exceptional elegance, balanced square composition with one luminous focal point and calm open space at the bottom, flawless rendering without artifacts or stray marks, luminous night atmosphere, absolutely no people, no silhouettes, no faces, no hands, no body parts, no anthropomorphic faces on any object, plain featureless sun and moon without any face, only objects architecture and nature, no text, no letters, no words, no calligraphy, no glyphs or characters of any script, completely blank pages completely blank paper, plain pages plain banners plain surfaces, no flags, no pennants, no framed pictures, no portraits, no curtains, no watermark, no border, no frame';

const BASE_MC = 'An award-winning masterpiece of premium painterly digital illustration, museum-grade craftsmanship, ultra-refined oil brushwork with exquisite fine detail throughout, cinematic realism, deep multi-layered atmospheric perspective, masterful volumetric moonlight and golden god-rays, luminous mist with delicate gradations, dramatic chiaroscuro depth, rich yet restrained palette: deep midnight navy (#0a0f1c), warm antique gold (#c9a227), soft cream (#f2e8cf), subtle ornamental arabesque details woven naturally into architecture objects and nature, boutique book-cover artwork of exceptional elegance, wide landscape composition with ONE glowing focal point in the upper half and calm open space in the lower third, flawless rendering without artifacts or stray marks, luminous night atmosphere, absolutely no people, no silhouettes, no faces, no hands, no body parts, no anthropomorphic faces on any object, plain featureless sun and moon without any face, only objects architecture and nature, no text, no letters, no words, no calligraphy, no glyphs or characters of any script, plain pages plain banners plain surfaces, no flags, no pennants, no framed pictures, no portraits, no curtains, no watermark, no border, no frame';

// clé → [taille, base, scène A, scène B]
const S = {
  'cover-journal-de-bord.png': ['1024x1024', BASE_SQ,
    'an open leather journal with plain blank cream pages on an elegant dark navy desk, a golden quill resting on the page as if just set down, ONE single radiant full moon glowing high in the night window, a delicate arc of tiny golden stars crossing the deep navy sky above like a journey already written, warm brass lamp glow pooling on the desk, quiet midnight study',
    'an open leather journal with plain blank cream pages on an elegant dark navy desk, a golden quill resting on the page, a small brass inkwell beside it, ONE luminous crescent moon in the upper corner of the night window, a faint trail of tiny golden stars arcing softly across the sky, warm lamp glow with long soft shadows, quiet midnight study, profound calm'],
  'mc-deuil-mer-de-l-ame.png': ['1152x864', BASE_MC, ANTI_COINS,
    'a small wooden barque with one lit lantern drifting on a vast calm dark sea, a few soft petals floating on the gentle water around the hull, the sea stretching boundless to every edge of the frame, a faint golden shore glow far away on the horizon, thin luminous mist over the water, immense quiet starry sky above',
    'a small wooden barque with one glowing lantern crossing a boundless calm dark sea at night, delicate petals drifting on the water surface, the far horizon holding a soft warm golden light like a distant gentle shore, dense fine stars overhead, deep peaceful vastness filling every edge of the frame'],
  'mc-reussite-equilibre-ambition.png': ['1152x864', BASE_MC,
    'a slender elegant stone tower rising from perfectly still dark water, its reflection mirrored below the waterline with flawless symmetry, a lit brass lantern glowing at its top, the full moon high above, ambition held in perfect balance between sky and depth, thin mist on the water',
    'a graceful minaret-like stone tower standing in calm dark water at night, its exact reflection stretching downward into the deep still water, one warm lantern glowing at the summit, a radiant full moon and fine stars above, mist drifting low across the waterline, quiet mastery and rooted ambition'],
  't-colere-universel.png': ['1024x1024', BASE_SQ,
    'a lake at night just after the storm: the very last faint lightning glimmering far away behind the hills at the horizon edge, the sky already clearing with the full moon breaking through thinning clouds, the mirror-calm water reflecting only the moon, thin mist drifting low over the shore, calm returning',
    'a mirror-calm night lake under a reappearing full moon breaking through thin storm clouds, one tiny distant lightning flicker dissolving behind the far hills at the edge of the sky, reeds and shore stones in the foreground, gentle mist, the storm gone, stillness restored'],
};

async function gen(zai, key, variant, [size, base, sceneA, sceneB], anti) {
  const scene = variant === 'a' ? sceneA : sceneB;
  const prompt = `${base} ${scene}, ${anti}`;
  const out = `${OUT}/${variant}/${key}`;
  if (fs.existsSync(out) && fs.statSync(out).size > 10000) { log(`${key} ${variant}: déjà présent, ignoré`); return; }
  for (let attempt = 1; attempt <= 12; attempt++) {
    try {
      const r = await zai.images.generations.create({ prompt: `${base} Scene: ${scene}, ${anti}`, size });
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
  for (const [key, spec] of Object.entries(S)) {
    await gen(zai, key, 'a', spec, spec[2] === undefined ? ANTI : (key === 'mc-deuil-mer-de-l-ame.png' ? ANTI_COINS : ANTI));
    await gen(zai, key, 'b', spec, key === 'mc-deuil-mer-de-l-ame.png' ? ANTI_COINS : ANTI);
  }
  log('Génération v7 terminée.');
}
main().catch(e => { log('FATAL: ' + e.message); process.exit(1); });
