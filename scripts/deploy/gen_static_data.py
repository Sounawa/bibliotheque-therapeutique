# -*- coding: utf-8 -*-
"""Génère public/data/** — miroir statique exact des réponses de l'API (23 routes → fichiers JSON).
Pour GitHub Pages : le client (src/lib/api.ts, mode NEXT_PUBLIC_STATIC) lit ces fichiers.
Les formes répliquées viennent des route handlers (mêmes champs, mêmes parses, même ordre)."""
import sqlite3, json, os, re, shutil

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, 'public', 'data')
# Mode Pages : préfixe le basePath sur les chemins d'images venant de la DB
IMG_BASE = '/bibliotheque-therapeutique' if os.environ.get('STATIC') == '1' else ''
def cv(p):
    return IMG_BASE + p if p and p.startswith('/') and not p.startswith(IMG_BASE) else p
con = sqlite3.connect(os.path.join(ROOT, 'db', 'custom.db'))
con.row_factory = sqlite3.Row
cur = con.cursor()

def rows(q, *a):
    return [dict(r) for r in cur.execute(q, a)]

def one(q, *a):
    return dict(cur.execute(q, a).fetchone())

def safe_json(raw, fallback):
    try:
        v = json.loads(raw) if raw else fallback
        return v if isinstance(v, type(fallback)) and not isinstance(fallback, str) else (v if v is not None else fallback)
    except Exception:
        return fallback

def drop(d, *keys):
    return {k: v for k, v in d.items() if k not in keys}

def w(path, obj):
    p = os.path.join(OUT, path)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, 'w', encoding='utf-8') as f:
        json.dump(obj, f, ensure_ascii=False, separators=(',', ':'))

def write_and_count(path, obj):
    w(path, obj)
    return len(json.dumps(obj, ensure_ascii=False, separators=(',', ':')))

if os.path.exists(OUT):
    shutil.rmtree(OUT)
os.makedirs(OUT)
sizes = {}

# ── 1. bootstrap.json ──
shows = rows("SELECT slug, product, title, arabic, tagline, motto, format, cover, \"order\" FROM PodcastShow ORDER BY \"order\" ASC")
for s in shows:
    s['cover'] = cv(s['cover']); s['episodeCount'] = one("SELECT COUNT(*) c FROM PodcastEpisode WHERE showId=(SELECT id FROM PodcastShow WHERE slug=?)", s['slug'])['c']
forms = rows("SELECT code, name, audience, status, promise, levels, \"order\" FROM Formation ORDER BY \"order\" ASC")
for f in forms:
    f['levels'] = safe_json(f['levels'], [])
    f['episodeCount'] = one("SELECT COUNT(*) c FROM FormationEpisode WHERE formationCode=?", f['code'])['c']
counts = {
    "podcastEpisodes": one("SELECT COUNT(*) c FROM PodcastEpisode")['c'],
    "formationEpisodes": one("SELECT COUNT(*) c FROM FormationEpisode")['c'],
    "versets": one("SELECT COUNT(*) c FROM Verset")['c'],
    "ancrages": one("SELECT COUNT(*) c FROM Ancrage")['c'],
    "protocoles": one("SELECT COUNT(*) c FROM Protocole")['c'],
    "cartes": one("SELECT COUNT(*) c FROM Carte")['c'],
    "maladies": one("SELECT COUNT(*) c FROM Maladie")['c'],
    "seances": one("SELECT COUNT(*) c FROM Seance")['c'],
    "livres": one("SELECT COUNT(*) c FROM Livre")['c'],
    "articles": one("SELECT COUNT(*) c FROM Article")['c'],
    "masterclasses": one("SELECT COUNT(*) c FROM Masterclass")['c'],
    "therapies": one("SELECT COUNT(*) c FROM Therapie")['c'],
}
sizes['bootstrap.json'] = write_and_count('bootstrap.json', {"shows": shows, "formations": forms, "stats": counts})

# ── 2. podcasts/{slug}.json (ShowDetail) ──
n = 0
for s in rows("SELECT * FROM PodcastShow"):
    d = drop(s, 'sections', 'search')
    d['cover'] = cv(d['cover'])
    d['sections'] = safe_json(s['sections'], [])
    eps = rows("SELECT id, code, num, title, audience, meta, \"order\" FROM PodcastEpisode WHERE showId=? ORDER BY \"order\" ASC", s['id'])
    sizes[f"podcasts/{s['slug']}.json"] = write_and_count(f"podcasts/{s['slug']}.json", {**d, 'episodes': eps})
    n += 1

