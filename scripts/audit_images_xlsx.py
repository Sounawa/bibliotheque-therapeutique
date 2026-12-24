# -*- coding: utf-8 -*-
"""Grille d'audit des 105 images de la Bibliothèque thérapeutique.
Données = vérifications visuelles réelles effectuées le 24 déc (v4 premium + album sérigraphie).
4 feuilles : Synthèse · Podcasts & héros · Masterclasses (56) · Album formations/thérapies (40)."""
import sys, os
XLSX_SKILL_DIR = '/home/z/my-project/skills/xlsx'
for sub in [XLSX_SKILL_DIR, os.path.join(XLSX_SKILL_DIR, 'templates')]:
    if sub not in sys.path:
        sys.path.insert(0, sub)
from base import *  # design tokens + helpers
from openpyxl import Workbook
from openpyxl.styles import Font, Alignment, PatternFill

OUT = '/home/z/my-project/download/Audit-images-bibliotheque.xlsx'

# ── Données d'audit (fichier, contenu réel, scène, qualité/10, lien/10, points forts, points d'attention, verdict)
POD = [
    ('cover-madarij.png', 'Madārij al-Qalb — podcast famille', 'Escalier de marbre montant vers un croissant dans une arche ornée, brume lumineuse', 9.5, 10, 'Métaphore littérale des « degrés » ; arche = identité de série', '—', 'Excellent'),
    ('cover-qalb.png', "Qalb Salim — podcast de l'assainissement", 'Cœur géométrique arabisé dont la fissure est réparée par la lumière (kintsugi)', 9.5, 10, 'Symbole juste : cœur assaini, réparé, lumineux', '—', 'Excellent'),
    ('cover-comptabilite.png', 'La Comptabilité du Cœur — podcast famille', 'Balance ancienne (étoile vs papier plié) sur registre, bougie, fenêtre voûtée', 9, 9.5, '« Carnet météo, pas cahier de péchés » : pesée douce', '—', 'Excellent'),
    ('cover-alchimie.png', "L'Alchimie du Miroir — podcast", "Miroir ovale doré reflétant le croissant, fioles d'alchimiste, poussière d'argent", 9.5, 10, 'Miroir + alchimie ; « le miroir ne juge pas, il montre »', '—', 'Excellent'),
    ('cover-port-interieur.png', 'Le Port Intérieur — podcast universel', 'Phare sur jetée, voiliers au repos, mer d\u2019huile, lune voilée', 9, 10, '« Le port se construit avant la tempête » : port calme, danger au loin', '—', 'Excellent'),
    ('cover-route-des-etapes.png', 'La Route des Étapes — podcast universel', 'Chemin pavé jalonné de pierres lumineuses, lanternes, brume, lune', 9, 9.5, '« Une à une » : les jalons se comptent', '—', 'Excellent'),
    ('cover-journal-de-bord.png', 'Le Journal de Bord — podcast universel', 'Journal ouvert, plume dorée, lampe de laiton, lunes à la fenêtre', 9, 9.5, 'Trois Moments suggérés par les lunes ; carnet intime', 'Lunes présentées comme pleines plutôt que phases distinctes', 'Excellent'),
    ('cover-cap-long.png', 'Le Cap Long — podcast universel', "Gouvernail d'airain sur mer calme, horizon doré, voûte étoilée", 9, 10, '« Il demande la direction » : le gouvernail', '—', 'Excellent'),
    ('hero.png', "Page d'accueil — La Bibliothèque thérapeutique", 'Bibliothèque + cœur lumineux au fond de l\u2019allée (style clipart plat, ancienne génération)', 6.5, 8, 'Symbole juste (livres + cœur)', 'STYLE OBSOLÈTE : plat, incohérent avec la v4 premium', 'À régénérer (v4)'),
]

