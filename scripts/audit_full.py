# -*- coding: utf-8 -*-
"""AUDIT COMPLET du projet Bibliothèque Thérapeutique — mesures chiffrées, neutres.
A. Contenu DB (parité, volumes, complétude, hygiène)   B. Miroir statique out/
C. Technique (images, SEO statique)                    Sortie : métriques brutes."""
import sqlite3, json, os, re
from collections import Counter

ROOT = '/home/z/my-project/repos/bibliotheque-therapeutique'
OUT = os.path.join(ROOT, 'out')
con = sqlite3.connect(os.path.join(ROOT, 'db', 'custom.db'))
con.row_factory = sqlite3.Row
cur = con.cursor()
rows = lambda q, *a: [dict(r) for r in cur.execute(q, a)]
one = lambda q, *a: cur.execute(q, a).fetchone()[0]
W = lambda t: len(re.sub(r'<[^>]+>', ' ', t or '').split())

def balance(html):  # équilibre des balises principales
    issues = []
    for tag in ('div', 'p', 'ul', 'ol', 'li', 'h2', 'h3', 'table', 'tr', 'td'):
        o = len(re.findall(rf'<{tag}[\s>]', html or '')); c = (html or '').count(f'</{tag}>')
        if o != c: issues.append(f'{tag}:{o}/{c}')
    return issues

BAD = re.compile(r'XXX|TODO|LOREM|lorem ipsum|à compléter|待补充|【|undefined|NaN|\[\]\]|\{\}')
def report(title, items):  # items: liste de (label, valeur)
    print(f'\n── {title} ' + '─' * max(0, 62 - len(title)))
    for k, v in items: print(f'  {k:56} {v}')

print('╔' + '═' * 68)
print('║ A. CONTENU — PODCASTS')
print('╚' + '═' * 68)
shows = rows('SELECT * FROM PodcastShow ORDER BY "order"')
for s in shows:
    eps = rows('SELECT * FROM PodcastEpisode WHERE showId=? ORDER BY "order"', s['id'])
    wc = [W(e['script']) for e in eps]
    aud = Counter(e['audience'] for e in eps)
    langs_ok = all(e['title'] and e['meta'] for e in eps)
    cov = os.path.exists(os.path.join(ROOT, 'public', s['cover'].lstrip('/')))
    report(f"show {s['slug']}", [
        ('épisodes', f"{len(eps)} (mots: min {min(wc)}, moy {sum(wc)//len(wc)}, max {max(wc)})"),
        ('audiences', dict(aud) or '-'),
        ('sections/intro/couverture', f"sections:{len(json.loads(s['sections'] or '[]'))}, intro:{W(s['introHtml'])}m, cover:{'ok' if cov else 'ABSENTE'}"),
        ('titres/meta complets', 'ok' if langs_ok else 'MANQUES'),
        ('scripts vides', sum(1 for e in eps if W(e['script']) < 200)),
        ('placeholders', sum(1 for e in eps if BAD.search(e['script']))),
        ('HTML déséquilibré', sum(1 for e in eps if balance(e['script']))),
        ('dup. titres', sum(c - 1 for c in Counter(e['title'].lower() for e in eps).values() if c > 1)),
    ])

print('\n╔' + '═' * 68)
print('║ B. CONTENU — FORMATIONS')
print('╚' + '═' * 68)
for f in rows('SELECT * FROM Formation ORDER BY "order"'):
    eps = rows('SELECT * FROM FormationEpisode WHERE formationCode=? ORDER BY level, num', f['code'])
    lv = json.loads(f['levels'] or '[]')
    wc = [W(e['html']) for e in eps]
    per_lv = Counter(e['level'] for e in eps)
    lv_bad = [l['id'] for l in lv if l['id'] not in per_lv]
    report(f"formation {f['code']}", [
        ('épisodes', f"{len(eps)} (mots moy {sum(wc)//len(wc)}) — statut {f['status']}"),
        ('niveaux déclarés/rompus', f"{len(lv)} / {lv_bad or 'aucun'}"),
        ('niveaux vs épisodes', dict(per_lv)),
        ('html vides / placeholders', sum(1 for e in eps if W(e['html']) < 100),),
        ('HTML déséquilibré', sum(1 for e in eps if balance(e['html']))),
        ('dup. titres', sum(c - 1 for c in Counter(e['title'].lower() for e in eps).values() if c > 1)),
    ])