# ── 3. episodes/{id}.json (EpisodeDetail : full row + show + prev/next) ──
n = 0
all_eps = rows("SELECT id, showId, \"order\" FROM PodcastEpisode")
for e in all_eps:
    ep = one("SELECT * FROM PodcastEpisode WHERE id=?", e['id'])
    ep = drop(ep, 'search')
    ep['show'] = one("SELECT slug, title, product, motto, cover FROM PodcastShow WHERE id=?", e['showId'])
    ep['show']['cover'] = cv(ep['show']['cover'])
    prev = cur.execute("SELECT id, title FROM PodcastEpisode WHERE showId=? AND \"order\" < ? ORDER BY \"order\" DESC LIMIT 1", (e['showId'], e['order'])).fetchone()
    nxt = cur.execute("SELECT id, title FROM PodcastEpisode WHERE showId=? AND \"order\" > ? ORDER BY \"order\" ASC LIMIT 1", (e['showId'], e['order'])).fetchone()
    ep['prev'] = dict(prev) if prev else None
    ep['next'] = dict(nxt) if nxt else None
    w(f"episodes/{e['id']}.json", ep)
    n += 1
sizes[f'episodes/ ({n} fichiers)'] = n * 6500

# ── 4+5. formations/{code}.json + formations/{code}/{level}/{num}.json ──
n = 0
for fo in rows("SELECT * FROM Formation"):
    fd = drop(dict(fo), 'levels')
    fd['levels'] = safe_json(fo['levels'], [])
    ordered = rows("SELECT id, level, levelTitle, num, title FROM FormationEpisode WHERE formationCode=? ORDER BY level ASC, num ASC", fo['code'])
    sizes[f"formations/{fo['code']}.json"] = write_and_count(f"formations/{fo['code']}.json", {**fd, 'episodes': ordered})
    idx_by_id = {e['id']: i for i, e in enumerate(ordered)}
    for e in rows("SELECT * FROM FormationEpisode WHERE formationCode=?", fo['code']):
        d = drop(e, 'search')
        d['formation'] = {"code": fo['code'], "name": fo['name']}
        i = idx_by_id[e['id']]
        d['prev'] = {k: ordered[i-1][k] for k in ('id', 'level', 'num', 'title')} if i > 0 else None
        d['next'] = {k: ordered[i+1][k] for k in ('id', 'level', 'num', 'title')} if 0 <= i < len(ordered) - 1 else None
        w(f"formations/{fo['code']}/{e['level']}/{e['num']}.json", d)
        w(f"formation-episodes/{e['id']}.json", d)
        n += 1
sizes[f'formations épisodes ({n}×2 fichiers)'] = n * 2 * 5000

# ── 7+8. masterclasses.json + masterclasses/{slug}.json ──
mcs = rows("SELECT * FROM Masterclass ORDER BY \"order\" ASC")
mclist = []
for m in mcs:
    mclist.append({
        "slug": m['slug'], "title": m['title'], "tagline": m['tagline'], "pillar": m['pillar'],
        "voie": m['voie'], "pairSlug": m['pairSlug'], "audience": m['audience'],
        "duration": m['duration'], "price": m['price'], "priceGroupe": m['priceGroupe'],
        "method": m['method'], "promise": m['promise'],
        "outcomes": safe_json(m['outcomes'], []), "upsellFormation": m['upsellFormation'], "order": m['order'],
    })
sizes['masterclasses.json'] = write_and_count('masterclasses.json', mclist)
form_name = {f['code']: f['name'] for f in forms}
for m in mcs:
    pair = None
    if m['pairSlug']:
        pr = one("SELECT slug, title, voie FROM Masterclass WHERE slug=?", m['pairSlug'])
        pair = {"slug": pr['slug'], "title": pr['title'], "voie": pr['voie']}
    detail = {**mclist[[x['slug'] for x in mclist].index(m['slug'])],
        "forWho": m['forWho'],
        "segments": safe_json(m['segments'], []),
        "bonus": safe_json(m['bonus'], []),
        "upsellNote": m['upsellNote'],
        "upsellFormationName": form_name.get(m['upsellFormation']),
        "pair": pair,
    }
    sizes[f"masterclasses/{m['slug']}.json"] = write_and_count(f"masterclasses/{m['slug']}.json", detail)