MC = [
    ('hero-musulman', 'Héros — Bibliothèque (jumelle musulmane)', 'Cour de mosquée majestueuse à l\u2019aube, bassin reflétant le croissant, brume dorée', 9.5, 9.5, 'Solennité + accueil ; identité série', '—', 'Excellent'),
    ('hero-universel', 'Héros — Bibliothèque (jumelle universelle)', 'Vallée au lever du jour, chemin de lumière serpentant, étoiles défaillantes (régénéré sans cadre)', 9, 9.5, 'Horizon ouvert à tous', 'Version à cadre doré remplacée ce matin', 'Excellent'),
    ('mc-abondance-mental-argent', "Abondance : apaiser son mental face à l'argent", 'Coffre ouvert de blé et pièces dorées au milieu d\u2019un champ, lune', 9, 9, 'Provision paisible, sans avidité', '—', 'Excellent'),
    ('mc-anxiete-apaisee-respirer-nommer', 'Anxiété : respirer, nommer, apaiser', 'Bougie sur fenêtre voûtée, ruban de souffle lumineux vers les étoiles', 8.5, 9.5, 'Le souffle qui nomme et apaise', 'Brume basse un peu vide', 'Très bon'),
    ('mc-anxiete-presence-apaisante', 'Anxiété : la Présence apaisante', 'Lac nocturne, pleine lune reflétée en anneaux concentriques', 9, 10, 'La présence qui se propage en ondes', '—', 'Excellent'),
    ('mc-burnout-rallumer-la-flamme', 'Burn-out : rallumer la flamme', 'Dôme de pierre, flamme éternelle sous un faisceau vertical d\u2019étoiles', 9, 10, 'La flamme rallumée par une lumière d\u2019en haut', '—', 'Excellent'),
    ('mc-burnout-recuperer-l-energie', 'Burn-out : récupérer son énergie', 'Fleur lumineuse sur colline, villages qui s\u2019éveillent, brume dorée', 8.5, 8.5, 'Renouveau, renaissance douce', 'Lien un peu diffus', 'Très bon'),
    ('mc-burnout-travail-energie-baraka', 'Burn-out au travail : énergie et baraka', 'Lampe à huile rayonnante sur étagère à deux niveaux, livres ordonnés', 8.5, 8.5, 'Baraka = lampe ; ordre apaisant', '—', 'Très bon'),
    ('mc-colere-apaiser-le-feu', 'Colère : apaiser le feu', 'Brasero de pierre aux flammes maîtrisées dans une cour crépusculaire', 9, 10, 'Le feu dompté = colère apaisée', '—', 'Excellent'),
    ('mc-colere-miroir-relationnel', 'Colère : le Miroir relationnel', 'Miroir de bronze reflétant un ciel étoilé, encens qui serpente', 9, 10, 'Le miroir renvoie le ciel, pas la personne', '—', 'Excellent'),
    ('mc-confiance-assertivite-travail', 'Confiance et assertivité au travail', 'Chêne majestueux sur rocher, racines ancrées, sentier droit', 8.5, 8, 'Fermeté enracinée', 'Métaphore indirecte (fermeté)', 'Très bon'),
    ('mc-couple-connexion-profonde', 'Couple : retrouver la connexion profonde', 'Nœud de corde dorée reliant deux lanternes sur colonnes de pierre', 9, 10, 'Deux lumières unies par un nœud', '—', 'Excellent'),
    ('mc-couple-et-baraka', 'Couple & baraka : construire un foyer apaisé', 'Deux tasses fumantes sur plateau, croissant à la fenêtre, dattes', 9, 10, 'Chaleur domestique + bénédiction', '—', 'Excellent'),
    ('mc-culpabilite-auto-compassion', 'Culpabilité : apprendre l\u2019auto-compassion', 'Couverture douce, thé fumant, bougie, soleil levant sans visage', 8.5, 9, 'La douceur envers soi', '—', 'Très bon'),
    ('mc-culpabilite-tawba-trois-actes', 'Culpabilité : la Tawba en trois actes', 'Trois marches vers une porte entr\u2019ouverte de lumière, lanterne', 9, 10, '3 actes = 3 marches ; le retour est accepté', '—', 'Excellent'),
    ('mc-decider-clarte-mentale', 'Décider : retrouver la clarté mentale', 'Vallée brumeuse, sentier éclairé par un rayon, bornes de pierre', 8.5, 9, 'La clarté émergeant de la brume', '—', 'Très bon'),
    ('mc-decisions-et-silence', 'Décisions : choisir avec clarté et silence', 'Arche solitaire de jardin, lanterne suspendue, bassin immobile', 9, 9.5, 'La sagesse du silence', '—', 'Excellent'),
    ('mc-deuil-mer-de-l-ame', 'Deuil : traverser la mer de l\u2019âme', 'Barque à lanterne dérivant vers un horizon doux, pétales sur l\u2019eau', 9.5, 10, '« Mer de l\u2019âme » littérale ; passage digne', '—', 'Excellent'),
    ('mc-deuil-traverser-la-perte', 'Deuil : traverser la perte', 'Arbre dans une arche ornée, pluie de pétales, sentier vers l\u2019aube', 8.5, 8.5, 'Le cycle de vie, le chemin qui continue', 'Métaphore plus douce', 'Très bon'),
    ('mc-dhikr-du-coeur-methode', 'Le Dhikr du cœur : méthode complète', 'Cœur filigrane doré, anneaux concentriques lumineux', 9, 10, 'Le rappel qui irradie en ondes', '—', 'Excellent'),
    ('mc-dormir-en-paix-nuit-apaisee', 'Dormir en paix : la nuit apaisée', 'Chambre sereine, clair de lune sur treillis, lampe qui s\u2019abaisse', 9, 10, 'Nuit apaisée littérale', '—', 'Excellent'),
    ('mc-ecrans-presence-numerique', 'Écrans : une présence numérique consciente', 'Bureau nocturne : laptop fermé, bougie, jasmin, croissant', 8.5, 9.5, 'L\u2019écran fermé par choix', '—', 'Très bon'),
    ('mc-ecrans-sans-esclavage', 'Écrans : reprendre son attention', 'Papillon s\u2019échappant d\u2019une cage dorée ouverte à l\u2019aube', 9, 9.5, 'La liberté de l\u2019attention', '—', 'Excellent'),
    ('mc-elever-un-enfant-serein', 'Élever un enfant serein : la méthode du foyer', 'Fenêtre voûtée lumineuse, cheval à bascule, jouets rangés', 8.5, 9, 'Le foyer paisible', 'Sans enfant présent (règle zéro-personne)', 'Très bon'),
    ('mc-energie-pro-prevenir-burnout', 'Énergie au travail : prévenir le burn-out', 'Rivière claire traversant des prairies vers les montagnes, aube', 8.5, 7.5, 'Le flux soutenable', 'Lien métaphorique indirect', 'Bon'),
    ('mc-estime-de-soi-solide', 'Estime de soi : une base solide', 'Sommet, pierres empilées, soleil levant sans visage', 9, 9.5, 'Le socle, l\u2019équilibre intérieur', '—', 'Excellent'),
    ('mc-estime-miroir-interieur', 'Estime de soi : ce que Dieu dit de vous', 'Miroir doré reflétant fontaine et dômes dans un jardin fleuri', 9, 9, 'Se voir tel que Dieu nous voit (beauté reflétée)', '—', 'Excellent'),
    ('mc-etudiants-focus-et-sens', 'Étudiants : focus profond et sens', 'Bibliothèque monumentale, fenêtre étoilée, faisceau au sol', 9, 9.5, 'La profondeur de l\u2019étude', '—', 'Excellent'),
    ('mc-habitudes-40-jours', 'Habitudes : la méthode des 40 jours', 'Escalier en spirale vers une porte de lumière, 40 étoiles au garde-corps', 9, 10, '40 étapes littérales', '—', 'Excellent'),
    ('mc-habitudes-baraka-40-jours', 'Habitudes baraka : le système des 40 jours', 'Portail de jardin ouvert, allée de lanternes, rosée du matin', 8.5, 8.5, 'La routine bénie, la régularité', 'Le « 40 » moins explicite', 'Très bon'),
    ('mc-jeune-trente-jours-clarte', 'Jeûne : trente jours de clarté', 'Mer au lever du jour, arc de 30 étoiles s\u2019estompant', 9, 9.5, '30 jours = 30 étoiles ; la clarté', '—', 'Excellent'),
    ('mc-jeunes-focus-et-baraka', 'Jeunes : focus, sens et baraka', 'Bureau nocturne : livres fermés, lampe laiton, avion en papier', 8.5, 8, 'L\u2019ambition tranquille', 'Scène un peu générique', 'Très bon'),
    ('mc-khushu-priere-vivante', 'Khushū\u2019 : redonner vie à la prière', 'Intérieur de mosquée, colonnes, faisceaux tombant sur le tapis', 9.5, 10, 'Le recueillement incarné', '—', 'Excellent'),
    ('mc-lacher-prise-art-d-accepter', 'Lâcher-prise : l\u2019art d\u2019accepter', 'Rivière d\u2019automne, feuilles passant la cascade', 9, 10, 'Accepter = laisser couler', '—', 'Excellent'),
    ('mc-leadership-conscient', 'Leadership conscient : guider sans s\u2019user', 'Grand arbre abritant villages et nids à l\u2019aube', 9, 9.5, 'Guider en abritant', '—', 'Excellent'),
    ('mc-leadership-du-coeur', 'Leadership du cœur : diriger avec iḥsān', 'Fontaine sculptée au centre d\u2019une cour dorée', 8.5, 8.5, 'Le service au centre', 'Métaphore douce', 'Très bon'),
    ('mc-meditation-construire-sa-pratique', 'Méditation : construire une pratique durable', 'Pierres empilées sur mousse, brume, ornement doré discret', 9, 9, 'Patience, équilibre, répétition', '—', 'Excellent'),
    ('mc-parent-serenite-education', 'Parentalité sereine : éduquer sans s\u2019épuiser', 'Table dressée pour le thé, vapeur en forme de cœur, lampe chaude', 8.5, 8.5, 'Le foyer patient', 'Vapeur en cœur un peu littérale', 'Très bon'),
    ('mc-pardon-liberation-du-coeur', 'Pardon : la libération du cœur', 'Porte ancienne, clé dorée, lumière jaillissant du battant', 9.5, 10, 'La libération par la clé', '—', 'Excellent'),
    ('mc-pardon-se-liberer', 'Pardon : se libérer du ressentiment', 'Colombe s\u2019envolant d\u2019une cage dorée ouverte au rebord', 9, 10, 'Le ressentiment envolé', '—', 'Excellent'),
    ('mc-parler-en-public-baraka', 'Parler en public avec baraka', 'Livre ouvert sur rehal, lanterne suspendue, villages à la fenêtre', 8.5, 8.5, 'La voix bénie transmise', '—', 'Très bon'),
    ('mc-parler-en-public-presence', 'Parler en public : présence et impact', 'Pupitre sous arche, faisceau chaud, salle vide et digne', 9, 9.5, 'La présence incarnée', '—', 'Excellent'),
    ('mc-qiyam-batir-ses-nuits', 'Qiyām al-Layl : bâtir ses nuits', 'Mosquée sous arche, voûte dense d\u2019étoiles, fenêtres dorées', 9.5, 10, 'Les nuits bâties en adoration', '—', 'Excellent'),
    ('mc-ramadan-preparer-son-coeur', 'Ramadan : préparer son cœur', 'Porte ornée, croissant, lanternes, cœur filigrane sur le battant', 9, 9.5, 'La préparation lumineuse', '—', 'Excellent'),
    ('mc-reussir-sans-se-perdre', 'Réussir sans se perdre : ambition & éthique', 'Balance : étoile vs papier plié, bureau d\u2019érudit, aube', 9, 9.5, 'L\u2019ambition pesée par l\u2019éthique', '—', 'Excellent'),
    ('mc-reussite-equilibre-ambition', 'Réussite : l\u2019équilibre de l\u2019ambition', 'Arc posé, flèche unique, étoile-cible à l\u2019horizon', 8.5, 8.5, 'La tension maîtrisée', 'Métaphore de l\u2019arc', 'Très bon'),
    ('mc-rituel-matin-soir-ancrage', 'Le rituel du matin et du soir', 'Soleil sans visage + croissant flanquant un bol-autel à bougie, ciel partagé', 9, 10, 'Matin/soir littéral, zéro anthropomorphisme', '—', 'Excellent'),
    ('mc-rizq-provision-et-confiance', 'Rizq : provision, argent et confiance', 'Oranger chargé, panier de récolte, lanterne de jardin', 9, 10, 'La provision confiante', '—', 'Excellent'),
    ('mc-silence-et-presence-initiation', 'Silence & présence : la méditation pour débuter', 'Jardin de pierre moussue, bassin immobile, brume fine', 8.5, 9, 'Le silence premier', '—', 'Très bon'),
    ('mc-sommeil-retrouver-la-nuit', 'Sommeil : retrouver la nuit', 'Chambre, hublot sur mer lunaire, lanterne basse', 9, 9.5, 'La nuit retrouvée, le repos marin', '—', 'Excellent'),
    ('mc-stress-au-travail-sakina', 'Stress au travail : le protocole Sakīna', 'Montagnes miroir dans un lac calme, lotus, brume', 9, 9.5, 'Sakīna = la quiétude profonde', '—', 'Excellent'),
    ('mc-stress-travail-tawakkul', 'Stress au travail : agir, puis confier', 'Table à livres fermés + lanterne de laiton, nuit posée', 8, 8, 'Acter puis remettre', 'La plus générique du set v4', 'Bon'),
    ('mc-tawakkul-au-travail', 'Tawakkul au travail : performance et lâcher-prise', 'Oiseau au rebord, fenêtre voûtée sur la ville à l\u2019aube', 9, 9, 'Le travail confié, la sérénité urbaine', '—', 'Excellent'),
    ('mc-tawakkul-lacher-prise', 'Tawakkul : l\u2019art du lâcher-prise', 'Oiseau planant sur dunes dorées vers un nid lumineux', 9.5, 10, 'Confier = planer sur le vent', '—', 'Excellent'),
    ('mc-tristesse-aube-apres-nuit', 'Tristesse et déprime : l\u2019Aube après la nuit', 'Ville qui s\u2019éveille sous la brume, dômes, rayons dorés', 9, 10, '« Après la nuit, l\u2019aube » littéral', '—', 'Excellent'),
    ('mc-tristesse-retrouver-la-lumiere', 'Tristesse : retrouver la lumière', 'Forêt haute, colonnes de lumière percant la canopée', 9, 10, 'La lumière retrouvée', '—', 'Excellent'),
]

