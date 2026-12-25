#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Audit complet des données statiques de l'export GitHub Pages.
Vérifie : (1) chaque .json de out/data est valide, (2) chaque id/slug référencé
par le SPA a son fichier cible, (3) cohérence counts episodes/levels.
Usage: python3 scripts/check_static_data.py [out_dir]"""
import json, os, sys, glob

BASE = sys.argv[1] if len(sys.argv) > 1 else 'out/data'
errs, ok = [], 0

def rel(p): return os.path.relpath(p, BASE)

# 1) validité JSON de chaque fichier
all_files = glob.glob(f'{BASE}/**/*.json', recursive=True)
for f in all_files:
    try:
        json.load(open(f))
        ok += 1
    except Exception as e:
        errs.append(f'JSON invalide: {rel(f)} — {e}')
print(f'1) JSON valides: {ok}/{len(all_files)}')

# 2) bootstrap → shows + formations
b = json.load(open(f'{BASE}/bootstrap.json'))
show_slugs = [s['slug'] for s in b['shows']]
formation_codes = [f['code'] for f in b['formations']]
print(f'2) bootstrap: {len(show_slugs)} shows, {len(formation_codes)} formations')

# 3) podcasts/<slug>.json → tous les ids d'épisodes trouvés dedans → data/episodes/<id>.json
ep_ids = []
for slug in show_slugs:
    f = f'{BASE}/podcasts/{slug}.json'
    if not os.path.exists(f):
        errs.append(f'MANQUE podcasts/{slug}.json'); continue
    d = json.load(open(f))
    found = []
    # ids d'épisodes uniquement sous les listes 'episodes' (l'id racine = le show lui-même)
    def walk(o):
        if isinstance(o, dict):
            for k, v in o.items():
                if k == 'episodes' and isinstance(v, list):
                    for ep in v:
                        if isinstance(ep, dict) and isinstance(ep.get('id'), str):
                            found.append(ep['id'])
                walk(v)
        elif isinstance(o, list):
            for v in o: walk(v)
    walk(d)
    ep_ids.extend(found)
missing_ep = [e for e in ep_ids if not os.path.exists(f'{BASE}/episodes/{e}.json')]
print(f'3) épisodes podcast référencés: {len(ep_ids)} · fichiers manquants: {len(missing_ep)}')
errs += [f'MANQUE episodes/{e}.json' for e in missing_ep]

# 4) formations/<code>.json → levels[].episodes[] (titres d'affichage) → pages numérotées
#    + si une entrée est un id cuid (lien de reprise/partage), vérifier formation-episodes/<id>.json
fe_ids = []
for code in formation_codes:
    f = f'{BASE}/formations/{code}.json'
    if not os.path.exists(f):
        errs.append(f'MANQUE formations/{code}.json'); continue
    d = json.load(open(f))
    for lv in d.get('levels', []):
        eps = lv.get('episodes', [])
        for eid in eps:
            fe_ids.append((code, lv.get('id'), eid))
            if eid.startswith('cm') and len(eid) > 20:
                if not os.path.exists(f'{BASE}/formation-episodes/{eid}.json'):
                    errs.append(f'MANQUE formation-episodes/{eid}.json (refs {code}/{lv.get("id")})')
        fnum = f'{BASE}/formations/{code}/{lv.get("id")}/'
        n = len(glob.glob(fnum + '*.json'))
        if n < len(eps):
            errs.append(f'pages numérotées {code}/{lv.get("id")}: {n}/{len(eps)}')
        elif n == 0:
            errs.append(f'MANQUE dossier formations/{code}/{lv.get("id")}/ (pages numérotées)')
print(f'4) épisodes formation référencés: {len(fe_ids)} (pages numérotées + ids vérifiés)')

# 5) masterclasses + therapies
for name in ('masterclasses', 'therapies'):
    lst = json.load(open(f'{BASE}/{name}.json'))
    slugs = [x['slug'] for x in lst]
    miss = [s for s in slugs if not os.path.exists(f'{BASE}/{name}/{s}.json')]
    print(f'5) {name}: {len(slugs)} entrées · fichiers manquants: {len(miss)}')
    errs += [f'MANQUE {name}/{s}.json' for s in miss]

# 6) fichiers feuilles simples
for name in ('versets.json', 'ancrages.json', 'protocoles.json', 'cartes.json', 'maladies.json', 'seances.json', 'livres.json'):
    if not os.path.exists(f'{BASE}/{name}'):
        errs.append(f'MANQUE {name}')
print(f'6) fichiers simples: {sum(1 for n in ("versets","ancrages","protocoles","cartes","maladies","seances","livres") if os.path.exists(f"{BASE}/{n}.json"))}/7')

# 7) doublons d'ids dans podcasts (même id dans 2 fichiers = écrasement)
seen = {}
for e in ep_ids:
    seen[e] = seen.get(e, 0) + 1
dups = {e: c for e, c in seen.items() if c > 1}
if dups:
    errs.append(f'ids dupliqués entre podcasts: {list(dups)[:5]}')
print(f'7) doublons ids épisodes: {len(dups)}')

print('\n' + ('=' * 60))
if errs:
    print(f'ÉCHEC — {len(errs)} problème(s):')
    for e in errs[:30]: print('  ·', e)
    sys.exit(1)
print('SUCCÈS — toutes les références du SPA sont satisfaites dans out/data')
