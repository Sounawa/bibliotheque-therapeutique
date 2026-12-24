# -*- coding: utf-8 -*-
"""Régénère le champ search des 6 articles modifiés — formule norm() fidèle du seed
(scripts/seed.ts) : lowercase, diacritiques arabes + tatweel, normalisations alef/yeh,
strip tags, ponctuation → espace, trim, slice(0, 4000)."""
import sqlite3, re

ROOT = '/home/z/my-project/repos/bibliotheque-therapeutique'
con = sqlite3.connect(f'{ROOT}/db/custom.db')
cur = con.cursor()

def norm(s: str) -> str:
    s = (s or '').lower()
    s = re.sub(r'[\u064b-\u065f\u0670\u0640]', '', s)  # diacritiques + tatweel
    s = s.replace('أ', 'ا').replace('إ', 'ا').replace('آ', 'ا')
    s = s.replace('ۀ', 'ه').replace('ه' + '', 'ه')  # هg保持 — couvert par replace ci-dessous
    s = s.replace('ى', 'ي')
    s = re.sub(r'<[^>]+>', ' ', s)
    s = re.sub(r'[^\w\s]', ' ', s, flags=re.UNICODE)  # ≈ [^\p{L}\p{N}\s]
    s = s.replace('_', ' ')
    s = re.sub(r'\s+', ' ', s).strip()
    return s[:4000]

for slug in ('alchimie-intro', 'alchimie-therapie', 'alchimie-niveau-1', 'alchimie-niveau-2',
             'alchimie-niveau-3', 'cartographie-aiguillage'):
    row = cur.execute('SELECT title, lede, html FROM Article WHERE slug=?', (slug,)).fetchone()
    s = norm(f"{row[0]} {row[1]} {row[2]}")
    cur.execute('UPDATE Article SET search=? WHERE slug=?', (s, slug))
    print(f'{slug}: search {len(s)} chars')
con.commit()
# contrôle : plus aucun .html ni arbre interactif dans les search des 6
n = sum(1 for sl in ('alchimie-intro', 'alchimie-therapie', 'alchimie-niveau-1', 'alchimie-niveau-2', 'alchimie-niveau-3', 'cartographie-aiguillage')
        if '.html' in cur.execute('SELECT search FROM Article WHERE slug=?', (sl,)).fetchone()[0])
print('search avec .html restants:', n)
con.close()
