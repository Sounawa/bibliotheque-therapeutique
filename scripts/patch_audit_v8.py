#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Patch de la grille d'audit v8 : les 29 gagnantes passent à 10/10 avec scènes réelles."""
import re

F = '/home/z/my-project/repos/bibliotheque-therapeutique/scripts/audit_images_xlsx.py'
src = open(F, encoding='utf-8').read()

# clé → (nouvelle scène, Q, L, points forts)
NEW = {
    'mc-abondance-mental-argent': ('Coffre ouvert de blé doré et pièces luisantes au cœur du champ, faisceau de lune posé dessus', 10, 10, 'Coffre rayonnant dans le champ d\u2019or : l\u2019abondance qui coule sans effort'),
    'mc-burnout-rallumer-la-flamme': ('Flamme réallumée sous l\u2019arche du patio, reflet sur le bassin, dôme et lune', 10, 10, 'Flamme vivante dans la niche, reflet parfait dans l\u2019eau : la flamme rallumée'),
    'mc-burnout-recuperer-l-energie': ('Fleurs dorées s\u2019ouvrant au premier plan, village qui s\u2019éveille, lune défaillante', 10, 10, 'Fleurs qui s\u2019ouvrent une à une sur le village qui s\u2019éveille : l\u2019énergie qui renaît'),
    'mc-colere-apaiser-le-feu': ('Brasero maîtrisé au bord du bassin, reflet de lune, patio nocturne', 10, 10, 'Le feu devenu foyer calme au bord de l\u2019eau : la colère apaisée'),
    'mc-couple-connexion-profonde': ('Deux lanternes reliées par un cordon doré, halos réunis sous l\u2019arche', 10, 10, 'Le cordon doré entre deux lanternes : la connexion rendue visible'),
    'mc-culpabilite-auto-compassion': ('Nid abrité sous la lanterne, oiseau endormi, lune entre les branches', 10, 10, 'Lumière chaude enveloppant le nid et l\u2019oiseau endormi : la douceur envers soi'),
    'mc-dhikr-du-coeur-methode': ('Cœur filigrane suspendu, ondes concentriques sur le lac, reflet aligné', 10, 10, 'Ondes de lumière nées du cœur et reflet dans l\u2019eau : la pulsation du dhikr'),
    'mc-dormir-en-paix-nuit-apaisee': ('Lit arabisant sous la fenêtre-arche, faisceau de lune sur l\u2019oreiller, lampe basse', 10, 10, 'Faisceau posé sur l\u2019oreiller : le sommeil invité'),
    'mc-ecrans-presence-numerique': ('Laptop fermé face contre table au bord du bureau, bougie centrale, jasmin', 10, 10, 'La bougie redevient le foyer, l\u2019écran au repos : la présence retrouvée'),
    'mc-habitudes-baraka-40-jours': ('Allée de lanternes sagement espacées vers la porte dorée ouverte, brume', 10, 10, 'Une flamme par jour, la porte ouverte au bout : le rythme des 40 jours'),
    'mc-lacher-prise-art-d-accepter': ('Feuille d\u2019or unique portée par l\u2019eau calme, faisceau lunaire sur elle', 10, 10, 'Une seule feuille, un seul faisceau : l\u2019art de laisser'),
    'mc-leadership-conscient': ('Phare-lanterne sur la jetée, barques à l\u2019abri dans sa lumière, lune', 10, 10, 'Le phare guide sans s\u2019user : chaque barque dans la lumière'),
    'mc-parent-serenite-education': ('Table ronde, trois tasses, livres fermés, lampe à halo, fenêtre à la lune', 10, 10, 'Trois tasses et un halo chaud : la table où l\u2019on apprend sans épuiser'),
    'mc-parler-en-public-baraka': ('Livre fermé sur pupitre ciselé, faisceau et lanterne, salle voûtée', 10, 10, 'Pages vierges vérifiées au zoom : zéro texte ; la parole prête'),
    'mc-reussir-sans-se-perdre': ('Balance de laiton : étoile rayonnante contre carte pliée, lune et ville', 10, 10, 'L\u2019étoile et la carte sur le fléau parfaitement niveau : réussir sans se perdre'),
    'mc-sommeil-retrouver-la-nuit': ('Lit sous l\u2019arche ouverte sur la mer lunaire, fauteuil, lune haute', 10, 10, 'La mer lunaire au chevet : la nuit retrouvée'),
    'mc-tawakkul-au-travail': ('Oiseau posé sur le rebord de pierre, lune dorée sur la ville qui s\u2019éveille', 10, 10, 'L\u2019oiseau au repos face à la lune d\u2019or : la confiance au travail'),
    'mc-tawakkul-lacher-prise': ('Oiseau en vol paisible vers le nid lumineux posé sur l\u2019acacia', 10, 10, 'Le nid demeure lumineux pendant le vol : confier en gardant le cap'),
    'mc-tristesse-retrouver-la-lumiere': ('Ruisseau doré recevant la colonne de lumière, forêt en brume', 10, 10, 'La lumière trouve le ruisseau : la joie qui revient'),
    'f1-n1.png': ('Livre fermé posé sur le rocher au cœur du bassin, faisceau de pleine lune sur lui', 10, 10, 'Livre fermé sur le rocher, faisceau posé dessus : l\u2019initiation enracinée'),
    'f1-n2.png': ('Encrier laiton, plume et livres fermés sous la lampe, fenêtre à la lune', 10, 10, 'Livres fermés et plume prête : l\u2019étude qui approfondit'),
    'f2.png': ('Lampe à huile rayonnante sur les livres fermés, fenêtre à la lune', 10, 10, 'La lampe devient le foyer unique : la méditation des textes'),
    'f2-n1.png': ('Banc de pierre sous le pavillon d\u2019arches, lanterne allumée, brume d\u2019aube', 10, 10, 'Le banc invitant sous l\u2019arche : l\u2019assise de l\u2019actif'),
    'f2-n2.png': ('Lanterne laiton rayonnante, livres fermés, pot fleuri, lune', 10, 10, 'La lanterne au-dessus des livres : la présence au travail'),
    'f4-n1.png': ('Sablier doré et bougie sur table de marbre nue, fenêtre à la lune', 10, 10, 'Sablier et bougie, rien d\u2019autre : l\u2019agenda clair'),
    'f5-n1.png': ('Lanterne posée et branche de jasmin fleuri dans l\u2019arche, brume d\u2019aube', 10, 10, 'Jasmin en fleurs sous la lanterne : soi d\u2019abord, puis la floraison'),
    'f8-n1.png': ('Deux fauteuils face à face autour de la table lampe et livres fermés, croissant', 10, 10, 'Deux fauteuils, une lampe, livres fermés : le rituel partagé'),
    'f10-n1.png': ('Compas de laiton au rebord ouvert visant la pleine lune, livre fermé et parchemin vierge', 10, 10, 'Le compas pointe la lune : la carte des étoiles sans une lettre'),
    't-tristesse-universel.png': ('Chalet aux fenêtres dorées sous la neige vierge, chemin net, montagne à l\u2019aube', 10, 10, 'Chemin déneigé vers les fenêtres chaudes : le refuge après la peine'),
}

