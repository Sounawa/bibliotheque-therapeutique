# -*- coding: utf-8 -*-
"""Génère « Casser les mythes » : JSON de la section (14 entrées jumelées), fichier scripts pour
l'utilisateur, et audit de charte (longueurs, interdits, équilibre des voies)."""
import json, os, re, sys

ROOT = '/home/z/my-project/repos/bibliotheque-therapeutique'
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mythes_contenu_1 import MYTHE_369, MYTHE_DOPAMINE
from mythes_contenu_2 import MYTHE_CINQH, MYTHE_GRENIER
from mythes_contenu_3 import MYTHE_HUSTLE, MYTHE_POSITIF
from mythes_contenu_4 import MYTHE_ARGENT, INTRO_SECTION

MYTHES = [MYTHE_369, MYTHE_DOPAMINE, MYTHE_CINQH, MYTHE_GRENIER, MYTHE_HUSTLE, MYTHE_POSITIF, MYTHE_ARGENT]

SLUG_KEY = {1: '369', 2: 'dopamine', 3: '5h', 4: 'grenier', 5: 'hustle', 6: 'positif', 7: 'argent'}

TAGLINES = {
    (1, 'musulman'): 'Le duʿā a deux mains : une qui fait, une qui lâche le résultat. La répétition n\'est pas la seconde.',
    (1, 'universel'): 'Pourquoi le fantasme consomme la motivation qu\'il devait produire — et le plan de quatre lignes qui marche.',
    (2, 'musulman'): 'L\'espace vide ne se vide pas : il se remplit autrement. La juste mesure plutôt que la désertification.',
    (2, 'universel'): 'La dopamine n\'est ni une toxine ni une réserve : la mécanique de la rechute, et les trois gestes qui la déjouent.',
    (3, 'musulman'): 'Peu et régulier bat beaucoup et photographié : ce que le hadith de la régularité dit aux routines de champion.',
    (3, 'universel'): 'Six heures de sommeil pendant deux semaines valent une nuit blanche — et tu ne le sens plus. La variable cachée des routines.',
    (4, 'musulman'): 'Le savoir s\'accumule comme un grenier. La sortie tient en une pratique, posée dans les quarante-huit heures.',
    (4, 'universel'): 'La familiarité d\'un conseil n\'est pas sa maîtrise : la preuve par la mémoire, et la règle des quarante-huit heures.',
    (5, 'musulman'): '« Nous ne te demandons aucune provision : c\'est Nous qui te nourrissons. » Le corps a un droit sur toi.',
    (5, 'universel'): 'Le burn-out est une catégorie médicale depuis 2019 : ce que les heures au-delà de cinquante-cinq achètent réellement.',
    (6, 'musulman'): 'Yaʿqūb pleure sans perdre sa grandeur : la tristesse n\'est pas une panne de foi, et la douleur nommée déjà rétrécit.',
    (6, 'universel'): 'La suppression coûte au corps et aux relations ; nommer l\'émotion baisse l\'alarme. Une phrase par soir, sept soirs.',
    (7, 'musulman'): '« L\'aumône n\'ampute jamais la richesse » : la mécanique d\'ouverture de la main contre la mécanique de la peur.',
    (7, 'universel'): 'Ce que tu contrôles vraiment dans ton argent : la clarté des chiffres contre l\'affirmation du matin.',
}

def charger_masterclasses():
    d = json.load(open(f'{ROOT}/public/data/masterclasses.json'))
    items = d['items'] if isinstance(d, dict) and 'items' in d else d
    return items

def resoudre_mc(items, titre, voie):
    norm = lambda s: (s or '').replace("'", '’')
    t = norm(titre)
    for m in items:
        if norm(m.get('title')) == t:
            return m['slug'], m.get('voie')
    for m in items:
        if norm(m.get('title', '')).lower().startswith(t[:25].lower()):
            return m['slug'], m.get('voie')
    return None, None

def construire():
    mc = charger_masterclasses()
    items = []
    for m in MYTHES:
        key = SLUG_KEY[m['num']]
        for voie in ('musulman', 'universel'):
            sfx = 'musulman' if voie == 'musulman' else 'universel'
            titre = m['titreMusulman'] if voie == 'musulman' else m['titreUniversel']
            script = m['scriptMusulman'] if voie == 'musulman' else m['scriptUniversel']
            pratique = m['pratiqueMusulman'] if voie == 'musulman' else m['pratiqueUniversel']
            source = m['sourceMusulman'] if voie == 'musulman' else m['sourceUniversel']
            mc_titre = m['mcMusulman'] if voie == 'musulman' else m['mcUniversel']
            slug, mc_voie = resoudre_mc(mc, mc_titre, voie)
            if slug is None:
                print(f"⚠ masterclass introuvable pour « {mc_titre} » ({voie})")
            items.append({
                'num': m['num'],
                'slug': f'cm-{key}-{sfx}',
                'voie': voie,
                'pairSlug': f'cm-{key}-{"universel" if voie == "musulman" else "musulman"}',
                'mythe': m['mythe'],
                'titre': titre,
                'tagline': TAGLINES[(m['num'], voie)],
                'ceQuilPromet': m['ceQuilPromet'],
                'pourquoiIlAttire': m['pourquoiIlAttire'],
                'tendance': m['tendance'],
                'fiche': m['fiche'],
                'script': script,
                'pratique': pratique,
                'source': source,
                'mcSlug': slug,
                'mcTitre': mc_titre,
                'order': m['num'],
            })
    section = {
        'titre': INTRO_SECTION['titre'],
        'kicker': INTRO_SECTION['kicker'],
        'intro': INTRO_SECTION['intro'],
        'charte': INTRO_SECTION['charte'],
    }
    return {'section': section, 'items': items}