print('\n╔' + '═' * 68)
print('║ C. CONTENU — PARITÉ MUSULMAN / UNIVERSEL (toutes tables)')
print('╚' + '═' * 68)
pj = lambda raw, fb='[]': (json.loads(raw) if raw else fb) if isinstance(raw, str) else (raw or fb)
def sym(pairs):  # symétrie des paires : (nb paires ok, nb rompues)
    ok = bad = 0
    for a, b in pairs.items():
        if b is None: continue
        if pairs.get(b) == a: ok += 1
        else: bad += 1
    return ok, bad
# masterclass
mcs = rows('SELECT * FROM Masterclass')
mp = {m['slug']: m['pairSlug'] for m in mcs}
report('masterclass', [
    ('total / voies', f"{len(mcs)} — {dict(Counter(m['voie'] for m in mcs))}"),
    ('paires symétriques', f"{sym(mp)[0]} ok, {sym(mp)[1]} rompues ({sum(1 for v in mp.values() if v is None)} sans paire)"),
    ('segments ≥5 / bonus ≥1 / outcomes ≥2', f"{sum(1 for m in mcs if len(pj(m['segments']))>=5)}/{len(mcs)}, {sum(1 for m in mcs if len(pj(m['bonus']))>=1)}/{len(mcs)}, {sum(1 for m in mcs if len(pj(m['outcomes']))>=2)}/{len(mcs)}"),
    ('champs vides (forWho/method/promise/tagline)', sum(1 for m in mcs if not (m['forWho'] and m['method'] and m['promise'] and m['tagline']))),
    ('prices ≥100', sum(1 for m in mcs if m['price'] >= 100)),
])
ths = rows('SELECT * FROM Therapie')
tp = {t['slug']: t['pairSlug'] for t in ths}
report('thérapies', [
    ('total / voies', f"{len(ths)} — {dict(Counter(t['voie'] for t in ths))}"),
    ('paires symétriques', f"{sym(tp)[0]} ok, {sym(tp)[1]} rompues"),
    ('séances/paire (4-8)', f"{sum(1 for t in ths if 4 <= len(pj(t['seances'])) <= 8)}/{len(ths)}"),
    ('protocole lié existe', sum(1 for t in ths if one('SELECT COUNT(*) FROM Protocole WHERE id=?', t['protocoleId']))),
    ('masterclass liée existe', sum(1 for t in ths if not t['masterclassSlug'] or one('SELECT COUNT(*) FROM Masterclass WHERE slug=?', t['masterclassSlug']))),
    ('champs vides (forWho/accroche)', sum(1 for t in ths if not (t['forWho'] and t['accroche']))),
])
prs = rows('SELECT * FROM Protocole')
pp = {p['id']: p['paire'] for p in prs}
report('protocoles', [
    ('total / publics', f"{len(prs)} — {dict(Counter(p['publicCible'] for p in prs))}"),
    ('paires symétriques', f"{sym(pp)[0]} ok, {sym(pp)[1]} rompues ({sum(1 for v in pp.values() if not v)} sans)"),
    ('déroulé ≥2 phases', f"{sum(1 for p in prs if len(pj(p['deroule'])) >= 2)}/{len(prs)}"),
    ('consigne/objectif/materiel/securite pleins', f"{sum(1 for p in prs if all(p[c] for c in ('consigne','objectif','materiel','securite')))}/{len(prs)}"),
    ('verset vide', sum(1 for p in prs if not p['verset'])),
])
crs = rows('SELECT * FROM Carte')
cp = {c['id']: c['paire'] for c in crs}
report('cartes', [
    ('total / voies', f"{len(crs)} — {dict(Counter(c['voie'] for c in crs))}"),
    ('paires symétriques', f"{sym(cp)[0]} ok, {sym(cp)[1]} rompues"),
    ('versets ≥1 / garde ≥1 / combo ≥1', f"{sum(1 for c in crs if len(pj(c['versets']))>=1)}/{len(crs)}, {sum(1 for c in crs if c['garde'])}/{len(crs)}, {sum(1 for c in crs if c['combo'])}/{len(crs)}"),
])
mls = rows('SELECT * FROM Maladie')
mun = Counter((m['num'], m['voie']) for m in mls)
by_num = Counter(m['num'] for m in mls)
report('maladies', [
    ('total / voies', f"{len(mls)} — {dict(Counter(m['voie'] for m in mls))}"),
    ('jumelles même num (2 voies)', f"{sum(1 for n, c in by_num.items() if c >= 2)}/{len(by_num)} nums"),
    ('remède (mots) musl/univ/ado/enf', {k: f"moy {sum(W(m['remede']) for m in mls if m['voie']==k)//max(1,sum(1 for m in mls if m['voie']==k))}" for k in dict(Counter(m['voie'] for m in mls))}),
    ('remèdes <50 mots', sum(1 for m in mls if W(m['remede']) < 50)),
    ('description vides', sum(1 for m in mls if not m['description'])),
])
scs = rows('SELECT * FROM Seance')
sp = {s['id']: s['paire'] for s in scs}
report('séances', [
    ('total / voies', f"{len(scs)} — {dict(Counter(s['voie'] for s in scs))}"),
    ('paires symétriques', f"{sym(sp)[0]} ok, {sym(sp)[1]} rompues"),
    ('html ≥300 mots / arabe présent', f"{sum(1 for s in scs if W(s['html'])>=300)}/{len(scs)}, {sum(1 for s in scs if s['arabe'])}/{len(scs)}"),
])
lvs = rows('SELECT * FROM Livre')
lp = {l['id']: l['paire'] for l in lvs}
report('livres', [
    ('total / voies', f"{len(lvs)} — {dict(Counter(l['voie'] for l in lvs))}"),
    ('paires symétriques', f"{sym(lp)[0]} ok, {sym(lp)[1]} rompues ({sum(1 for v in lp.values() if not v)} sans)"),
    ('chapitres non vides / resume ≥20m', f"{sum(1 for l in lvs if l['chapitres'])}/{len(lvs)}, {sum(1 for l in lvs if W(l['resume'])>=20)}/{len(lvs)}"),
    ('statuts', dict(Counter(l['statut'] for l in lvs))),
])
vts = rows('SELECT * FROM Verset'); ans = rows('SELECT * FROM Ancrage')
report('versets & ancrages', [
    ('versets (arabe+fr plein)', f"{sum(1 for v in vts if v['arabic'] and v['french'])}/{len(vts)} — {len(set(v['theme'] for v in vts))} thèmes"),
    ('ancrages (texte+usage)', f"{sum(1 for a in ans if a['texte'] and a['usage'])}/{len(ans)} — {len(set(a['theme'] for a in ans))} thèmes"),
    ('refs dupliquées versets', sum(1 for c in Counter(v['ref'] for v in vts).values() if c > 1)),
])
arts = rows('SELECT * FROM Article')
report('articles', [
    ('total', f"{len(arts)} — lede plein: {sum(1 for a in arts if a['lede'])}/{len(arts)}"),
    ('html vides / déséquilibrés', f"{sum(1 for a in arts if W(a['html'])<50)} / {sum(1 for a in arts if balance(a['html']))}"),
])
sfields = [('PodcastEpisode', 'id'), ('FormationEpisode', 'id'), ('Masterclass', 'slug'), ('Therapie', 'slug'), ('Protocole', 'id'), ('Carte', 'id'), ('Maladie', 'id'), ('Seance', 'id'), ('Livre', 'id'), ('Article', 'slug'), ('Verset', 'id'), ('Ancrage', 'id')]
report('champs search (index de recherche)', [
    (f'{t}', f"vides: {one(f'SELECT COUNT(*) FROM {t} WHERE search IS NULL OR search = \"\"')} / {one(f'SELECT COUNT(*) FROM {t}')}")
    for t, _ in sfields
])

