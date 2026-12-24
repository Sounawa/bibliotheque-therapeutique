# -*- coding: utf-8 -*-
"""Fonds vectoriels des pochettes album — 18 scènes nocturnes distinctes (nuit #0a0f1c,
or #c9a227). Chaque fond = silhouette + focal point lumineux. Sortie : .ai-covers/{key}.png
(surchargeable plus tard par l'AI si elle produit — le composer préfère les PNG AI présents)."""
import os
import cairosvg

ROOT = '/home/z/my-project/repos/bibliotheque-therapeutique'
AI = f'{ROOT}/.ai-covers'
os.makedirs(AI, exist_ok=True)
NIGHT, DEEP, GOLD, CREAM = '#0a0f1c', '#080d18', '#c9a227', '#f2e8cf'

def wrap(inner, sky_c1='#16203a', sky_c2='#0a0f1c', focal=(512, 400, 320, 0.14)):
    x, y, r, o = focal
    return f'''<svg width="1024" height="1024" xmlns="http://www.w3.org/2000/svg">
<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{sky_c1}"/><stop offset="1" stop-color="{sky_c2}"/></linearGradient>
<radialGradient id="halo"><stop offset="0" stop-color="{GOLD}" stop-opacity="{o * 2.2}"/><stop offset="1" stop-color="{GOLD}" stop-opacity="0"/></radialGradient>
<radialGradient id="halo2"><stop offset="0" stop-color="{GOLD}" stop-opacity="{o}"/><stop offset="1" stop-color="{GOLD}" stop-opacity="0"/></radialGradient>
</defs>
<rect width="1024" height="1024" fill="url(#sky)"/>
<circle cx="{x}" cy="{y}" r="{r}" fill="url(#halo)"/>
{inner}</svg>'''

def stars(n=110, ymax=620, seed=7):
    s = []
    for i in range(n):
        x = (i * 137 + seed * 29) % 1024
        y = (i * 311 + seed * 61) % ymax
        r = 0.8 + (i * 7) % 3
        o = 0.12 + ((i * 13) % 6) * 0.055
        s.append(f'<circle cx="{x}" cy="{y}" r="{r:.1f}" fill="{CREAM}" fill-opacity="{o:.2f}"/>')
    return ''.join(s)

def crescent(cx, cy, r=54, color=GOLD, o=0.95):
    return (f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{color}" fill-opacity="{o}"/>'
            f'<circle cx="{cx - r * 0.42}" cy="{cy - r * 0.18}" r="{r * 0.86}" fill="{DEEP}"/>')

def glow(cx, cy, rr, n=4):
    return ''.join(f'<circle cx="{cx}" cy="{cy}" r="{rr * k:.0f}" fill="{GOLD}" fill-opacity="{0.05 * (n - i):.2f}"/>' for i, k in enumerate([1, 0.72, 0.5, 0.32]))

def mosque(cx, base, w=340):
    d = w // 2
    return (f'<path d="M {cx - d} {base} L {cx - d} {base - w * 0.30} Q {cx} {base - w * 0.62} {cx + d} {base - w * 0.30} L {cx + d} {base} Z" fill="{DEEP}"/>'
            f'<circle cx="{cx}" cy="{base - w * 0.34}" r="{w * 0.055}" fill="{GOLD}" fill-opacity="0.75"/>'
            + minaret(cx - d - 34, base, w * 0.52) + minaret(cx + d + 34, base, w * 0.52))

def minaret(cx, base, h=180):
    return (f'<rect x="{cx - 11}" y="{base - h}" width="22" height="{h}" rx="8" fill="{DEEP}"/>'
            f'<path d="M {cx - 15} {base - h} L {cx} {base - h - 26} L {cx + 15} {base - h} Z" fill="{DEEP}"/>'
            f'<circle cx="{cx}" cy="{base - h - 31}" r="3.5" fill="{GOLD}" fill-opacity="0.9"/>')

