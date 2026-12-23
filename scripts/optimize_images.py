# -*- coding: utf-8 -*-
"""Optimise les PNG du site (quantization 256 couleurs + dithering Floyd-Steinberg)
sans changer les noms ni les dimensions — chemins DB intacts. Gain typique 50-70%
sur des covers illustratives. Seuils : > 250 Ko seulement. Préserve l'alpha si présent."""
import os
from PIL import Image

ROOT = '/home/z/my-project/repos/bibliotheque-therapeutique/public/images'
total_before = total_after = 0
changed = []
for dp, _, fns in os.walk(ROOT):
    for fn in sorted(fns):
        if not fn.lower().endswith('.png'):
            continue
        p = os.path.join(dp, fn)
        size = os.path.getsize(p)
        total_before += size
        if size < 250_000:
            total_after += size
            continue
        im = Image.open(p)
        has_alpha = im.mode in ('RGBA', 'LA') and (im.getchannel('A') if 'A' in im.getbands() else None)
        alpha_min = 255
        if 'A' in im.getbands():
            alpha_min = im.getchannel('A').getextrema()[0]
        orig_mode = im.mode
        if alpha_min < 255:  # vraie transparence → quantize RGBA
            q = im.convert('RGBA').quantize(colors=256, method=Image.MEDIANCUT, dither=Image.FLOYDSTEINBERG)
        else:  # opaque → RGB puis palette
            q = im.convert('RGB').quantize(colors=256, method=Image.MEDIANCUT, dither=Image.FLOYDSTEINBERG)
        q.save(p, optimize=True)
        new = os.path.getsize(p)
        total_after += new
        changed.append((fn, size // 1024, new // 1024))
changed.sort(key=lambda x: -x[1])
print(f"{'fichier':40} avant → après")
for fn, b, a in changed[:12]:
    print(f"  {fn:38} {b:5} Ko → {a:5} Ko ({100*(b-a)/b:.0f} %)")
print(f"\nfichiers optimisés : {len(changed)}")
print(f"TOTAL images : {total_before/1024/1024:.1f} Mo → {total_after/1024/1024:.1f} Mo (-{100*(total_before-total_after)/total_before:.0f} %)")
