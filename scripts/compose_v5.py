#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Compositing v5 : picks.json {famille: {clé: 'a'|'b'|'1'|'2'}} → public/images/.
Usage: python3 scripts/compose_v5.py picks.json [famille...]"""
import json, sys, os, shutil
from PIL import Image

R = '/home/z/my-project/repos/bibliotheque-therapeutique'
picks = json.load(open(sys.argv[1]))
fams = sys.argv[2:] or list(picks)

def src(fam, key, cand):
    if fam == 'album':
        return f'{R}/.ai-v5-alb/{cand}/{key}.png'
    if fam == 'mc':
        return f'{R}/.ai-v5-mc/{cand}/{key}.png'
    return f'{R}/.ai-v5-cov/{key}-c{cand}.png'  # covers: cand = 1|2

def dst(fam, key):
    if fam == 'album':
        return f'{R}/public/images/hero.png' if key == 'hero-accueil' else f'{R}/public/images/album/{key}.png'
    if fam == 'mc':
        return f'{R}/public/images/mc/{key}.png'
    name = {'le-port-interieur-podcast': 'port-interieur', 'qalb-salim-podcast': 'qalb'}.get(key, key.replace('-podcast', ''))
    return f'{R}/public/images/cover-{name}.png'

n = 0
for fam in fams:
    for key, cand in picks[fam].items():
        s, d = src(fam, key, cand), dst(fam, key)
        if not os.path.exists(s):
            if os.path.exists(d):
                print(f'[{fam}] {key} ← {cand}  candidat absent (recycle), cible déjà compositée → skip')
                continue
            raise SystemExit(f'manquant: {s}')
        shutil.copyfile(s, d)
        im = Image.open(d)
        print(f'[{fam}] {key} ← {cand}  {im.size}  {os.path.getsize(d) // 1024} Ko')
        n += 1
print(f'\n{n} images compositées')