def sea(y=760):
    rows = []
    for i in range(7):
        yy = y + i * 30
        o = 0.35 - i * 0.035
        rows.append(f'<path d="M -20 {yy} Q 120 {yy - 14} 260 {yy} T 540 {yy} T 820 {yy} T 1100 {yy}" fill="none" stroke="{GOLD}" stroke-opacity="{o:.2f}" stroke-width="2"/>')
    return ''.join(rows)

def boat_lantern(cx, y):
    return (glow(cx, y - 26, 90, 3)
            + f'<path d="M {cx - 55} {y} Q {cx} {y + 22} {cx + 55} {y} L {cx + 40} {y + 8} Q {cx} {y + 24} {cx - 40} {y + 8} Z" fill="{DEEP}"/>'
            + f'<line x1="{cx}" y1="{y - 6}" x2="{cx}" y2="{y - 44}" stroke="{DEEP}" stroke-width="4"/>'
            + f'<circle cx="{cx}" cy="{y - 52}" r="12" fill="{GOLD}"/>'
            + f'<circle cx="{cx}" cy="{y - 52}" r="5" fill="{CREAM}" fill-opacity="0.9"/>')

def dunes():
    return (f'<path d="M 0 820 Q 260 760 512 810 T 1024 790 L 1024 1024 L 0 1024 Z" fill="{DEEP}"/>'
            f'<path d="M 0 900 Q 300 850 620 890 T 1024 870 L 1024 1024 L 0 1024 Z" fill="{NIGHT}"/>'
            f'<path d="M 380 800 Q 512 770 660 796" fill="none" stroke="{GOLD}" stroke-opacity="0.25" stroke-width="2"/>')

def ground(y=840):
    return f'<path d="M 0 {y} Q 512 {y - 36} 1024 {y} L 1024 1024 L 0 1024 Z" fill="{DEEP}"/>'

def book_open(cx, cy, w=170):
    h = w * 0.30
    return (glow(cx, cy, w * 0.9, 4)
            + f'<path d="M {cx} {cy} Q {cx - w * 0.5} {cy - h} {cx - w * 0.5} {cy + h * 0.4} L {cx - w * 0.5} {cy + h} Q {cx} {cy + h * 0.55} {cx} {cy + h * 1.35} Z" fill="{CREAM}" fill-opacity="0.92"/>'
            + f'<path d="M {cx} {cy} Q {cx + w * 0.5} {cy - h} {cx + w * 0.5} {cy + h * 0.4} L {cx + w * 0.5} {cy + h} Q {cx} {cy + h * 0.55} {cx} {cy + h * 1.35} Z" fill="{CREAM}" fill-opacity="0.78"/>'
            + f'<line x1="{cx}" y1="{cy}" x2="{cx}" y2="{cy + h * 1.3}" stroke="{GOLD}" stroke-width="3"/>')

def lantern(cx, cy, r=34):
    return (glow(cx, cy, r * 3, 4)
            + f'<rect x="{cx - r * 0.62:.0f}" y="{cy - r:.0f}" width="{r * 1.24:.0f}" height="{r * 2:.0f}" rx="{r * 0.42:.0f}" fill="{DEEP}" stroke="{GOLD}" stroke-width="2.5"/>'
            + f'<rect x="{cx - r * 0.4:.0f}" y="{cy - r * 0.62:.0f}" width="{r * 0.8:.0f}" height="{r * 1.24:.0f}" rx="6" fill="{GOLD}" fill-opacity="0.85"/>'
            + f'<line x1="{cx}" y1="{cy - r - 26:.0f}" x2="{cx}" y2="{cy - r:.0f}" stroke="{DEEP}" stroke-width="3.5"/>'
            + f'<circle cx="{cx}" cy="{cy - r - 29:.0f}" r="3" fill="{GOLD}"/>')

def person(cx, base, h=120):
    r = h * 0.16
    return (f'<circle cx="{cx}" cy="{base - h + r}" r="{r}" fill="{DEEP}"/>'
            f'<path d="M {cx - r * 1.6} {base} Q {cx - r * 1.5} {base - h * 0.78} {cx} {base - h * 0.72} Q {cx + r * 1.5} {base - h * 0.78} {cx + r * 1.6} {base} Z" fill="{DEEP}"/>')

