# -*- coding: utf-8 -*-
"""Test end-to-end du site LIVE sur GitHub Pages — vrai navigateur Chromium.
Chargement SPA, navigation par clics, hash sync, recherche client, deep-links,
retour navigateur, erreurs console. Chaque assertion est imprimée, neutre."""
import re as _re
from playwright.sync_api import sync_playwright

U = "https://sounawa.github.io/bibliotheque-therapeutique/"
errors, results = [], []

def check(label, ok, detail=""):
    results.append((label, "OK" if ok else "ÉCHEC", detail))

with sync_playwright() as p:
    b = p.chromium.launch(headless=True)
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    pg.on("pageerror", lambda e: errors.append(f"pageerror: {e}"))
    pg.on("console", lambda m: errors.append(f"console.error: {m.text}") if m.type == "error" else None)

    # 1. Chargement initial
    pg.goto(U, wait_until="networkidle", timeout=60000)
    pg.wait_for_timeout(1500)
    check("accueil charge", "Bibliothèque" in pg.title() or pg.locator("text=La Bibliothèque").count() > 0, pg.title()[:60])
    check("contenu accueil (titres)", pg.locator("h1, h2").count() > 0, f"{pg.locator('h1,h2').count()} titres")

    # 2. Navigation par clic : Podcasts → card show → row épisode
    pg.click("text=Podcasts")
    pg.wait_for_timeout(1200)
    check("clic Podcasts → hash #podcasts", pg.evaluate("location.hash") == "#podcasts", pg.evaluate("location.hash"))
    pg.locator(".cursor-pointer").first.click()
    pg.wait_for_timeout(1500)
    h2 = pg.evaluate("location.hash")
    check("clic show → hash slug", "podcast-show/" in h2, h2)
    rows = [r for r in pg.get_by_role("button").all() if len(r.inner_text()) > 60]
    check("liste d'épisodes affichée", len(rows) > 5, f"{len(rows)} épisodes")
    rows[0].click()
    pg.wait_for_timeout(1800)
    h3 = pg.evaluate("location.hash")
    check("clic épisode → hash id", "episode/" in h3, h3)
    body_len = len(pg.locator("body").inner_text())
    check("script épisode affiché", body_len > 1500, f"{body_len} caractères")

    # 3. Bouton retour NAVIGATEUR (hash sync)
    pg.go_back()
    pg.wait_for_timeout(900)
    check("retour navigateur → vue show", "podcast-show/" in pg.evaluate("location.hash"), pg.evaluate("location.hash"))

    # 4. Recherche client-side via deep-link (initialQuery)
    pg.goto(f"{U}#search/pardon", wait_until="networkidle", timeout=60000)
    pg.wait_for_timeout(6000)  # debounce 350 ms + index 8 Mo + filtrage
    txt = pg.locator("body").inner_text()
    m = _re.search(r"(\d+)\s+résultat", txt)
    cov_ok = pg.evaluate("Array.from(document.images).filter(i=>i.naturalWidth>0).length")
    check("images covers chargées", cov_ok > 0, f"{cov_ok} images visibles")
    check("recherche 'pardon' → résultats", bool(m) and int(m.group(1)) > 0, m.group(0) if m else "non trouvé")

    # 5. Deep-link masterclass
    pg.goto(f"{U}#masterclass/mc-khushu-priere-vivante", wait_until="networkidle", timeout=60000)
    pg.wait_for_timeout(1800)
    txt = pg.locator("body").inner_text()
    check("deep-link #masterclass → vue", "Khush" in txt and len(txt) > 800, f"{len(txt)} caractères")

    # 6. Article aiguillage réécrit
    pg.goto(f"{U}#article/cartographie-aiguillage", wait_until="networkidle", timeout=60000)
    pg.wait_for_timeout(1500)
    txt = pg.locator("body").inner_text()
    check("article aiguillage réécrit", "aiguillage" in txt.lower() and "Trois étapes" in txt.replace("\u2019", "'") or "sécurité" in txt.lower(), f"{len(txt)} caractères")

    b.close()

print(f"{'TEST':44} RÉSULTAT")
for label, res, detail in results:
    print(f"  {label:42} {res:6} {detail}")
print(f"\nerreurs console/page: {len(errors)}")
for e in errors[:6]:
    print("  !", e[:130])
