#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Compositing v4b : applique les choix a|b (picks json) → public/images/mc/<slug>.png.
Usage: python3 scripts/compose_mc_v4b.py picks.json"""
import json, sys, shutil, os
from PIL import Image

SRC = '/home/z/my-project/repos/bibliotheque-therapeutique/.ai-mc-v4b'
PUB = '/home/z/my-project/repos/bibliotheque-therapeutique/public/images/mc'

picks = json.load(open(sys.argv[1]))
n = 0
for slug, cand in picks.items():
    src = f'{SRC}/{cand}/{slug}.png'
    assert os.path.exists(src), f'manquant: {src}'
    dst = f'{PUB}/{slug}.png'
    shutil.copyfile(src, dst)
    im = Image.open(dst)
    print(f'{slug} ← {cand}  {im.size}  {os.path.getsize(dst)//1024} Ko')
    n += 1
print(f'\n{n} images compositées vers public/images/mc')
