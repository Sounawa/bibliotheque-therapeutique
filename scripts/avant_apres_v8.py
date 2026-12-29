#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Livrable v8 : planches AVANT/APRÈS des 29 images échangées (ancienne depuis git HEAD~ avant commit)."""
from PIL import Image, ImageDraw, ImageFont
import subprocess, os

REPO = '/home/z/my-project/repos/bibliotheque-therapeutique'
OUT = '/home/z/my-project/download'
os.makedirs(OUT, exist_ok=True)

# (dossier, clé, variante gagnante)
PAIRS = [
    ('mc', 'mc-abondance-mental-argent', 'a'), ('mc', 'mc-burnout-rallumer-la-flamme', 'a'),
    ('mc', 'mc-burnout-recuperer-l-energie', 'b'), ('mc', 'mc-colere-apaiser-le-feu', 'a'),
    ('mc', 'mc-couple-connexion-profonde', 'a'), ('mc', 'mc-culpabilite-auto-compassion', 'a'),
    ('mc', 'mc-dhikr-du-coeur-methode', 'a'), ('mc', 'mc-dormir-en-paix-nuit-apaisee', 'a'),
    ('mc', 'mc-ecrans-presence-numerique', 'a'), ('mc', 'mc-habitudes-baraka-40-jours', 'a'),
    ('mc', 'mc-lacher-prise-art-d-accepter', 'a'), ('mc', 'mc-leadership-conscient', 'b'),
    ('mc', 'mc-parent-serenite-education', 'a'), ('mc', 'mc-parler-en-public-baraka', 'b'),
    ('mc', 'mc-reussir-sans-se-perdre', 'b'), ('mc', 'mc-sommeil-retrouver-la-nuit', 'a'),
    ('mc', 'mc-tawakkul-au-travail', 'a'), ('mc', 'mc-tawakkul-lacher-prise', 'b'),
    ('mc', 'mc-tristesse-retrouver-la-lumiere', 'a'),
    ('album', 'f1-n1', 'a'), ('album', 'f1-n2', 'a'), ('album', 'f2', 'a'),
    ('album', 'f2-n1', 'a'), ('album', 'f2-n2', 'b'), ('album', 'f4-n1', 'a'),
    ('album', 'f5-n1', 'a'), ('album', 'f8-n1', 'a'), ('album', 'f10-n1', 'a'),
    ('album', 't-tristesse-universel', 'b'),
]

def old_blob(path):
    """Ancienne version depuis HEAD (les fichiers actuels du worktree sont déjà les nouvelles)."""
    r = subprocess.run(['git', '-C', REPO, 'show', f'HEAD:{path}'], capture_output=True)
    return r.stdout if r.returncode == 0 else None

TW = 430
PAD, LABEL, HEAD = 8, 24, 40
try:
    bf = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 16)
    lf = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 12)
except Exception:
    bf = lf = ImageFont.load_default()

CHUNK = 10
for n, start in enumerate(range(0, len(PAIRS), CHUNK), 1):
    chunk = PAIRS[start:start + CHUNK]
    tiles = []
    for d, k, v in chunk:
        old = old_blob(f'public/images/{d}/{k}.png')
        import io
        oim = Image.open(io.BytesIO(old)).convert('RGB') if old else Image.new('RGB', (10, 10))
        nim = Image.open(f'{REPO}/public/images/{d}/{k}.png').convert('RGB')
        oh = int(oim.height * TW / oim.width); nh = int(nim.height * TW / nim.width)
        tiles.append((k, oim.resize((TW, oh), Image.LANCZOS), nim.resize((TW, nh), Image.LANCZOS)))
    th = max(max(o.height, n2.height) for _, o, n2 in tiles)
    H = HEAD + len(tiles) * (th + LABEL + PAD) + PAD
    W = 2 * (TW + PAD) + PAD + 30
    canvas = Image.new('RGB', (W, H), '#10101a')
    dr = ImageDraw.Draw(canvas)
    dr.text((PAD, 10), f'v8 AVANT → APRÈS ({len(PAIRS)} images échangées) — planche {n}/{(len(PAIRS)+CHUNK-1)//CHUNK}', fill='#e8d9a0', font=bf)
    y = HEAD
    for k, oim, nim in tiles:
        canvas.paste(oim, (PAD, y))
        canvas.paste(nim, (PAD + TW + PAD + 30, y))
        dr.text((PAD, y + th + 2), f'AVANT · {k}', fill='#9a9ab0', font=lf)
        dr.text((PAD + TW + PAD + 30, y + th + 2), f'APRÈS · {k}', fill='#d8b95a', font=lf)
        y += th + LABEL + PAD
    out = os.path.join(OUT, f'v8-avant-apres-{n}.png')
    canvas.save(out)
    print(out, canvas.size)
