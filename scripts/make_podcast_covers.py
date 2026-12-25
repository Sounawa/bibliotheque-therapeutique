#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Pochettes du micro-podcast social Sounawa — 1080x1080, identité nuit/or.
3 visuels : profil (logo), pochette voie musulmane, pochette voie universelle."""
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import math, os

OUT = '/home/z/my-project/download/podcast-social'
os.makedirs(OUT, exist_ok=True)
S = 1080
NAVY = (10, 15, 28)
GOLD = (201, 162, 39)
CREAM = (242, 232, 207)
GOLD_SOFT = (201, 162, 39, 90)

FB = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
FR = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'

def base_canvas():
    # dégradé vertical nuit → bleu profond avec léger vignettage
    img = Image.new('RGB', (S, S), NAVY)
    d = ImageDraw.Draw(img)
    for y in range(S):
        t = y / S
        r = int(10 + 18 * t)
        g = int(15 + 22 * t)
        b = int(28 + 30 * t)
        d.line([(0, y), (S, y)], fill=(r, g, b))
    # étoiles discrètes
    import random
    random.seed(42)
    for _ in range(140):
        x, y = random.randint(0, S - 1), random.randint(0, int(S * 0.62))
        a = random.randint(40, 130)
        sz = random.choice([1, 1, 2])
        d.ellipse([x, y, x + sz, y + sz], fill=(242, 232, 207, a))
    return img

def glow_crescent(cx, cy, rad):
    # croissant = disque doré moins disque décalé (compose via calque)
    layer = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    ld = ImageDraw.Draw(layer)
    ld.ellipse([cx - rad, cy - rad, cx + rad, cy + rad], fill=GOLD + (255,))
    off = int(rad * 0.42)
    ld.ellipse([cx - rad + off * 1.7, cy - rad - off * 0.5, cx + rad + off * 1.7, cy + rad - off * 0.5], fill=(10, 15, 28, 255))
    layer = layer.filter(ImageFilter.GaussianBlur(1.2))
    halo = layer.filter(ImageFilter.GaussianBlur(18)).point(lambda p: p)
    halo.putalpha(halo.split()[3].point(lambda a: min(a, 110)))
    return halo, layer

def full_moon(cx, cy, rad):
    layer = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    ld = ImageDraw.Draw(layer)
    ld.ellipse([cx - rad, cy - rad, cx + rad, cy + rad], fill=CREAM + (235,))
    halo = layer.filter(ImageFilter.GaussianBlur(20))
    halo.putalpha(halo.split()[3].point(lambda a: min(a, 90)))
    return halo, layer

def text_block(img, lines):
    d = ImageDraw.Draw(img)
    y = 700
    f_kicker = ImageFont.truetype(FB, 30)
    f_show = ImageFont.truetype(FB, 88)
    f_title = ImageFont.truetype(FB, 54)
    f_lane = ImageFont.truetype(FB, 34)
    for kind, txt, fill in lines:
        if kind == 'kicker':
            w = d.textlength(txt, font=f_kicker)
            d.text(((S - w) / 2, y), txt, font=f_kicker, fill=(201, 162, 39))
            y += 58
        elif kind == 'show':
            w = d.textlength(txt, font=f_show)
            d.text(((S - w) / 2, y), txt, font=f_show, fill=CREAM)
            y += 128
        elif kind == 'title':
            # wrap 2 lignes max
            words, row, rows = txt.split(), '', []
            f = f_title
            for w_ in words:
                test = (row + ' ' + w_).strip()
                if d.textlength(test, font=f) > S - 200:
                    rows.append(row); row = w_
                else:
                    row = test
            rows.append(row)
            for r_ in rows:
                w = d.textlength(r_, font=f)
                d.text(((S - w) / 2, y), r_, font=f, fill=CREAM)
                y += 66
            y += 26
        elif kind == 'lane':
            txt2 = '·  ' + txt + '  ·'
            w = d.textlength(txt2, font=f_lane)
            d.rounded_rectangle([(S - w - 70) / 2, y, (S + w + 70) / 2, y + 62], radius=31, outline=(201, 162, 39), width=3)
            d.text(((S - w) / 2, y + 12), txt2, font=f_lane, fill=(201, 162, 39))
            y += 96
    return img

def profile():
    img = base_canvas()
    halo, layer = glow_crescent(S // 2 - 30, 380, 150)
    img.paste(Image.alpha_composite(halo, layer), (0, 0), Image.alpha_composite(halo, layer))
    d = ImageDraw.Draw(img)
    # trois pas sous le croissant = la méthode (3 étapes dorées)
    for i, rad in enumerate([26, 20, 14]):
        d.ellipse([S // 2 - 60 + i * 60 - rad, 600 - rad, S // 2 - 60 + i * 60 + rad, 600 + rad], outline=GOLD, width=5)
    img = text_block(img, [('show', "L'INSTANT", None), ('kicker', 'S O U N A W A', None)])
    img.save(f'{OUT}/profil-linstant.png')
    print('profil ✓')

def episode(lane, title, moon):
    img = base_canvas()
    cx, cy = S // 2, 330
    layers = moon(cx, cy, 118)
    comp = Image.alpha_composite(*layers)
    img.paste(comp, (0, 0), comp)
    img = text_block(img, [('show', "L'INSTANT", None), ('title', title, None), ('lane', lane, None), ('kicker', 'SOUNAWA · ÉPISODE 01', None)])
    img.save(f'{OUT}/pochette-voie-{"musulmane" if moon is glow_crescent else "universelle"}.png')
    print('pochette', lane, '✓')

profile()
episode('Voie musulmane', 'Lire sans être touché', glow_crescent)
episode('Voie universelle', 'La routine qui a mangé ton rituel', full_moon)
# vérif non-blanc
for f in os.listdir(OUT):
    if f.endswith('.png'):
        im = Image.open(f'{OUT}/{f}').convert('L')
        h = im.histogram()
        print(f, im.size, 'non-noir:', round(1 - h[0] / sum(h), 3))