def window_arch(cx, cy, w=300, h=380):
    return (f'<path d="M {cx - w // 2} {cy + h // 2} L {cx - w // 2} {cy - h // 4} Q {cx} {cy - h * 0.75} {cx + w // 2} {cy - h // 4} L {cx + w // 2} {cy + h // 2} Z" fill="#101a30" stroke="{GOLD}" stroke-opacity="0.55" stroke-width="3"/>'
            + f'<line x1="{cx}" y1="{cy - h * 0.62:.0f}" x2="{cx}" y2="{cy + h // 2}" stroke="{GOLD}" stroke-opacity="0.35" stroke-width="2"/>')

# ─── 10 formations ───
def f1():  # Méditer le Coran — musulman : mihrab + livre + croissant
    inner = stars(120, 660) + mosque(512, 935, 360) + crescent(700, 190, 46) + book_open(512, 430, 200) + ground(880)
    return wrap(inner, focal=(512, 430, 340, 0.13))

def f2():  # Pro musulman : fenêtre nocturne + bureau ordonné (lanterne lampe)
    inner = (stars(70, 560) + window_arch(512, 400, 360, 440) + crescent(600, 300, 40)
             + f'<rect x="230" y="830" width="564" height="14" rx="7" fill="{DEEP}"/>'
             + f'<rect x="250" y="844" width="14" height="110" fill="{DEEP}"/><rect x="760" y="844" width="14" height="110" fill="{DEEP}"/>'
             + book_open(430, 770, 130) + f'<rect x="580" y="730" width="120" height="80" rx="10" fill="#18233c" stroke="{GOLD}" stroke-opacity="0.4" stroke-width="2"/>'
             + f'<circle cx="700" cy="760" r="16" fill="{GOLD}" fill-opacity="0.8"/>')
    return wrap(inner, focal=(512, 420, 330, 0.10))

def f3():  # Méditer avec l'Univers : dunes + voie d'étoiles + silhouette
    path = ''.join(f'<circle cx="{512 + (i - 8) * 24}" cy="{640 - i * 14}" r="{2.2 + (i % 3)}" fill="{CREAM}" fill-opacity="{0.3 + i * 0.06:.2f}"/>' for i in range(15))
    inner = stars(140, 700, 3) + path + dunes() + person(512, 810, 70) + crescent(250, 200, 44)
    return wrap(inner, focal=(512, 560, 300, 0.10))

def f4():  # Pro tout public : balcon + ville + télescope
    sky = ''.join(f'<rect x="{x}" y="{880 - h}" width="{w}" height="{h}" fill="{DEEP}"/>' for x, w, h in [(60, 90, 140), (170, 120, 200), (310, 80, 110), (410, 140, 170), (570, 100, 220), (690, 90, 130), (800, 130, 180), (950, 80, 100)])
    win = ''.join(f'<rect x="{x}" y="{890 - h + 20}" width="10" height="12" fill="{GOLD}" fill-opacity="0.75"/>' for x, h in [(95, 140), (205, 200), (335, 110), (445, 170), (600, 220), (715, 130), (835, 180), (970, 100)])
    inner = (stars(100, 620, 11) + sky + win
             + f'<rect x="120" y="770" width="784" height="16" rx="8" fill="{DEEP}"/>'
             + f'<line x1="180" y1="770" x2="260" y2="700" stroke="{DEEP}" stroke-width="10"/>'
             + f'<circle cx="268" cy="694" r="14" fill="{GOLD}" fill-opacity="0.85"/>'
             + person(760, 766, 150))
    return wrap(inner, focal=(512, 470, 340, 0.09))

def f5():  # Parents musulmans : lanterne suspendue + croissant par la fenêtre + sol
    inner = (stars(60, 480, 5) + window_arch(512, 380, 380, 460) + crescent(620, 290, 44)
             + f'<line x1="512" y1="120" x2="512" y2="240" stroke="{DEEP}" stroke-width="4"/>'
             + lantern(512, 300, 40) + ground(900) + f'<ellipse cx="512" cy="905" rx="180" ry="16" fill="{NIGHT}"/>')
    return wrap(inner, focal=(512, 300, 300, 0.14))

