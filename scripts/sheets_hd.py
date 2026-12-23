# -*- coding: utf-8 -*-
"""Planches haute résolution pour contrôle visuel humain : 16 tuiles 380px / planche."""
import os, sys
from PIL import Image, ImageDraw, ImageFont

SRC, OUT = sys.argv[1], sys.argv[2]
COLS, T, FONT = 4, 380, 15
files = sorted(f for f in os.listdir(SRC) if f.endswith('.png'))
rows = (len(files) + COLS * COLS - 1) // (COLS * COLS)
font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', FONT)
per = COLS * COLS
for s in range(rows):
    chunk = files[s * per:(s + 1) * per]
    sheet = Image.new('RGB', (COLS * T, COLS * (T + 22)), (10, 15, 28))
    d = ImageDraw.Draw(sheet)
    for i, f in enumerate(chunk):
        im = Image.open(f'{SRC}/{f}').convert('RGB')
        w, h = im.size
        im = im.resize((T, int(T * h / w)), Image.LANCZOS)
        if im.size[1] > T:
            im = im.crop((0, (im.size[1] - T) // 2, T, (im.size[1] + T) // 2))
        else:
            pad = Image.new('RGB', (T, T), (10, 15, 28))
            pad.paste(im, ((T - im.size[0]) // 2, (T - im.size[1]) // 2))
            im = pad
        x, y = (i % COLS) * T, (i // COLS) * (T + 22)
        sheet.paste(im, (x, y))
        d.text((x + 4, y + T + 2), f.replace('.png', '')[:40], fill=(201, 162, 39), font=font)
    sheet.save(f'{OUT}_{s+1:02d}.png', optimize=True)
    print(f'{OUT}_{s+1:02d}.png: {len(chunk)} tuiles')