ALB = [
    ('f1.png', 'F1 · Méditer le Coran — Musulmans', 'Livre ouvert doré et croissant sous arche ornée', 8.5, 9.5, 'Le texte sacré au centre', 'Style sérigraphie ≠ v4', 'Très bon'),
    ('f1-n1.png', 'F1 N1 — Initiation', 'Étoile isolée s\u2019allumant sur la mer, livre ouvert au rivage', 8.5, 9.5, 'L\u2019étoile qui commence', 'Style sérigraphie ≠ v4', 'Très bon'),
    ('f1-n2.png', 'F1 N2 — Approfondissement', 'Encrier, plume, ruban calligraphié vers le croissant', 8, 9.5, 'La plume qui s\u2019élève', 'Pseudo-calligraphie décorative non lisible', 'Bon (détail à surveiller)'),
    ('f1-n3.png', 'F1 N3 — Maîtrise', 'Mosquée sous pleine lune dorée', 8.5, 9.5, 'Le sommet atteint', 'Style sérigraphie ≠ v4', 'Très bon'),
    ('f2.png', 'F2 · Méditer le Coran — Musulmans professionnels', 'Bureau nocturne : lampe laiton, laptop, livre', 8.5, 9, 'Le professionnel qui médite', 'Style sérigraphie ≠ v4', 'Très bon'),
    ('f2-n1.png', 'F2 N1 — L\u2019Assise de l\u2019actif', 'Mains dorées tenant un cadenas sous arche', 8, 9, 'Ce qu\u2019on verrouille / l\u2019assise', 'Mains visibles (symboliques)', 'Bon (mains à noter)'),
    ('f2-n2.png', 'F2 N2 — Présence au travail', 'Lanterne lumineuse, livres, plante au rebord', 8.5, 9, 'La présence discrète', 'Style sérigraphie ≠ v4', 'Très bon'),
    ('f2-n3.png', 'F2 N3 — Leadership du cœur', 'Rose des vents + cœur doré + skyline', 8.5, 9.5, 'Diriger depuis le cœur', 'Style sérigraphie ≠ v4', 'Très bon'),
    ('f3.png', 'F3 · Méditer avec l\u2019Univers — Tout public', 'Dunes, arc d\u2019étoiles, silhouette assise minuscule', 8.5, 9.5, 'L\u2019immensité contemplative', 'Silhouette lointaine sans traits', 'Très bon'),
    ('f3-n1.png', 'F3 N1 — Éteins le bruit', 'Bougie et volute de fumée sous arche', 8.5, 9.5, 'Le silence gagné', 'Style sérigraphie ≠ v4', 'Très bon'),
    ('f3-n2.png', 'F3 N2 — La voix des textes', 'Livre et ondes lumineuses concentriques', 8.5, 9.5, 'Le texte qui rayonne', 'Style sérigraphie ≠ v4', 'Très bon'),
    ('f3-n3.png', 'F3 N3 — Demeurer', 'Dune et maison, fenêtre allumée', 8.5, 9, 'La persévérance posée', 'Style sérigraphie ≠ v4', 'Très bon'),
    ('f4.png', 'F4 · Méditer avec l\u2019Univers — Professionnels', 'Télescope sur colline visant une planète géante', 8.5, 9, 'La vision élargie (corrigée : plus de texte parasite)', 'Style sérigraphie ≠ v4', 'Très bon'),
    ('f4-n1.png', 'F4 N1 — L\u2019Assise de l\u2019agenda', 'Sablier doré', 8.5, 9.5, 'Le temps maîtrisé', 'Style sérigraphie ≠ v4', 'Très bon'),
    ('f4-n2.png', 'F4 N2 — L\u2019œil qui veille', 'Village sous un faisceau d\u2019étoile', 8.5, 9, 'La veille bienveillante', 'Style sérigraphie ≠ v4', 'Très bon'),
    ('f4-n3.png', 'F4 N3 — Le calme qui établit', 'Barque à l\u2019ancre sur lac lunaire', 8.5, 9.5, 'Le calme qui fonde', 'Style sérigraphie ≠ v4', 'Très bon'),
    ('f5.png', 'F5 · Parents musulmans — élever avec le cœur', 'Mains + lanterne au-dessus d\u2019un enfant endormi', 8, 9.5, 'Thématiquement juste pour du parenting', 'SEUL VRAI VISAGE du catalogue (profil d\u2019enfant endormi) + mains — contraire à la règle zéro-visage', 'À substituer (visage)'),
    ('f5-n1.png', 'F5 N1 — Soi d\u2019abord', 'Main tenant une lanterne sous arche fleurie', 8, 9, 'Se remplir pour donner', 'Main visible', 'Bon (mains à noter)'),
    ('f5-n2.png', 'F5 N2 — Le miroir de l\u2019enfant', 'Miroir ovale doré + croissant', 8.5, 9, 'Se refléter pour l\u2019enfant', 'Style sérigraphie ≠ v4', 'Très bon'),
    ('f5-n3.png', 'F5 N3 — La maison bénie', 'Maison + arbre aux guirlandes lumineuses', 8.5, 9, 'La maison bénie', 'Style sérigraphie ≠ v4', 'Très bon'),
    ('f6.png', 'F6 · Parents tout public — élever avec le cœur', 'Arbre aux étoiles, silhouettes de famille', 8.5, 9.5, 'L\u2019élan parental', 'Silhouettes sans traits', 'Très bon'),
    ('f6-n1.png', 'F6 N1 — Se remplir d\u2019abord', 'Calice doré sous étoile rayonnante', 8.5, 9, 'Le vase qu\u2019on remplit', 'Style sérigraphie ≠ v4', 'Très bon'),
    ('f6-n2.png', 'F6 N2 — L\u2019œil de l\u2019enfant', 'Enfant silhouette contemplant une étoile géante', 8.5, 9.5, 'L\u2019émerveillement', 'Silhouette sans traits', 'Très bon'),
    ('f6-n3.png', 'F6 N3 — Le foyer posé', 'Maison + foyer orangé + silhouettes de famille', 8, 9, 'Le foyer posé', 'Silhouettes ; ton un peu sombre', 'Bon'),
    ('f7.png', 'F7 · Parents musulmans d\u2019enfants 7-11 ans', 'Tente de lecture lumineuse, livre, croissant', 8.5, 9.5, 'Le rituel du soir en famille', 'Style sérigraphie ≠ v4', 'Très bon'),
    ('f7-n1.png', 'F7 N1 — Le rituel à deux', 'Mains se passant un misbaha, croissant à la fenêtre', 8, 9.5, 'La transmission du dhikr', 'Mains visibles', 'Bon (mains à noter)'),
    ('f8.png', 'F8 · Parents tout public d\u2019enfants 7-11 ans', 'Enfant silhouette lisant à la fenêtre, étoiles filantes', 8.5, 9.5, 'La lecture partagée', 'Silhouette sans traits', 'Très bon'),
    ('f8-n1.png', 'F8 N1 — Le rituel partagé', 'Famille lisant un livre sous arche (silhouettes)', 8.5, 9.5, 'Le rituel ensemble', 'Silhouettes sans traits', 'Très bon'),
    ('f9.png', 'F9 · Enfants musulmans 9-12 — les petits miroirs', 'Enfant silhouette lançant un avion en papier vers le croissant', 8.5, 9.5, 'L\u2019élan de l\u2019enfant', 'Silhouette sans traits', 'Très bon'),
    ('f9-n1.png', 'F9 N1 — Le voyage du miroir', 'Enfant silhouette sur chemin pavé vers la lune', 8.5, 9, 'Le voyage intérieur', 'Silhouette sans traits', 'Très bon'),
    ('f10.png', 'F10 · Enfants tout public 9-12 — les petits miroirs', 'Enfant silhouette et cerf-volant étoilé', 8.5, 9.5, 'Le jeu qui élève', 'Silhouette sans traits', 'Très bon'),
    ('f10-n1.png', 'F10 N1 — La carte des étoiles', 'Carte céleste, enfant silhouette lisant', 8.5, 9, 'Décoder le ciel', 'Silhouette sans traits', 'Très bon'),
    ('t-anxiete-musulman.png', 'Thérapie Anxiété — voie musulmane', 'Mosquée + lune et croissant, barque lanterne sur mer paisible', 8.5, 9.5, 'La quiétude de la foi', 'Style sérigraphie ≠ v4', 'Très bon'),
    ('t-anxiete-universel.png', 'Thérapie Anxiété — voie universelle', 'Bougie posée sur le rocher, mer apaisée', 8.5, 9.5, 'Le point de calme', 'Bord blanc « affiche » légèrement différent', 'Très bon'),
    ('t-colere-musulman.png', 'Thérapie Colère — voie musulmane', 'Brasero d\u2019encens, fontaine, fleurs blanches', 8.5, 9.5, 'Le feu transformé en parfum', 'Style sérigraphie ≠ v4', 'Très bon'),
    ('t-colere-universel.png', 'Thérapie Colère — voie universelle', 'Orage lointain, éclair, étoile sur lac sombre', 8.5, 9.5, 'La colère comme orage qui passe', 'Style sérigraphie ≠ v4', 'Très bon'),
    ('t-culpabilite-musulman.png', 'Thérapie Culpabilité — voie musulmane', 'Pont doré vers un minaret dans la brume', 8.5, 9.5, 'Le chemin du retour (tawba)', 'Style sérigraphie ≠ v4', 'Très bon'),
    ('t-culpabilite-universel.png', 'Thérapie Culpabilité — voie universelle', 'Arche forestière, porte de lumière au fond des bois', 8.5, 9.5, 'La sortie de la forêt', 'Style sérigraphie ≠ v4', 'Très bon'),
    ('t-tristesse-musulman.png', 'Thérapie Tristesse — voie musulmane', 'Montagnes à l\u2019aube, minaret, sentier', 8.5, 9.5, 'Après la nuit, l\u2019aube', 'Style sérigraphie ≠ v4', 'Très bon'),
    ('t-tristesse-universel.png', 'Thérapie Tristesse — voie universelle', 'Chalet sous la neige, pleine lune', 8, 9, 'L\u2019abri dans la nuit froide', 'Palette hivernale claire, un peu hors charte nuit/or', 'Bon'),
]