print('\n╔' + '═' * 68)
print('║ D. MIROIR STATIQUE out/ — chaque entité a son fichier ?')
print('╚' + '═' * 68)
def j(p):
    with open(os.path.join(OUT, p), encoding='utf-8') as f: return json.load(f)
missing = []
for sslug in (s['slug'] for s in shows):
    if not os.path.exists(f'{OUT}/data/podcasts/{sslug}.json'): missing.append(f'podcasts/{sslug}')
    for e in j(f'data/podcasts/{sslug}.json')['episodes']:
        if not os.path.exists(f'{OUT}/data/episodes/{e["id"]}.json'): missing.append(f'episodes/{e["id"]}')
nf = 0
for fo in rows('SELECT * FROM Formation'):
    if not os.path.exists(f'{OUT}/data/formations/{fo["code"]}.json'): missing.append(f'formations/{fo["code"]}')
    d = j(f'data/formations/{fo["code"]}.json')
    nf += len(d['episodes'])
    for e in d['episodes']:
        if not os.path.exists(f'{OUT}/data/formation-episodes/{e["id"]}.json'): missing.append(f'fe/{e["id"]}')
        if not os.path.exists(f'{OUT}/data/formations/{fo["code"]}/{e["level"]}/{e["num"]}.json'): missing.append(f'formations/{fo["code"]}/{e["level"]}/{e["num"]}')
