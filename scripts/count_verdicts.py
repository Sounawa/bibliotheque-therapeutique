#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Compte les verdicts de la grille d'audit par famille (lecture des données du script)."""
import re

src = open('/home/z/my-project/repos/bibliotheque-therapeutique/scripts/audit_images_xlsx.py').read()
head = src.split('wb = Workbook()')[0]
ns = {}
exec(head, ns)
POD, MC, ALB = ns['POD'], ns['MC'], ns['ALB']

def stats(rows, name):
    v = {}
    for r in rows:
        verd = r[7]
        key = 'Excellent' if verd.startswith('Excellent') else ('Très bon' if verd.startswith('Très bon') else ('Bon' if verd.startswith('Bon') else 'Autre'))
        v[key] = v.get(key, 0) + 1
    q = round(sum(r[3] for r in rows) / len(rows), 2)
    l = round(sum(r[4] for r in rows) / len(rows), 2)
    print(f'{name} ({len(rows)}) : Q={q} L={l} → ' + ' | '.join(f'{k}={n}' for k, n in sorted(v.items(), key=lambda x: -x[1])))
    return rows

stats(POD, 'Podcasts + héros')
stats(MC, 'Masterclasses')
stats(ALB, 'Album v4 (nouveau)')

print('\nMasterclasses non-Excellent :')
for r in MC:
    if not r[7].startswith('Excellent'):
        print(f'  - {r[0]}  Q={r[3]} L={r[4]}  {r[7]}')
