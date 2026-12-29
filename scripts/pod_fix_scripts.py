# -*- coding: utf-8 -*-
"""Correctif podcasts v3 :
1. Réparation du HTML orphelin : « La phrase à emporter :</strong> » et « À retenir :</strong> »
   ont perdu leur <p><strong> d'ouverture (30 épisodes qalb-salim).
2. Réordonnancement des paragraphes cassés (qalb-salim A1-A12) — opérations identifiées
   par lecture attentive du texte complet, assertions fail-fast.
3. Coquilles françaises.
4. Conversion des tirets cadratins (règles typographiques françaises, ton parlé).
5. Mise à jour de la base PAR ID (les codes sont volontairement doublés : 3 arcs comptabilite)
   puis synchronisation de data-source/podcasts.json depuis la base PAR ORDRE.
"""
import sqlite3, re, json, sys, html

DB = '/home/z/my-project/repo/db/custom.db'
PJ = '/home/z/my-project/repo/data-source/podcasts.json'
DRY = '--dry' in sys.argv

con = sqlite3.connect(DB)
cur = con.cursor()

# ─────────────────────────────────────────────────────────────
# Découpe en blocs top-level en préservant tout (p, h3/h4, blockquote, notes de scène)
BLOCK = re.compile(r'(<p[^>]*>.*?</p>|<h[34][^>]*>.*?</h[34]>|<blockquote>.*?</blockquote>|'
                   r'<span class="stage-note">.*?</span>)', re.S)

def blocks_of(script):
    return BLOCK.findall(script)

def inner(b):
    t = html.unescape(re.sub(r'<[^>]+>', '', b)).strip()
    return re.sub(r'\s+', ' ', t)

def find_by(blocks, prefix=None, suffix=None):
    def norm(s):
        return re.sub(r'\s+', ' ', s).strip()
    hits = [i for i, b in enumerate(blocks)
            if b.startswith('<p')
            and ((prefix and norm(inner(b)).startswith(norm(prefix)))
                 or (suffix and norm(inner(b)).endswith(norm(suffix))))]
    if len(hits) != 1:
        raise AssertionError(f'match {len(hits)}x pour prefix={prefix!r} suffix={suffix!r}')
    return hits[0]

def op_merge(blocks, target_suffix=None, target_prefix=None, donor_prefix=None):
    ti = find_by(blocks, target_prefix, target_suffix)
    di = find_by(blocks, donor_prefix)
    assert ti != di, 'merge sur soi-même'
    donor = blocks[di]
    m = re.match(r'<p[^>]*>(.*)</p>', donor, re.S)
    assert m, f'donateur non <p> : {donor[:60]}'
    content = m.group(1).strip()
    target = blocks[ti]
    assert target.endswith('</p>')
    merged = re.sub(r' +', ' ', target[:-4] + ' ' + content + '</p>')
    out = blocks[:]
    out[ti] = merged
    del out[di]
    return out

def op_move_after(blocks, mover_prefix, target_prefix):
    mi = find_by(blocks, mover_prefix)
    b = blocks.pop(mi)
    ti = find_by(blocks, target_prefix)
    blocks.insert(ti + 1, b)
    return blocks

def op_move_before(blocks, mover_prefix, target_prefix):
    mi = find_by(blocks, mover_prefix)
    b = blocks.pop(mi)
    ti = find_by(blocks, target_prefix)
    blocks.insert(ti, b)
    return blocks

def op_delete(blocks, prefix):
    di = find_by(blocks, prefix)
    del blocks[di]
    return blocks

