#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Reconstruit gen-mc-v5.mjs : scènes extraites de gen-mc-v4.mjs + gabarit v4b (a/b, reprise).
Placeholders @@..@@ pour éviter tout conflit d'accolades avec le JS/les f-strings."""
import re

R = '/home/z/my-project/repos/bibliotheque-therapeutique/scripts'
V4 = open(f'{R}/gen-mc-v4.mjs').read()
S = re.search(r'const S = \{.*?\n\};', V4, re.S).group(0)

CORE = ('An award-winning masterpiece of premium painterly digital illustration, museum-grade craftsmanship, '
        'ultra-refined oil brushwork with exquisite fine detail throughout, cinematic realism, deep multi-layered '
        'atmospheric perspective, masterful volumetric moonlight and golden god-rays, luminous mist with delicate '
        'gradations, dramatic chiaroscuro depth, rich yet restrained palette: deep midnight navy (#0a0f1c), warm '
        'antique gold (#c9a227), soft cream (#f2e8cf), subtle ornamental arabesque details woven naturally into '
        'architecture objects and nature')
TAIL = ('flawless rendering without artifacts or stray marks, luminous night atmosphere, absolutely no people, '
        'no silhouettes, no faces, no hands, no body parts, no anthropomorphic faces on any object, plain '
        'featureless sun and moon without any face, only objects architecture and nature, no text, no letters, '
        'no words, no calligraphy, no glyphs or characters of any script, plain pages plain banners plain surfaces, '
        'no flags, no pennants, no framed pictures, no portraits, no curtains, no watermark, no border, no frame')
V5_MC = (f"{CORE}, boutique book-cover artwork of exceptional elegance, wide landscape composition with ONE glowing "
         f"focal point in the upper half and calm open space in the lower third, {TAIL}")

TPL = """// Masterclasses v5 — toutes les 56 covers, prompt-mère masterpiece, 2 candidats a/b, reprise sur interruption.
// Usage : node scripts/gen-mc-v5.mjs [slug...]
import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';

const OUT = '@@OUT@@';
const LOG = `${OUT}/gen5.log`;
fs.mkdirSync(`${OUT}/a`, { recursive: true });
fs.mkdirSync(`${OUT}/b`, { recursive: true });
const log = (m) => { const line = `[${new Date().toISOString().slice(11, 19)}] ${m}`; console.log(line); fs.appendFileSync(LOG, line + '\\n'); };

const BASE = '@@BASE@@';

@@SCENES@@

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
log(`\\nGénéré: ${ok} | ÉCHECS: ${fail.length ? fail.join(', ') : 'aucun'}`);
process.exit(fail.length ? 1 : 0);
"""
# Liste curée : les 56 slugs réellement utilisés par le site (ORDER de gen-mc-v4.mjs)
# AVANT le remplacement de @@SCENES@@ (sinon le motif n'existe plus)
order = re.search(r'const ORDER = \[(.*?)\];', V4, re.S).group(1)
TPL = TPL.replace('@@SCENES@@\n\nconst KEYS = process.argv.length > 2 ? process.argv.slice(2) : Object.keys(S);',
                  '@@SCENES@@\n\nconst ORDER = [' + order + '];\n\nconst KEYS = process.argv.length > 2 ? process.argv.slice(2) : ORDER;')

TPL = TPL.replace('@@OUT@@', '/home/z/my-project/repos/bibliotheque-therapeutique/.ai-v5-mc')
TPL = TPL.replace('@@BASE@@', V5_MC)
TPL = TPL.replace('@@SCENES@@', S)
open(f'{R}/gen-mc-v5.mjs', 'w').write(TPL)
print(f'gen-mc-v5.mjs reconstruit ({len(TPL)} octets)')
