# -*- coding: utf-8 -*-
"""Compose les 40 pochettes 'album' (1024×1024) : fond AI + overlay SVG (badge, titre,
sous-titre, cadre doré, filigrane niveau). Principes album appliqués : focal point unique,
typographie ≤ 1/3 largeur, série reconnaissable, palette du site. Sortie quantifiée 256 c."""
import os, json, re, sqlite3
from PIL import Image, ImageEnhance
import cairosvg

ROOT = '/home/z/my-project/repos/bibliotheque-therapeutique'
AI = f'{ROOT}/.ai-covers'
OUT = f'{ROOT}/public/images/album'
os.makedirs(OUT, exist_ok=True)
GOLD, CREAM, SAND = '#c9a227', '#f2e8cf', '#cbb98a'
FONT = 'Noto Serif SC'

def esc(t): return t.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')

def svg_overlay(badge, lines, sub, numeral=None):
    y_badge, lh = 816, 52
    n = len(lines)
    y0 = 816 + (2 - n) * lh  # centré verticalement selon nb de lignes
    title = ''.join(
        f'<tspan x="512" y="{y0 + i * lh}">{esc(l)}</tspan>' for i, l in enumerate(lines))
    numeral_svg = (f'<text x="512" y="470" font-family="{FONT}" font-weight="900" font-size="360" '
                   f'fill="{GOLD}" fill-opacity="0.13" text-anchor="middle">{esc(numeral)}</text>') if numeral else ''
    return f'''<svg width="1024" height="1024" xmlns="http://www.w3.org/2000/svg">
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#0a0f1c" stop-opacity="0"/>
<stop offset="0.62" stop-color="#0a0f1c" stop-opacity="0.55"/>
<stop offset="1" stop-color="#0a0f1c" stop-opacity="0.94"/></linearGradient></defs>
<rect width="1024" height="1024" fill="url(#g)"/>
{numeral_svg}
<rect x="30" y="30" width="964" height="964" fill="none" stroke="{GOLD}" stroke-opacity="0.85" stroke-width="2.5" rx="16"/>
<rect x="42" y="42" width="940" height="940" fill="none" stroke="{GOLD}" stroke-opacity="0.28" stroke-width="1" rx="10"/>
<text x="512" y="{y_badge}" font-family="{FONT}" font-size="21" letter-spacing="9" fill="{GOLD}" text-anchor="middle" font-weight="700">{esc(badge.upper())}</text>
<text font-family="{FONT}" font-size="50" fill="{CREAM}" text-anchor="middle" font-weight="700">{title}</text>
<text x="512" y="{y0 + n * lh + 16}" font-family="{FONT}" font-size="26" fill="{SAND}" text-anchor="middle">{esc(sub)}</text>
</svg>'''

def split_name(name):
    # "F1 · Méditer le Coran — Musulmans" → (badge, titre, sub)
    badge, rest = [x.strip() for x in name.split('·', 1)]
    if ' — ' in rest: titre, sub = rest.split(' — ', 1)
    else: titre, sub = rest, ''
    return badge, titre, sub

def fallback_bg(key):
    """Fond vectoriel de secours si l'AI n'a pas produit le PNG : arabesque nuit + arcs dorés."""
    import math
    stars = ''.join(f'<circle cx="{(i * 137) % 1024}" cy="{(i * 311) % 640}" r="{1.2 + (i % 3)}" fill="{CREAM}" fill-opacity="{0.15 + (i % 5) * 0.06}"/>' for i in range(90))
    arcs = ''.join(f'<path d="M {512 - r} 1024 A {r} {r} 0 0 1 {512 + r} 1024" fill="none" stroke="{GOLD}" stroke-opacity="{0.10 + 0.02 * (i % 3)}" stroke-width="1.4"/>' for i, r in enumerate(range(120, 720, 80)))
    svg = f'''<svg width="1024" height="1024" xmlns="http://www.w3.org/2000/svg">
<defs><radialGradient id="bg" cx="0.5" cy="0.42" r="0.75">
<stop offset="0" stop-color="#1b2640"/><stop offset="0.55" stop-color="#0f1830"/><stop offset="1" stop-color="#0a0f1c"/>
</radialGradient></defs>
<rect width="1024" height="1024" fill="url(#bg)"/>
{arcs}{stars}
<circle cx="512" cy="400" r="150" fill="none" stroke="{GOLD}" stroke-opacity="0.5" stroke-width="2"/>
<circle cx="512" cy="400" r="110" fill="{GOLD}" fill-opacity="0.12"/>
<circle cx="512" cy="400" r="6" fill="{GOLD}" fill-opacity="0.9"/>
</svg>'''
    p = f'{AI}/{key}.png'
    cairosvg.svg2png(bytestring=svg.encode(), write_to=p, output_width=1024, output_height=1024)
    return p

