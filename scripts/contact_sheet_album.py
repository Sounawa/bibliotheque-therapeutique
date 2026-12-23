# -*- coding: utf-8 -*-
"""Planche-contact des 40 pochettes (une seule image à lire pour le contrôle visuel) :
5 colonnes × 8 lignes de vignettes 200px + légendes de clé."""
import os
from PIL import Image, ImageDraw, ImageFont

ROOT = '/home/z/my-project/repos/bibliotheque-therapeutique'
SRC = f'{ROOT}/public/images/album'
OUT = '/tmp/contact_album.png'
TH, COLS = 200, 5
files = sorted(f for f in os.listdir(SRC) if f.endswith('.png'))
rows = (len(files) + COLS - 1) // COLS
font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 15)
sheet = Image.new('RGB', (COLS * TH, rows * (TH + 22)), (10, 15, 28))
d = ImageDraw.Draw(sheet)
for i, f in enumerate(files):
    im = Image.open(f'{SRC}/{f}').convert('RGB').resize((TH, TH), Image.LANCZOS)
    x, y = (i % COLS) * TH, (i // COLS) * (TH + 22)
    sheet.paste(im, (x, y))
    d.text((x + 4, y + TH + 3), f.replace('.png', ''), fill=(201, 162, 39), font=font)
sheet.save(OUT, optimize=True)
print(f'{OUT}: {len(files)} vignettes, {os.path.getsize(OUT)//1024} Ko')
