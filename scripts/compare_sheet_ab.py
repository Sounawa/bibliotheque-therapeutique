#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Planches de comparaison a|b pour sélection v4 : chaque ligne = clé avec candidat a | candidat b.
Usage: python3 scripts/compare_sheet_ab.py [clé1 clé2 ...]   (sans arg = toutes les clés du dossier a/)
Sortie: /tmp/cmp_ab_XX.png"""
import sys, os, glob
from PIL import Image, ImageDraw, ImageFont

SRC = '/home/z/my-project/repos/bibliotheque-therapeutique/.ai-v5-alb'
TILE_W, TILE_H, LABEL_H, PAD = 300, 300, 22, 6
COLS = 4          # 2 clés par ligne (a|b chaque clé)
ROWS_PER_SHEET = 8  # → 8 clés/planche, ~6 planches pour 41

try:
    FONT = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 15)
except Exception:
    FONT = ImageFont.load_default()

keys = sys.argv[1:] or sorted(os.path.basename(p)[:-4] for p in glob.glob(f'{SRC}/a/*.png'))
keys = [k for k in keys if os.path.exists(f'{SRC}/a/{k}.png') and os.path.exists(f'{SRC}/b/{k}.png')]

cell_w, cell_h = TILE_W * 2 + PAD * 3, TILE_H + LABEL_H + PAD
per_sheet = COLS * ROWS_PER_SHEET
sheets = [keys[i:i + per_sheet] for i in range(0, len(keys), per_sheet)]
for si, chunk in enumerate(sheets, 1):
    W = COLS * cell_w + PAD
    H = ROWS_PER_SHEET * cell_h + PAD
    sheet = Image.new('RGB', (W, H), (18, 18, 24))
    d = ImageDraw.Draw(sheet)
    for i, k in enumerate(chunk):
        r, c = divmod(i, COLS)
        x0 = PAD + c * cell_w
        y0 = PAD + r * cell_h
        d.text((x0 + 4, y0 + 2), f'{i + 1}. {k}  (gauche=a  droite=b)', fill=(240, 220, 150), font=FONT)
        for j, cand in enumerate(['a', 'b']):
            im = Image.open(f'{SRC}/{cand}/{k}.png').convert('RGB')
            im.thumbnail((TILE_W, TILE_H))
            sheet.paste(im, (x0 + PAD + j * (TILE_W + PAD), y0 + LABEL_H))
    out = f'/tmp/cmp_ab_{si:02d}.png'
    sheet.save(out)
    print(out, len(chunk), 'clés')