def f6():  # Parents tout public : arbre + lucioles + famille
    ff = ''.join(f'<circle cx="{(i * 211) % 900 + 60}" cy="{560 + (i * 97) % 200}" r="3" fill="{GOLD}" fill-opacity="{0.4 + (i % 4) * 0.15:.2f}"/>' for i in range(22))
    tree = (f'<path d="M 500 870 L 524 870 L 514 640 Q 512 610 490 590" fill="none" stroke="{DEEP}" stroke-width="16"/>'
            + f'<circle cx="512" cy="520" r="170" fill="#0d1526"/><circle cx="390" cy="570" r="110" fill="#0d1526"/><circle cx="640" cy="560" r="120" fill="#0d1526"/>')
    inner = stars(110, 540, 9) + tree + ff + person(430, 880, 90) + person(470, 880, 66) + person(505, 880, 110)
    return wrap(inner, focal=(512, 520, 320, 0.10))

def f7():  # Parent 7-11 musl : tente + livre + croissant fenêtre
    inner = (stars(80, 500, 13) + window_arch(760, 330, 260, 330) + crescent(830, 260, 36)
             + f'<path d="M 220 880 L 400 600 Q 430 570 460 600 L 640 880 Z" fill="#111c33" stroke="{GOLD}" stroke-opacity="0.35" stroke-width="3"/>'
             + glow(420, 760, 130, 3) + book_open(420, 730, 120)
             + person(610, 880, 100) + ground(884))
    return wrap(inner, focal=(420, 740, 240, 0.12))

def f8():  # Parent 7-11 univ : livre + étoiles filantes
    shoot = ''.join(f'<line x1="{x}" y1="{y}" x2="{x + 110}" y2="{y + 60}" stroke="{CREAM}" stroke-opacity="0.5" stroke-width="2.2"/><circle cx="{x + 110}" cy="{y + 60}" r="3.4" fill="{CREAM}" fill-opacity="0.9"/>' for x, y in [(150, 170), (620, 130), (760, 320)])
    inner = stars(110, 560, 17) + shoot + f'<path d="M 220 880 L 400 600 Q 430 570 460 600 L 640 880 Z" fill="#111c33"/>' + glow(420, 760, 130, 3) + book_open(420, 730, 120) + person(610, 880, 100) + ground(884)
    return wrap(inner, focal=(420, 740, 240, 0.12))

def f9():  # Enfants musl : avion papier → croissant
    inner = (stars(120, 560, 21) + crescent(700, 240, 62)
             + f'<path d="M 300 640 L 560 470 L 470 560 L 520 600 Z" fill="{CREAM}" fill-opacity="0.85"/>'
             + f'<path d="M 300 640 L 470 560 L 520 600 Z" fill="#d9d2b8" fill-opacity="0.75"/>'
             + person(350, 760, 90) + ground(800))
    return wrap(inner, focal=(660, 300, 260, 0.13))

def f10():  # Enfants univ : cerf-volant + étoiles
    inner = (stars(130, 560, 27) + f'<path d="M 620 220 L 700 330 L 620 440 L 540 330 Z" fill="{GOLD}" fill-opacity="0.85"/>'
             + f'<path d="M 620 220 L 700 330 L 620 440 L 540 330 Z" fill="none" stroke="{CREAM}" stroke-opacity="0.5" stroke-width="2"/>'
             + f'<path d="M 540 330 Q 500 480 430 610" fill="none" stroke="{CREAM}" stroke-opacity="0.45" stroke-width="2" stroke-dasharray="5 7"/>'
             + person(400, 700, 90) + ground(760))
    return wrap(inner, focal=(620, 330, 250, 0.12))

# ─── 8 thérapies ───
def t_anxiete_musulman():
    inner = stars(90, 540, 31) + crescent(760, 200, 44) + mosque(250, 800, 240) + sea(770) + boat_lantern(560, 780) + ground(900)
    return wrap(inner, focal=(560, 700, 260, 0.13))

