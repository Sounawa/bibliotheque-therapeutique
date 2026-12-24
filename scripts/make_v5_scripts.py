#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Transforme les scripts v4 en scripts v5 : mêmes scènes/tailles/logique,
nouveau prompt-mère « masterpiece » + OUT vers .ai-v5-*."""
import re

R = '/home/z/my-project/repos/bibliotheque-therapeutique/scripts'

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

V5_SQ  = f"{CORE}, boutique book-cover artwork of exceptional elegance, balanced square composition with one luminous focal point and calm open space at the bottom, {TAIL}"
V5_W   = f"{CORE}, boutique website hero artwork of exceptional elegance, wide landscape composition filling the entire frame edge to edge with calm open space in the lower third, {TAIL}"
V5_MC  = f"{CORE}, boutique book-cover artwork of exceptional elegance, wide landscape composition with ONE glowing focal point in the upper half and calm open space in the lower third, {TAIL}"

def patch(src, out, subs):
    t = open(f'{R}/{src}').read()
    for pat, repl in subs:
        t, n = re.subn(pat, repl, t, count=1)
        assert n == 1, f'{src}: motif non trouvé: {pat[:40]}'
    open(f'{R}/{out}', 'w').write(t)
    print(f'{out} écrit ({len(t)} octets)')

patch('gen-album-v4.mjs', 'gen-album-v5.mjs', [
    (r"const OUT = '[^']+';", f"const OUT = '{R}/../.ai-v5-alb';"),
    (r"const BASE_SQ = '[^']*';", f"const BASE_SQ = '{V5_SQ}';"),
    (r"const BASE_W = '[^']*';",  f"const BASE_W = '{V5_W}';"),
])
patch('gen-covers-v4.mjs', 'gen-covers-v5.mjs', [
    (r"const OUT = '[^']+';", f"const OUT = '{R}/../.ai-v5-cov';"),
    (r"const BASE = '[^']*';",   f"const BASE = '{V5_SQ}';"),
])
patch('gen-mc-v4.mjs', 'gen-mc-v5.mjs', [
    (r"const OUT = '[^']+';", f"const OUT = '{R}/../.ai-v5-mc';"),
    (r"const BASE = '[^']*';",   f"const BASE = '{V5_MC}';"),
])
