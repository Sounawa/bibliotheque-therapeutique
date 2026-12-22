import json, re

CODA = '<strong>Le port ne se construit pas dans la tempête. Il se construit avant — et il s\'entretient tous les jours.</strong>'
ALLOWED = [
    'Tout peut être retiré à un homme',
    'Le succès, comme le bonheur',
    'Sois comme le rocher que les vagues brisent sans cesse : il tient debout',
    "Ils n'oublieront jamais ce que tu leur as fait ressentir",
    'Être homme, c\'est précisément être responsable',
]
REL = re.compile(r'(?i)\b(allah|dieu|pri[eè]re|prier|ramadan|je[uû]ne|coran|verset|bibl\w*|proph[eè]te|halal|haram|mosqu[eé]e|[eé]glise|psaume|ange|p[eé]ch[eé])\b')

for i in range(1, 10):
    o = json.load(open(f'port-ep-L{i}.json', encoding='utf-8'))
    s = o['script'] + ' ' + o['meta'] + ' ' + o['title']
    checks = {
        'opener4s': '[4 secondes de silence — la marque du show' in o['script'],
        'rappel': '[Rappel' in o['script'],
        'pratique': 'La pratique de la semaine — écoute-la deux fois.' in o['script'],
        'repeat': 'Je répète mot pour mot :' in o['script'],
        'protections': 'Deux protections.' in o['script'],
        'notedix': "ce n'est pas noté sur dix" in o['script'],
        'strong': '<strong>' in o['script'] and '</strong>' in o['script'],
        'silence3s': '[3 secondes de silence]' in o['script'],
        'disclaimer': o['script'].endswith('psychothérapie.</em></p>'),
        'tu': ' tu ' in o['script'],
        'tags': all(t in o['script'] for t in ['<p>', '</p>', '<span class="stage-note">']),
    }
    if i < 9:
        checks['teaser'] = 'La semaine prochaine' in o['script']
    else:
        checks['codaSpeciale'] = CODA in o['script']
        checks['pasDeTeaser'] = 'La semaine prochaine' not in o['script']
    bad = [k for k, v in checks.items() if not v]
    rel = REL.findall(s)
    quotes_found = [q for q in ALLOWED if q in o['script']]
    print(f"L{i}: {'OK' if not bad else 'MISSING ' + str(bad)} | citations={len(quotes_found)} {quotes_found if quotes_found else ''} | religion={rel if rel else 'aucune'}")
