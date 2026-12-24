#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Contrôle pré-push v4 : intégrité des 41 nouvelles images + cohérence public/ ↔ out/ (gh-pages)."""
import os, hashlib, glob
from PIL import Image

PUB = '/home/z/my-project/repos/bibliotheque-therapeutique/public/images'
OUT = '/home/z/my-project/repos/bibliotheque-therapeutique/out/images'
NEW = ['hero.png'] + [os.path.basename(p) for p in glob.glob(f'{PUB}/album/*.png')]

def sha(p):
    return hashlib.sha256(open(p, 'rb').read()).hexdigest()[:12]

bad = []
for k in NEW:
    dst = f'{PUB}/hero.png' if k == 'hero.png' else f'{PUB}/album/{k}'
    try:
        im = Image.open(dst); im.verify()
        im2 = Image.open(dst).convert('L')
        h = im2.histogram()
        nonwhite = 1 - h[255] / sum(h)
        if nonwhite < 0.02: bad.append((k, 'image quasi vide'))
        outp = f'{OUT}/album/{k}' if k != 'hero.png' else f'{OUT}/hero.png'
        if not os.path.exists(outp):
            bad.append((k, 'absent du build out/'))
        elif sha(dst) != sha(outp):
            bad.append((k, 'hash local ≠ build'))
    except Exception as e:
        bad.append((k, str(e)[:50]))

print(f'Vérifiées : {len(NEW)} images (hero + album)')
if bad:
    for k, why in bad: print(f'  ✗ {k} : {why}')
    raise SystemExit(1)
print('✓ Toutes intègres, toutes présentes dans le build, hashes identiques local ↔ out/')
mc = len(glob.glob(f'{OUT}/mc/*.png')); cov = len(glob.glob(f'{OUT}/*.png'))
print(f'Build out/ : mc={mc}, racine images={cov}, album={len(glob.glob(f"{OUT}/album/*.png"))}')