for m in rows('SELECT slug FROM Masterclass'):
    if not os.path.exists(f'{OUT}/data/masterclasses/{m["slug"]}.json'): missing.append(f'masterclasses/{m["slug"]}')
for t in rows('SELECT slug FROM Therapie'):
    if not os.path.exists(f'{OUT}/data/therapies/{t["slug"]}.json'): missing.append(f'therapies/{t["slug"]}')
for a in rows('SELECT slug FROM Article'):
    if not os.path.exists(f'{OUT}/data/articles/{a["slug"]}.json'): missing.append(f'articles/{a["slug"]}')
boot = j('data/bootstrap.json')
real = {'podcastEpisodes': one('SELECT COUNT(*) FROM PodcastEpisode'), 'formationEpisodes': one('SELECT COUNT(*) FROM FormationEpisode'), 'versets': one('SELECT COUNT(*) FROM Verset'), 'ancrages': one('SELECT COUNT(*) FROM Ancrage'), 'protocoles': one('SELECT COUNT(*) FROM Protocole'), 'cartes': one('SELECT COUNT(*) FROM Carte'), 'maladies': one('SELECT COUNT(*) FROM Maladie'), 'seances': one('SELECT COUNT(*) FROM Seance'), 'livres': one('SELECT COUNT(*) FROM Livre'), 'articles': one('SELECT COUNT(*) FROM Article'), 'masterclasses': one('SELECT COUNT(*) FROM Masterclass'), 'therapies': one('SELECT COUNT(*) FROM Therapie')}
boot_bad = {k: (boot['stats'][k], v) for k, v in real.items() if boot['stats'][k] != v}
idx = j('data/search-index.json')
VAL = {'masterclass': set(mp), 'podcast-show': {s['slug'] for s in shows}, 'formation': {f['code'] for f in rows('SELECT code FROM Formation')}, 'podcast': {e['id'] for e in rows('SELECT id FROM PodcastEpisode')}, 'formation-episode': {e['id'] for e in rows('SELECT id FROM FormationEpisode')}, 'verset': {f'v-{v["id"]}' for v in vts}, 'ancrage': {f'a-{a["id"]}' for a in ans}, 'protocole': {p['id'] for p in prs}, 'carte': {str(c['id']) for c in crs}, 'maladie': {str(m['id']) for m in mls}, 'seance': {str(s['id']) for s in scs}, 'article': {a['slug'] for a in arts}, 'livre': {str(l['id']) for l in lvs}}
ro_bad = [f"{i['t']}/{i['id']}" for i in idx if i['id'] not in VAL.get(i['t'], set())]
tcount = Counter(i['t'] for i in idx)
report('fichiers miroir', [
    ('entités manquantes dans out/data', f"{len(missing)} {missing[:4]}"),
    ('fichiers formation épisodes attendus', nf),
    ('bootstrap stats vs DB', f"{boot_bad or 'identiques (12/12)'}"),
    ('index recherche: entrées / routes invalides', f"{len(idx)} / {len(ro_bad)} {ro_bad[:3]}"),
    ('index: répartition par type', dict(tcount)),
])
html = open(os.path.join(OUT, 'index.html'), encoding='utf-8').read()
report('index.html (SEO)', [
    ('title / description', f"{'ok' if '<title>' in html else 'ABSENT'} / {'ok' if 'name=\"description\"' in html else 'ABSENT'}"),
    ('favicon / og:image / manifest', f"{'ok' if 'rel=\"icon\"' in html or 'icon' in html.lower() else 'ABSENT'} / {'ok' if 'og:image' in html else 'ABSENT'} / {'ok' if 'manifest' in html else 'ABSENT'}"),
    ('lang fr / viewport', f"{'ok' if 'lang=\"fr\"' in html else 'ABSENT'} / {'ok' if 'viewport' in html else 'ABSENT'}"),
    ('404.html présent', os.path.exists(f'{OUT}/404.html')),
])
imgs = []
for dp, _, fns in os.walk(os.path.join(OUT, 'images')):
    for fn in fns: imgs.append((os.path.getsize(os.path.join(dp, fn)), fn))
imgs.sort(reverse=True)
report('images (poids)', [
    ('total / nb', f"{sum(s for s, _ in imgs)/1024/1024:.1f} Mo / {len(imgs)}"),
    ('top 5', [f"{fn} {s/1024:.0f} Ko" for s, fn in imgs[:5]]),
    ('> 500 Ko', sum(1 for s, _ in imgs if s > 500_000)),
])
