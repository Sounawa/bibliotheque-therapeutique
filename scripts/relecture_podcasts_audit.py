# -*- coding: utf-8 -*-
"""Audit de relecture content-level des 258 scripts podcasts.
Sortie : /tmp/podcast_audit.txt (constats numérotés) + /tmp/podcasts_texte/ (texte brut par épisode)
Contrôles : tirets, marqueurs IA, placeholders, structure, ouvertures dupliquées,
références temporelles pendantes, cohérence des noms de cas, longueurs."""
import json, re, os, sqlite3, unicodedata

REPO = '/home/z/my-project/repos/bibliotheque-therapeutique'
os.makedirs('/tmp/podcasts_texte', exist_ok=True)

def clean_html(h):
    h = re.sub(r'<span class="stage-note">.*?</span>', lambda m: '\n>>> ' + re.sub(r'<[^>]+>', '', m.group(0)) + '\n', h, flags=re.S)
    h = re.sub(r'<[^>]+>', '', h)
    h = h.replace('&nbsp;', ' ').replace('&amp;', '&').replace('&#39;', "'").replace('&quot;', '"').replace('&laquo;', '«').replace('&raquo;', '»')
    h = re.sub(r'[ \t]+', ' ', h)
    h = re.sub(r'\n\s*\n+', '\n\n', h)
    return h.strip()

# Source de vérité : la DB (258 ép, 8 shows)
c = sqlite3.connect(f'{REPO}/db/custom.db')
shows = dict(c.execute('SELECT id, slug FROM PodcastShow'))
rows = c.execute('SELECT showId, code, num, title, meta, script, "order" FROM PodcastEpisode ORDER BY showId, "order"').fetchall()

episodes = []
for sid, code, num, title, meta, script, order in rows:
    slug = shows[sid]
    text = clean_html(script)
    words = len(re.findall(r"[\wàâäéèêëîïôöùûüçÀ-Ç']+", text))
    episodes.append({'show': slug, 'code': code, 'num': num, 'title': title, 'meta': meta or '', 'text': text, 'words': words, 'order': order})
    with open(f"/tmp/podcasts_texte/{slug}.{code.replace('/', '_')}.txt", 'w') as f:
        f.write(f"{title}\n[{meta or ''}]\n---\n{text}")

issues = []
def flag(slug, code, kind, detail):
    issues.append((slug, code, kind, detail))

# ── 1. Marqueurs IA et résidus mécaniques ──
AI_MARKERS = [
    (r'\bdonc *, *il est important', "il est important"),
    (r'il est important de noter', "il est important de noter"),
    (r'il est crucial', "il est crucial"),
    (r'il convient de', "il convient de"),
    (r'il est essentiel de', "il est essentiel de"),
    (r"n'est pas seulement .{0,60} c'est", "n'est pas seulement... c'est"),
    (r'en conclusion[,.]', "en conclusion"),
    (r'voici pourquoi', "voici pourquoi"),
    (r'plongeons[- ]nous', "plongeons-nous"),
    (r'explorons', "explorons"),
    (r'embraquons', "embarquons"),
    (r'\ballons plus loin', "allons plus loin"),
    (r'prenons un exemple concret', "prenons un exemple concret"),
    (r'dans un monde (de plus en plus|où)', "dans un monde où"),
    (r'game[- ]changer', "game-changer"),
    (r'le vrai game', "game"),
    (r'\bdeep dive\b', "deep dive"),
    (r'\bmindset\b', "mindset"),
    (r'\bresilience\b', "resilience (anglais)"),
    (r'\bself[- ]care\b', "self-care"),
    (r'\bvicarious\b', "vicarious"),
    (r'XXX|TODO|\[à compléter\]|【|à définir\s*\]', "placeholder"),
    (r'—', "tiret cadratin restant"),
    (r'–', "tiret demi-cadratin restant"),
    (r'\bdéja\b', "déja (accent)"),
    (r'\betre\b', "etre (accent)"),
    (r'\bstandard\b', "anglicisme standard"),
]
for ep in episodes:
    t = ep['text']
    low = t.lower()
    for pat, label in AI_MARKERS:
        for m in re.finditer(pat, low):
            ctx = t[max(0, m.start()-40):m.end()+40].replace('\n', ' ')
            flag(ep['show'], ep['code'], label, f'…{ctx}…')

# ── 2. Structure attendue d'un script podcast ──
for ep in episodes:
    t = ep['text']
    has_stage = '>>>' in t
    if not has_stage:
        flag(ep['show'], ep['code'], 'sans note de jeu', 'aucune [note de jeu] dans le script')
    if ep['words'] < 400:
        flag(ep['show'], ep['code'], 'court', f'{ep["words"]} mots seulement')
    # ouverture identique à d'autres épisodes du même show
    open_key = re.sub(r'\W+', ' ', t[:120].lower()).strip()
    ep['open_key'] = open_key

