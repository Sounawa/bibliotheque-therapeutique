# -*- coding: utf-8 -*-
"""Composeur v2 — pochettes « faites main » : emblème croissant-étoile, séparateur
arabesque, rangée de phases lunaires pour les niveaux (I croissant, II demi, III pleine),
titres serif, grain d'impression. AUCUN code (F1/N1) ni filigrane géant.
Sources : fonds AI v3 (.ai-covers) → 40 pochettes album/ + 8 covers podcasts."""
import os, re, json, sqlite3, io
from PIL import Image
import cairosvg

ROOT = '/home/z/my-project/repos/bibliotheque-therapeutique'
AI = f'{ROOT}/.ai-covers'
OUT = f'{ROOT}/public/images/album'
os.makedirs(OUT, exist_ok=True)
GOLD, CREAM, SAND = '#c9a227', '#f2e8cf', '#d9b356'
FONT = 'Noto Serif SC'

def esc(t): return t.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')

def wrap2(t, w=22):
    words, lines, cur = t.split(), [], ''
    for x in words:
        if len(cur) + len(x) + 1 > w and cur: lines.append(cur); cur = x
        else: cur = f'{cur} {x}'.strip()
    lines.append(cur)
    return lines[:2] if len(lines) > 1 else lines

def moon_phases(active):
    """3 lunes (croissant, demi, pleine) — la phase active remplie d'or, les autres en fil."""
    parts = []
    for i, (cx, kind) in enumerate([(467, 'c'), (512, 'h'), (557, 'f')]):
        cy, r = 132, 15
        if kind == 'c':
            fill = (f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{GOLD}"/>'
                    f'<circle cx="{cx - r * 0.45}" cy="{cy - r * 0.2}" r="{r * 0.82}" fill="{esc("#0a0f1c")}" fill-opacity="0.92"/>')
        elif kind == 'h':
            fill = (f'<path d="M {cx} {cy - r} A {r} {r} 0 0 1 {cx} {cy + r} Z" fill="{GOLD}"/>'
                    f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{GOLD}" stroke-opacity="0.4" stroke-width="1.2"/>')
        else:
            fill = f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{GOLD}"/>'
        if i + 1 != active:
            # phase non atteinte : fil léger uniquement
            fill = f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{GOLD}" stroke-opacity="0.45" stroke-width="1.2"/>'
        parts.append(fill)
    return ''.join(parts)

def emblem():
    return (f'<g opacity="0.92">'
            f'<path d="M 494 158 A 11 11 0 1 0 505 144 A 9 9 0 1 1 494 158 Z" fill="{GOLD}"/>'
            f'<path d="M 520 138 l 3.2 7.6 7.6 3.2 -7.6 3.2 -3.2 7.6 -3.2 -7.6 -7.6 -3.2 7.6 -3.2 Z" fill="{GOLD}" fill-opacity="0.9"/>'
            f'</g>')

def divider(y):
    return (f'<line x1="412" y1="{y}" x2="492" y2="{y}" stroke="{GOLD}" stroke-opacity="0.55" stroke-width="1.2"/>'
            f'<line x1="532" y1="{y}" x2="612" y2="{y}" stroke="{GOLD}" stroke-opacity="0.55" stroke-width="1.2"/>'
            f'<path d="M 512 {y - 6} l 6 6 -6 6 -6 -6 Z" fill="{GOLD}" fill-opacity="0.85"/>')

def svg_overlay(lines, sub, level=None):
    y0 = 842 if len(lines) == 2 else 868
    title = ''.join(f'<tspan x="512" y="{y0 + i * 52}">{esc(l)}</tspan>' for i, l in enumerate(lines))
    moons = moon_phases(level) if level else emblem()
    lvl_cap = (f'<text x="512" y="168" font-family="{FONT}" font-size="17" letter-spacing="5" fill="{SAND}" '
               f'text-anchor="middle" opacity="0.95">Niveau {level}</text>') if level else ''
    return f'''<svg width="1024" height="1024" xmlns="http://www.w3.org/2000/svg">
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#0a0f1c" stop-opacity="0"/>
<stop offset="0.60" stop-color="#0a0f1c" stop-opacity="0.5"/>
<stop offset="1" stop-color="#0a0f1c" stop-opacity="0.92"/></linearGradient></defs>
<rect width="1024" height="1024" fill="url(#g)"/>
{moons}{lvl_cap}
<rect x="30" y="30" width="964" height="964" fill="none" stroke="{GOLD}" stroke-opacity="0.85" stroke-width="2.5" rx="14"/>
<rect x="42" y="42" width="940" height="940" fill="none" stroke="{GOLD}" stroke-opacity="0.28" stroke-width="1" rx="9"/>
{divider(796)}
<text font-family="{FONT}" font-size="48" fill="{CREAM}" text-anchor="middle" font-weight="700">{title}</text>
<text x="512" y="{y0 + len(lines) * 52 + 10}" font-family="{FONT}" font-size="25" fill="{SAND}" text-anchor="middle">{esc(sub)}</text>
</svg>'''

def compose(key, out_path, lines, sub, level=None):
    src = f'{AI}/{key}.png'
    if not os.path.exists(src): return None
    im = Image.open(src).convert('RGB').resize((1024, 1024), Image.LANCZOS)
    ov = Image.open(io.BytesIO(cairosvg.svg2png(bytestring=svg_overlay(lines, sub, level).encode(),
                                                output_width=1024, output_height=1024))).convert('RGBA')
    im = Image.alpha_composite(im.convert('RGBA'), ov).convert('RGB')
    noise = Image.effect_noise((1024, 1024), 16).convert('RGB')
    im = Image.blend(im, noise, 0.045)  # grain d'impression
    q = im.quantize(colors=256, method=Image.MEDIANCUT, dither=Image.FLOYDSTEINBERG)
    q.save(out_path, optimize=True)
    return os.path.getsize(out_path)

con = sqlite3.connect(f'{ROOT}/db/custom.db'); con.row_factory = sqlite3.Row
count = 0

# ── 10 formations + 22 niveaux ──
for f in con.execute('SELECT code, name, audience, levels FROM Formation ORDER BY "order"'):
    num = re.search(r'formation-(\d+)-', f['code']).group(1)
    badge, titre, sub = [x.strip() for x in f['name'].split('·', 1)][0], None, None
    rest = f['name'].split('·', 1)[1].strip()
    titre, sub = rest.split(' — ', 1) if ' — ' in rest else (rest, f['audience'])
    key = f'f{num}'
    s = compose(key, f'{OUT}/{key}.png', wrap2(titre), sub or f['audience'])
    if s: count += 1; print(f'{key}.png {s // 1024} Ko — {titre[:30]}')
    phase = {'N1': 1, 'N2': 2, 'N3': 3}
    for l in json.loads(f['levels']):
        lvl = phase.get(l['id'], 1)
        s = compose(f'{key}-n{lvl}', f'{OUT}/{key}-n{lvl}.png',
                    [l['titre'][:26]], titre[:36], level=lvl)
        if s: count += 1; print(f'{key}-n{lvl}.png {s // 1024} Ko — {l["titre"][:26]}')

# ── 8 thérapies ──
TITRES = {'anxiete': 'Anxiété', 'colere': 'Colère', 'culpabilite': 'Culpabilité', 'tristesse': 'Tristesse'}
for t in con.execute('SELECT slug, sujet FROM Therapie'):
    key = f't-{t["slug"].replace("therapie-", "")}'
    voie = 'Voie musulmane' if t['slug'].endswith('musulman') else 'Voie universelle'
    s = compose(key, f'{OUT}/{key}.png', [TITRES[t['sujet']]], voie)
    if s: count += 1; print(f'{key}.png {s // 1024} Ko')

# ── 8 podcasts → mêmes chemins que la DB ──
POD = {'madarij-podcast': 'cover-madarij.png', 'qalb-salim-podcast': 'cover-qalb.png',
       'comptabilite-podcast': 'cover-comptabilite.png', 'alchimie-podcast': 'cover-alchimie.png',
       'le-port-interieur-podcast': 'cover-port-interieur.png', 'route-des-etapes-podcast': 'cover-route-des-etapes.png',
       'journal-de-bord-podcast': 'cover-journal-de-bord.png', 'cap-long-podcast': 'cover-cap-long.png'}
for s in con.execute('SELECT slug, title FROM PodcastShow'):
    if s['slug'] not in POD: continue
    main = s['title'].split(' — ')[0].strip()
    sub = s['title'].split(' — ')[1].strip().capitalize() if ' — ' in s['title'] else 'Podcast'
    out = f'{ROOT}/public/images/{POD[s["slug"]]}'
    sz = compose(s['slug'], out, wrap2(main, 20), sub)
    if sz: count += 1; print(f'{POD[s["slug"]]} {sz // 1024} Ko — {main[:30]}')

print(f'\nComposé : {count} pochettes (40 album + 8 podcasts)')
