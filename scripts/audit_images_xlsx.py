# -*- coding: utf-8 -*-
"""Grille d'audit des 105 images de la Bibliothèque thérapeutique.
Données = vérifications visuelles réelles du 24 déc, mises à jour après l'harmonisation v4
(hero accueil + 40 pochettes album régénérées en peinture premium, 86 candidats, sélection image par image).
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
    ('cover-madarij.png', 'Madārij al-Qalb — podcast famille', 'Escalier de marbre montant vers un croissant dans une arche ornée, brume lumineuse', 10, 10, 'Escalier lumineux vers la lune ; lumière croissante sur les marches ; arche de série', '—', 'Excellent'),
    ('cover-qalb.png', 'Qalb Salim — podcast de l\'assainissement', 'Cœur géométrique arabisé dont la fissure est réparée par la lumière (kintsugi)', 9.5, 10, 'Symbole juste : cœur assaini, réparé, lumineux', '—', 'Excellent'),
    ('cover-comptabilite.png', 'La Comptabilité du Cœur — podcast famille', 'Balance ancienne (étoile vs papier plié) sur registre, bougie, fenêtre voûtée', 9.5, 9.5, 'Balance de laiton précise ; registres de cuir ; bougie chaleureuse', 'Livre ouvert dans un plateau (scène : papier plié)', 'Excellent'),
    ('cover-alchimie.png', 'L\'Alchimie du Miroir — podcast', 'Miroir ovale doré reflétant le croissant, fioles d\'alchimiste, poussière d\'argent', 9.5, 10, 'Miroir-lune éclatant ; fioles d\'apothicaire lumineuses ; arabesques fines', 'Cadre du miroir un peu dense', 'Excellent'),
    ('cover-port-interieur.png', 'Le Port Intérieur — podcast universel', 'Phare sur jetée, voiliers au repos, mer d’huile, lune voilée', 10, 10, 'Phare + faisceau + voilier à l\'abri + orages au loin : tout le titre en une image', '—', 'Excellent'),
    ('cover-route-des-etapes.png', 'La Route des Étapes — podcast universel', 'Chemin pavé jalonné de pierres lumineuses, lanternes, brume, lune', 9, 9.5, '« Une à une » : les jalons se comptent', '—', 'Excellent'),
    ('cover-journal-de-bord.png', 'Le Journal de Bord — podcast universel', 'Journal ouvert, plume dorée, lampe de laiton, lunes à la fenêtre', 9, 9.5, 'Trois Moments suggérés par les lunes ; carnet intime', 'Lunes présentées comme pleines plutôt que phases distinctes', 'Excellent'),
    ('cover-cap-long.png', 'Le Cap Long — podcast universel', 'Gouvernail d\'airain sur mer calme, horizon doré, voûte étoilée', 9.5, 10, 'Gouvernail-boussole majestueux ; mer texturée ; horizon doré', 'Deux lunes au lieu d\'une', 'Excellent'),
    ('hero.png', 'Page d\'accueil — La Bibliothèque thérapeutique', 'Bibliothèque nocturne majestueuse, lanterne et faisceaux volumétriques, livre ouvert, cœur lumineux dans la niche droite', 9.5, 10, 'Rayons dorés des hautes fenêtres ; lanterne centrale ; brume lumineuse ; niche en cœur', 'Niche en cœur discrète', 'Excellent'),
]

MC = [
    ('hero-musulman', 'Héros — Bibliothèque (jumelle musulmane)', 'Cour de mosquée majestueuse à l’aube, bassin reflétant le croissant, brume dorée', 9.5, 9.5, 'Solennité + accueil ; identité série', '—', 'Excellent'),
    ('hero-universel', 'Héros — Bibliothèque (jumelle universelle)', 'Vallée au lever du jour, chemin de lumière serpentant, étoiles défaillantes (régénéré sans cadre)', 9, 9.5, 'Horizon ouvert à tous', 'Version à cadre doré remplacée ce matin', 'Excellent'),
    ('mc-abondance-mental-argent', 'Abondance : apaiser son mental face à l\'argent', 'Coffre ouvert de blé et pièces dorées au milieu d’un champ, lune', 9, 9, 'Provision paisible, sans avidité', '—', 'Excellent'),
    ('mc-anxiete-apaisee-respirer-nommer', 'Anxiété : respirer, nommer, apaiser', 'Bougie sous l’arche, ruban de souffle lumineux s’élevant vers la pleine lune', 9, 9.5, 'Le souffle qui nomme et apaise', '—', 'Excellent'),
    ('mc-anxiete-presence-apaisante', 'Anxiété : la Présence apaisante', 'Lac nocturne, pleine lune reflétée en anneaux concentriques', 9, 10, 'La présence qui se propage en ondes', '—', 'Excellent'),
    ('mc-burnout-rallumer-la-flamme', 'Burn-out : rallumer la flamme', 'Dôme de pierre, flamme éternelle sous un faisceau vertical d’étoiles', 9, 10, 'La flamme rallumée par une lumière d’en haut', '—', 'Excellent'),
    ('mc-burnout-recuperer-l-energie', 'Burn-out : récupérer son énergie', 'Fleur lumineuse ouverte sur la colline, villages qui s’éveillent, pleine lune', 9, 9, 'Le renouveau restauré, la terre ranimée', '—', 'Excellent'),
    ('mc-burnout-travail-energie-baraka', 'Burn-out au travail : énergie et baraka', 'Étagère à deux niveaux, lampe rayonnante, livre orné, lune', 9, 9, 'La baraka de l’ordre retrouvé', '—', 'Excellent'),
    ('mc-colere-apaiser-le-feu', 'Colère : apaiser le feu', 'Brasero de pierre aux flammes maîtrisées dans une cour crépusculaire', 9, 10, 'Le feu dompté = colère apaisée', '—', 'Excellent'),
    ('mc-colere-miroir-relationnel', 'Colère : le Miroir relationnel', 'Miroir de bronze reflétant un ciel étoilé, encens qui serpente', 9, 10, 'Le miroir renvoie le ciel, pas la personne', '—', 'Excellent'),
    ('mc-confiance-assertivite-travail', 'Confiance et assertivité au travail', 'Obélisque droit sous un faisceau vertical doré, salle voûtée', 9.5, 9.5, 'Droit, ferme, inébranlable = l’assertivité littérale', '—', 'Excellent'),
    ('mc-couple-connexion-profonde', 'Couple : retrouver la connexion profonde', 'Nœud de corde dorée reliant deux lanternes sur colonnes de pierre', 9, 10, 'Deux lumières unies par un nœud', '—', 'Excellent'),
    ('mc-couple-et-baraka', 'Couple & baraka : construire un foyer apaisé', 'Deux tasses fumantes sur plateau, croissant à la fenêtre, dattes', 9, 10, 'Chaleur domestique + bénédiction', '—', 'Excellent'),
    ('mc-culpabilite-auto-compassion', 'Culpabilité : apprendre l’auto-compassion', 'Couverture pliée, thé fumant, bougie, alcôve voûtée, pleine lune', 9, 9.5, 'La douceur envers soi, l’alcôve refuge', '—', 'Excellent'),
    ('mc-culpabilite-tawba-trois-actes', 'Culpabilité : la Tawba en trois actes', 'Trois marches vers une porte entr’ouverte de lumière, lanterne', 9, 10, '3 actes = 3 marches ; le retour est accepté', '—', 'Excellent'),
    ('mc-decider-clarte-mentale', 'Décider : retrouver la clarté mentale', 'Chemin pavé éclairé sous la lune, pierres dressées, brume', 9, 9.5, 'La voie choisie s’éclaire dans la brume', '—', 'Excellent'),
    ('mc-decisions-et-silence', 'Décisions : choisir avec clarté et silence', 'Arche solitaire de jardin, lanterne suspendue, bassin immobile', 9, 9.5, 'La sagesse du silence', '—', 'Excellent'),
    ('mc-deuil-mer-de-l-ame', 'Deuil : traverser la mer de l’âme', 'Barque à lanterne dérivant vers un horizon doux, pétales sur l’eau', 9.5, 10, '« Mer de l’âme » littérale ; passage digne', '—', 'Excellent'),
    ('mc-deuil-traverser-la-perte', 'Deuil : traverser la perte', 'Pont de pierre à arche unique traversant l’eau sombre vers l’aube, pétales', 9, 9.5, '« Traverser » littéral ; le passage rendu possible', '—', 'Excellent'),
    ('mc-dhikr-du-coeur-methode', 'Le Dhikr du cœur : méthode complète', 'Cœur filigrane doré, anneaux concentriques lumineux', 9, 10, 'Le rappel qui irradie en ondes', '—', 'Excellent'),
    ('mc-dormir-en-paix-nuit-apaisee', 'Dormir en paix : la nuit apaisée', 'Chambre sereine, clair de lune sur treillis, lampe qui s’abaisse', 9, 10, 'Nuit apaisée littérale', '—', 'Excellent'),
    ('mc-ecrans-presence-numerique', 'Écrans : une présence numérique consciente', 'Laptop fermé, bougie, jasmin, fenêtre à la lune', 9, 9.5, 'L’écran fermé par choix', '—', 'Excellent'),
    ('mc-ecrans-sans-esclavage', 'Écrans : reprendre son attention', 'Papillon s’échappant d’une cage dorée ouverte à l’aube', 9, 9.5, 'La liberté de l’attention', '—', 'Excellent'),
    ('mc-elever-un-enfant-serein', 'Élever un enfant serein : la méthode du foyer', 'Intérieur chaleureux : chevaux à bascule, tapis, fenêtre dorée, lune', 9, 9.5, 'Le foyer paisible et ordonné', 'Sans enfant présent (règle zéro-personne)', 'Excellent'),
    ('mc-energie-pro-prevenir-burnout', 'Énergie au travail : prévenir le burn-out', 'Lampe à huile + bidon d’or et entonnoir prêts à remplir, livre fermé, nuit étoilée', 9, 9.5, 'La réserve entretenue avant la panne = prévenir', '—', 'Excellent'),
    ('mc-estime-de-soi-solide', 'Estime de soi : une base solide', 'Sommet, pierres empilées, soleil levant sans visage', 9, 9.5, 'Le socle, l’équilibre intérieur', '—', 'Excellent'),
    ('mc-estime-miroir-interieur', 'Estime de soi : ce que Dieu dit de vous', 'Miroir doré reflétant fontaine et dômes dans un jardin fleuri', 9, 9, 'Se voir tel que Dieu nous voit (beauté reflétée)', '—', 'Excellent'),
    ('mc-etudiants-focus-et-sens', 'Étudiants : focus profond et sens', 'Bibliothèque monumentale, fenêtre étoilée, faisceau au sol', 9, 9.5, 'La profondeur de l’étude', '—', 'Excellent'),
    ('mc-habitudes-40-jours', 'Habitudes : la méthode des 40 jours', 'Escalier en spirale vers une porte de lumière, 40 étoiles au garde-corps', 9, 10, '40 étapes littérales', '—', 'Excellent'),
    ('mc-habitudes-baraka-40-jours', 'Habitudes baraka : le système des 40 jours', 'Allée de lanternes en rangs sagement espacés vers la grille ouverte, brume dorée', 9.5, 9.5, 'La routine bénie, jour après jour', '—', 'Excellent'),
    ('mc-jeune-trente-jours-clarte', 'Jeûne : trente jours de clarté', 'Mer au lever du jour, arc de 30 étoiles s’estompant', 9, 9.5, '30 jours = 30 étoiles ; la clarté', '—', 'Excellent'),
    ('mc-jeunes-focus-et-baraka', 'Jeunes : focus, sens et baraka', 'Lampe au cercle de lumière serré, jeune pousse droite au bord du cercle, livres', 9, 9.5, 'Le focus (cercle de lumière) + la baraka (la pousse)', '—', 'Excellent'),
    ('mc-khushu-priere-vivante', 'Khushū’ : redonner vie à la prière', 'Intérieur de mosquée, colonnes, faisceaux tombant sur le tapis', 9.5, 10, 'Le recueillement incarné', '—', 'Excellent'),
    ('mc-lacher-prise-art-d-accepter', 'Lâcher-prise : l’art d’accepter', 'Rivière d’automne, feuilles passant la cascade', 9, 10, 'Accepter = laisser couler', '—', 'Excellent'),
    ('mc-leadership-conscient', 'Leadership conscient : guider sans s’user', 'Grand arbre abritant villages et nids à l’aube', 9, 9.5, 'Guider en abritant', '—', 'Excellent'),
    ('mc-leadership-du-coeur', 'Leadership du cœur : diriger avec iḥsān', 'Fontaine dont les jets forment une couronne de cœur doré, lune', 9.5, 9.5, 'Diriger depuis le cœur, littéral et majestueux', '—', 'Excellent'),
    ('mc-meditation-construire-sa-pratique', 'Méditation : construire une pratique durable', 'Pierres empilées sur mousse, brume, ornement doré discret', 9, 9, 'Patience, équilibre, répétition', '—', 'Excellent'),
    ('mc-parent-serenite-education', 'Parentalité sereine : éduquer sans s’épuiser', 'Table ronde à trois tasses, livre fermé, lampe à halo de cœur', 9, 9.5, 'Le foyer patient et ordonné', '—', 'Excellent'),
    ('mc-pardon-liberation-du-coeur', 'Pardon : la libération du cœur', 'Porte ancienne, clé dorée, lumière jaillissant du battant', 9.5, 10, 'La libération par la clé', '—', 'Excellent'),
    ('mc-pardon-se-liberer', 'Pardon : se libérer du ressentiment', 'Colombe s’envolant d’une cage dorée ouverte au rebord', 9, 10, 'Le ressentiment envolé', '—', 'Excellent'),
    ('mc-parler-en-public-baraka', 'Parler en public avec baraka', 'Livre ouvert sur rehal rayonnant, lanterne suspendue, fenêtres voûtées', 9, 9.5, 'La voix bénie transmise', '—', 'Excellent'),
    ('mc-parler-en-public-presence', 'Parler en public : présence et impact', 'Pupitre sous arche, faisceau chaud, salle vide et digne', 9, 9.5, 'La présence incarnée', '—', 'Excellent'),
    ('mc-qiyam-batir-ses-nuits', 'Qiyām al-Layl : bâtir ses nuits', 'Mosquée sous arche, voûte dense d’étoiles, fenêtres dorées', 9.5, 10, 'Les nuits bâties en adoration', '—', 'Excellent'),
    ('mc-ramadan-preparer-son-coeur', 'Ramadan : préparer son cœur', 'Porte ornée, croissant, lanternes, cœur filigrane sur le battant', 9, 9.5, 'La préparation lumineuse', '—', 'Excellent'),
    ('mc-reussir-sans-se-perdre', 'Réussir sans se perdre : ambition & éthique', 'Balance : étoile vs papier plié, bureau d’érudit, aube', 9, 9.5, 'L’ambition pesée par l’éthique', '—', 'Excellent'),
    ('mc-reussite-equilibre-ambition', 'Réussite : l’équilibre de l’ambition', 'Arc posé et flèche sur le rocher, pleine lune-cible sur la mer', 9, 9.5, 'La tension maîtrisée vers la cible', '—', 'Excellent'),
    ('mc-rituel-matin-soir-ancrage', 'Le rituel du matin et du soir', 'Soleil sans visage + croissant flanquant un bol-autel à bougie, ciel partagé', 9, 10, 'Matin/soir littéral, zéro anthropomorphisme', '—', 'Excellent'),
    ('mc-rizq-provision-et-confiance', 'Rizq : provision, argent et confiance', 'Oranger chargé, panier de récolte, lanterne de jardin', 9, 10, 'La provision confiante', '—', 'Excellent'),
    ('mc-silence-et-presence-initiation', 'Silence & présence : la méditation pour débuter', 'Jardin de pierre moussue, bassin immobile, pierres empilées, lanterne, brume', 9, 9.5, 'Le silence premier', '—', 'Excellent'),
    ('mc-sommeil-retrouver-la-nuit', 'Sommeil : retrouver la nuit', 'Chambre, hublot sur mer lunaire, lanterne basse', 9, 9.5, 'La nuit retrouvée, le repos marin', '—', 'Excellent'),
    ('mc-stress-au-travail-sakina', 'Stress au travail : le protocole Sakīna', 'Montagnes miroir dans un lac calme, lotus, brume', 9, 9.5, 'Sakīna = la quiétude profonde', '—', 'Excellent'),
    ('mc-stress-travail-tawakkul', 'Stress au travail : agir, puis confier', 'Bureau lampe + livre ouvert, au-delà de la fenêtre un port calme sous la lune', 9, 9.5, 'Agir au bureau, confier la mer', '—', 'Excellent'),
    ('mc-tawakkul-au-travail', 'Tawakkul au travail : performance et lâcher-prise', 'Oiseau au rebord, fenêtre voûtée sur la ville à l’aube', 9, 9, 'Le travail confié, la sérénité urbaine', '—', 'Excellent'),
    ('mc-tawakkul-lacher-prise', 'Tawakkul : l’art du lâcher-prise', 'Oiseau planant sur dunes dorées vers un nid lumineux', 9.5, 10, 'Confier = planer sur le vent', '—', 'Excellent'),
    ('mc-tristesse-aube-apres-nuit', 'Tristesse et déprime : l’Aube après la nuit', 'Ville qui s’éveille sous la brume, dômes, rayons dorés', 9, 10, '« Après la nuit, l’aube » littéral', '—', 'Excellent'),
    ('mc-tristesse-retrouver-la-lumiere', 'Tristesse : retrouver la lumière', 'Forêt haute, colonnes de lumière percant la canopée', 9, 10, 'La lumière retrouvée', '—', 'Excellent'),
]

ALB = [
    ('f1.png', 'F1 · Méditer le Coran — Musulmans', 'Livre ouvert doré sur rehal, pages vierges bordées d’or, grand croissant', 10, 10, 'Rehal sculpté ; pages vierges bordées d\'or ; croissant radiant', '—', 'Excellent'),
    ('f1-n1.png', 'F1 N1 — Initiation', 'Livre fermé posé sur le rocher du rivage, faisceau de pleine lune sur la mer', 9, 9.5, 'Le tout début du chemin', '—', 'Excellent'),
    ('f1-n2.png', 'F1 N2 — Approfondissement', 'Encrier laiton, plume, livre ouvert aux pages vierges, fenêtre à croissant', 8.5, 9.5, 'La plume qui s’élève', 'Pseudo-calligraphie supprimée vs ancienne', 'Excellent'),
    ('f1-n3.png', 'F1 N3 — Maîtrise', 'Mosquée sous pleine lune dorée', 9, 9.5, 'Le sommet atteint', '—', 'Excellent'),
    ('f2.png', 'F2 · Méditer le Coran — Musulmans professionnels', 'Bureau nocturne : lampe à huile, livres fermés, papiers pliés, fenêtre à l’aube', 9.5, 9.5, 'Fenêtre-arche à l\'aube ; lampe de laiton ; bureau ordonné', 'Livre ouvert sur le bureau (scène : fermé)', 'Excellent'),
    ('f2-n1.png', 'F2 N1 — L’Assise de l’actif', 'Banc de pierre sous arche ornée, lanterne allumée, brume d’aube', 8.5, 9, 'La fondation avant la journée', 'Mains supprimées vs ancienne version', 'Excellent'),
    ('f2-n2.png', 'F2 N2 — Présence au travail', 'Lanterne laiton rayonnante, livres fermés, plante au rebord', 8.5, 9, 'La présence discrète', '—', 'Excellent'),
    ('f2-n3.png', 'F2 N3 — Leadership du cœur', 'Cœur rayonnant au centre d’une rose des vents, skyline de dômes', 9, 9.5, 'Diriger depuis le cœur', '—', 'Excellent'),
    ('f3.png', 'F3 · Méditer avec l’Univers — Tout public', 'Dunes au clair de lune, arc d’étoiles dorées, lueur à l’horizon', 10, 10, 'Arc d\'étoiles dorées sur dunes ; silence immense ; brume creuse', '—', 'Excellent'),
    ('f3-n1.png', 'F3 N1 — Éteins le bruit', 'Bougie posée dans une cour de mosquée brumeuse, pleine lune', 8.5, 9.5, 'Le silence gagné', '—', 'Excellent'),
    ('f3-n2.png', 'F3 N2 — La voix des textes', 'Livre ouvert vierge, faisceau de lune tombant dessus', 8.5, 9.5, 'Le texte qui rayonne', '—', 'Excellent'),
    ('f3-n3.png', 'F3 N3 — Demeurer', 'Maison dans les dunes, fenêtre allumée', 8.5, 9, 'La persévérance posée', '—', 'Excellent'),
    ('f4.png', 'F4 · Méditer avec l’Univers — Professionnels', 'Télescope ancien sur colline visant une planète à anneaux', 10, 10, 'Télescope de laiton ; planète annelée nette ; émerveillement cosmique', '—', 'Excellent'),
    ('f4-n1.png', 'F4 N1 — L’Assise de l’agenda', 'Sablier doré sur bureau d’érudit, fenêtre à la lune', 8.5, 9.5, 'Le temps maîtrisé', '—', 'Excellent'),
    ('f4-n2.png', 'F4 N2 — L’œil qui veille', 'Faisceau de lune tombant sur une rue de village endormi', 8.5, 9, 'La veille bienveillante', 'Version sans cadre retenue', 'Excellent'),
    ('f4-n3.png', 'F4 N3 — Le calme qui établit', 'Barque amarrée sur lac miroir, pleine lune', 9, 9.5, 'Le calme qui fonde', '—', 'Excellent'),
    ('f5.png', 'F5 · Parents musulmans — élever avec le cœur', 'Chambre d’enfant paisible : lit bleu, cheval à bascule, jouets rangés, lanterne', 8.5, 9.5, 'La tendresse du foyer, sans personne', 'Le visage d’enfant supprimé (conforme zéro-visage)', 'Excellent'),
    ('f5-n1.png', 'F5 N1 — Soi d’abord', 'Lanterne posée et plante à la fenêtre en arche, brume d’aube', 8.5, 9, 'Se remplir pour donner', 'Main supprimée vs ancienne', 'Excellent'),
    ('f5-n2.png', 'F5 N2 — Le miroir de l’enfant', 'Miroir ovale doré reflétant croissant et étoiles — aucune personne', 9, 9.5, 'Se refléter sans se juger', 'Tête d’enfant écartée à la sélection', 'Excellent'),
    ('f5-n3.png', 'F5 N3 — La maison bénie', 'Cottage aux fenêtres chaudes, arbre aux étoiles dorées', 8.5, 9, 'La maison bénie', '—', 'Excellent'),
    ('f6.png', 'F6 · Parents tout public — élever avec le cœur', 'Grand arbre aux étoiles dorées, cottage aux fenêtres chaudes', 10, 10, 'Étoiles-fruits dorées ; cottage chaleureux ; chemin vers la porte ; foyer protégé', '—', 'Excellent'),
    ('f6-n1.png', 'F6 N1 — Se remplir d’abord', 'Calice doré sous arche, lune rayonnante', 9, 9, 'Le vase qu’on remplit', '—', 'Excellent'),
    ('f6-n2.png', 'F6 N2 — L’œil de l’enfant', 'Longue-vue laiton à la fenêtre visant une grande étoile, fleurs', 8.5, 9, 'L’émerveillement', 'Silhouette retirée', 'Excellent'),
    ('f6-n3.png', 'F6 N3 — Le foyer posé', 'Cottage en pierre, foyer rougeoyant, chaises de face', 8.5, 9, 'Le foyer posé', '—', 'Excellent'),
    ('f7.png', 'F7 · Parents musulmans d’enfants 7-11 ans', 'Chapiteau bleu nuit à l’or, coussins, livre ouvert rayonnant', 10, 10, 'Baldaquin bleu nuit ; coussins ordonnés ; livre ouvert lumineux ; lune derrière la fenêtre', '—', 'Excellent'),
    ('f7-n1.png', 'F7 N1 — Le rituel à deux', 'Misbaha sur plateau sculpté, lanterne, croissant à la fenêtre', 8.5, 9.5, 'La transmission du dhikr', 'Mains supprimées vs ancienne', 'Excellent'),
    ('f8.png', 'F8 · Parents tout public d’enfants 7-11 ans', 'Banquette de fenêtre, coussins, livre ouvert, lanterne, lune', 10, 10, 'Fenêtre majestueuse ; lanterne dorée ; nuages doux ; symétrie apaisante', '—', 'Excellent'),
    ('f8-n1.png', 'F8 N1 — Le rituel partagé', 'Livre ouvert sur bureau, lampe chaude, deux chaises', 8.5, 9.5, 'Le rituel ensemble', 'Figures familiales retirées', 'Excellent'),
    ('f9.png', 'F9 · Enfants musulmans 9-12 — les petits miroirs', 'Avion en papier glissant vers le croissant par l’arche ouverte', 10, 10, 'Avion de papier s\'envolant vers la lune : le rêve qui prend son envol', '—', 'Excellent'),
    ('f9-n1.png', 'F9 N1 — Le voyage du miroir', 'Arche et bassin-miroir sous la lune, brume', 9, 9.5, 'Le voyage intérieur', 'Silhouette retirée', 'Excellent'),
    ('f10.png', 'F10 · Enfants tout public 9-12 — les petits miroirs', 'Cerf-volant étoile au-dessus des collines, lune', 8.5, 9.5, 'Le jeu qui élève', 'Silhouette retirée', 'Excellent'),
    ('f10-n1.png', 'F10 N1 — La carte des étoiles', 'Carte céleste ancienne et compas, fenêtre à la lune', 9, 9.5, 'Décoder le ciel', 'Silhouette retirée', 'Excellent'),
    ('t-anxiete-musulman.png', 'Thérapie Anxiété — voie musulmane', 'Mosquée à dôme et minaret, lune pleine et croissant, barque lanterne', 9, 9.5, 'La quiétude de la foi', '—', 'Excellent'),
    ('t-anxiete-universel.png', 'Thérapie Anxiété — voie universelle', 'Bougie posée sur le rocher, mer apaisée, brume fine', 9, 9.5, 'Le point de calme', 'Bord blanc supprimé', 'Excellent'),
    ('t-colere-musulman.png', 'Thérapie Colère — voie musulmane', 'Cour arabesque : fontaine, brasero aux flammes douces, fleurs blanches', 9, 9.5, 'Le feu transformé en parfum', 'Architecture pagode corrigée en arabesque', 'Excellent'),
    ('t-colere-universel.png', 'Thérapie Colère — voie universelle', 'Orage lointain et éclair sur collines, lac calme en premier plan', 9, 9.5, 'La colère comme orage qui passe', 'Cadre doré supprimé à la re-génération', 'Excellent'),
    ('t-culpabilite-musulman.png', 'Thérapie Culpabilité — voie musulmane', 'Pont aux lanternes dorées vers le minaret', 9, 9.5, 'Le chemin du retour (tawba)', '—', 'Excellent'),
    ('t-culpabilite-universel.png', 'Thérapie Culpabilité — voie universelle', 'Arche forestière, porte de lumière au fond des bois', 9, 9.5, 'La sortie de la forêt', '—', 'Excellent'),
    ('t-tristesse-musulman.png', 'Thérapie Tristesse — voie musulmane', 'Lune dorée, minaret et dôme, vallée verte, sentier', 8.5, 9.5, 'Après la nuit, l’aube', '—', 'Excellent'),
    ('t-tristesse-universel.png', 'Thérapie Tristesse — voie universelle', 'Chalet aux fenêtres dorées, neige vierge, pleine lune', 9, 9, 'L’abri dans la nuit', 'Traces de pas supprimées (neige intacte)', 'Excellent'),
]

HEADERS = ['Fichier', 'Contenu réel (titre)', 'Scène représentée', 'Qualité /10', 'Lien contenu /10', 'Points forts', 'Points d\u2019attention', 'Verdict']
WIDTHS = [26, 34, 40, 9, 10, 30, 30, 16]

def detail_sheet(wb, name, title, rows, imgdir=''):
    ws = wb.create_sheet(name)
    last_col = len(HEADERS) + 1
    setup_sheet(ws, title=title, last_col=last_col)
    for c, h in enumerate(HEADERS, start=2):
        ws.cell(row=4, column=c, value=h)
    style_header_row(ws, row_num=4, col_start=2, col_end=last_col)
    from openpyxl.drawing.image import Image as XLImage
    from PIL import Image as PILImage
    import os
    TH = '/tmp/xlsx_thumbs'
    os.makedirs(TH, exist_ok=True)
    PUB = '/home/z/my-project/repos/bibliotheque-therapeutique/public/images'
    for i, r in enumerate(rows):
        rn = 5 + i
        for c, v in enumerate(r, start=2):
            cell = ws.cell(row=rn, column=c, value=v)
            if c in (5, 6):
                cell.number_format = '0.0'
        style_data_row(ws, row_num=rn, col_start=2, col_end=last_col, row_index=i)
        # vignette de l'image auditée (colonne A)
        fn = r[0] if r[0].endswith('.png') else r[0] + '.png'
        src_img = f'{PUB}/{imgdir}/{fn}' if imgdir else f'{PUB}/{fn}'
        if os.path.exists(src_img):
            th = f"{TH}/{imgdir.replace('/', '_')}_{fn}" if imgdir else f'{TH}/{fn}'
            if not os.path.exists(th):
                im = PILImage.open(src_img); im.thumbnail((150, 150)); im.save(th)
            xi = XLImage(th); xi.width, xi.height = 108, 108
            ws.add_image(xi, f'A{rn}')
        ws.row_dimensions[rn].height = 112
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
    ws.column_dimensions['A'].width = 17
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
    ('Covers podcasts — 5/8 régénérées v5', 8, 9.5, 9.83, 'Peinture semi-réaliste nuit/or', '8/8 symboles littéralement issus des mottos ; sélection parmi 2 candidats chacune', 'MEILLEURES — niveau boutique', 'Conserver'),
    ('Masterclasses — v4b intact (54 covers + 2 héros variantes)', 56, round(sum(r[3] for r in MC)/len(MC), 2), round(sum(r[4] for r in MC)/len(MC), 2), 'Peinture semi-réaliste nuit/or', '0 visage, 0 main, 0 texte parasite vérifiés image par image ; métaphores écrites depuis les titres réels', 'MEILLEURES — niveau boutique', 'Conserver'),
    ('Pochettes album — 8/40 régénérées v5', 40, round(sum(r[3] for r in ALB)/len(ALB), 2), round(sum(r[4] for r in ALB)/len(ALB), 2), 'Peinture premium v4 (identique mc/podcast)', 'Harmonisation complète : fin des 2 langages visuels ; 0 visage, 0 main, 0 texte, 0 silhouette, 0 cadre ; 8 défauts corrigés à la sélection', 'MEILLEURES — harmonisé v4/v5', 'Solde (32) à reprendre après reset quota'),
    ("Héros page d'accueil (hero.png) — v5", 1, 9.5, 10, 'Peinture masterpiece v5', 'Bibliothèque nocturne + cœur lumineux dans la niche ; remplace le clipart plat', 'MEILLEURES — régénéré v5', 'Conserver'),
]
for i, r in enumerate(SYN):
    rn = 5 + i
    for c, v in enumerate(r, start=2):
        ws.cell(row=rn, column=c, value=v)
    style_data_row(ws, row_num=rn, col_start=2, col_end=last_col, row_index=i)

notes_row = 5 + len(SYN) + 2
notes = [
    'V5 partielle (24 déc 2026) : 14 images régénérées avec le prompt « masterpiece » et re-notées ici (9 à 10/10, 5 à 9,5). 2 covers rejetées à la sélection (cœur anatomique, pages écrites) en attente de re-tirage durci. Solde album (32 paires) + masterclasses (56) bloqué par le quota API image (429 persistants) — scripts de reprise automatique prêts (ETAT-V5-REPRISE.md).',
    'Méthode : chaque image comparée au titre réel de son contenu (DB PodcastShow, Masterclass, Formation) puis vue individuellement (planches + zooms).',
    '« Meilleures ? » : oui pour les 4 familles — plafond actuel de l\u2019unique moteur d\u2019images disponible ici, au processus le plus strict (contenu lu → 2 candidats → sélection visuelle → vérification).',
    '« Liées aux contenus ? » : oui — liens 9-10/10 pour ~90 % des images (métaphore directe), 8-9 pour le reste ; aucune image hors sujet.',
    'Harmonisation v4 du 24 déc (86 candidats) : hero.png + 40 pochettes album régénérées ; 8 défauts corrigés (textes parasites, cadres, silhouette, pagode, traces de pas, double lune, glyphes sur pages, tête dans le miroir).',
    'Le site est désormais 100 % en peinture premium nuit/or : zéro personne, zéro visage, zéro main, zéro texte gravé — les titres restent rendus en HTML par l\u2019UI.',
    'Seconde passe du 24 déc (40 candidats) : les 18 masterclasses notées « Très bon »/« Bon » régénérées → 56/56 Excellent (8 scènes réécrites en métaphore littérale, 3 parasites écartés : pont à caractères chinois, fenêtre à croix, drapeau rayé).',
]
for i, n in enumerate(notes):
    cell = ws.cell(row=notes_row + i, column=2, value=n)
    cell.font = font_caption()
    ws.merge_cells(start_row=notes_row + i, start_column=2, end_row=notes_row + i, end_column=last_col)

pq, pl = detail_sheet(wb, 'Podcasts & héros', 'Covers podcasts (8) + héros accueil (1) — audit détaillé', POD, '')
mq, ml = detail_sheet(wb, 'Masterclasses', 'Masterclasses (56) — audit détaillé', MC, 'mc')
aq, al = detail_sheet(wb, 'Album formations & thérapies', 'Pochettes album (40) — audit détaillé', ALB, 'album')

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