def audit(items):
    print('═══ AUDIT DE CHARTE ═══')
    ok = True
    interdits = ['plongeons dans', 'il est important de noter', 'en conclusion,', 'nous allons explorer',
                 'transformateur', 'révolutionnaire', 'incroyable', 'deuxièmement', 'premièrement']
    motif = re.compile(r"ce n'est pas [^.]{3,80}, c'est ")
    emoji = re.compile(r'[\U0001F300-\U0001FAFF\u2600-\u27BF]')
    for it in items:
        s = it['script']
        n = len(s)
        flag = 'ok' if 2800 <= n <= 4600 else '⚠ LONGUEUR'
        if flag != 'ok':
            ok = False
        mauvais = [x for x in interdits if x in s.lower()]
        sym = motif.findall(s)
        emo = emoji.findall(s)
        detail = ''
        if mauvais or len(sym) > 1 or emo:
            ok = False
            detail = f' ⚠ interdits={mavais} motif_sym={len(sym)} emoji={emo}'
        print(f"[{it['slug']}] {n} car. {flag}{detail}")
    voix = {}
    for it in items:
        voix[it['voie']] = voix.get(it['voie'], 0) + 1
    print(f'voies : {voix} (parité attendue 7/7)')
    if voix.get('musulman') != 7 or voix.get('universel') != 7:
        ok = False
    print('AUDIT :', 'CONFORME' if ok else 'À CORRIGER')
    return ok

def markdown_utilisateur(items):
    lignes = ['# Casser les mythes — les 7 épisodes, les deux voies', '',
              'Scripts complets prêts à lire, selon la charte de rédaction de la Bibliothèque Thérapeutique.',
              'Pour chaque mythe : la voie musulmane (Coran et enseignements de la bibliothèque) et la voie universelle (études et mécanismes).', '']
    courant = None
    for it in items:
        if it['num'] != courant:
            courant = it['num']
            m = next(x for x in items if x['num'] == courant)
            lignes += ['---', '', f'## Mythe {m["num"]} — {m["mythe"]}', '', f'**Ce qu\'il promet :** {m["ceQuilPromet"]}', '',
                       f'**Pourquoi il attire :** {m["pourquoiIlAttire"]}', '', f'**Où en est le débat :** {m["tendance"]}', '']
        lignes += [f'### {it["titre"]} ({it["voie"]})', '', '> **Le script — intégral, prêt à lire**', '',
                   it['script'].replace('<p>', '').replace('</p>', '\n').replace('<strong>', '**').replace('</strong>', '**')
                       .replace('<em>', '*').replace('</em>', '*').replace('<span class="stage-note">', '[')
                       .replace('</span>', ']').replace('<span class="arabic">', '').replace('<br>', '\n').strip(), '',
                   f'**La pratique datable :** {it["pratique"]}', '', f'**Sources :** {it["source"]}', '',
                   f'**Pour aller plus loin :** masterclass « {it["mcTitre"]} » de la bibliothèque.', '']
    txt = '\n'.join(lignes)
    out = '/home/z/my-project/download'
    os.makedirs(out, exist_ok=True)
    path = f'{out}/casser-les-mythes-scripts.md'
    with open(path, 'w', encoding='utf-8') as f:
        f.write(txt)
    print('markdown utilisateur :', path, f'({len(txt)} car.)')
    return path

if __name__ == '__main__':
    data = construire()
    items = data['items']
    if audit(items):
        dest = f'{ROOT}/data-source/casser-mythes'
        os.makedirs(dest, exist_ok=True)
        with open(f'{dest}/casser-mythes.json', 'w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, indent=1)
        with open(f'{ROOT}/public/data/casser-mythes.json', 'w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, separators=(',', ':'))
        print(f'JSON écrit : data-source/casser-mythes/casser-mythes.json + public/data/casser-mythes.json ({len(items)} entrées)')
        markdown_utilisateur(items)
    else:
        print('GÉNÉRATION BLOQUÉE : corriger d\'abord l\'audit.')