from collections import Counter, defaultdict
cnt = Counter((e['show'], e['open_key']) for e in episodes)
for (slug, ok), n in cnt.items():
    if n > 1 and len(ok) > 30:
        codes = [e['code'] for e in episodes if e['show'] == slug and e['open_key'] == ok]
        flag(slug, ','.join(codes), 'ouverture dupliquée', ok[:80])

# ── 3. Références temporelles pendantes (raccord) ──
TEMP_PAT = re.compile(r'(dans l[’]?épisode (précédent|passé)|l[’]?épisode d[’]?hier|hier, on|la semaine (dernière|passée)|comme on l[’]?a (vu|dit|vu ensemble)|au dernier épisode|dans le dernier épisode|on s[’]?est (arrêtés?|quittés?)|la dernière fois)', re.I)
for ep in episodes:
    for m in TEMP_PAT.finditer(ep['text']):
        ctx = ep['text'][max(0, m.start()-60):m.end()+80].replace('\n', ' ')
        flag(ep['show'], ep['code'], 'référence temporelle', f'…{ctx}…')

# ── 4. Cohérence des noms de cas (raccord intra-show) ──
NAME_VARIANTS = {
    'qalb-salim-podcast': ['Yusuf', 'Yousuf', 'Yussef'],
    'comptabilite-podcast': ['Samira', 'Samirah', 'Karim', 'Claire', 'Laurent'],
    'madarij-podcast': ['Amina', 'Fatima', 'Mariam'],
    'alchimie-podcast': ['Nadia', 'Julien', 'Isabelle'],
    'le-port-interieur-podcast': ['Marc', 'Hélène', 'Thomas'],
    'route-des-etapes-podcast': ['Nadia', 'Julien', 'Patrick'],
    'journal-de-bord-podcast': ['Sylvie', 'Karim', 'Yann'],
    'cap-long-podcast': ['Élodie', 'Bruno', 'Inès'],
}
for slug, names in NAME_VARIANTS.items():
    # groupes de variantes du même prénom
    groups = []
    for group in [('Yusuf', 'Yousuf', 'Yussef'), ('Samira', 'Samirah'), ('Hélène', 'Helene'), ('Élodie', 'Elodie'), ('Inès', 'Ines'), ('Fatima', 'Fâtima'), ('Mariam', 'Maryam'), ('Amina', 'Amîna')]:
        if any(n in names for n in group):
            groups.append(group)
    eps_by = defaultdict(list)
    for ep in episodes:
        if ep['show'] == slug:
            eps_by[ep['code']] = ep
    for ep in episodes:
        if ep['show'] != slug:
            continue
        for group in groups:
            present = [n for n in group if re.search(rf'\b{n}\b', ep['text'])]
            if len(present) > 1:
                flag(slug, ep['code'], 'variantes de prénom', f'{present} dans le même épisode')

# ── 5. Métadonnées vs script ──
for ep in episodes:
    m = ep['meta'].lower()
    if 'séance' in m or 'épisode' in m:
        pass  # informatif seulement

# ── Rapport ──
lines = []
from collections import OrderedDict
by_kind = OrderedDict()
for slug, code, kind, detail in issues:
    by_kind.setdefault(kind, []).append((slug, code, detail))
lines.append(f"AUDIT DE RELECTURE — {len(episodes)} épisodes, 8 shows")
lines.append(f"Longueurs : min {min(e['words'] for e in episodes)} / médiane {sorted(e['words'] for e in episodes)[len(episodes)//2]} / max {max(e['words'] for e in episodes)} mots")
lines.append('')
for kind, items in by_kind.items():
    lines.append(f"## {kind} : {len(items)}")
    seen = set()
    for slug, code, detail in items[:200]:
        key = (kind, detail[:60])
        if key in seen: continue
        seen.add(key)
        lines.append(f"  [{slug} {code}] {detail[:220]}")
    if len(items) > 200:
        lines.append(f"  … et {len(items)-200} autres")
lines.append('')
lines.append('## Épisodes par show (codes dans l’ordre)')
for slug in shows.values():
    codes = [e['code'] for e in episodes if e['show'] == slug]
    lines.append(f"  {slug} ({len(codes)}): {', '.join(codes)}")

open('/tmp/podcast_audit.txt', 'w').write('\n'.join(lines))
print('\n'.join(lines[:80]))
print(f"\n… rapport complet : /tmp/podcast_audit.txt — {len(issues)} constats bruts")
