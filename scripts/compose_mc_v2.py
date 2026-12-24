# -*- coding: utf-8 -*-
"""Post-traitement masterclass covers : grain d'impression (texture série album)
+ optimisation. Les images UI gardent leur titre en CSS → pas de texte gravé.
Sorties : public/images/mc/*.png (mc 1152x864, héros 1344x768)."""
import os
from PIL import Image

ROOT = '/home/z/my-project/repos/bibliotheque-therapeutique'
AI = f'{ROOT}/.ai-mc'
OUT = f'{ROOT}/public/images/mc'
os.makedirs(OUT, exist_ok=True)

count = 0
for f in sorted(os.listdir(AI)):
    if not f.endswith('.png'):
        continue
    src = Image.open(f'{AI}/{f}').convert('RGB')
    w, h = src.size
    dst_path = f'{OUT}/{f}'
    if os.path.exists(dst_path):
        tw, th = Image.open(dst_path).size
        # recadrage centré vers l'aspect du fichier existant (jamais d'écrasement)
        target_ratio, src_ratio = tw / th, w / h
        if src_ratio > target_ratio:  # trop large → rogner les côtés
            nw = int(h * target_ratio)
            src = src.crop(((w - nw) // 2, 0, (w + nw) // 2, h))
        elif src_ratio < target_ratio:  # trop haut → rogner haut/bas avec biais haut (arches préservées)
            nh = int(w / target_ratio)
            top = int((h - nh) * 0.25)
            src = src.crop((0, top, w, top + nh))
        src = src.resize((tw, th), Image.LANCZOS)
    noise = Image.effect_noise(src.size, 16).convert('RGB')
    im = Image.blend(src, noise, 0.045)  # même grain que la série album
    im.save(dst_path, optimize=True)
    count += 1
    print(f'{f} {os.path.getsize(dst_path) // 1024} Ko {im.size}')
print(f'\nPost-traité : {count} images')
