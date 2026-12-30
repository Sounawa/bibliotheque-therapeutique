// v9 — « c'est les meilleurs ça ou pas ? » : réponse par les faits.
// La grille v8 est à 104/105 images 10/10 ; la dernière à 9,5 est mc-couple-et-baraka
// (conservée v8 faute de candidate meilleure). Tour v9 : 3 concepts INÉDITS
// (pas de re-tirage des scènes v6/v7/v8), 2 candidats chacun, sélection visuelle stricte.
// Concepts choisis sans collision avec les scènes déjà utilisées :
//   A. la théière qui donne : un filet doré versé dans deux tasses (la baraka qui se partage)
//   B. la terrasse sur la mer : table dressée sous la Voie lactée (le foyer ouvert sur l'immense paix)
//   C. la maison bénie : fenêtre dorée + palmier-dattier chargé (la baraka qui déborde du foyer)
import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';

const OUT = '/home/z/my-project/repos/bibliotheque-therapeutique/.ai-v9';
const LOG = `${OUT}/gen9.log`;
fs.mkdirSync(`${OUT}/a`, { recursive: true });
fs.mkdirSync(`${OUT}/b`, { recursive: true });
const log = (m) => { const line = `[${new Date().toISOString().slice(11, 19)}] ${m}`; console.log(line); fs.appendFileSync(LOG, line + '\n'); };

const ANTI = 'The scene is the real boundless world filling the entire image edge to edge: it is NOT a painting on a wall, NOT a picture hanging anywhere, NOT inside any frame, and there is no ornamental border of any kind; landscape sky and water extend naturally beyond every edge; absolutely no corner ornaments, no decorative flourishes in the four corners, no map-style border, no antique map aesthetics, no golden filigree at the image edges';

const BASE_MC = 'An award-winning masterpiece of premium painterly digital illustration, museum-grade craftsmanship, ultra-refined oil brushwork with exquisite fine detail throughout, cinematic realism, deep multi-layered atmospheric perspective, masterful volumetric moonlight and golden god-rays, luminous mist with delicate gradations, dramatic chiaroscuro depth, precise single-source lighting, flawless material rendering of brass patina wood grain and stone texture, refined color harmony, gallery-print quality, rich yet restrained palette: deep midnight navy (#0a0f1c), warm antique gold (#c9a227), soft cream (#f2e8cf), subtle ornamental arabesque details woven naturally into architecture objects and nature, boutique book-cover artwork of exceptional elegance, wide landscape composition with ONE glowing focal point in the upper half and calm open space in the lower third, flawless rendering without artifacts or stray marks, luminous night atmosphere, absolutely no people, no silhouettes, no faces, no hands, no body parts, no anthropomorphic faces on any object, plain featureless sun and moon without any face, only objects architecture and nature, no text, no letters, no words, no calligraphy, no glyphs or characters of any script, completely blank pages completely blank paper, plain pages plain banners plain surfaces, no flags, no pennants, no framed pictures, no portraits, no curtains, no watermark, no border, no frame';

// clé → [taille, scène A, scène B]
const S = {
  'mc-couple-et-baraka': ['1152x864',
    // A — la théière qui donne : le filet d'or versé dans deux tasses
    'an elegant engraved brass teapot pouring a graceful golden arc of glowing tea into two porcelain cups sitting side by side on a dark wooden table, the luminous pour as the single focal point, gentle steam rising into a soft golden halo, arabesque lantern glow in the background night, blessed sharing at the heart of the home',
    // B — la terrasse sur la mer : table dressée sous les étoiles
    'a round low wooden tea table dressed for two on a stone terrace above a perfectly calm night sea, a steaming brass teapot two porcelain cups and a small plate of dates arranged with care, the Milky Way arching overhead in a vast starry sky, moonlight laying a golden path across the water, serene boundless peace',
  ],
};

// C — la maison bénie : variante B2 en seconde scène du même couple clé? Non :
// pour rester à 2 candidats par clé avec 3 concepts, on ajoute une clé miroir
// qui ne remplacera pas une image : C est stocké sous 'mc-couple-et-baraka-c'.
const EXTRA = {
  'mc-couple-et-baraka-c': ['1152x864',
    // C1 — la maison bénie au palmier chargé
    'a serene stone home with a warmly glowing golden window under a crescent moon, a laden date palm heavy with ripe golden date clusters standing beside it, a soft lantern by the rounded doorway, a gentle path of moonlit stones leading to the door, quiet blessed household seen from the peaceful night outside',
    // C2 — la cour intérieure bénie : puits, vigne et lampes (le foyer qui nourrit)
    'a tranquil night courtyard around a small stone well with a glowing brass lamp hanging above, a grapevine heavy with luminous golden grapes climbing an arabesque wooden pergola, two low cushions and a tea tray resting beneath the vine, stars above the open sky, abundance gently shared at home',
  ],
};

Object.assign(S, EXTRA);

async function gen(zai, key, variant, scene, size) {
  const prompt = `${BASE_MC} ${scene} ${ANTI}`;
  for (let t = 1; t <= 12; t++) {
    try {
      const r = await zai.images.generations.create({ prompt, size });
      const b64 = (r && (r.data?.[0]?.base64 || r.base64 || r.data?.[0]?.b64_json)) || '';
      if (!b64) throw new Error('réponse sans image');
      const p = `${OUT}/${variant}/${key}.png`;
      fs.writeFileSync(p, Buffer.from(b64, 'base64'));
      log(`${variant}/${key}.png OK (${Math.round(b64.length / 1024)} KB base64)`);
      return true;
    } catch (e) {
      log(`${variant}/${key} essai ${t}/12 échec : ${String(e.message || e).slice(0, 120)}`);
      await new Promise((res) => setTimeout(res, Math.min(60000, 4000 * t * t)));
    }
  }
  log(`${variant}/${key} ABANDON après 12 essais`);
  return false;
}

const zai = await import('z-ai-web-dev-sdk').then((m) => m.default.create?.() || m.default.create || new m.default());
const client = zai.images ? zai : await (async () => { const Z = (await import('z-ai-web-dev-sdk')).default; return Z.create ? Z.create() : new Z(); })();
const jobs = [];
for (const [key, [size, a, b]] of Object.entries(S)) {
  jobs.push(gen(client, key, 'a', a, size));
  jobs.push(gen(client, key, 'b', b, size));
}
const res = await Promise.all(jobs);
log(`Fin : ${res.filter(Boolean).length}/${res.length} réussies`);
