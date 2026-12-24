#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Planches comparatives a|b pour les masterclasses v4b (format paysage 1152x864).
Usage: python3 scripts/compare_sheet_mc.py [slug...]   (sans arg = toutes)
Sortie: /tmp/cmp_mc_XX.png"""
import sys, os, glob
from PIL import Image, ImageDraw, ImageFont

SRC = '/home/z/my-project/repos/bibliotheque-therapeutique/.ai-mc-v4b'
TW, TH, LH, PAD = 340, 255, 22, 6
COLS = 4            # 4 slugs/ligne (a|b chacun)
ROWS = 5            # 20 slugs max par planche

try:
    FONT = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 14)
except Exception:
    FONT = ImageFont.load_default()

keys = sys.argv[1:] or sorted(os.path.basename(p)[:-4] for p in glob.glob(f'{SRC}/a/*.png'))
keys = [k for k in keys if os.path.exists(f'{SRC}/a/{k}.png') and os.path.exists(f'{SRC}/b/{k}.png')]

cell_w, cell_h = TW * 2 + PAD * 3, TH + LH + PAD
per = COLS * ROWS
sheets = [keys[i:i + per] for i in range(0, len(keys), per)]
for si, chunk in enumerate(sheets, 1):
    W, H = COLS * cell_w + PAD, ROWS * cell_h + PAD
    sheet = Image.new('RGB', (W, H), (18, 18, 24))
    d = ImageDraw.Draw(sheet)
    for i, k in enumerate(chunk):
        r, c = divmod(i, COLS)
        x0, y0 = PAD + c * cell_w, PAD + r * cell_h
        d.text((x0 + 4, y0 + 2), f'{i + 1}. {k.replace("mc-", "")} (gauche=a droite=b)', fill=(240, 220, 150), font=FONT)
        for j, cand in enumerate(['a', 'b']):
            im = Image.open(f'{SRC}/{cand}/{k}.png').convert('RGB')
            im.thumbnail((TW, TH))
            sheet.paste(im, (x0 + PAD + j * (TW + PAD), y0 + LH))
    out = f'/tmp/cmp_mc_{si:02d}.png'
    sheet.save(out)
    print(out, len(chunk), 'slugs')
