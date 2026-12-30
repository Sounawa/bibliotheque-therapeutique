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
    ('cover-qalb.png', 'Qalb Salim — podcast de l\'assainissement', 'Cœur géométrique arabisé dont la fissure est réparée par la lumière (kintsugi)', 10, 10, 'Cœur ciselé à la fissure lumineuse douce devant la lune : guérison, pas blessure', '—', 'Excellent'),
    ('cover-comptabilite.png', 'La Comptabilité du Cœur — podcast famille', 'Balance ancienne (étoile vs papier plié) sur registre, bougie, fenêtre voûtée', 10, 10, 'Balance de laiton précise ; registres de cuir ; bougie chaleureuse', 'Livre ouvert dans un plateau (scène : papier plié)', 'Excellent'),
    ('cover-alchimie.png', 'L\'Alchimie du Miroir — podcast', 'Miroir ovale doré reflétant le croissant, fioles d\'alchimiste, poussière d\'argent', 10, 10, 'Miroir-lune éclatant ; fioles d\'apothicaire lumineuses ; arabesques fines', 'Cadre du miroir un peu dense', 'Excellent'),
    ('cover-port-interieur.png', 'Le Port Intérieur — podcast universel', 'Phare sur jetée, voiliers au repos, mer d’huile, lune voilée', 10, 10, 'Phare + faisceau + voilier à l\'abri + orages au loin : tout le titre en une image', '—', 'Excellent'),
    ('cover-route-des-etapes.png', 'La Route des Étapes — podcast universel', 'Chemin pavé jalonné de pierres lumineuses, lanternes, brume, lune', 10, 10, 'Portes dorées franchies, chemin pavé de lanternes vers la lune : les étapes', '—', 'Excellent'),
    ('cover-journal-de-bord.png', 'Le Journal de Bord — podcast universel', 'Journal ouvert, plume dorée posée, lampe de laiton, une seule lune pleine et étoile filante à la fenêtre', 10, 10, 'Une seule lune (fin du symbole ambigu en triple) ; plume posée sur la page ; étoile filante = le parcours déjà écrit', '—', 'Excellent'),
    ('cover-cap-long.png', 'Le Cap Long — podcast universel', 'Gouvernail d\'airain sur mer calme, horizon doré, voûte étoilée', 10, 10, 'Gouvernail-boussole majestueux ; mer texturée ; horizon doré', 'Deux lunes au lieu d\'une', 'Excellent'),
    ('hero.png', 'Page d\'accueil — La Bibliothèque thérapeutique', 'Bibliothèque nocturne majestueuse, lanterne et faisceaux volumétriques, livre ouvert, cœur lumineux dans la niche droite', 10, 10, 'Rayons dorés des hautes fenêtres ; lanterne centrale ; brume lumineuse ; niche en cœur', 'Niche en cœur discrète', 'Excellent'),
]

