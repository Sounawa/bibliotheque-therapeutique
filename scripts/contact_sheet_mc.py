# -*- coding: utf-8 -*-
"""Planche-contact masterclasses : 56 tuiles (54 mc + 2 héros) avec légendes."""
import os
from PIL import Image, ImageDraw, ImageFont

ROOT = '/home/z/my-project/repos/bibliotheque-therapeutique'
SRC = f'{ROOT}/public/images/mc'
OUT = '/tmp/contact_mc.png'
COLS, TH = 6, 200

files = sorted(f for f in os.listdir(SRC) if f.endswith('.png'))
rows = (len(files) + COLS - 1) // COLS
font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 13)
sheet = Image.new('RGB', (COLS * TH, rows * (TH + 20)), (10, 15, 28))
d = ImageDraw.Draw(sheet)
for i, f in enumerate(files):
    im = Image.open(f'{SRC}/{f}').convert('RGB')
    w, h = im.size
    im = im.resize((int(TH * w / h), int(TH * h / w)), Image.LANCZOS)
    if im.size[1] > TH:
        im = im.crop((0, (im.size[1] - TH) // 2, TH, (im.size[1] + TH) // 2))
    elif im.size[1] < TH:
        pad = Image.new('RGB', (TH, TH), (10, 15, 28))
        pad.paste(im, ((TH - im.size[0]) // 2, (TH - im.size[1]) // 2))
        im = pad
    if im.size[0] > TH:
        im = im.crop(((im.size[0] - TH) // 2, 0, (im.size[0] + TH) // 2, TH))
    x, y = (i % COLS) * TH, (i // COLS) * (TH + 20)
    sheet.paste(im, (x, y))
    d.text((x + 4, y + TH + 2), f.replace('.png', ''), fill=(201, 162, 39), font=font)
sheet.save(OUT, optimize=True)
print(f'{OUT}: {len(files)} vignettes, {os.path.getsize(OUT) // 1024} Ko')