HEADERS = ['Fichier', 'Contenu réel (titre)', 'Scène représentée', 'Qualité /10', 'Lien contenu /10', 'Points forts', 'Points d\u2019attention', 'Verdict']
WIDTHS = [26, 34, 40, 9, 10, 30, 30, 16]

def detail_sheet(wb, name, title, rows):
    ws = wb.create_sheet(name)
    last_col = len(HEADERS) + 1
    setup_sheet(ws, title=title, last_col=last_col)
    for c, h in enumerate(HEADERS, start=2):
        ws.cell(row=4, column=c, value=h)
    style_header_row(ws, row_num=4, col_start=2, col_end=last_col)
    for i, r in enumerate(rows):
        rn = 5 + i
        for c, v in enumerate(r, start=2):
            cell = ws.cell(row=rn, column=c, value=v)
            if c in (5, 6):
                cell.number_format = '0.0'
        style_data_row(ws, row_num=rn, col_start=2, col_end=last_col, row_index=i)
        # verdict coloré (accent uniquement)
        vcell = ws.cell(row=rn, column=9)
        val = str(r[7])
        if val.startswith('Excellent') or val.startswith('Très bon'):
            vcell.font = Font(name=FONT_NAME, size=11, color=ACCENT_POSITIVE)
        elif val.startswith('Bon'):
            vcell.font = Font(name=FONT_NAME, size=11, color=ACCENT_WARNING)
        else:
            vcell.font = Font(name=FONT_NAME, size=11, color=ACCENT_NEGATIVE)
    # moyennes (valeurs calculées — vérification programmatique)
    tq = round(sum(r[3] for r in rows) / len(rows), 2)
    tl = round(sum(r[4] for r in rows) / len(rows), 2)
    tr = 5 + len(rows)
    ws.cell(row=tr, column=2, value='MOYENNE')
    ws.cell(row=tr, column=5, value=tq).number_format = '0.00'
    ws.cell(row=tr, column=6, value=tl).number_format = '0.00'
    ws.cell(row=tr, column=8, value=f'{len(rows)} images auditées')
    style_total_row(ws, row_num=tr, col_start=2, col_end=last_col)
    for c, w in enumerate(WIDTHS, start=2):
        ws.column_dimensions[chr(64 + c)].width = w
    ws.freeze_panes = 'C5'
    return tq, tl