def compose(base_path, overlay_svg, out_name, tint=None):
    if not os.path.exists(base_path):
        base_path = fallback_bg(os.path.basename(base_path).replace('.png', ''))
    im = Image.open(base_path).convert('RGB').resize((1024, 1024), Image.LANCZOS)
    if tint:
        im = ImageEnhance.Color(im).enhance(tint.get('c', 1.0))
        im = ImageEnhance.Brightness(im).enhance(tint.get('b', 1.0))
    ov = Image.open(__import__('io').BytesIO(cairosvg.svg2png(bytestring=overlay_svg.encode(), output_width=1024, output_height=1024))).convert('RGBA')
    im = Image.alpha_composite(im.convert('RGBA'), ov).convert('RGB')
    q = im.quantize(colors=256, method=Image.MEDIANCUT, dither=Image.FLOYDSTEINBERG)
    q.save(f'{OUT}/{out_name}', optimize=True)
    return os.path.getsize(f'{OUT}/{out_name}')

con = sqlite3.connect(f'{ROOT}/db/custom.db'); con.row_factory = sqlite3.Row
total = done = 0

# ── 10 formations ──
for f in con.execute('SELECT code, name, audience, levels FROM Formation ORDER BY "order"'):
    badge, titre, sub = split_name(f['name'])
    num = re.search(r'formation-(\d+)-', f['code']).group(1)
    key = f"f{num}"
    base = f'{AI}/{key}.png'
    pass
    sub = sub or f['audience']
    # titre sur 2 lignes max ~24 chars
    words = titre.split(); lines, cur = [], ''
    for w in words:
        if len(cur) + len(w) + 1 > 24 and cur: lines.append(cur); cur = w
        else: cur = f'{cur} {w}'.strip()
    lines.append(cur)
    s = compose(base, svg_overlay(badge, lines[:2], sub), f'{key}.png')
    total += 1; print(f'{key}.png {s//1024} Ko — {badge} {lines[0][:22]}…')
    # ── niveaux de cette formation ──
    crops = {'N1': (0, 0, 768, 768), 'N2': (256, 0, 1024, 768), 'N3': (128, 256, 896, 1024)}
    tints = {'N1': {'c': 1.0, 'b': 0.97}, 'N2': {'c': 1.08, 'b': 1.0}, 'N3': {'c': 1.15, 'b': 1.03}}
    for l in json.loads(f['levels']):
        lid = l['id']; num = lid[1]
        crop = Image.open(base).convert('RGB').crop(crops[lid]).resize((1024, 1024), Image.LANCZOS)
        tmp = f'/tmp/_niv_{key}{lid}.png'; crop.save(tmp)
        s = compose(tmp, svg_overlay(f'Niveau {num} — {badge}', [l['titre'][:26]], titre[:34], numeral=lid),
                    f'{key}-n{num.lower()}.png', tints[lid])
        total += 1; print(f'{key}-n{num.lower()}.png {s//1024} Ko — {l["titre"][:26]}')

# ── 8 thérapies ──
TITRES = {'anxiete': 'Anxiété', 'colere': 'Colère', 'culpabilite': 'Culpabilité', 'tristesse': 'Tristesse'}
for t in con.execute('SELECT slug, sujet FROM Therapie'):
    base = f'{AI}/t-{t["slug"].replace("therapie-", "")}.png'
    voie = 'Voie musulmane' if t['slug'].endswith('musulman') else 'Voie universelle'
    s = compose(base, svg_overlay('Thérapie guidée', [TITRES[t['sujet']]][:2], voie), f't-{t["slug"].replace("therapie-", "")}.png')
    total += 1; print(f't-{t["slug"].replace("therapie-", "")}.png {s//1024} Ko — {TITRES[t["sujet"]]}')

print(f'\nComposé : {total} pochettes → public/images/album/')