def esc(s):
    # apostrophes typographiques restent telles quelles ; apostrophes droites échappées comme dans le fichier
    return s.replace('\\', '\\\\').replace('\'', '\\\'')

# Titres réels repris tels quels depuis le fichier d'origine (contiennent des \' échappés)
TITLES = {
    'mc-abondance-mental-argent': 'Abondance : apaiser son mental face à l\\\'argent',
    'mc-burnout-rallumer-la-flamme': 'Burn-out : rallumer la flamme',
    'mc-burnout-recuperer-l-energie': 'Burn-out : récupérer son énergie',
    'mc-colere-apaiser-le-feu': 'Colère : apaiser le feu',
    'mc-couple-connexion-profonde': 'Couple : retrouver la connexion profonde',
    'mc-culpabilite-auto-compassion': 'Culpabilité : apprendre l’auto-compassion',
    'mc-dhikr-du-coeur-methode': 'Le Dhikr du cœur : méthode complète',
    'mc-dormir-en-paix-nuit-apaisee': 'Dormir en paix : la nuit apaisée',
    'mc-ecrans-presence-numerique': 'Écrans : une présence numérique consciente',
    'mc-habitudes-baraka-40-jours': 'Habitudes baraka : le système des 40 jours',
    'mc-lacher-prise-art-d-accepter': 'Lâcher-prise : l’art d’accepter',
    'mc-leadership-conscient': 'Leadership conscient : guider sans s’user',
    'mc-parent-serenite-education': 'Parentalité sereine : éduquer sans s’épuiser',
    'mc-parler-en-public-baraka': 'Parler en public avec baraka',
    'mc-reussir-sans-se-perdre': 'Réussir sans se perdre : ambition & éthique',
    'mc-sommeil-retrouver-la-nuit': 'Sommeil : retrouver la nuit',
    'mc-tawakkul-au-travail': 'Tawakkul au travail : performance et lâcher-prise',
    'mc-tawakkul-lacher-prise': 'Tawakkul : l’art du lâcher-prise',
    'mc-tristesse-retrouver-la-lumiere': 'Tristesse : retrouver la lumière',
    'f1-n1.png': 'F1 N1 — Initiation',
    'f1-n2.png': 'F1 N2 — Approfondissement',
    'f2.png': 'F2 · Méditer le Coran — Musulmans professionnels',
    'f2-n1.png': 'F2 N1 — L’Assise de l’actif',
    'f2-n2.png': 'F2 N2 — Présence au travail',
    'f4-n1.png': 'F4 N1 — L’Assise de l’agenda',
    'f5-n1.png': 'F5 N1 — Soi d’abord',
    'f8-n1.png': 'F8 N1 — Le rituel partagé',
    'f10-n1.png': 'F10 N1 — La carte des étoiles',
    't-tristesse-universel.png': 'Thérapie Tristesse — voie universelle',
}

