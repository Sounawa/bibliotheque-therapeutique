#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Feuille de contrôle finale : les 29 gagnantes v8 à taille confortable."""
from PIL import Image, ImageDraw, ImageFont
import os

REPO = '/home/z/my-project/repos/bibliotheque-therapeutique'
V8 = os.path.join(REPO, '.ai-v8')
WINNERS = [
    ('mc-abondance-mental-argent', 'a'), ('mc-burnout-rallumer-la-flamme', 'a'),
    ('mc-burnout-recuperer-l-energie', 'b'), ('mc-colere-apaiser-le-feu', 'a'),
    ('mc-couple-connexion-profonde', 'a'), ('mc-culpabilite-auto-compassion', 'a'),
    ('mc-dhikr-du-coeur-methode', 'a'), ('mc-dormir-en-paix-nuit-apaisee', 'a'),
    ('mc-ecrans-presence-numerique', 'a'), ('mc-habitudes-baraka-40-jours', 'a'),
    ('mc-lacher-prise-art-d-accepter', 'a'), ('mc-leadership-conscient', 'b'),
    ('mc-parent-serenite-education', 'a'), ('mc-parler-en-public-baraka', 'b'),
    ('mc-reussir-sans-se-perdre', 'b'), ('mc-sommeil-retrouver-la-nuit', 'a'),
    ('mc-tawakkul-au-travail', 'a'), ('mc-tawakkul-lacher-prise', 'b'),
    ('mc-tristesse-retrouver-la-lumiere', 'a'),
    ('f1-n1', 'a'), ('f1-n2', 'a'), ('f2', 'a'), ('f2-n1', 'a'), ('f2-n2', 'b'),
    ('f4-n1', 'a'), ('f5-n1', 'a'), ('f8-n1', 'a'), ('f10-n1', 'a'),
    ('t-tristesse-universel', 'b'),
]
sub = lambda k: 'mc' if k.startswith('mc-') else 'album'
COLS, TW, PAD, LABEL, HEAD = 5, 300, 8, 24, 42
tiles = []
for k, v in WINNERS:
    p = f'{V8}/{v}/{k}.png'
    im = Image.open(p).convert('RGB')
    h = int(im.height * TW / im.width)
    tiles.append((f'{k} [{v}]', im.resize((TW, h), Image.LANCZOS)))
rows = (len(tiles) + COLS - 1) // COLS
H = rows * (max(t[1].height for t in tiles) + LABEL + PAD) + HEAD
W = COLS * (TW + PAD) + PAD
canvas = Image.new('RGB', (W, H), '#0d0d14')
d = ImageDraw.Draw(canvas)
try:
    bf = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 16)
    sf = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 12)
except Exception:
    bf = sf = ImageFont.load_default()
d.text((PAD, 10), f'v8 — les {len(tiles)} GAGNANTES (contrôle final avant échange)', fill='#e8d9a0', font=bf)
for i, (lab, im) in enumerate(tiles):
    r, c = divmod(i, COLS)
    x = PAD + c * (TW + PAD)
    y = HEAD + r * (im.height + LABEL + PAD)
    canvas.paste(im, (x, y))
    d.text((x, y + im.height + 2), f'{i+1}. {lab}', fill='#cfcfcf', font=sf)
out = os.path.join(V8, 'gagnantes-v8.png')
canvas.save(out)
print(out, canvas.size)
