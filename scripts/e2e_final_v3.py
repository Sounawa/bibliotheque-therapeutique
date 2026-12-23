# -*- coding: utf-8 -*-
"""E2E final : F4 titre renommé en ligne + galerie + covers podcasts."""
from playwright.sync_api import sync_playwright

U = 'https://sounawa.github.io/bibliotheque-therapeutique/'
N2 = "L\u2019\u0153il qui veille"  # L'œil qui veille (apostrophe typographique)
N2b = "L'œil qui veille"
with sync_playwright() as p:
    b = p.chromium.launch(headless=True)
    pg = b.new_page()
    nf = []
    pg.on('response', lambda r: nf.append(r.url.split('/')[-1]) if r.status >= 400 else None)
    pg.goto(U + '#formation/formation-4-pro-tout-public', wait_until='networkidle', timeout=60000)
    pg.wait_for_timeout(4000)
    txt = pg.locator('body').inner_text()
    ok = (N2 in txt) or (N2b in txt)
    print('F4 en ligne — « L\u2019œil qui veille » affiché:', ok)
    print(f'404: {nf or "aucune"} | images: {pg.evaluate("Array.from(document.images).filter(i=>i.naturalWidth>0).length")}')
    pg.goto(U + '#podcast-show/madarij-podcast', wait_until='networkidle', timeout=60000)
    pg.wait_for_timeout(3000)
    print('cover podcast carrée chargée:', pg.evaluate('Array.from(document.images).filter(i=>i.naturalWidth>0).length') > 0)
    b.close()