# ── 9+10. therapies.json + therapies/{slug}.json ──
ths = rows("SELECT * FROM Therapie ORDER BY \"order\" ASC")
thlist = [{"slug": t['slug'], "sujet": t['sujet'], "titre": t['titre'], "accroche": t['accroche'], "voie": t['voie'],
           "pairSlug": t['pairSlug'], "protocoleId": t['protocoleId'], "masterclassSlug": t['masterclassSlug'],
           "podcastSlug": t['podcastSlug'], "promise": t['promise'], "duration": t['duration'], "order": t['order']} for t in ths]
sizes['therapies.json'] = write_and_count('therapies.json', thlist)
for t in ths:
    pair = None
    if t['pairSlug']:
        pr = one("SELECT slug, titre, voie FROM Therapie WHERE slug=?", t['pairSlug'])
        pair = {"slug": pr['slug'], "titre": pr['titre'], "voie": pr['voie']}
    detail = {**thlist[[x['slug'] for x in thlist].index(t['slug'])],
        "forWho": t['forWho'], "seances": safe_json(t['seances'] or "[]", []), "pair": pair}
    sizes[f"therapies/{t['slug']}.json"] = write_and_count(f"therapies/{t['slug']}.json", detail)

# ── 11+12. versets.json / ancrages.json ──
versets = rows("SELECT * FROM Verset ORDER BY id ASC")
sizes['versets.json'] = write_and_count('versets.json', {"versets": versets, "themes": sorted(set(v['theme'] for v in versets))})
anc = rows("SELECT * FROM Ancrage ORDER BY id ASC")
sizes['ancrages.json'] = write_and_count('ancrages.json', {"ancrages": anc, "themes": sorted(set(a['theme'] for a in anc))})

# ── 13. protocoles.json (ordre canonique du route handler) ──
ORDER = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K",
         "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U",
         "V", "W", "X", "Y", "Z", "AA", "AB", "AC", "AE", "AF", "AG",
         "AH", "AI", "AJ", "AK", "AL", "AM", "AN", "AO", "AP", "AQ",
         "AD1", "AD2", "AD3", "AD4", "AD5", "AD6",
         "EN1", "EN2", "EN3", "EN4", "EN5", "EN6"]
verset_by_ref = {v['ref']: v for v in rows("SELECT * FROM Verset")}
protos = []
for r in rows("SELECT * FROM Protocole"):
    refs = [s.strip() for s in (r['verset'] or '').split(',') if re.fullmatch(r'\d{1,3}:\d{1,3}(-\d{1,3})?', s.strip())]
    items = [{"ref": verset_by_ref[x]['ref'], "theme": verset_by_ref[x]['theme'], "arabic": verset_by_ref[x]['arabic'], "french": verset_by_ref[x]['french']} for x in refs if x in verset_by_ref]
    protos.append({**drop(r, 'search'), "versetRefs": refs, "versetItems": items, "deroule": safe_json(r['deroule'], [])})
protos.sort(key=lambda p: (ORDER.index(p['id']) if p['id'] in ORDER else 999, [int(t) if t.isdigit() else t for t in re.split(r'(\d+)', p['id'])]))
sizes['protocoles.json'] = write_and_count('protocoles.json', protos)

# ── 14-17. cartes / maladies / seances / livres ──
cartes = []
for c in rows("SELECT id, cat, arabe, nom, desc, combo, garde, versets, voie, paire FROM Carte ORDER BY id ASC"):
    cartes.append({**c, "versets": safe_json(c['versets'], [])})
sizes['cartes.json'] = write_and_count('cartes.json', cartes)
sizes['maladies.json'] = write_and_count('maladies.json', [drop(m, 'search') for m in rows("SELECT * FROM Maladie ORDER BY num ASC")])
sizes['seances.json'] = write_and_count('seances.json', [drop(s, 'search') for s in rows("SELECT * FROM Seance ORDER BY num ASC")])
sizes['livres.json'] = write_and_count('livres.json', [drop(l, 'search') for l in rows("SELECT * FROM Livre ORDER BY id ASC")])

# ── 18. articles/{slug}.json ──
for a in rows("SELECT slug, section, title, lede, html FROM Article"):
    sizes[f"articles/{a['slug']}.json"] = write_and_count(f"articles/{a['slug']}.json", a)

# ── 19. search-index.json — client-side search, mêmes champs/order que /api/search ──
index = []
for m in mcs:
    index.append({"t": "masterclass", "id": m['slug'], "ti": m['title'], "su": f"Masterclass · {m['duration']}h · {m['price']} € · {m['pillar']}", "ro": f"masterclass/{m['slug']}", "tx": (m.get('search') or '')})
