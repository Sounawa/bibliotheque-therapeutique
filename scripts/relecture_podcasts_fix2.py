# -*- coding: utf-8 -*-
"""Passe 2 : synchronise les 5 champs search restants (variantes tiret cadratin du champ search)."""
import sqlite3, re

DB = '/home/z/my-project/repos/bibliotheque-therapeutique/db/custom.db'
con = sqlite3.connect(DB)
cur = con.cursor()
shows = dict(cur.execute('SELECT id, slug FROM PodcastShow').fetchall())

def sid(slug):
    return [k for k, v in shows.items() if v == slug][0]

FIXES = [
    ('cap-long-podcast', 'C10',
     "la semaine prochaine : pas de nouvel épisode — ton défi : refaire le relevé de c1, matin, midi, soir, et regarder ce qui a bougé depuis le début du cap.",
     "la série ados du cap long s'arrête ici. la semaine prochaine, le podcast change de voix : il s'adresse aux plus petits, avec la tempête qui passe ; si tu as un petit frère ou une petite sœur, écoutez ensemble : tu sauras, mieux que personne, de quoi il parle. et toi, ton défi reste le même : refais ton relevé de la première semaine, matin, midi, soir, et regarde ce qui a bougé depuis le début du cap."),
    ('cap-long-podcast', 'A-U',
     "la semaine prochaine : pas d'épisode — une semaine pour pratiquer. le cap long reviendra ensuite avec un nouveau cycle de direction ; en attendant, les dix pratiques d'assise vous attendent en séance clinique numéro 24.",
     "la semaine prochaine, le podcast change de voix : le nouveau cycle s'adresse aux ados, avec leur vocabulaire et leurs heures ; si vous en avez un à la maison, il a le droit d'écouter avec vous. en attendant, une semaine pour pratiquer : les dix pratiques d'assise vous attendent en séance clinique numéro 24."),
    ('cap-long-podcast', 'D8',
     "la semaine prochaine : on reprend la tempête du tout premier épisode — et tu vas la reconnaître, comme une vieille amie qui passe moins fort.",
     "la série des enfants du cap long s'arrête ici : la tempête du tout premier épisode, tu peux la réécouter quand tu veux, et tu vas la reconnaître, comme une vieille amie qui passe moins fort."),
    ('journal-de-bord-podcast', '12',
     "la semaine prochaine : la première inspection mensuelle — relire un mois entier sans se noyer dans les détails, et garder un seul cap par page.",
     "la semaine prochaine, le carnet change de voix : il s'adresse à votre adolescent, avec son vocabulaire et ses heures ; si vous en avez un à la maison, il a le droit d'écouter avec vous. et l'inspection mensuelle, elle, se prépare de votre côté : relire un mois entier sans se noyer dans les détails, et garder un seul cap par page."),
    ('journal-de-bord-podcast', 'A10',
     "la semaine prochaine : le mois suivant — et la première inspection de trente jours, où le carnet devient une carte qu'on suit.",
     "la série ados s'arrête ici. la semaine prochaine, le carnet s'adresse aux plus petits : si tu as un petit frère ou une petite sœur entre 7 et 11 ans, écoutez ensemble, tu sauras mieux que personne de quoi il parle. et pour toi, le mois suivant reste le rendez-vous : la relecture de trente jours, où le carnet devient une carte qu'on suit."),
]

ok = 0
for slug, code, old, new in FIXES:
    s = sid(slug)
    search = cur.execute('SELECT search FROM PodcastEpisode WHERE showId=? AND code=?', (s, code)).fetchone()[0]
    # regex insensible à la casse et aux variantes d'apostrophe
    pat = re.escape(old).replace("\\'", "['\u2019']")
    new_search, n = re.subn(pat, new, search, count=1, flags=re.I)
    if n:
        cur.execute('UPDATE PodcastEpisode SET search=? WHERE showId=? AND code=?', (new_search, s, code))
        ok += 1
        print(f'✓ search {slug} {code}')
    else:
        print(f'⚠ search {slug} {code} : toujours introuvable')
con.commit()
con.close()
print(f'\n{ok}/5 champs search synchronisés')
