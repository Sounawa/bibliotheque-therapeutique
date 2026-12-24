#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Compositing v4 : applique les choix a|b (picks.json) → public/images (album/ + hero.png).
Usage: python3 scripts/compose_album_v4.py picks.json
picks.json = {"f1": "a", "f2": "b", "hero-accueil": "a", ...} (clé absente → garde l'existant)."""
import json, sys, shutil, os
from PIL import Image

SRC = '/home/z/my-project/repos/bibliotheque-therapeutique/.ai-alb-v4'
PUB = '/home/z/my-project/repos/bibliotheque-therapeutique/public/images'

picks = json.load(open(sys.argv[1]))
n = 0
for key, cand in picks.items():
    src = f'{SRC}/{cand}/{key}.png'
    assert os.path.exists(src), f'manquant: {src}'
    if key == 'hero-accueil':
        dst = f'{PUB}/hero.png'
    else:
        dst = f'{PUB}/album/{key}.png'
    shutil.copyfile(src, dst)
    im = Image.open(dst)
    print(f'{key} ← {cand}  {im.size}  {os.path.getsize(dst)//1024} Ko')
    n += 1
print(f'\n{n} images compositées vers public/images')
