#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Planches comparatives v5 (a|b) par famille.
Usage: python3 scripts/compare_v5.py <album|mc|covers> [clé...]   (sans clé = toutes complètes)
Sortie: /tmp/cmp_v5_<fam>_NN.png"""
import sys, os, glob, math
from PIL import Image, ImageDraw, ImageFont

R = '/home/z/my-project/repos/bibliotheque-therapeutique'
FAM = sys.argv[1]
try:
    FONT = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 14)
except Exception:
    FONT = ImageFont.load_default()

CFG = {  # (SRC a, SRC b, pattern b, tile w, tile h, cols)
    'album':  (f'{R}/.ai-v5-alb/a',  f'{R}/.ai-v5-alb/b',  '{}.png',            340, 340, 4),
    'mc':     (f'{R}/.ai-v5-mc/a',   f'{R}/.ai-v5-mc/b',   '{}.png',            340, 255, 4),
    'covers': (f'{R}/.ai-v5-cov',    f'{R}/.ai-v5-cov',    '{}-c{}.png',        300, 300, 5),
}[FAM]

SA, SB, PAT, TW, TH, COLS = CFG
keys_in = sys.argv[2:]
if not keys_in:
    if FAM == 'covers':
        keys_in = sorted({os.path.basename(p)[:-4].replace('-c1', '').replace('-c2', '')
                          for p in glob.glob(f'{SA}/*.png')})
    else:
        keys_in = sorted(os.path.basename(p)[:-4] for p in glob.glob(f'{SA}/*.png'))

pairs = []
for k in keys_in:
    fa = f'{SA}/{PAT.format(k, "1") if FAM == "covers" else PAT.format(k)}'
    fb = f'{SB}/{PAT.format(k, "2") if FAM == "covers" else PAT.format(k)}'
    if FAM == 'mc' and not os.path.exists(fb):
        fb = f'{R}/public/images/mc/{k}.png'  # repli : le v4 actuel comme partenaire de comparaison
    if os.path.exists(fa) and os.path.exists(fb):
        pairs.append((k, fa, fb))

PER = COLS * 3  # 3 rangées par planche
sheets = [pairs[i:i + PER] for i in range(0, len(pairs), PER)]
for si, chunk in enumerate(sheets, 1):
    rows = math.ceil(len(chunk) / COLS)
    cw, ch = TW * 2 + 18, TH + 26
    sheet = Image.new('RGB', (COLS * cw + 8, rows * ch + 8), (18, 18, 24))
    d = ImageDraw.Draw(sheet)
    for i, (k, fa, fb) in enumerate(chunk):
        r, c = divmod(i, COLS)
        x0, y0 = 8 + c * cw, 8 + r * ch
        d.text((x0 + 4, y0 + 2), f'{i + 1}. {k} (g=a d=b)', fill=(240, 220, 150), font=FONT)
        for j, fp in enumerate([fa, fb]):
            im = Image.open(fp).convert('RGB')
            im.thumbnail((TW, TH))
            sheet.paste(im, (x0 + 8 + j * (TW + 6), y0 + 20))
    out = f'/tmp/cmp_v5_{FAM}_{si:02d}.png'
    sheet.save(out)
    print(out, len(chunk), 'paires')