def t_anxiete_universel():
    inner = stars(150, 540, 37) + sea(770) + boat_lantern(560, 780) + ground(900)
    return wrap(inner, focal=(560, 700, 260, 0.13))

def t_colere_musulman():
    embers = ''.join(f'<circle cx="{430 + (i * 53) % 160}" cy="{700 - (i % 4) * 18}" r="{2.5 + (i % 3)}" fill="{GOLD}" fill-opacity="{0.5 - (i % 5) * 0.08:.2f}"/>' for i in range(14))
    smoke = ''.join(f'<circle cx="{500 + (i * 23) % 60 - 30}" cy="{640 - i * 42}" r="{16 + i * 7}" fill="{CREAM}" fill-opacity="0.06"/>' for i in range(6))
    inner = (stars(60, 500, 41) + ground(860)
             + f'<path d="M 400 740 Q 512 800 624 740 L 590 700 Q 512 740 434 700 Z" fill="{DEEP}"/>'
             + f'<path d="M 470 700 Q 512 672 554 700 Q 512 716 470 700 Z" fill="{GOLD}" fill-opacity="0.85"/>'
             + embers + smoke + f'<ellipse cx="700" cy="850" rx="90" ry="14" fill="#12203a"/><circle cx="700" cy="842" r="10" fill="{GOLD}" fill-opacity="0.6"/>')
    return wrap(inner, focal=(512, 700, 230, 0.10))

def t_colere_universel():
    inner = (stars(120, 430, 43)
             + f'<path d="M 0 760 L 240 520 L 430 700 L 590 560 L 780 740 L 1024 600 L 1024 1024 L 0 1024 Z" fill="{DEEP}"/>'
             + f'<path d="M 0 860 Q 512 820 1024 850 L 1024 1024 L 0 1024 Z" fill="#0c1424"/>'
             + ''.join(f'<circle cx="{(i * 173) % 1024}" cy="{900 + (i * 29) % 100}" r="2" fill="{CREAM}" fill-opacity="0.18"/>' for i in range(30))
             + f'<ellipse cx="512" cy="872" rx="330" ry="26" fill="{GOLD}" fill-opacity="0.07"/>')
    return wrap(inner, focal=(512, 700, 280, 0.10))

def t_culpabilite_musulman():
    bridge = (f'<path d="M 180 560 Q 512 480 844 560" fill="none" stroke="{GOLD}" stroke-width="10" stroke-opacity="0.85"/>'
              + f'<path d="M 180 560 Q 512 480 844 560" fill="none" stroke="{CREAM}" stroke-width="3" stroke-opacity="0.7"/>'
              + ''.join(f'<line x1="{x}" y1="{'%d' % (518 + abs(x - 512) * 0.11)}" x2="{x}" y2="560" stroke="{GOLD}" stroke-opacity="0.5" stroke-width="2.5"/>' for x in range(240, 800, 80)))
    flowers = ''.join(f'<circle cx="{x}" cy="{900 + (i % 3) * 12}" r="4" fill="{CREAM}" fill-opacity="0.8"/>' for i, x in enumerate(range(700, 980, 42)))
    inner = (stars(70, 400, 47) + bridge + flowers + f'<path d="M 0 920 L 240 580 L 430 740 L 590 620 L 780 780 L 1024 660 L 1024 1024 L 0 1024 Z" fill="{DEEP}"/>'
             + minaret(930, 560, 200) + f'<rect x="0" y="620" width="1024" height="404" fill="#0a0f1c" fill-opacity="0.35"/>')
    return wrap(inner, focal=(512, 520, 300, 0.11))

def t_culpabilite_universel():
    path = f'<path d="M 460 1024 Q 490 840 430 700 Q 390 610 420 520" fill="none" stroke="{GOLD}" stroke-opacity="0.4" stroke-width="26" stroke-linecap="round"/>'
    trees = ''.join(f'<path d="M {x} 1024 L {x} {y} M {x - 46} {y + 60} L {x} {y} L {x + 46} {y + 60} M {x - 34} {y + 100} L {x} {y + 40} L {x + 34} {y + 100}" stroke="{DEEP}" stroke-width="14" fill="none"/>' for x, y in [(150, 480), (330, 380), (760, 420), (900, 520)])
    inner = stars(60, 380, 53) + trees + path + f'<circle cx="420" cy="500" r="70" fill="url(#halo2)"/>'
    return wrap(inner, sky_c1='#2a2438', focal=(420, 500, 260, 0.10))

