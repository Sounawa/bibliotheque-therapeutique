# -*- coding: utf-8 -*-
"""Compose les 8 covers podcasts v4 : fond AI choisi (candidat) + overlay SVG (badge,
titre, sous-titre, cadre doré, dégradé bas). Style identique à l'existant.
Sélection des gagnants via WINNER ; sortie 1024×1024 quantifiée."""
import os
from PIL import Image
import cairosvg

ROOT = '/home/z/my-project/repos/bibliotheque-therapeutique'
AI = f'{ROOT}/.ai-covers'
OUT = f'{ROOT}/public/images'
GOLD, CREAM, SAND = '#c9a227', '#f2e8cf', '#d9b356'
FONT = 'Noto Serif SC'

# Gagnants : sélection visuelle du 24 déc (candidats c1/c2 comparés)
WINNER = {
    'madarij-podcast': 'c2', 'qalb-salim-podcast': 'c2', 'comptabilite-podcast': 'c2',
    'alchimie-podcast': 'c1', 'le-port-interieur-podcast': 'c1', 'route-des-etapes-podcast': 'c1',
    'journal-de-bord-podcast': 'c2', 'cap-long-podcast': 'c2'}

FILES = {'madarij-podcast': 'cover-madarij.png', 'qalb-salim-podcast': 'cover-qalb.png',
         'comptabilite-podcast': 'cover-comptabilite.png', 'alchimie-podcast': 'cover-alchimie.png',
         'le-port-interieur-podcast': 'cover-port-interieur.png', 'route-des-etapes-podcast': 'cover-route-des-etapes.png',
         'journal-de-bord-podcast': 'cover-journal-de-bord.png', 'cap-long-podcast': 'cover-cap-long.png'}

SUBS = {'madarij-podcast': 'Podcast famille', 'qalb-salim-podcast': "Podcast de l'assainissement",
        'comptabilite-podcast': 'Podcast famille', 'alchimie-podcast': 'Podcast',
        'le-port-interieur-podcast': 'Podcast universel', 'route-des-etapes-podcast': 'Podcast universel',
        'journal-de-bord-podcast': 'Podcast universel', 'cap-long-podcast': 'Podcast universel'}

def esc(t): return t.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')

def wrap2(t, w=20):
    words, lines, cur = t.split(), [], ''
    for x in words:
        if len(cur) + len(x) + 1 > w and cur: lines.append(cur); cur = x
        else: cur = f'{cur} {x}'.strip()
    lines.append(cur)
    return lines[:2] if len(lines) > 1 else lines

import sqlite3
con = sqlite3.connect(f'{ROOT}/db/custom.db'); con.row_factory = sqlite3.Row

def svg_overlay(badge, lines, sub):
    lh, n = 52, len(lines)
    y0 = 816 + (2 - n) * lh
    title = ''.join(f'<tspan x="512" y="{y0 + i * lh}">{esc(l)}</tspan>' for i, l in enumerate(lines))
    return f'''<svg width="1024" height="1024" xmlns="http://www.w3.org/2000/svg">
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#0a0f1c" stop-opacity="0"/>
<stop offset="0.62" stop-color="#0a0f1c" stop-opacity="0.55"/>
<stop offset="1" stop-color="#0a0f1c" stop-opacity="0.94"/></linearGradient></defs>
<rect width="1024" height="1024" fill="url(#g)"/>
<rect x="30" y="30" width="964" height="964" fill="none" stroke="{GOLD}" stroke-opacity="0.85" stroke-width="2.5" rx="16"/>
<rect x="42" y="42" width="940" height="940" fill="none" stroke="{GOLD}" stroke-opacity="0.28" stroke-width="1" rx="10"/>
<text x="512" y="816" font-family="{FONT}" font-size="21" letter-spacing="9" fill="{GOLD}" text-anchor="middle" font-weight="700">{esc(badge.upper())}</text>
<text font-family="{FONT}" font-size="50" fill="{CREAM}" text-anchor="middle" font-weight="700">{title}</text>
<text x="512" y="{y0 + n * lh + 16}" font-family="{FONT}" font-size="26" fill="{SAND}" text-anchor="middle">{esc(sub)}</text>
</svg>'''

for s in con.execute('SELECT slug, title FROM PodcastShow'):
    slug = s['slug']
    if slug not in FILES: continue
    cand = WINNER[slug]
    src = f'{AI}/{slug}-{cand}.png'
    if not os.path.exists(src):
        print(f'⚠️ {slug}-{cand} absent — sauté'); continue
    main = s['title'].split(' — ')[0].strip()
    sub = SUBS[slug]
    png = cairosvg.svg2png(bytestring=svg_overlay(slug.replace('-podcast', ''), wrap2(main), sub).encode())
    import io
    badge = Image.open(io.BytesIO(png)).convert('RGBA')
    base = Image.open(src).convert('RGBA')
    composed = Image.alpha_composite(base, badge).convert('RGB')
    composed = composed.quantize(colors=256, method=Image.MEDIANCUT).convert('RGB')
    composed.save(f'{OUT}/{FILES[slug]}', optimize=True)
    print(f'✓ {FILES[slug]} ← {slug}-{cand} — {main[:34]}')
print('Compose podcasts v4 terminé')