# ─────────────────────────────────────────────────────────────
OPS = {
    'qalb-salim-podcast': {
        'A1': [
            lambda b: op_move_before(b, "C'est moi qui l'ai vu", 'Mardi, 7 h 12'),
            lambda b: op_merge(b, target_prefix='Vous avez connu ce genre de matin',
                               donor_prefix='un compteur à tenir toute la semaine'),
            lambda b: op_move_after(b, 'Une objection sérieuse maintenant', 'Et le hadith qui tient'),
        ],
        'A2': [
            lambda b: op_merge(b, target_prefix='Lisez « Il lui suffit »',
                               donor_prefix='il existe, dans chaque préparation'),
        ],
        'A3': [
            lambda b: op_merge(b, target_prefix='Regardez le verbe', donor_prefix='tous les arts du combat'),
            lambda b: op_merge(b, target_prefix='La demi-seconde, maintenant',
                               donor_prefix="l'entraînement du premier moment"),
            lambda b: op_move_after(b, 'La demi-seconde, maintenant', "L'heure de friction, choisie en vrai"),
        ],
        'A4': [
            lambda b: op_merge(b, target_suffix='la mécanique reste entière :',
                               donor_prefix='les carnets de gratitude'),
        ],
        'A5': [
            lambda b: op_delete(b, "la vraie mesure d'une personne se prend le jour où elle a tort."),
        ],
        'A6': [
            lambda b: op_merge(b, target_suffix="ce que le public a vu, vous l'avez dépensé ;",
                               donor_prefix='ce que Dieu seul a vu'),
        ],
        'A7': [
            lambda b: op_merge(b, target_prefix='Vous avez délégué votre vision',
                               donor_prefix='la contemplation, ce muscle'),
            lambda b: op_merge(b, target_prefix='Mon propre mardi',
                               donor_prefix='la question a résisté trois minutes'),
            lambda b: op_move_after(b, "L'objection du calendrier", 'Vous avez délégué votre vision'),
            lambda b: op_move_before(b, 'Mon propre mardi', 'Les trois minutes du figuier'),
        ],
        'A8': [
            lambda b: op_merge(b, target_suffix='le sillon appartient à tous ;',
                               donor_prefix="l'adresse, ici, a un nom."),
        ],
        'A10': [
            lambda b: op_merge(b, target_prefix='Le geste le plus inconfortable',
                               donor_prefix='lui a rendu une nuit de sommeil'),
            lambda b: op_merge(b, target_prefix='La séance 10 pèsera chaque chaîne',
                               donor_prefix='une chaîne nommée à voix haute'),
        ],
        'A11': [
            lambda b: op_merge(b, target_suffix='La phrase à emporter : pardonner,',
                               donor_prefix="c'est cesser d'attendre"),
        ],
        'A12': [
            lambda b: op_merge(b, target_prefix='La semaine prochaine, le podcast change de voix',
                               donor_prefix="on n'assainit pas un cœur"),
            lambda b: op_move_after(b, 'La semaine prochaine, le podcast change de voix',
                                    "Et la lettre que je m'écris"),
        ],
    }
}

TYPOS = [
    ('La remède', 'Le remède'),
    ('un demième de millimètre', 'un demi-millimètre'),
    ('pendant que vous regardait ailleurs', 'pendant que vous regardiez ailleurs'),
    ('la même geste', 'le même geste'),
    ('la charge rendée', 'la charge rendue'),
    ("Le mécanique d'aujourd'hui", "Le mécanisme d'aujourd'hui"),
    ('une petite evidence', 'une petite évidence'),
]

# ─────────────────────────────────────────────────────────────
COMMA_START = re.compile(r'^(et |mais |ou |puis |car |parce |donc |alors |jamais |toujours |'
                         r'souvent |parfois |pas |plus |moins |juste |surtout |même |ni |peut-être )')

def convert_dashes(script):
    n = script.count('—')
    if n == 0:
        return script, 0

    # 1) notes de mise en scène : tiret → virgule
    script = re.sub(r'<span class="stage-note">.*?</span>',
                    lambda m: m.group(0).replace(' — ', ', '), script, flags=re.S)

    # 2) dialogue : chaque réplique sur sa propre ligne
    script = re.sub(r'»\s*—\s*«', '»<br>«', script)
    script = script.replace('« — ', '« ')

    # 3) corps : incises appariées → parenthèses ; tirets simples → « : » ou «, »
    #    le pairing se fait PHRASE par phrase, jamais à travers un point final
    def fix_chunk(chunk):
        # découpe en phrases en conservant la ponctuation finale
        sentences = re.split(r'(?<=[.!?…])\s+', chunk)
        fixed = []
        for x in sentences:
            # tiret en tête de phrase (après « ? » ou « ! ») : phrase nouvelle, majuscule
            m = re.match(r'^—\s*(?::\s*)?(.*)$', x.strip())
            if m and m.group(1):
                rest = m.group(1)
                rest = rest[:1].upper() + rest[1:]
                fixed.append(rest)
                continue
            fixed.append(fix_sentence(x))
        return ' '.join(fixed)

    def fix_sentence(sent):
        while sent.count(' — ') >= 2:
            i = sent.find(' — ')
            j = sent.find(' — ', i + 1)
            between = sent[i+3:j]
            if re.search(r'[.!?…\n<]', between):
                break
            sent = sent[:i] + ' (' + between.strip() + ') ' + sent[j+3:]
        out = []
        for k, part in enumerate(sent.split(' — ')):
            if k == 0:
                out.append(part)
            elif COMMA_START.match(part.strip()[:20].lower()):
                out.append(', ' + part)
            elif any(': ' in x for x in out):
                # un seul deux-points par phrase : virgule sinon
                out.append(', ' + part)
            else:
                out.append(' : ' + part)
        return ''.join(out)

    parts = re.split(r'(<span class="stage-note">.*?</span>)', script, flags=re.S)
    for idx in range(0, len(parts), 1):
        if idx % 2 == 1:
            continue
        chunk = parts[idx]
        subparts = re.split(r'(</p>|</h[34]>|</blockquote>)', chunk)
        rebuilt = []
        for sp in subparts:
            if sp in ('</p>', '</h3>', '</h4>', '</blockquote>'):
                rebuilt.append(sp)
            else:
                rebuilt.append(fix_chunk(sp))
        parts[idx] = ''.join(rebuilt)
    script = ''.join(parts)

    # nettoyages
    script = script.replace(' —, ', ', ').replace(' —,', ',')
    script = script.replace(' :  ', ' : ').replace(',  ', ', ').replace(' ,', ',')
    script = script.replace(' )', ')').replace('( ', '(')
    script = re.sub(r' +', ' ', script)
    script = re.sub(r' , ', ', ', script)
    script = re.sub(r' —(?=(</p>|</h[34]>|</blockquote>|<br|\n))', ' :', script)
    return script, n

