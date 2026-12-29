#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Zooms de contrôle v8 : pages de livres (parler-en-public) + vapeur (couple-et-baraka)."""
from PIL import Image, ImageDraw, ImageFont
import os

REPO = '/home/z/my-project/repos/bibliotheque-therapeutique'
V8 = os.path.join(REPO, '.ai-v8')

tiles = []
# parler-en-public-baraka : zone du livre (centre)
for src, lab in [
    (f'{REPO}/public/images/mc/mc-parler-en-public-baraka.png', 'ACTUELLE'),
    (f'{V8}/a/mc-parler-en-public-baraka.png', 'CANDIDAT A'),
    (f'{V8}/b/mc-parler-en-public-baraka.png', 'CANDIDAT B')]:
    im = Image.open(src).convert('RGB')
    w, h = im.size
    crop = im.crop((int(w*0.22), int(h*0.30), int(w*0.78), int(h*0.80)))
    crop = crop.resize((520, int(crop.height * 520 / crop.width)), Image.LANCZOS)
    tiles.append((lab + ' — pages', crop))
# couple-et-baraka actuelle : zone tasses/vapeur
im = Image.open(f'{REPO}/public/images/mc/mc-couple-et-baraka.png').convert('RGB')
w, h = im.size
crop = im.crop((int(w*0.15), int(h*0.10), int(w*0.85), int(h*0.75)))
crop = crop.resize((520, int(crop.height * 520 / crop.width)), Image.LANCZOS)
tiles.append(('couple-et-baraka ACTUELLE — vapeur', crop))

TW = 520
PAD, LABEL, HEAD = 10, 26, 40
H = sum(t[1].height + LABEL + PAD for t in tiles) + HEAD
canvas = Image.new('RGB', (TW + 2*PAD, H), '#10101a')
d = ImageDraw.Draw(canvas)
try:
    bf = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 16)
    lf = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 13)
except Exception:
    bf = lf = ImageFont.load_default()
d.text((PAD, 8), 'Zooms de contrôle v8', fill='#e8d9a0', font=bf)
y = HEAD
for lab, im in tiles:
    canvas.paste(im, (PAD, y))
    d.text((PAD, y + im.height + 2), lab, fill='#d8b95a', font=lf)
    y += im.height + LABEL + PAD
out = os.path.join(V8, 'zoom-controle.png')
canvas.save(out)
print(out, canvas.size)