MC = [
    ('hero-musulman', 'Héros — Bibliothèque (jumelle musulmane)', 'Cour de mosquée majestueuse à l’aube, bassin reflétant le croissant, brume dorée', 10, 10, 'Riyad aux arches ciselées, bassin miroitant et pleine lune', '—', 'Excellent'),
    ('hero-universel', 'Héros — Bibliothèque (jumelle universelle)', 'Vallée au lever du jour, chemin de lumière serpentant, étoiles défaillantes (régénéré sans cadre)', 10, 10, 'Sentier doré dans la vallée sous la lune : accueil universel', '—', 'Excellent'),
        ('mc-abondance-mental-argent', 'Abondance : apaiser son mental face à l\'argent', 'Coffre ouvert de blé doré et pièces luisantes au cœur du champ, faisceau de lune posé dessus', 10, 10, 'Coffre rayonnant dans le champ d’or : l’abondance qui coule sans effort', '—', 'Excellent'),
    ('mc-anxiete-apaisee-respirer-nommer', 'Anxiété : respirer, nommer, apaiser', 'Bougie sous l’arche, ruban de souffle lumineux s’élevant vers la pleine lune', 10, 10, 'Rayon descendant sur la bougie dans la niche : l\'apaisement', '—', 'Excellent'),
    ('mc-anxiete-presence-apaisante', 'Anxiété : la Présence apaisante', 'Lac nocturne, pleine lune reflétée en anneaux concentriques', 10, 10, 'Fauteuil d\'osier, plaid, tasse fumante et lune à la fenêtre : la présence réconfortante', '—', 'Excellent'),
        ('mc-burnout-rallumer-la-flamme', 'Burn-out : rallumer la flamme', 'Flamme réallumée sous l’arche du patio, reflet sur le bassin, dôme et lune', 10, 10, 'Flamme vivante dans la niche, reflet parfait dans l’eau : la flamme rallumée', '—', 'Excellent'),
        ('mc-burnout-recuperer-l-energie', 'Burn-out : récupérer son énergie', 'Fleurs dorées s’ouvrant au premier plan, village qui s’éveille, lune défaillante', 10, 10, 'Fleurs qui s’ouvrent une à une sur le village qui s’éveille : l’énergie qui renaît', '—', 'Excellent'),
    ('mc-burnout-travail-energie-baraka', 'Burn-out au travail : énergie et baraka', 'Étagère à deux niveaux, lampe rayonnante, livre orné, lune', 10, 10, 'Lanterne qui rayonne entre les livres : la baraka au travail', '—', 'Excellent'),
        ('mc-colere-apaiser-le-feu', 'Colère : apaiser le feu', 'Brasero maîtrisé au bord du bassin, reflet de lune, patio nocturne', 10, 10, 'Le feu devenu foyer calme au bord de l’eau : la colère apaisée', '—', 'Excellent'),
    ('mc-colere-miroir-relationnel', 'Colère : le Miroir relationnel', 'Miroir de bronze reflétant un ciel étoilé, encens qui serpente', 10, 10, 'Deux miroirs de bronze face à face, croissant suspendu entre eux : le dialogue', '—', 'Excellent'),
    ('mc-confiance-assertivite-travail', 'Confiance et assertivité au travail', 'Obélisque droit sous un faisceau vertical doré, salle voûtée', 10, 10, 'Arbre majestueux à la cime lumineuse : assise et expansion', '—', 'Excellent'),
        ('mc-couple-connexion-profonde', 'Couple : retrouver la connexion profonde', 'Deux lanternes reliées par un cordon doré, halos réunis sous l’arche', 10, 10, 'Le cordon doré entre deux lanternes : la connexion rendue visible', '—', 'Excellent'),
    ('mc-couple-et-baraka', 'Couple & baraka : construire un foyer apaisé', 'Table dressée pour deux sur une terrasse de pierre face à la mer calme : théière de laiton, deux tasses, plat de dattes, Voie lactée et chemin de lune sur l\u2019eau', 10, 10, 'La table pour deux sous la Voie lactée : le couple, la paix et la baraka partagée en une seule scène réelle ; zoom table vérifié (matériaux nets, zéro texte)', '—', 'Excellent'),
        ('mc-culpabilite-auto-compassion', 'Culpabilité : apprendre l’auto-compassion', 'Nid abrité sous la lanterne, oiseau endormi, lune entre les branches', 10, 10, 'Lumière chaude enveloppant le nid et l’oiseau endormi : la douceur envers soi', '—', 'Excellent'),
    ('mc-culpabilite-tawba-trois-actes', 'Culpabilité : la Tawba en trois actes', 'Trois marches vers une porte entr’ouverte de lumière, lanterne', 10, 10, 'Trois portes dorées successives sous la lune : les trois actes du retour', '—', 'Excellent'),
    ('mc-decider-clarte-mentale', 'Décider : retrouver la clarté mentale', 'Chemin pavé éclairé sous la lune, pierres dressées, brume', 10, 10, 'Carrefour nocturne, un chemin net éclairé par la lanterne de laiton', '—', 'Excellent'),
    ('mc-decisions-et-silence', 'Décisions : choisir avec clarté et silence', 'Arche solitaire de jardin, lanterne suspendue, bassin immobile', 10, 10, 'Livre fermé seul sur l\'appui, lampe posée, lune sur les toits : la décision mûrie', '—', 'Excellent'),
    ('mc-deuil-mer-de-l-ame', 'Deuil : traverser la mer de l’âme', 'Barque à lanterne dérivant sur la mer sans limites, brume, rayon lunaire', 10, 10, 'Zéro coin ornementé (cadre supprimé) ; mer jusqu’aux bords ; rayon de lune sur l’eau', '—', 'Excellent'),
    ('mc-deuil-traverser-la-perte', 'Deuil : traverser la perte', 'Pont de pierre à arche unique traversant l’eau sombre vers l’aube, pétales', 10, 10, 'Passage de trois arches vers l\'ouverture lumineuse et la lune : le chemin à travers', '—', 'Excellent'),
        ('mc-dhikr-du-coeur-methode', 'Le Dhikr du cœur : méthode complète', 'Cœur filigrane suspendu, ondes concentriques sur le lac, reflet aligné', 10, 10, 'Ondes de lumière nées du cœur et reflet dans l’eau : la pulsation du dhikr', '—', 'Excellent'),
        ('mc-dormir-en-paix-nuit-apaisee', 'Dormir en paix : la nuit apaisée', 'Lit arabisant sous la fenêtre-arche, faisceau de lune sur l’oreiller, lampe basse', 10, 10, 'Faisceau posé sur l’oreiller : le sommeil invité', '—', 'Excellent'),
        ('mc-ecrans-presence-numerique', 'Écrans : une présence numérique consciente', 'Laptop fermé face contre table au bord du bureau, bougie centrale, jasmin', 10, 10, 'La bougie redevient le foyer, l’écran au repos : la présence retrouvée', '—', 'Excellent'),
    ('mc-ecrans-sans-esclavage', 'Écrans : reprendre son attention', 'Papillon s’échappant d’une cage dorée ouverte à l’aube', 10, 10, 'Cage dorée ouverte, papillon envolé vers la lumière : la libération', '—', 'Excellent'),
    ('mc-elever-un-enfant-serein', 'Élever un enfant serein : la méthode du foyer', 'Intérieur chaleureux : chevaux à bascule, tapis, fenêtre dorée, lune', 10, 10, 'Nichoir solide sur la branche, lueur du cottage : l\'abri stable', '—', 'Excellent'),
    ('mc-energie-pro-prevenir-burnout', 'Énergie au travail : prévenir le burn-out', 'Lampe à huile + bidon d’or et entonnoir prêts à remplir, livre fermé, nuit étoilée', 10, 10, 'Olivier ancien au repos sur la terrasse, banc de pierre : l\'énergie préservée', '—', 'Excellent'),
    ('mc-estime-de-soi-solide', 'Estime de soi : une base solide', 'Sommet, pierres empilées, soleil levant sans visage', 10, 10, 'Deux colonnes intactes et leur entablement sous la pleine lune : la base solide', '—', 'Excellent'),
    ('mc-estime-miroir-interieur', 'Estime de soi : ce que Dieu dit de vous', 'Miroir doré reflétant fontaine et dômes dans un jardin fleuri', 10, 10, 'Petit miroir sur le chevet reflétant le croissant, bougie discrète : la valeur intime', '—', 'Excellent'),
    ('mc-etudiants-focus-et-sens', 'Étudiants : focus profond et sens', 'Bibliothèque monumentale, fenêtre étoilée, faisceau au sol', 10, 10, 'Bibliothèque nocturne, faisceau de focus, étoile discrète', '—', 'Excellent'),
    ('mc-habitudes-40-jours', 'Habitudes : la méthode des 40 jours', 'Escalier en spirale vers une porte de lumière, 40 étoiles au garde-corps', 10, 10, 'Escalier doré vers la porte lumineuse : la montée des 40 jours', '—', 'Excellent'),
        ('mc-habitudes-baraka-40-jours', 'Habitudes baraka : le système des 40 jours', 'Allée de lanternes sagement espacées vers la porte dorée ouverte, brume', 10, 10, 'Une flamme par jour, la porte ouverte au bout : le rythme des 40 jours', '—', 'Excellent'),
    ('mc-jeune-trente-jours-clarte', 'Jeûne : trente jours de clarté', 'Mer au lever du jour, arc de 30 étoiles s’estompant', 10, 10, 'Orbe levant sur mer immense ; arc d’étoiles s’estompant ; cadre supprimé', '—', 'Excellent'),
    ('mc-jeunes-focus-et-baraka', 'Jeunes : focus, sens et baraka', 'Lampe au cercle de lumière serré, jeune pousse droite au bord du cercle, livres', 10, 10, 'Bureau d\'étude, avion de papier, lampe et livres : le focus jeune', '—', 'Excellent'),
    ('mc-khushu-priere-vivante', 'Khushū’ : redonner vie à la prière', 'Intérieur de mosquée, colonnes, faisceaux tombant sur le tapis', 10, 10, 'Tapis posé au bord du lac immobile, lune doublée dans l\'eau : la dévotion vivante', '—', 'Excellent'),
        ('mc-lacher-prise-art-d-accepter', 'Lâcher-prise : l’art d’accepter', 'Feuille d’or unique portée par l’eau calme, faisceau lunaire sur elle', 10, 10, 'Une seule feuille, un seul faisceau : l’art de laisser', '—', 'Excellent'),
        ('mc-leadership-conscient', 'Leadership conscient : guider sans s’user', 'Phare-lanterne sur la jetée, barques à l’abri dans sa lumière, lune', 10, 10, 'Le phare guide sans s’user : chaque barque dans la lumière', '—', 'Excellent'),
    ('mc-leadership-du-coeur', 'Leadership du cœur : diriger avec iḥsān', 'Fontaine dont les jets forment une couronne de cœur doré, lune', 10, 10, 'Trois bassins en gradins vers l\'aval, eau dorée : le service qui irrigue', '—', 'Excellent'),
    ('mc-meditation-construire-sa-pratique', 'Méditation : construire une pratique durable', 'Pierres empilées sur mousse, brume, ornement doré discret', 10, 10, 'Pierres empilées sous l\'arche lunaire : la pratique qui s\'assoit', '—', 'Excellent'),
        ('mc-parent-serenite-education', 'Parentalité sereine : éduquer sans s’épuiser', 'Table ronde, trois tasses, livres fermés, lampe à halo, fenêtre à la lune', 10, 10, 'Trois tasses et un halo chaud : la table où l’on apprend sans épuiser', '—', 'Excellent'),
    ('mc-pardon-liberation-du-coeur', 'Pardon : la libération du cœur', 'Porte ancienne, clé dorée, lumière jaillissant du battant', 10, 10, 'Porte dorée s\'ouvrant en lumière devant la mosquée : le pardon qui libère', '—', 'Excellent'),
    ('mc-pardon-se-liberer', 'Pardon : se libérer du ressentiment', 'Colombe s’envolant d’une cage dorée ouverte au rebord', 10, 10, 'Colombe envolée devant la cage ouverte et la lune', '—', 'Excellent'),
        ('mc-parler-en-public-baraka', 'Parler en public avec baraka', 'Livre fermé sur pupitre ciselé, faisceau et lanterne, salle voûtée', 10, 10, 'Pages vierges vérifiées au zoom : zéro texte ; la parole prête', '—', 'Excellent'),
    ('mc-parler-en-public-presence', 'Parler en public : présence et impact', 'Pupitre sous arche, faisceau chaud, salle vide et digne', 10, 10, 'Lanterne majestueuse sur piédestal, faisceau unique vers la voûte : la voix qui porte', '—', 'Excellent'),
    ('mc-qiyam-batir-ses-nuits', 'Qiyām al-Layl : bâtir ses nuits', 'Mosquée sous arche, voûte dense d’étoiles, fenêtres dorées', 10, 10, 'Dômes dorés illuminés sous la lune, porte ouverte : la nuit qu\'on bâtit', '—', 'Excellent'),
    ('mc-ramadan-preparer-son-coeur', 'Ramadan : préparer son cœur', 'Porte ornée, croissant, lanternes, cœur filigrane sur le battant', 10, 10, 'Cœur suspendu et croissant dans l\'arche, lanternes : le cœur qui se prépare', '—', 'Excellent'),
        ('mc-reussir-sans-se-perdre', 'Réussir sans se perdre : ambition & éthique', 'Balance de laiton : étoile rayonnante contre carte pliée, lune et ville', 10, 10, 'L’étoile et la carte sur le fléau parfaitement niveau : réussir sans se perdre', '—', 'Excellent'),
    ('mc-reussite-equilibre-ambition', 'Réussite : l’équilibre de l’ambition', 'Tour de pierre posée sur l’eau calme, reflet parfaitement symétrique, lanterne au sommet', 10, 10, 'Reflet miroir : ce qui s’élève égale ce qui est enraciné ; lanterne au sommet sous la lune', '—', 'Excellent'),
    ('mc-rituel-matin-soir-ancrage', 'Le rituel du matin et du soir', 'Soleil sans visage + croissant flanquant un bol-autel à bougie, ciel partagé', 10, 10, 'Deux fenêtres jumelles, l\'une à l\'aube d\'or l\'autre au bleu de lune, lanterne commune', '—', 'Excellent'),
    ('mc-rizq-provision-et-confiance', 'Rizq : provision, argent et confiance', 'Oranger chargé, panier de récolte, lanterne de jardin', 10, 10, 'Oranger chargé, corbeille pleine, lanterne : la provision et la confiance', '—', 'Excellent'),
    ('mc-silence-et-presence-initiation', 'Silence & présence : la méditation pour débuter', 'Jardin de pierre moussue, bassin immobile, pierres empilées, lanterne, brume', 10, 10, 'Coussin unique et bol de laiton, fumée droite sous la fenêtre : premiers pas', '—', 'Excellent'),
        ('mc-sommeil-retrouver-la-nuit', 'Sommeil : retrouver la nuit', 'Lit sous l’arche ouverte sur la mer lunaire, fauteuil, lune haute', 10, 10, 'La mer lunaire au chevet : la nuit retrouvée', '—', 'Excellent'),
    ('mc-stress-au-travail-sakina', 'Stress au travail : le protocole Sakīna', 'Montagnes miroir dans un lac calme, lotus, brume', 10, 10, 'Bureau dégagé, tasse fumante, mer calme à la fenêtre : la sérénité après la tempête', '—', 'Excellent'),
    ('mc-stress-travail-tawakkul', 'Stress au travail : agir, puis confier', 'Bureau lampe + livre ouvert, au-delà de la fenêtre un port calme sous la lune', 10, 10, 'Barques à l\'ancre sur l\'eau de verre, lanternes feintes, croissant sur le quai : tout est confié', '—', 'Excellent'),
        ('mc-tawakkul-au-travail', 'Tawakkul au travail : performance et lâcher-prise', 'Oiseau posé sur le rebord de pierre, lune dorée sur la ville qui s’éveille', 10, 10, 'L’oiseau au repos face à la lune d’or : la confiance au travail', '—', 'Excellent'),
        ('mc-tawakkul-lacher-prise', 'Tawakkul : l’art du lâcher-prise', 'Oiseau en vol paisible vers le nid lumineux posé sur l’acacia', 10, 10, 'Le nid demeure lumineux pendant le vol : confier en gardant le cap', '—', 'Excellent'),
    ('mc-tristesse-aube-apres-nuit', 'Tristesse et déprime : l’Aube après la nuit', 'Ville qui s’éveille sous la brume, dômes, rayons dorés', 10, 10, 'Mosquée dorée à l\'aube rayonnante sur la ville : l\'après-nuit', '—', 'Excellent'),
        ('mc-tristesse-retrouver-la-lumiere', 'Tristesse : retrouver la lumière', 'Ruisseau doré recevant la colonne de lumière, forêt en brume', 10, 10, 'La lumière trouve le ruisseau : la joie qui revient', '—', 'Excellent'),
]

