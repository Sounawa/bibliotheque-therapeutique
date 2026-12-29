# -*- coding: utf-8 -*-
"""Planche-contact des 30 images encore sous 10/10 pour inspection visuelle v7."""
from PIL import Image
import os

ROOT = '/home/z/my-project/repo/public/images'
ITEMS = [
    ('cover-journal-de-bord.png', f'{ROOT}/cover-journal-de-bord.png'),
]
MC = ['mc-abondance-mental-argent','mc-burnout-rallumer-la-flamme','mc-burnout-recuperer-l-energie','mc-colere-apaiser-le-feu','mc-couple-connexion-profonde','mc-couple-et-baraka','mc-culpabilite-auto-compassion','mc-deuil-mer-de-l-ame','mc-dhikr-du-coeur-methode','mc-dormir-en-paix-nuit-apaisee','mc-ecrans-presence-numerique','mc-habitudes-baraka-40-jours','mc-leadership-conscient','mc-parent-serenite-education','mc-parler-en-public-baraka','mc-reussir-sans-se-perdre','mc-reussite-equilibre-ambition','mc-sommeil-retrouver-la-nuit','mc-tawakkul-au-travail','mc-tawakkul-lacher-prise','mc-tristesse-retrouver-la-lumiere']
ALB = ['f1-n1.png','f1-n2.png','f4-n1.png','f5-n1.png','f8-n1.png','f10-n1.png','t-colere-universel.png','t-tristesse-universel.png']

paths = [f'{ROOT}/cover-journal-de-bord.png'] + [f'{ROOT}/mc/{m}.png' for m in MC] + [f'{ROOT}/album/{a}' for a in ALB]
for p in paths:
    assert os.path.exists(p), p

TH = 280
cols = 6
n = len(paths)
rows = (n + cols - 1) // cols
sheet = Image.new('RGB', (cols * TH, rows * TH), (12, 16, 28))
for idx, p in enumerate(paths):
    im = Image.open(p).convert('RGB')
    im.thumbnail((TH, TH))
    x = (idx % cols) * TH + (TH - im.width) // 2
    y = (idx // cols) * TH + (TH - im.height) // 2
    sheet.paste(im, (x, y))
sheet.save('/tmp/contact_v7.jpg', quality=82)
print('planche:', sheet.size, '->', '/tmp/contact_v7.jpg', n, 'images')
for i, p in enumerate(paths):
    print(f'{i}: {os.path.basename(p)}')
