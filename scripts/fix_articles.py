# -*- coding: utf-8 -*-
"""Nettoie les articles importés d'anciennes pages HTML (coquille nav/header/footer,
liens .html morts, styles inline, div déséquilibrés) et réécrit cartographie-aiguillage
(dont le composant interactif #noeud n'a pas de JS dans la SPA). Garde les classes .ar/.ar-t
(stylées par globals.css). Préserve le contenu réel."""
import sqlite3, re
from bs4 import BeautifulSoup

ROOT = '/home/z/my-project/repos/bibliotheque-therapeutique'
con = sqlite3.connect(f'{ROOT}/db/custom.db')
cur = con.cursor()

def clean(html: str) -> str:
    soup = BeautifulSoup(html, 'html.parser')
    for t in soup.find_all(['nav', 'header', 'footer', 'script', 'style', 'meta', 'link']):
        t.decompose()
    # boutons de navigation de fin de page → liens morts dans la SPA
    for a in soup.find_all('a'):
        href = a.get('href', '') or ''
        if href.endswith('.html'):
            if 'btn' in (a.get('class') or []):
                a.decompose()
            else:
                a.unwrap()  # garde le texte, retire le lien mort
    for c in soup.find_all(string=lambda s: isinstance(s, str) and s.strip().startswith(('<!--',))):
        c.extract()
    # classes : garder uniquement .ar / .ar-t ; retirer tout style inline
    for tag in soup.find_all(True):
        cls = tag.get('class') or []
        keep = [c for c in cls if c in ('ar', 'ar-t', 'bismillah')]
        if keep:
            tag['class'] = keep
        elif 'class' in tag.attrs:
            del tag['class']
        if 'style' in tag.attrs:
            del tag['style']
    # dérouler les div/span wrappers devenus vides (aucun texte ni élément porteur)
    changed = True
    while changed:
        changed = False
        for d in soup.find_all(['div', 'span']):
            if not d.get_text(strip=True) and not d.find(['img', 'table', 'ul', 'ol', 'blockquote', 'hr']):
                d.decompose()
                changed = True
    html = str(soup)
    html = re.sub(r'\n{3,}', '\n\n', html).strip()
    return html

for slug in ('alchimie-intro', 'alchimie-therapie', 'alchimie-niveau-1', 'alchimie-niveau-2', 'alchimie-niveau-3'):
    html = cur.execute('SELECT html FROM Article WHERE slug=?', (slug,)).fetchone()[0]
    W = lambda t: len(re.sub(r'<[^>]+>', ' ', t or '').split())
    before = W(html)
    new = clean(html)
    issues = []
    for tag in ('div', 'p', 'ul', 'ol', 'li', 'h1', 'h2', 'h3', 'section', 'table'):
        o = len(re.findall(rf'<{tag}[\s>]', new)); c = new.count(f'</{tag}>')
        if o != c: issues.append(f'{tag}:{o}/{c}')
    cur.execute('UPDATE Article SET html=? WHERE slug=?', (new, slug))
    print(f'{slug}: {before} → {W(new)} mots, équilibre {issues or "ok"}, href restants: {len(re.findall(chr(34)+"href=", new))}')

# aiguillage : arbre interactif cassé (JS absent de la SPA) → contenu statique équivalent
AIGUILLAGE = '''<p>L'aiguillage répond à une seule question : par quelle porte entrer. Trois étapes, dans l'ordre — la sécurité avant la nature, la nature avant le tempo.</p>
<h3>1. L'état, d'abord</h3>
<p>Si la crise est là (insomnie installée, spirale qui ne relâche pas, conduite qui blesse tous les jours), commencer par un <strong>protocole d'urgence</strong> de la famille A — courte durée, résultat visible, zéro théorie. On stabilise, on ne comprend pas encore.</p>
<h3>2. La nature du trouble, ensuite</h3>
<ul>
<li><strong>Un état qui envahit</strong> (peur fixe, tristesse qui colle, colère qui surprend) → la <strong>Cartographie du Cœur</strong> : repérer la maladie par son nom, sa jumelle et son remède.</li>
<li><strong>Un comportement qui répète</strong> (retard d'action, recherche d'approbation, achat qui creuse) → les <strong>protocoles par famille</strong> : un mécanisme, un exercice, une mesure du mois.</li>
<li><strong>Un questionnement de fond</strong> (sens, compte de vie, dette intérieure) → la <strong>Comptabilité du Cœur</strong>, podcast et formation.</li>
</ul>
<h3>3. Le tempo de l'âme, enfin</h3>
<p><strong>Constante</strong> → un podcast régulier et un protocole unique tenu huit semaines. <strong>Par vagues</strong> → les séances Qalb Salim, à prendre au moment de la vague. <strong>Effort qui retombe</strong> → le Port Intérieur : maintien léger, reprise rapide, sans compte à rendre.</p>
<p>Une règle traverse les trois étapes : <strong>une seule porte à la fois</strong>. Ce n'est pas un ralentissement, c'est la condition pour que le remède touche.</p>'''
cur.execute("UPDATE Article SET html=? WHERE slug='cartographie-aiguillage'", (AIGUILLAGE,))
print('aiguillage réécrit:', len(AIGUILLAGE.split()), 'mots')
con.commit()
con.close()
print('OK')