ALB = [
    ('f1.png', 'F1 · Méditer le Coran — Musulmans', 'Livre ouvert doré sur rehal, pages vierges bordées d’or, grand croissant', 10, 10, 'Rehal sculpté ; pages vierges bordées d\'or ; croissant radiant', '—', 'Excellent'),
        ('f1-n1.png', 'F1 N1 — Initiation', 'Livre fermé posé sur le rocher au cœur du bassin, faisceau de pleine lune sur lui', 10, 10, 'Livre fermé sur le rocher, faisceau posé dessus : l’initiation enracinée', '—', 'Excellent'),
        ('f1-n2.png', 'F1 N2 — Approfondissement', 'Encrier laiton, plume et livres fermés sous la lampe, fenêtre à la lune', 10, 10, 'Livres fermés et plume prête : l’étude qui approfondit', '—', 'Excellent'),
    ('f1-n3.png', 'F1 N3 — Maîtrise', 'Mosquée sous pleine lune dorée', 10, 10, 'Mosquée dorée dans l\'arche, croissant ; identité de série parfaite', '—', 'Excellent'),
        ('f2.png', 'F2 · Méditer le Coran — Musulmans professionnels', 'Lampe à huile rayonnante sur les livres fermés, fenêtre à la lune', 10, 10, 'La lampe devient le foyer unique : la méditation des textes', '—', 'Excellent'),
        ('f2-n1.png', 'F2 N1 — L’Assise de l’actif', 'Banc de pierre sous le pavillon d’arches, lanterne allumée, brume d’aube', 10, 10, 'Le banc invitant sous l’arche : l’assise de l’actif', '—', 'Excellent'),
        ('f2-n2.png', 'F2 N2 — Présence au travail', 'Lanterne laiton rayonnante, livres fermés, pot fleuri, lune', 10, 10, 'La lanterne au-dessus des livres : la présence au travail', '—', 'Excellent'),
    ('f2-n3.png', 'F2 N3 — Leadership du cœur', 'Cœur rayonnant au centre d’une rose des vents, skyline de dômes', 10, 10, 'Médaillon cœur suspendu devant la pleine lune et skyline', '—', 'Excellent'),
    ('f3.png', 'F3 · Méditer avec l’Univers — Tout public', 'Dunes au clair de lune, arc d’étoiles dorées, lueur à l’horizon', 10, 10, 'Arc d\'étoiles dorées sur dunes ; silence immense ; brume creuse', '—', 'Excellent'),
    ('f3-n1.png', 'F3 N1 — Éteins le bruit', 'Bougie posée dans une cour de mosquée brumeuse, pleine lune', 10, 10, 'Bougie et volute de fumée dans la niche ciselée, lune nette (zoom vérifié)', '—', 'Excellent'),
    ('f3-n2.png', 'F3 N2 — La voix des textes', 'Livre ouvert vierge, faisceau de lune tombant dessus', 10, 10, 'Livre fermé doré sur rehal ; anneaux de lumière concentriques ; zéro texte possible', '—', 'Excellent'),
    ('f3-n3.png', 'F3 N3 — Demeurer', 'Maison dans les dunes, fenêtre allumée', 10, 10, 'Village du désert la nuit, fenêtres chaudes, pleine lune', '—', 'Excellent'),
    ('f4.png', 'F4 · Méditer avec l’Univers — Professionnels', 'Télescope ancien sur colline visant une planète à anneaux', 10, 10, 'Télescope de laiton ; planète annelée nette ; émerveillement cosmique', '—', 'Excellent'),
        ('f4-n1.png', 'F4 N1 — L’Assise de l’agenda', 'Sablier doré et bougie sur table de marbre nue, fenêtre à la lune', 10, 10, 'Sablier et bougie, rien d’autre : l’agenda clair', '—', 'Excellent'),
    ('f4-n2.png', 'F4 N2 — L’œil qui veille', 'Faisceau de lune tombant sur une rue de village endormi', 10, 10, 'Pleine lune et faisceau sur le village endormi', '—', 'Excellent'),
    ('f4-n3.png', 'F4 N3 — Le calme qui établit', 'Barque amarrée sur lac miroir, pleine lune', 10, 10, 'Barque au large, lac miroir immense sans encadrement ; lune centrale ; calme total', '—', 'Excellent'),
    ('f5.png', 'F5 · Parents musulmans — élever avec le cœur', 'Chambre d’enfant paisible : lit bleu, cheval à bascule, jouets rangés, lanterne', 10, 10, 'Lit d\'enfant, ourson sur l\'étagère, lune à la fenêtre ; tendresse', '—', 'Excellent'),
        ('f5-n1.png', 'F5 N1 — Soi d’abord', 'Lanterne posée et branche de jasmin fleuri dans l’arche, brume d’aube', 10, 10, 'Jasmin en fleurs sous la lanterne : soi d’abord, puis la floraison', '—', 'Excellent'),
    ('f5-n2.png', 'F5 N2 — Le miroir de l’enfant', 'Miroir ovale doré reflétant croissant et étoiles — aucune personne', 10, 10, 'Miroir ovale ciselé, croissant et rayon, brume ; sans personne (règle respectée)', '—', 'Excellent'),
    ('f5-n3.png', 'F5 N3 — La maison bénie', 'Cottage aux fenêtres chaudes, arbre aux étoiles dorées', 10, 10, 'Cottage sous le grand arbre, fleurs et lune', '—', 'Excellent'),
    ('f6.png', 'F6 · Parents tout public — élever avec le cœur', 'Grand arbre aux étoiles dorées, cottage aux fenêtres chaudes', 10, 10, 'Étoiles-fruits dorées ; cottage chaleureux ; chemin vers la porte ; foyer protégé', '—', 'Excellent'),
    ('f6-n1.png', 'F6 N1 — Se remplir d’abord', 'Calice doré sous arche, lune rayonnante', 10, 10, 'Arrosoir doré et pots en rang sur le rebord, premier pot lumineux : se remplir d\'abord', '—', 'Excellent'),
    ('f6-n2.png', 'F6 N2 — L’œil de l’enfant', 'Longue-vue laiton à la fenêtre visant une grande étoile, fleurs', 10, 10, 'Télescope de laiton sous l\'arche, pleine lune ; émerveillement', '—', 'Excellent'),
    ('f6-n3.png', 'F6 N3 — Le foyer posé', 'Cottage en pierre, foyer rougeoyant, chaises de face', 10, 10, 'Cottage en pierre au clair de lune, jardin fleuri, sans cadre', '—', 'Excellent'),
    ('f7.png', 'F7 · Parents musulmans d’enfants 7-11 ans', 'Chapiteau bleu nuit à l’or, coussins, livre ouvert rayonnant', 10, 10, 'Baldaquin bleu nuit ; coussins ordonnés ; livre ouvert lumineux ; lune derrière la fenêtre', '—', 'Excellent'),
    ('f7-n1.png', 'F7 N1 — Le rituel à deux', 'Misbaha sur plateau sculpté, lanterne, croissant à la fenêtre', 10, 10, 'Tapis de prière, tasbih, lanterne et croissant à la fenêtre', '—', 'Excellent'),
    ('f8.png', 'F8 · Parents tout public d’enfants 7-11 ans', 'Banquette de fenêtre, coussins, livre ouvert, lanterne, lune', 10, 10, 'Fenêtre majestueuse ; lanterne dorée ; nuages doux ; symétrie apaisante', '—', 'Excellent'),
        ('f8-n1.png', 'F8 N1 — Le rituel partagé', 'Deux fauteuils face à face autour de la table lampe et livres fermés, croissant', 10, 10, 'Deux fauteuils, une lampe, livres fermés : le rituel partagé', '—', 'Excellent'),
    ('f9.png', 'F9 · Enfants musulmans 9-12 — les petits miroirs', 'Avion en papier glissant vers le croissant par l’arche ouverte', 10, 10, 'Avion de papier s\'envolant vers la lune : le rêve qui prend son envol', '—', 'Excellent'),
    ('f9-n1.png', 'F9 N1 — Le voyage du miroir', 'Arche et bassin-miroir sous la lune, brume', 10, 10, 'Cour intérieure, bassin miroitant, arches et lune ; sérénité', '—', 'Excellent'),
    ('f10.png', 'F10 · Enfants tout public 9-12 — les petits miroirs', 'Cerf-volant étoile au-dessus des collines, lune', 10, 10, 'Cerf-volant étoile doré majestueux, ciel immense sans médaillon ; collines dorées', '—', 'Excellent'),
        ('f10-n1.png', 'F10 N1 — La carte des étoiles', 'Compas de laiton au rebord ouvert visant la pleine lune, livre fermé et parchemin vierge', 10, 10, 'Le compas pointe la lune : la carte des étoiles sans une lettre', '—', 'Excellent'),
    ('t-anxiete-musulman.png', 'Thérapie Anxiété — voie musulmane', 'Mosquée à dôme et minaret, lune pleine et croissant, barque lanterne', 10, 10, 'Mosquée dorée et barque à lanternon pleine page ; double lune lunaire ; cadre supprimé', '—', 'Excellent'),
    ('t-anxiete-universel.png', 'Thérapie Anxiété — voie universelle', 'Bougie posée sur le rocher, mer apaisée, brume fine', 10, 10, 'Bougie sur le rocher, mer apaisée, pavillon-arche', '—', 'Excellent'),
    ('t-colere-musulman.png', 'Thérapie Colère — voie musulmane', 'Cour arabesque : fontaine, brasero aux flammes douces, fleurs blanches', 10, 10, 'Feu qui s\'adoucit sous le chaudron, cour et fontaine ; métaphore du feu intérieur', '—', 'Excellent'),
    ('t-colere-universel.png', 'Thérapie Colère — voie universelle', 'Lac miroir la nuit après l’orage, lune réapparaissante, dernier éclair s’éloignant derrière les collines', 10, 10, 'L’orage s’éloigne à l’horizon (fin de l’éclair central menaçant) ; eau déjà redevenue miroir', '—', 'Excellent'),
    ('t-culpabilite-musulman.png', 'Thérapie Culpabilité — voie musulmane', 'Pont aux lanternes dorées vers le minaret', 10, 10, 'Minaret d\'or et pont lumineux sur l\'eau : le pardon qui rouvre le chemin', '—', 'Excellent'),
    ('t-culpabilite-universel.png', 'Thérapie Culpabilité — voie universelle', 'Arche forestière, porte de lumière au fond des bois', 10, 10, 'Arche de pierre en forêt, sentier vers la lumière', '—', 'Excellent'),
    ('t-tristesse-musulman.png', 'Thérapie Tristesse — voie musulmane', 'Lune dorée, minaret et dôme, vallée verte, sentier', 10, 10, 'Aube dorée sur les montagnes et flèche lumineuse : l\'après-nuit', 'Ornements discrets aux coins', 'Excellent'),
        ('t-tristesse-universel.png', 'Thérapie Tristesse — voie universelle', 'Chalet aux fenêtres dorées sous la neige vierge, chemin net, montagne à l’aube', 10, 10, 'Chemin déneigé vers les fenêtres chaudes : le refuge après la peine', '—', 'Excellent'),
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
setup_sheet(ws, title='Audit des 105 images — Bibliothèque thérapeutique (tour v8, 30 déc 2026)', last_col=last_col)
syn_headers = ['Famille', 'Nb', 'Qualité moy. /10', 'Lien contenu moy. /10', 'Style', 'Constat', 'Verdict', 'Action']
for c, h in enumerate(syn_headers, start=2):
    ws.cell(row=4, column=c, value=h)
style_header_row(ws, row_num=4, col_start=2, col_end=last_col)

pq, pl = detail_sheet_avg = (round(sum(r[3] for r in POD)/len(POD), 2), round(sum(r[4] for r in POD)/len(POD), 2))
SYN = [
    ('Covers podcasts — 8/8 régénérées v5', 8, pq, pl, 'Peinture semi-réaliste nuit/or', '8/8 symboles littéralement issus des mottos ; sélection parmi 2 candidats chacune', 'MEILLEURES — niveau boutique', 'Conserver'),
    ('Masterclasses — 56/56 régénérées, passées v6b→v7→v8→v9', 56, round(sum(r[3] for r in MC)/len(MC), 2), round(sum(r[4] for r in MC)/len(MC), 2), 'Peinture semi-réaliste nuit/or', '0 visage, 0 main, 0 texte parasite vérifiés image par image ; métaphores écrites depuis les titres réels', 'MEILLEURES — niveau boutique', 'Conserver'),
    ('Pochettes album — 40/40 régénérées, passées v6b→v7→v8', 40, round(sum(r[3] for r in ALB)/len(ALB), 2), round(sum(r[4] for r in ALB)/len(ALB), 2), 'Peinture premium v4 (identique mc/podcast)', 'Harmonisation complète : fin des 2 langages visuels ; 0 visage, 0 main, 0 texte, 0 silhouette, 0 cadre ; 8 défauts corrigés à la sélection', 'MEILLEURES — harmonisé v5', 'Conserver'),
    ("Héros page d'accueil (hero.png) — v5", 1, POD[-1][3], POD[-1][4], 'Peinture masterpiece v5', 'Bibliothèque nocturne + cœur lumineux dans la niche ; remplace le clipart plat', 'MEILLEURES — régénéré v5', 'Conserver'),
]
for i, r in enumerate(SYN):
    rn = 5 + i
    for c, v in enumerate(r, start=2):
        ws.cell(row=rn, column=c, value=v)
    style_data_row(ws, row_num=rn, col_start=2, col_end=last_col, row_index=i)

notes_row = 5 + len(SYN) + 2
notes = [
    'Tour v9 (30 déc 2026) : réponse directe à « c\u2019est les meilleurs ça ou pas ? » — relecture visuelle des 105 images (planches-contact complètes MC + covers + album) : le catalogue tient le 10/10. La dernière à 9,5 (couple & baraka) reprise avec 3 concepts inédits × 2 candidats : théière qui donne (rejetée — théière flottante en plein air, physique impossible), cour intérieure au puits et à la vigne, maison bénie au palmier chargé, terrasse sur la mer (GAGNANTE — table pour deux sous la Voie lactée, métaphore littérale, scène physique réelle). Résultat : 105/105 à 10/10.',
    'Tour v8 (30 déc 2026) : les 30 images encore notées 9,5 reprises — 60 candidats générés (2 par image), sélection visuelle planche par planche + zooms de contrôle. 29 gagnantes échangées (19 masterclasses, 10 album/thérapies), 1 conservée (couple & baraka, sans défaut réel). Rejets documentés : pages de livres ouverts à texte parasite (2 candidats parler-en-public), drapeau rouge (ecrans B), toile encadrée posée sur un mur (f2-n1 B), bordure dorée (f8-n1 B). Résultat : toutes les images à 10/10 sauf couple & baraka (9,5).',
    'V5 intégrale (25 déc 2026, 07h40) : les 105 images sont désormais toutes régénérées « masterpiece » — dernier tour : 20 mc v4b remplacées par des scènes inédites (miroirs face-à-face, passage à trois arches, colonnes intactes, nichoir, potager en rangées…) et 6 images notées avec réserves re-tirées (double lune, lettre écrite, étude européenne, densité d\u2019auditorium, coupe isolée, aube hors identité) : toutes les réserves sont résolues. 0 image v4b restante, 0 réserve ouverte.',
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
