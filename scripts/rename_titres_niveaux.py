# -*- coding: utf-8 -*-
"""Différencie les titres de niveaux en doublon dans la DB (aucune référence code → sûr).
Renommages vérifiés : échec si une cible n'est pas trouvée."""
import sqlite3, json

ROOT = '/home/z/my-project/repos/bibliotheque-therapeutique'
# (numéro de formation, id niveau, ancien titre, nouveau titre)
RENAMES = [
    (4,  'N2', "L'œil dans l'agenda",   "L'œil qui veille"),       # F4 Pro — titre flaggé
    (6,  'N1', "Soi d'abord",           "Se remplir d'abord"),      # doublon avec F5-n1
    (7,  'N1', "Le co-rituel",          "Le rituel à deux"),        # doublon avec F8-n1 + terme flaggé
    (8,  'N1', "Le co-rituel",          "Le rituel partagé"),
    (10, 'N1', "Le voyage du miroir",   "La carte des étoiles"),    # doublon avec F9-n1
]

con = sqlite3.connect(f'{ROOT}/db/custom.db'); con.row_factory = sqlite3.Row
done = []
for f in con.execute('SELECT id, code, levels FROM Formation'):
    num = f['code'].split('-')[1].replace('formation-', '')
    levels = json.loads(f['levels'])
    changed = False
    for n, lvl, old, new in RENAMES:
        if int(num) == n:
            for l in levels:
                if l['id'] == lvl and l['titre'] == old:
                    l['titre'] = new
                    changed = True
                    done.append((n, lvl, old, new))
    if changed:
        con.execute('UPDATE Formation SET levels=? WHERE id=?', (json.dumps(levels, ensure_ascii=False), f['id']))
con.commit()
print(f'Renommés : {len(done)}/5')
for n, lvl, old, new in done:
    print(f'  F{num if False else n}-{lvl}: « {old} » → « {new} »')
missing = [(n, l) for n, l, _, _ in RENAMES if (n, l) not in [(d[0], d[1]) for d in done]]
if missing:
    print(f'⚠️ NON TROUVÉS: {missing}')
    raise SystemExit(1)
