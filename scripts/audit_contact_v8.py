#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Contact sheets v8 : les 30 images encore sous 10/10, réelles, vues à l'œil."""
from PIL import Image, ImageDraw, ImageFont
import os

REPO = '/home/z/my-project/repos/bibliotheque-therapeutique'
OUT = os.path.join(REPO, '.ai-v8')
os.makedirs(OUT, exist_ok=True)

MC = ['mc-abondance-mental-argent', 'mc-burnout-rallumer-la-flamme', 'mc-burnout-recuperer-l-energie',
      'mc-colere-apaiser-le-feu', 'mc-couple-connexion-profonde', 'mc-couple-et-baraka',
      'mc-culpabilite-auto-compassion', 'mc-dhikr-du-coeur-methode', 'mc-dormir-en-paix-nuit-apaisee',
      'mc-ecrans-presence-numerique', 'mc-habitudes-baraka-40-jours', 'mc-lacher-prise-art-d-accepter',
      'mc-leadership-conscient', 'mc-parent-serenite-education', 'mc-parler-en-public-baraka',
      'mc-reussir-sans-se-perdre', 'mc-sommeil-retrouver-la-nuit', 'mc-tawakkul-au-travail',
      'mc-tawakkul-lacher-prise', 'mc-tristesse-retrouver-la-lumiere']
ALB = ['f1-n1', 'f1-n2', 'f2', 'f2-n1', 'f2-n2', 'f4-n1', 'f5-n1', 'f8-n1', 'f10-n1', 't-tristesse-universel']

def sheet(keys, subdir, prefix, cols, tw):
    tiles = []
    for k in keys:
        path = os.path.join(REPO, 'public/images', subdir, k + '.png')
        im = Image.open(path).convert('RGB')
        h = int(im.height * tw / im.width)
        tiles.append((k, im.resize((tw, h), Image.LANCZOS)))
    th = max(t[1].height for t in tiles)
    rows = (len(tiles) + cols - 1) // cols
    PAD, LABEL = 8, 26
    W = cols * (tw + PAD) + PAD
    H = rows * (th + LABEL + PAD) + PAD + 40
    canvas = Image.new('RGB', (W, H), '#0d0d14')
    d = ImageDraw.Draw(canvas)
    try:
        font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 15)
        tfont = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 13)
    except Exception:
        font = tfont = ImageFont.load_default()
    d.text((PAD, 8), f'{prefix} — état actuel avant v8 ({len(tiles)} images)', fill='#e8d9a0', font=font)
    y0 = 40
    for i, (k, im) in enumerate(tiles):
        r, c = divmod(i, cols)
        x = PAD + c * (tw + PAD)
        y = y0 + r * (th + LABEL + PAD)
        canvas.paste(im, (x, y))
        d.text((x, y + th + 3), f'{i+1}. {k}', fill='#cfcfcf', font=tfont)
    out = os.path.join(OUT, f'contact-{prefix}.png')
    canvas.save(out)
    print(out, canvas.size)

sheet(MC, 'mc', 'MC', 5, 300)
sheet(ALB, 'album', 'ALB', 5, 300)
