#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Planches de comparaison v8 : pour chaque image, [actuelle | candidat a | candidat b].
Découpe en planches de 6 lignes. La sélection est VISUELLE — seul le regard décide."""
from PIL import Image, ImageDraw, ImageFont
import os

REPO = '/home/z/my-project/repos/bibliotheque-therapeutique'
V8 = os.path.join(REPO, '.ai-v8')

KEYS = ['mc-abondance-mental-argent', 'mc-burnout-rallumer-la-flamme', 'mc-burnout-recuperer-l-energie',
        'mc-colere-apaiser-le-feu', 'mc-couple-connexion-profonde', 'mc-couple-et-baraka',
        'mc-culpabilite-auto-compassion', 'mc-dhikr-du-coeur-methode', 'mc-dormir-en-paix-nuit-apaisee',
        'mc-ecrans-presence-numerique', 'mc-habitudes-baraka-40-jours', 'mc-lacher-prise-art-d-accepter',
        'mc-leadership-conscient', 'mc-parent-serenite-education', 'mc-parler-en-public-baraka',
        'mc-reussir-sans-se-perdre', 'mc-sommeil-retrouver-la-nuit', 'mc-tawakkul-au-travail',
        'mc-tawakkul-lacher-prise', 'mc-tristesse-retrouver-la-lumiere',
        'f1-n1', 'f1-n2', 'f2', 'f2-n1', 'f2-n2', 'f4-n1', 'f5-n1', 'f8-n1', 'f10-n1', 't-tristesse-universel']

def subdir(key):
    return 'mc' if key.startswith('mc-') else 'album'

def load(key, variant):
    """variant: None = image actuelle ; 'a' / 'b' = candidat v8."""
    if variant is None:
        path = os.path.join(REPO, 'public/images', subdir(key), key + '.png')
    else:
        path = os.path.join(V8, variant, key + '.png')
    if not os.path.exists(path):
        return None
    return Image.open(path).convert('RGB')

def board(rows_keys, out_path, tw):
    """rows_keys: liste de clés. Chaque ligne = actuelle | a | b."""
    tiles = []
    missing = []
    for k in rows_keys:
        cur = load(k, None)
        ca, cb = load(k, 'a'), load(k, 'b')
        if cur is None:
            missing.append((k, 'actuelle'))
            continue
        if ca is None or cb is None:
            missing.append((k, f"{'a' if ca is None else ''}{'b' if cb is None else ''}"))
        cands = [im for im in (cur, ca, cb) if im is not None]
        tiles.append((k, cands))
    th_max = 0
    for k, cands in tiles:
        for im in cands:
            h = int(im.height * tw / im.width)
            th_max = max(th_max, h)
    ncol = 3
    PAD, LABEL, HEAD = 10, 28, 46
    W = ncol * (tw + PAD) + PAD
    H = len(tiles) * (th_max + LABEL + PAD) + HEAD + PAD
    canvas = Image.new('RGB', (W, H), '#10101a')
    d = ImageDraw.Draw(canvas)
    try:
        bfont = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 17)
        lfont = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 14)
        sfont = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 12)
    except Exception:
        bfont = lfont = sfont = ImageFont.load_default()
    d.text((PAD, 10), 'v8 — actuelle | candidat A | candidat B', fill='#e8d9a0', font=bfont)
    for i, (k, cands) in enumerate(tiles):
        y = HEAD + i * (th_max + LABEL + PAD)
        for j, im in enumerate(cands):
            x = PAD + j * (tw + PAD)
            h = int(im.height * tw / im.width)
            canvas.paste(im.resize((tw, h), Image.LANCZOS), (x, y))
            lab = ['ACTUELLE', 'CANDIDAT A', 'CANDIDAT B'][j]
            d.text((x, y + th_max + 3), lab, fill='#d8b95a', font=lfont)
        d.text((x + tw + 8, y + th_max + 3), f'· {k}', fill='#a8a8b8', font=sfont)
    if missing:
        d.text((PAD, H - 30), f'ATTENTION manquants: {missing}', fill='#ff7043', font=sfont)
    canvas.save(out_path)
    print(out_path, canvas.size)

CHUNKS = [KEYS[i:i + 6] for i in range(0, len(KEYS), 6)]
for n, chunk in enumerate(CHUNKS, 1):
    board(chunk, os.path.join(V8, f'compare-{n:02d}.png'), 300)
