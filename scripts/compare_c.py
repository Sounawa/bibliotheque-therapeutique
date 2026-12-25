#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Planches de sélection : candidat c (nouveau) vs image actuelle du site.
Usage: python3 scripts/compare_c.py [slug...]   (sans arg = toutes les paires complètes)
Sortie: /tmp/cmp_c_XX.png — gauche = image actuelle du site, droite = candidat c."""
import sys, os, glob
from PIL import Image, ImageDraw, ImageFont

R = '/home/z/my-project/repos/bibliotheque-therapeutique'
TW, TH, LABEL_H, PAD = 300, 300, 22, 6
COLS = 4
ROWS_PER_SHEET = 4  # 8 paires par planche (gros tuiles)

try:
    FONT = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 15)
except Exception:
    FONT = ImageFont.load_default()

def paths(key):
    cands = [(f'{R}/.ai-v5-mc/c/{key}.png', f'{R}/public/images/mc/{key}.png'),
             (f'{R}/.ai-v5-alb/c/{key}.png', f'{R}/public/images/album/{key}.png')]
    for cand, pub in cands:
        if os.path.exists(cand) and os.path.exists(pub):
            return cand, pub
    return None

keys = sys.argv[1:]
if not keys:
    cands = sorted(set(os.path.basename(p)[:-4] for p in glob.glob(f'{R}/.ai-v5-mc/c/*.png') + glob.glob(f'{R}/.ai-v5-alb/c/*.png')))
    keys = [k for k in cands if paths(k)]
else:
    keys = [k for k in keys if paths(k)]

cell_w, cell_h = TW * 2 + PAD * 3, TH + LABEL_H + PAD
per_sheet = COLS * ROWS_PER_SHEET
sheets = [keys[i:i + per_sheet] for i in range(0, len(keys), per_sheet)]
for si, chunk in enumerate(sheets, 1):
    W = COLS * cell_w + PAD
    H = ((len(chunk) + COLS - 1) // COLS) * cell_h + PAD
    sheet = Image.new('RGB', (W, H), (18, 18, 24))
    d = ImageDraw.Draw(sheet)
    for i, k in enumerate(chunk):
        r, c = divmod(i, COLS)
        x0, y0 = PAD + c * cell_w, PAD + r * cell_h
        d.text((x0 + 4, y0 + 2), f'{i + 1}. {k}  (gauche=actuel  droite=c)', fill=(240, 220, 150), font=FONT)
        cand, pub = paths(k)
        for j, fp in enumerate([pub, cand]):
            im = Image.open(fp).convert('RGB')
            im.thumbnail((TW, TH))
            sheet.paste(im, (x0 + PAD + j * (TW + PAD), y0 + LABEL_H))
    out = f'/tmp/cmp_c_{si:02d}.png'
    sheet.save(out)
    print(out, len(chunk), 'paires')