def t_tristesse_musulman():
    inner = (stars(70, 360, 59)
             + f'<path d="M 0 760 Q 260 690 520 730 T 1024 710 L 1024 1024 L 0 1024 Z" fill="{DEEP}"/>'
             + ''.join(f'<path d="M {x} {760 - (x % 4) * 8} l 40 0 l -20 -52 Z" fill="#101a30"/>' for x in range(80, 1000, 120))
             + f'<rect x="640" y="560" width="70" height="90" rx="10" fill="{GOLD}" fill-opacity="0.9"/>'
             + f'<rect x="600" y="530" width="150" height="130" rx="12" fill="none" stroke="{DEEP}" stroke-width="12"/>'
             + minaret(300, 640, 220) + ground(940))
    return wrap(inner, sky_c1='#1c2440', focal=(680, 600, 220, 0.14))

def t_tristesse_universel():
    inner = (stars(70, 360, 67)
             + f'<path d="M 0 760 Q 260 690 520 730 T 1024 710 L 1024 1024 L 0 1024 Z" fill="{DEEP}"/>'
             + ''.join(f'<path d="M {x} {760 - (x % 4) * 8} l 40 0 l -20 -52 Z" fill="#101a30"/>' for x in range(80, 1000, 120))
             + f'<rect x="640" y="560" width="70" height="90" rx="10" fill="{GOLD}" fill-opacity="0.9"/>'
             + f'<rect x="600" y="530" width="150" height="130" rx="12" fill="none" stroke="{DEEP}" stroke-width="12"/>'
             + f'<path d="M 200 720 l 46 0 l -23 -70 Z" fill="#101a30"/><path d="M 260 724 l 40 0 l -20 -56 Z" fill="#101a30"/>' + ground(940))
    return wrap(inner, sky_c1='#1c2440', focal=(680, 600, 220, 0.14))

FUNCS = {k: v for k, v in list(globals().items()) if k.startswith(('f1', 'f2', 'f3', 'f4', 'f5', 'f6', 'f7', 'f8', 'f9', 'f10', 't_')) and callable(v)}
ORDER = ['f1', 'f2', 'f3', 'f4', 'f5', 'f6', 'f7', 'f8', 'f9', 'f10',
         't-anxiete-musulman', 't-anxiete-universel', 't-colere-musulman', 't-colere-universel',
         't-culpabilite-musulman', 't-culpabilite-universel', 't-tristesse-musulman', 't-tristesse-universel']
NAME = {**{f'f{i}': f'f{i}' for i in range(1, 11)},
        't_anxiete_musulman': 't-anxiete-musulman', 't_anxiete_universel': 't-anxiete-universel',
        't_colere_musulman': 't-colere-musulman', 't_colere_universel': 't-colere-universel',
        't_culpabilite_musulman': 't-culpabilite-musulman', 't_culpabilite_universel': 't-culpabilite-universel',
        't_tristesse_musulman': 't-tristesse-musulman', 't_tristesse_universel': 't-tristesse-universel'}

only = sys_key = None
import sys
if len(sys.argv) > 1:
    only = sys.argv[1]
for k in ORDER:
    if only and k != only:
        continue
    out = f'{AI}/{k}.png'
    if os.path.exists(out) and os.path.getsize(out) > 100000:
        print(f'{k}: présent, sauté')
        continue
    svg = FUNCS[k.replace('-', '_')]() if k.replace('-', '_') in FUNCS else FUNCS[k]()
    cairosvg.svg2png(bytestring=svg.encode(), write_to=out, output_width=1024, output_height=1024)
    print(f'{k}: {os.path.getsize(out) // 1024} Ko')
print('fonds OK')
