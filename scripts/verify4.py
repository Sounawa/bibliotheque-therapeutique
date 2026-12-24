# -*- coding: utf-8 -*-
"""Grille de vérification pleine résolution des 4 mc régénérées."""
from PIL import Image, ImageDraw, ImageFont

ROOT = '/home/z/my-project/repos/bibliotheque-therapeutique/public/images/mc'
files = ['mc-rituel-matin-soir-ancrage', 'mc-dormir-en-paix-nuit-apaisee',
         'mc-stress-travail-tawakkul', 'mc-elever-un-enfant-serein']
T = 560
font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 17)
sheet = Image.new('RGB', (2 * T, 2 * (T + 26)), (10, 15, 28))
d = ImageDraw.Draw(sheet)
for i, f in enumerate(files):
    im = Image.open(f'{ROOT}/{f}.png').convert('RGB')
    w, h = im.size
    im = im.resize((T, int(T * h / w)), Image.LANCZOS)
    top = max(0, (im.size[1] - T) // 2)
    im = im.crop((0, top, T, top + T)) if im.size[1] > T else im
    pad = Image.new('RGB', (T, T), (10, 15, 28))
    pad.paste(im, ((T - im.size[0]) // 2, (T - im.size[1]) // 2))
    x, y = (i % 2) * T, (i // 2) * (T + 26)
    sheet.paste(pad, (x, y))
    d.text((x + 6, y + T + 2), f, fill=(201, 162, 39), font=font)
sheet.save('/tmp/verify4.png', optimize=True)
print('verify4 prêt')