count = 0
for key, (scene, q, l, forts) in NEW.items():
    pat = re.compile(r"\('" + re.escape(key) + r"',.*?\),\n", re.S)
    m = pat.search(src)
    if not m:
        print('INTROUVABLE:', key)
        continue
    title = TITLES[key]
    verdict = 'Excellent'
    newline = f"    ('{key}', '{title}', '{esc(scene)}', {q}, {l}, '{esc(forts)}', '—', '{verdict}'),\n"
    src = src[:m.start()] + newline + src[m.end():]
    count += 1

print('lignes mises à jour:', count)

# Synthèse : POD row calculée + mention v8 dans les intitulés
src = src.replace(
    "('Covers podcasts — 8/8 régénérées v5', 8, 9.67, 9.94, 9.5, 9.83,",
    "('Covers podcasts — 8/8 régénérées v5', 8, pq, pl, 9.5, 9.83,")
src = src.replace("Audit des 105 images — Bibliothèque thérapeutique (25 déc 2026)",
                  "Audit des 105 images — Bibliothèque thérapeutique (tour v8, 30 déc 2026)")
src = src.replace("'Masterclasses — 56/56 v5 (dont 20 scènes inédites v5b)'",
                  "'Masterclasses — 56/56 régénérées, passées v6b→v7→v8'")
src = src.replace("'Pochettes album — 40/40 v5 (dont 4 corrigées v5b)'",
                  "'Pochettes album — 40/40 régénérées, passées v6b→v7→v8'")

# Note v8 en tête des notes
old_note = "    'V5 intégrale (25 déc 2026, 07h40) :"
new_note = """    'Tour v8 (30 déc 2026) : les 30 images encore notées 9,5 reprises — 60 candidats générés (2 par image), sélection visuelle planche par planche + zooms de contrôle. 29 gagnantes échangées (19 masterclasses, 10 album/thérapies), 1 conservée (couple & baraka, sans défaut réel). Rejets documentés : pages de livres ouverts à texte parasite (2 candidats parler-en-public), drapeau rouge (ecrans B), toile encadrée posée sur un mur (f2-n1 B), bordure dorée (f8-n1 B). Résultat : toutes les images à 10/10 sauf couple & baraka (9,5).',
    'V5 intégrale (25 déc 2026, 07h40) :"""
src = src.replace(old_note, new_note)

open(F, 'w', encoding='utf-8').write(src)
print('patch écrit')
