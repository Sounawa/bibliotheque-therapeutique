# -*- coding: utf-8 -*-
"""Scan raccord croisé sur les 258 épisodes :
1. fuites de codes internes (A1, C10, E3.2...) dans la voix off
2. promesses « semaine prochaine » vs titre réel de l'épisode suivant
3. cohérence « Bienvenue »/E0 : ce qu'ils annoncent vs ce qui existe"""
import sqlite3, re

c = sqlite3.connect('/home/z/my-project/repos/bibliotheque-therapeutique/db/custom.db')
shows = dict(c.execute('SELECT id, slug FROM PodcastShow'))
rows = c.execute('SELECT showId, code, num, title, script, "order" FROM PodcastEpisode ORDER BY showId, "order"').fetchall()

def clean(h):
    h = re.sub(r'<span class="stage-note">.*?</span>', ' ', h, flags=re.S)  # notes de jeu exclues de la voix off
    h = re.sub(r'<[^>]+>', '', h.replace('&nbsp;', ' '))
    return re.sub(r'\s+', ' ', h)

from collections import defaultdict
by_show = defaultdict(list)
for sid, code, num, title, script, order in rows:
    by_show[shows[sid]].append({'code': code, 'num': num, 'title': title, 'text': clean(script), 'order': order})

print('══ 1. FUITES DE CODES INTERNES DANS LA VOIX OFF ══')
CODE_PAT = re.compile(r'(?:\b(?:épisode|ep|relevé|de|du)\s*)?\b([A-E]-?[A-Z]?|\b[1-9]\d?)\b\s*[\u2019 ]?\b(?:de|du)?')  # trop large, on cible mieux
LEAK = re.compile(r'\b(?:relevé de|relevé du|comme (?:dans|en|au))\s+(?:C\d|[A-D]-[A-Z]|E\d(?:\.\d)?|B\d+|A\d+)\b|\b(?:re|)faire le relevé de (?:C\d|[A-D]-[A-Z])\b|\bépisode (?:C\d|E\d(?:\.\d)?|[A-D]-[A-Z])\b|\bC1\b|\bA-A\b|\bE2\.3\b')
for slug, eps in by_show.items():
    for e in eps:
        for m in LEAK.finditer(e['text']):
            print(f'  [{slug} {e["code"]}] …{e["text"][max(0,m.start()-90):m.end()+90]}…')

print()
print('══ 2. PROMESSES « SEMAINE PROCHAINE » vs ÉPISODE SUIVANT ══')
PROM = re.compile(r'(?:la semaine prochaine|l[\u2019 ]?épisode prochain|au prochain épisode|prochainement)[^.]{0,220}', re.I)
for slug, eps in by_show.items():
    for i, e in enumerate(eps):
        for m in PROM.finditer(e['text']):
            prom = m.group(0)[:160]
            nxt = eps[i+1]['title'] if i+1 < len(eps) else '(DERNIER ÉPISODE DE LA SÉRIE)'
            print(f'  [{slug} {e["code"]}] promesse: « {prom.strip()[:140]} »')
            print(f'      suivant réel: {nxt}')
print()
print('══ 3. FIN DE SÉRIE ANNONCÉE ? ══')
END = re.compile(r'(pas de nouvel épisode|dernier épisode (?:de|cette)|on se (?:retrouve|quitte) (?:après|dans) l[\u2019 ]?été|fin (?:de cette|du cap|de la saison))[^.]{0,140}', re.I)
for slug, eps in by_show.items():
    for i, e in enumerate(eps):
        for m in END.finditer(e['text']):
            restants = len(eps) - i - 1
            print(f'  [{slug} {e["code"]}] « {m.group(0)[:120]} » → épisodes restants APRÈS dans le même show: {restants}')