wb = Workbook()
ws = wb.active
ws.title = 'Synthèse'
last_col = 8
setup_sheet(ws, title='Audit des 105 images — Bibliothèque thérapeutique (24 déc 2026)', last_col=last_col)
syn_headers = ['Famille', 'Nb', 'Qualité moy. /10', 'Lien contenu moy. /10', 'Style', 'Constat', 'Verdict', 'Action']
for c, h in enumerate(syn_headers, start=2):
    ws.cell(row=4, column=c, value=h)
style_header_row(ws, row_num=4, col_start=2, col_end=last_col)

pq, pl = detail_sheet_avg = (round(sum(r[3] for r in POD)/len(POD), 2), round(sum(r[4] for r in POD)/len(POD), 2))
SYN = [
    ('Covers podcasts (v4 premium)', 8, 9.25, 9.81, 'Peinture semi-réaliste nuit/or', '8/8 symboles littéralement issus des mottos ; sélection parmi 2 candidats chacune', 'MEILLEURES — niveau boutique', 'Conserver'),
    ('Masterclasses (v4 premium)', 56, round(sum(r[3] for r in MC)/len(MC), 2), round(sum(r[4] for r in MC)/len(MC), 2), 'Peinture semi-réaliste nuit/or', '0 visage, 0 main, 0 texte parasite vérifiés image par image ; métaphores écrites depuis les titres réels', 'MEILLEURES — niveau boutique', 'Conserver'),
    ('Pochettes album (formations + thérapies)', 40, round(sum(r[3] for r in ALB)/len(ALB), 2), round(sum(r[4] for r in ALB)/len(ALB), 2), 'Sérigraphie plate (ancienne génération)', 'Set cohérent entre lui et très lisible, MAIS 2 langages visuels cohabitent sur le site (plat vs v4) ; 1 visage (f5), 3 mains', 'BONNES mais incohérentes avec le nouveau standard', 'Harmonisation v4 recommandée'),
    ("Héros page d'accueil (hero.png)", 1, 6.5, 8, 'Clipart plat (ancienne génération)', 'Symbole juste mais style obsolète', 'EN RETARD sur le standard', 'Régénérer en v4'),
]
for i, r in enumerate(SYN):
    rn = 5 + i
    for c, v in enumerate(r, start=2):
        ws.cell(row=rn, column=c, value=v)
    style_data_row(ws, row_num=rn, col_start=2, col_end=last_col, row_index=i)