def remove_empty_paras(script):
    return re.sub(r'<p[^>]*>(\s|&nbsp;|<br\s*/?>)*</p>', '', script)

def repair_orphans(script):
    """Répare les fragments dont la balise d'ouverture <p><strong> a été perdue.
    À faire AVANT toute découpe en blocs, sinon les fragments seraient ignorés."""
    script = script.replace('La phrase à emporter :</strong>', '<p><strong>La phrase à emporter :</strong>')
    script = script.replace('À retenir :</strong>', '<p><strong>À retenir :</strong>')
    return script

# ─────────────────────────────────────────────────────────────
rows = cur.execute('SELECT id, showId, code, script FROM PodcastEpisode').fetchall()
applied_ops = 0
dash_before = dash_after = 0
new_rows = []
errors = []

for row_id, showId, code, script in rows:
    try:
        s = repair_orphans(script)
        ops = OPS.get(showId, {}).get(code)
        if ops:
            bl = blocks_of(s)
            for op in ops:
                bl = op(bl)
                applied_ops += 1
            s = ''.join(bl)
        dash_before += s.count('—')
        for a, b in TYPOS:
            s = s.replace(a, b)
        s, nd = convert_dashes(s)
        s = remove_empty_paras(s)
        dash_after += s.count('—')
        new_rows.append((s, row_id, showId, code))
    except AssertionError as ex:
        errors.append(f'{showId}/{code}: {ex}')

print(f'Épisodes: {len(rows)} | opérations: {applied_ops} | erreurs: {len(errors)}')
for e in errors:
    print('ERREUR:', e)
print(f'Tirets avant: {dash_before} | après: {dash_after}')

# tirets restants ? (à examiner aussi en mode sec)
leftovers = []
for s, row_id, showId, code in new_rows:
    for m in re.finditer(r'.{45}—.{45}', s):
        leftovers.append(f'{showId}/{code}: …{m.group(0)}…'.replace('\n', ' '))
for x in leftovers[:25]:
    print('RESTE:', x)

if errors or DRY:
    print('Aucune écriture' + (' (mode dry).' if DRY else ' (erreurs bloquantes).'))
    sys.exit(1 if errors else 0)

for s, row_id, showId, code in new_rows:
    cur.execute('UPDATE PodcastEpisode SET script=? WHERE id=?', (s, row_id))
con.commit()
print('Base mise à jour (par ID).')

# ─────────────────────────────────────────────────────────────
# Synchronisation podcasts.json depuis la base, par ORDRE (codes volontairement doublés)
with open(PJ) as f:
    pj = json.load(f)
for show in pj['episodes']:
    db = {r[0]: r[1] for r in cur.execute(
        'SELECT "order", script FROM PodcastEpisode WHERE showId=?', (show,)).fetchall()}
    for e in pj['episodes'][show]:
        o = e.get('order')
        if o in db:
            e['script'] = db[o]
with open(PJ, 'w', encoding='utf-8') as f:
    json.dump(pj, f, ensure_ascii=False, indent=2)
print('podcasts.json synchronisé (par ordre).')