for s in rows("SELECT * FROM PodcastShow"):
    index.append({"t": "podcast-show", "id": s['slug'], "ti": s['title'], "su": f"Podcast · {s['format']}", "ro": f"podcast-show/{s['slug']}", "tx": f"{s['title']} {s['tagline']}"})
for f in rows("SELECT * FROM Formation"):
    index.append({"t": "formation", "id": f['code'], "ti": f['name'], "su": f"Formation · {f['audience']}", "ro": f"formation/{f['code']}", "tx": f"{f['name']} {f['promise']}"})
for e in rows("SELECT e.*, s.title stitle FROM PodcastEpisode e JOIN PodcastShow s ON s.id=e.showId"):
    index.append({"t": "podcast", "id": e['id'], "ti": f"{e['code']} · {e['title']}", "su": e['stitle'], "ro": f"podcast/{e['id']}", "tx": (e.get('search') or '')})
for e in rows("SELECT fe.*, f.name fname FROM FormationEpisode fe JOIN Formation f ON f.code=fe.formationCode"):
    index.append({"t": "formation-episode", "id": e['id'], "ti": e['title'], "su": f"{e['fname']} · {e['levelTitle']}", "ro": f"formation-episode/{e['id']}", "tx": (e.get('search') or '')})
for v in versets:
    index.append({"t": "verset", "id": f"v-{v['id']}", "ti": v['ref'], "su": f"Verset · {v['theme']}", "ro": "versets", "tx": (v.get('search') or v['french'])})
for a in anc:
    index.append({"t": "ancrage", "id": f"a-{a['id']}", "ti": a['ref'], "su": f"Ancrage universel · {a['theme']}", "ro": "versets", "tx": (a.get('search') or a['texte'])})
for p in rows("SELECT * FROM Protocole"):
    index.append({"t": "protocole", "id": p['id'], "ti": f"{p['id']} — {p['nom']}", "su": f"Protocole · {p['famille']}", "ro": "protocoles", "tx": (p.get('search') or '')})
for c in rows("SELECT id, nom, arabe, cat, search FROM Carte"):
    index.append({"t": "carte", "id": str(c['id']), "ti": f"{c['nom']} {c['arabe']}", "su": f"Cartographie · {c['cat']}", "ro": "cartographie", "tx": (c['search'] or '')})
for m in rows("SELECT id, nom, arabe, search FROM Maladie"):
    index.append({"t": "maladie", "id": str(m['id']), "ti": m['nom'], "su": f"Maladie du cœur · {m['arabe']}", "ro": "maladies", "tx": (m['search'] or '')})
for s in rows("SELECT id, num, titre, search FROM Seance"):
    index.append({"t": "seance", "id": str(s['id']), "ti": f"Séance {s['num']} — {s['titre']}", "su": "Séances · 2 cycles × 2 voies", "ro": "seances", "tx": (s['search'] or '')})
for a in rows("SELECT slug, title, search FROM Article"):
    index.append({"t": "article", "id": a['slug'], "ti": a['title'], "su": "Lecture", "ro": f"article/{a['slug']}", "tx": (a['search'] or '')})
for l in rows("SELECT id, titre, cat, search FROM Livre"):
    index.append({"t": "livre", "id": str(l['id']), "ti": l['titre'], "su": f"Bibliothèque · {l['cat']}", "ro": "bibliotheque", "tx": (l['search'] or '')})

# ─── Section « Casser les mythes » (source : data-source/casser-mythes, hors DB) ───
SRC_MY = os.path.join(ROOT, 'data-source', 'casser-mythes', 'casser-mythes.json')
if os.path.exists(SRC_MY):
    data_my = json.load(open(SRC_MY, encoding='utf-8'))
    sizes['casser-mythes.json'] = write_and_count('casser-mythes.json', data_my)
    strip = re.compile(r'<[^>]+>')
    for it in data_my.get('items', []):
        index.append({"t": "mythe", "id": it['slug'], "ti": it['titre'],
                      "su": f"Casser les mythes · voie {it['voie']}",
                      "ro": f"mythe/{it['slug']}",
                      "tx": strip.sub(' ', it['script'] + ' ' + it['mythe']).lower()})
    print(f"  casser-mythes : {len(data_my.get('items', []))} entrées + index de recherche")

sizes['search-index.json'] = write_and_count('search-index.json', index)

total = 0
print(f"{'fichier':44} taille")
for k, v in sizes.items():
    print(f"  {k:42} {v/1024:8.1f} Ko")
    total += v
print(f"\nTOTAL : {total/1024/1024:.1f} Mo ({len(sizes)} entrées)")
print(f"fichiers écrits sous {OUT}")
