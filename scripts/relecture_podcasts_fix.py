# -*- coding: utf-8 -*-
"""Corrections de raccord issues de la relecture des 258 scripts podcasts.
7 remplacements de texte (script + search) + 1 réordonnancement (cap-long C10).
Chaque correction est vérifiée : comptage avant/après, garde-fous anti-doublon."""
import sqlite3, re, sys

DB = '/home/z/my-project/repos/bibliotheque-therapeutique/db/custom.db'
con = sqlite3.connect(DB)
cur = con.cursor()
shows = dict(cur.execute('SELECT id, slug FROM PodcastShow').fetchall())

def sid(slug):
    return [k for k, v in shows.items() if v == slug][0]

# (slug, code, ancien, nouveau) — appliqué au champ script ET (sans HTML) au champ search
FIXES = [
    # 1-2. cap-long C10 : fuite de code « C1 » + promesse qui annonçait une pause alors
    #      que l'arc enfants suit après réordonnancement
    ('cap-long-podcast', 'C10',
     'Et relis ton relevé de C1 dans ces semaines-là : la crue est précisément le moment où le relevé de soixante secondes paie le plus',
     'Et relis ton relevé de la première semaine dans ces moments-là : la crue est précisément le moment où le relevé de soixante secondes paie le plus'),
    ('cap-long-podcast', 'C10',
     '<p>La semaine prochaine : pas de nouvel épisode, ton défi : refaire le relevé de C1, matin, midi, soir, et regarder ce qui a bougé depuis le début du cap.</p>',
     '<p>La série ados du Cap Long s\u2019arrête ici. La semaine prochaine, le podcast change de voix : il s\u2019adresse aux plus petits, avec la tempête qui passe ; si tu as un petit frère ou une petite sœur, écoutez ensemble : tu sauras, mieux que personne, de quoi il parle. Et toi, ton défi reste le même : refais ton relevé de la première semaine, matin, midi, soir, et regarde ce qui a bougé depuis le début du cap.</p>'),
    # 3. cap-long A-U : fin de l'arc adultes — la suite réelle est l'arc ados (C1)
    ('cap-long-podcast', 'A-U',
     '<p>La semaine prochaine : pas d\u2019épisode, une semaine pour pratiquer. Le Cap Long reviendra ensuite avec un nouveau cycle de direction ; en attendant, les dix pratiques d\u2019assise vous attendent en séance clinique numéro 24.</p>',
     '<p>La semaine prochaine, le podcast change de voix : le nouveau cycle s\u2019adresse aux ados, avec leur vocabulaire et leurs heures ; si vous en avez un à la maison, il a le droit d\u2019écouter avec vous. En attendant, une semaine pour pratiquer : les dix pratiques d\u2019assise vous attendent en séance clinique numéro 24.</p>'),
    # 4. cap-long A-S : fuite du code interne « A-N » dans la voix off
    ('cap-long-podcast', 'A-S',
     'le tri est le travail du relevé du matin (l\u2019épisode A-N) ; le soir décharge, le matin ordonne',
     'le tri est le travail du relevé du matin (l\u2019épisode sur le rituel du relevé, matin et soir) ; le soir décharge, le matin ordonne'),
    # 5. cap-long D8 : promesse d\u2019un épisode de reprise qui n\u2019existe pas (après D8 : arc adultes)
    ('cap-long-podcast', 'D8',
     '<p>La semaine prochaine : on reprend la tempête du tout premier épisode, et tu vas la reconnaître, comme une vieille amie qui passe moins fort.</p>',
     '<p>La série des enfants du Cap Long s\u2019arrête ici : la tempête du tout premier épisode, tu peux la réécouter quand tu veux, et tu vas la reconnaître, comme une vieille amie qui passe moins fort.</p>'),
    # 6. journal 12 : promesse d\u2019une « inspection mensuelle » jamais au programme ; la suite réelle est l\u2019arc ados
    ('journal-de-bord-podcast', '12',
     '<p>La semaine prochaine : la première inspection mensuelle, relire un mois entier sans se noyer dans les détails, et garder un seul cap par page.</p>',
     '<p>La semaine prochaine, le carnet change de voix : il s\u2019adresse à votre adolescent, avec son vocabulaire et ses heures ; si vous en avez un à la maison, il a le droit d\u2019écouter avec vous. Et l\u2019inspection mensuelle, elle, se prépare de votre côté : relire un mois entier sans se noyer dans les détails, et garder un seul cap par page.</p>'),
    # 7. journal A10 : fin de l\u2019arc ados — la suite réelle est l\u2019arc enfants (E1)
    ('journal-de-bord-podcast', 'A10',
     '<p>La semaine prochaine : le mois suivant, et la première inspection de trente jours, où le carnet devient une carte qu\u2019on suit.</p>',
     '<p>La série ados s\u2019arrête ici. La semaine prochaine, le carnet s\u2019adresse aux plus petits : si tu as un petit frère ou une petite sœur entre 7 et 11 ans, écoutez ensemble, tu sauras mieux que personne de quoi il parle. Et pour toi, le mois suivant reste le rendez-vous : la relecture de trente jours, où le carnet devient une carte qu\u2019on suit.</p>'),
]

applied, skipped = 0, []
for slug, code, old, new in FIXES:
    s = sid(slug)
    row = cur.execute('SELECT script, search FROM PodcastEpisode WHERE showId=? AND code=?', (s, code)).fetchone()
    if not row:
        skipped.append(f'{slug} {code} : INTROUVABLE'); continue
    script, search = row
    # apostrophes : accepter droit et courbé dans la recherche
    variants = [old, old.replace('\u2019', "'"), old.replace("'", '\u2019')]
    hit_script = next((v for v in variants if v in script), None)
    if not hit_script:
        skipped.append(f'{slug} {code} : texte source introuvable → {old[:70]}…'); continue
    if script.count(hit_script) != 1:
        skipped.append(f'{slug} {code} : {script.count(hit_script)} occurrences (attendu 1)'); continue
    new_script = script.replace(hit_script, new)
    # search : version sans balises, insensible à la casse
    old_plain = re.sub(r'<[^>]+>', '', hit_script)
    new_plain = re.sub(r'<[^>]+>', '', new)
    new_search, n_search = re.subn(re.escape(old_plain), new_plain, search, count=1, flags=re.I)
    cur.execute('UPDATE PodcastEpisode SET script=?, search=? WHERE showId=? AND code=?',
                (new_script, new_search if n_search else search, s, code))
    applied += 1
    print(f'✓ {slug} {code} : texte remplacé (search: {"ok" if n_search else "inchangé — motif absent"})')

# 8. Réordonnancement cap-long : C10 passe de la position 2 à la position 10 de la série C
cl = sid('cap-long-podcast')
cur.execute('UPDATE PodcastEpisode SET "order"="order"-1 WHERE showId=? AND code IN ("C2","C3","C4","C5","C6","C7","C8","C9")', (cl,))
cur.execute('UPDATE PodcastEpisode SET "order"=31 WHERE showId=? AND code="C10"', (cl,))
print('✓ cap-long : série C réordonnée (C10 en dernier, avant D1)')

con.commit()
print(f'\nAppliquées : {applied}/{len(FIXES)} corrections de texte + réordonnancement')
for s in skipped: print('⚠', s)

# Vérification immédiate de l'ordre
rows = cur.execute('SELECT code, "order" FROM PodcastEpisode WHERE showId=? ORDER BY "order"', (cl,)).fetchall()[21:33]
print('\nOrdre série C après correction :', [r[0] for r in rows])
con.close()
