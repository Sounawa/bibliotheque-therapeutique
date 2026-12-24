#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Applique les notes v5 à la grille d'audit : réécrit audit_images_xlsx.py avec les nouvelles
valeurs (mêmes structures), à partir d'un JSON {clé: [Q, L, 'forts', 'faiblesses', 'verdict']}.
Les clés non présentes dans le JSON gardent leurs valeurs (mais toutes les 105 seront notées).
Usage: python3 scripts/apply_v5_grades.py grades_v5.json"""
import json, re, sys

R = '/home/z/my-project/repos/bibliotheque-therapeutique/scripts'
GRADES = json.load(open(f'{R}/{sys.argv[1]}'))

src = open(f'{R}/audit_images_xlsx.py').read()
head, rest = src.split('wb = Workbook()', 1)

ns = {}
exec(head, ns)  # POD, MC, ALB originales

def apply(rows, fam):
    out = []
    for r in rows:
        key = r[0]
        g = GRADES.get(key)
        if g:
            q, l, forts, faib, verd = g
            out.append((r[0], r[1], r[2], q, l, forts, faib, verd))
        else:
            out.append(r)
    return out

POD, MC, ALB = apply(ns['POD'], 'pod'), apply(ns['MC'], 'mc'), apply(ns['ALB'], 'alb')

def fmt(rows):
    lines = []
    for r in rows:
        def esc(s):
            s = str(s).replace('\\', '\\\\').replace("'", "\\'")
            return f"'{s}'"
        lines.append('    (' + ', '.join(esc(x) for x in r[:3]) + ', ' +
                     repr(r[3]) + ', ' + repr(r[4]) + ', ' +
                     ', '.join(esc(x) for x in r[5:]) + '),')
    return '[\n' + '\n'.join(lines) + '\n]'

new_head = re.sub(r'POD = \[.*?\n\]', 'POD = ' + fmt(POD), head, flags=re.S)
new_head = re.sub(r'MC = \[.*?\n\]', 'MC = ' + fmt(MC), new_head, flags=re.S)
new_head = re.sub(r'ALB = \[.*?\n\]', 'ALB = ' + fmt(ALB), new_head, flags=re.S)
open(f'{R}/audit_images_xlsx.py', 'w').write(new_head + 'wb = Workbook()' + rest)

missing = [k for k in GRADES if k not in {r[0] for r in POD + MC + ALB}]
print(f'Grille mise à jour : {len(GRADES)} clés appliquées ; inconnues: {missing or "aucune"}')