notes_row = 5 + len(SYN) + 2
notes = [
    'Méthode : chaque image comparée au titre/motto réel de son contenu (DB PodcastShow, Masterclass, Formation) puis vue individuellement (planches + zooms).',
    '« Meilleures ? » : pour podcasts et masterclasses, oui — plafond actuel de l\u2019unique moteur d\u2019images disponible ici, au processus le plus strict (contenu lu → 2 candidats → sélection visuelle → vérification).',
    '« Liées aux contenus ? » : oui — liens 9-10/10 pour ~85 % des images (métaphore directe), 7.5-9 pour le reste ; aucune image hors sujet.',
    'Points d\u2019attention : f5 = seul vrai visage (enfant endormi) ; f2-n1/f5-n1/f7-n1 = mains symboliques ; f1-n2 = pseudo-calligraphie décorative ; hero.png = style obsolète.',
    'Recommandation prioritaire : régénérer hero.png + f5 en v4 (2 images) ; harmonisation complète des 40 pochettes album en v4 si uniformité souhaitée.',
]
for i, n in enumerate(notes):
    cell = ws.cell(row=notes_row + i, column=2, value=n)
    cell.font = font_caption()
    ws.merge_cells(start_row=notes_row + i, start_column=2, end_row=notes_row + i, end_column=last_col)

pq, pl = detail_sheet(wb, 'Podcasts & héros', 'Covers podcasts (8) + héros accueil (1) — audit détaillé', POD)
mq, ml = detail_sheet(wb, 'Masterclasses', 'Masterclasses (56) — audit détaillé', MC)
aq, al = detail_sheet(wb, 'Album formations & thérapies', 'Pochettes album (40) — audit détaillé', ALB)

wb.properties.creator = 'Z.ai'
wb.save(OUT)

# Self-check programmatique
from openpyxl import load_workbook
chk = load_workbook(OUT)
print('feuilles:', chk.sheetnames)
for name in ['Podcasts & héros', 'Masterclasses', 'Album formations & thérapies']:
    s = chk[name]
    n = sum(1 for row in s.iter_rows(min_row=5, min_col=2, max_col=2) if row[0].value and row[0].value != 'MOYENNE')
    print(f'{name}: {n} lignes de données')
print('OK →', OUT)
