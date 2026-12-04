/**
 * CORRECTION 1 — Bonus : promesses non honorables (replay + PDF) et phrases « replay »
 * restées dans les contenus de segments.
 *
 * - Suppression des lignes bonus promettant un replay (rien n'est jamais enregistré),
 *   remplacées par un livrable réel, concret, adapté au thème de chaque masterclass.
 * - Rewording des mentions « PDF » vers les livrables réels du kit
 *   (le livret participant / le guide d'animation), sans marqueur de format.
 * - Les phrases « Le replay reste disponible trente jours… » lues à l'oral dans les
 *   contenus de segments sont réécrites vers le livret participant (promesse réelle).
 *
 * MC protégées (jamais touchées) : mc-ramadan-preparer-son-coeur, mc-stress-au-travail-sakina.
 * Exécution : cd /home/z/my-project && bun prisma/audit-fix/fix-mc-bonus.ts
 */
import { PrismaClient } from '@prisma/client';

const db = new PrismaClient();
const PROTECTED = new Set(['mc-ramadan-preparer-son-coeur', 'mc-stress-au-travail-sakina']);

/* ── 1. Lignes bonus : [ancienne ligne exacte, nouvelle ligne] ─────────────── */

const BONUS_OPS: Record<string, Array<[string, string]>> = {
  'mc-abondance-mental-argent': [
    ['PDF « Audit d’abondance » : la grille d’inventaire en deux colonnes — monétaire et non monétaire',
     'L’audit d’abondance du livret participant : la grille d’inventaire en deux colonnes — monétaire et non monétaire'],
    ['Replay accessible pendant 30 jours',
     'La liste des déclencheurs de comparaison repérés pendant la session, chacun avec sa parade écrite'],
  ],
  'mc-anxiete-apaisee-respirer-nommer': [
    ['Deux audios guidés (respiration 5 minutes, séance complète 15 minutes) + replay disponible 30 jours',
     'Deux audios guidés : la respiration de cinq minutes et la séance complète de quinze minutes'],
    ['PDF — Le protocole en une page : respiration 4-6, journal de nomination, réglages anti-rumination',
     'Le protocole en une page du livret participant : respiration 4-6, journal de nomination, réglages anti-rumination'],
  ],
  'mc-anxiete-presence-apaisante': [
    ['Le PDF feuille de route 21 jours : les trois temps quotidiens, les versets traduits et le tableau de suivi.',
     'La feuille de route 21 jours du livret participant : les trois temps quotidiens, les versets traduits et le tableau de suivi.'],
    ['Le replay intégral accessible 30 jours, avec les timecodes de chaque bloc.',
     'La fiche de la pratique guidée de présence, prête à projeter pendant vos quinze minutes du matin.'],
  ],
  'mc-burnout-rallumer-la-flamme': [
    ['PDF du protocole J en version pas-à-pas (4 pages)',
     'Le protocole J en pas-à-pas, quatre pages, dans le livret participant'],
    ['Tableau de suivi 21 jours (PDF imprimable)',
     'Le tableau de suivi 21 jours, imprimable, avec les trois niveaux de rallumage'],
    ['Replay disponible 30 jours',
     'La liste de vos signaux de surcharge relevés pendant la séance, à relire avant les semaines pleines'],
  ],
  'mc-burnout-travail-energie-baraka': [
    ["PDF « Cartographie d'énergie » : la grille d'audit utilisée en séance",
     "La cartographie d'énergie : la grille d'audit utilisée en séance, imprimable depuis le livret participant"],
    ['Replay accessible pendant 30 jours',
     "Vos deux restaurations prioritaires écrites pendant la séance, à poser dans l'agenda dès ce soir"],
  ],
  'mc-colere-apaiser-le-feu': [
    ['Le PDF « Protocole en 4 étapes » : signaux précurseurs, respiration, défusion, demande en quatre temps.',
     'Le protocole en quatre étapes du livret participant : signaux précurseurs, respiration, défusion, demande en quatre temps.'],
    ['Le replay intégral accessible 30 jours, avec les timecodes de chaque bloc.',
     'La carte de vos quatre signaux précurseurs notée pendant la séance, à relire avant la prochaine montée.'],
  ],
  'mc-colere-miroir-relationnel': [
    ['Le PDF feuille de route 21 jours : cartographie des déclencheurs, journal du miroir en cinq lignes, règles de prévention.',
     'La feuille de route 21 jours du livret participant : cartographie des déclencheurs, journal du miroir en cinq lignes, règles de prévention.'],
    ['Le replay intégral accessible 30 jours, avec les timecodes de chaque bloc.',
     'La scène au ralenti résumée en cinq lignes, prête à rejouer sur la prochaine situation réelle.'],
  ],
  'mc-couple-connexion-profonde': [
    ["PDF « Le dialogue réparateur » : les quatre temps avec exemples remplis",
     'Le dialogue réparateur du livret participant : les quatre temps avec exemples remplis'],
    ['Replay accessible pendant 30 jours',
     'Les dix micro-rituels de connexion classés par durée, à afficher côté frigo'],
  ],
  'mc-couple-et-baraka': [
    ['PDF — Le protocole du foyer : les trois gestes (parler juste, pardonner vite, bâtir ensemble) en une page',
     'Le protocole du foyer en une page : parler juste, pardonner vite, bâtir ensemble — dans le livret participant'],
    ['Guide de la réunion hebdomadaire de quinze minutes + replay disponible 30 jours',
     "Guide de la réunion hebdomadaire de quinze minutes, avec l'ordre du jour prêt à projeter"],
  ],
  'mc-culpabilite-auto-compassion': [
    ['Le PDF « Test de tri et formule de l’allié » : les trois questions, la séquence complète.',
     'Le test de tri et la formule de l’allié du livret participant : les trois questions, la séquence complète.'],
    ['Le replay intégral accessible 30 jours, avec les timecodes de chaque bloc.',
     'La liste de vos voix critiques relevée pendant la séance, chacune avec sa réponse d’allié.'],
  ],
  'mc-culpabilite-tawba-trois-actes': [
    ['Le PDF feuille de route 21 jours : les trois actes de la tawba, la lettre en trois colonnes et la règle de l’heure de souci.',
     'La feuille de route 21 jours du livret participant : les trois actes de la tawba, la lettre en trois colonnes et la règle de l’heure de souci.'],
    ['Le replay intégral accessible 30 jours, avec les timecodes de chaque bloc.',
     'La lettre en trois colonnes résumée sur une page, à refaire sur un second dossier dès la semaine deux.'],
  ],
  'mc-decider-clarte-mentale': [
    ['PDF « Matrice de décision » : le gabarit pondéré avec un exemple rempli',
     'La matrice de décision du livret participant : le gabarit pondéré avec un exemple rempli'],
    ['Replay accessible pendant 30 jours',
     'Vos cinq micro-choix à automatiser relevés pendant la séance, à valider dès dimanche'],
  ],
  'mc-decisions-et-silence': [
    ['PDF « Protocole de silence » : le déroulé de dix minutes, pas à pas',
     'Le protocole de silence du livret participant : le déroulé de dix minutes, pas à pas'],
    ['Replay accessible pendant 30 jours',
     'La fiche de votre décision en cours, avec le critère écrit et la date de relecture fixée'],
  ],
  'mc-deuil-mer-de-l-ame': [
    ['Le PDF feuille de route 21 jours : le journal des vagues, la munājāt du chagrin pas à pas et les trois rituels de souvenir.',
     'La feuille de route 21 jours du livret participant : le journal des vagues, la munājāt du chagrin pas à pas et les trois rituels de souvenir.'],
    ['Le replay intégral accessible 30 jours, avec les timecodes de chaque bloc.',
     'Les trois rituels de souvenir écrits pendant la séance, avec leurs dates déjà posées.'],
  ],
  'mc-deuil-traverser-la-perte': [
    ['Le PDF « Rituel de contenant » : durée, lieu, geste, fin — plus les variantes courtes.',
     'Le rituel de contenant du livret participant : durée, lieu, geste, fin — plus les variantes courtes.'],
    ['Le replay intégral accessible 30 jours, avec les timecodes de chaque bloc.',
     'Votre carnet des dates sensibles, avec le contenant choisi pour chacune.'],
  ],
  'mc-dhikr-du-coeur-methode': [
    ['PDF de la méthode en pas-à-pas (assise, séance complète, corridors)',
     'La méthode en pas-à-pas du livret participant : assise, séance complète, corridors'],
    ['Tableau de suivi 40 jours (PDF imprimable)',
     'Le tableau de suivi 40 jours, imprimable, avec la version minimale des jours pleins'],
    ['Replay disponible 30 jours',
     'Vos trois ancres quotidiennes choisies pendant la séance, à greffer sur des gestes existants'],
  ],
  'mc-dormir-en-paix-nuit-apaisee': [
    ['Le PDF feuille de route 21 jours : le rituel du coucher en trois étapes et le relevé du matin.',
     'La feuille de route 21 jours du livret participant : le rituel du coucher en trois étapes et le relevé du matin.'],
    ['Le replay intégral accessible 30 jours, avec les timecodes de chaque bloc.',
     'La fiche des trois minutes du réveil nocturne, résumée pour être sue sans allumer la lumière.'],
  ],
  'mc-ecrans-presence-numerique': [
    ['Le PDF feuille de route 21 jours : rites de seuil, plage d’écran assignée et heure de dhikr protégée.',
     'La feuille de route 21 jours du livret participant : rites de seuil, plage d’écran assignée et heure de dhikr protégée.'],
    ['Le replay intégral accessible 30 jours, avec les timecodes de chaque bloc.',
     'La liste de vos fenêtres de fuite relevée pendant la séance, avec le seuil choisi pour chacune.'],
  ],
  'mc-ecrans-sans-esclavage': [
    ['Le PDF audit d’attention : les trois mesures à relever, la grille de lecture et le choix de la fenêtre d’attaque.',
     'L’audit d’attention du livret participant : les trois mesures à relever, la grille de lecture et le choix de la fenêtre d’attaque.'],
    ['Le replay intégral accessible 30 jours, avec les timecodes de chaque bloc.',
     'Vos frictions choisies pendant la séance, dans l’ordre d’installation, chacune avec sa date.'],
  ],
  'mc-elever-un-enfant-serein': [
    ["PDF — Le thermostat du foyer : la carte de co-régulation, les quatre canaux et vos signaux d'alerte personnels",
     "Le thermostat du foyer, dans le livret participant : la carte de co-régulation, les quatre canaux et vos signaux d'alerte personnels"],
    ['Fiche des dix minutes du soir à afficher + replay disponible 30 jours',
     'La fiche des dix minutes du soir, à afficher au-dessus de la table de famille'],
  ],
  'mc-estime-de-soi-solide': [
    ['Le PDF « Restructuration en 3 étapes » avec un exemple complété de bout en bout.',
     'La restructuration en trois étapes du livret participant, avec un exemple complété de bout en bout.'],
    ['Le replay intégral accessible 30 jours, avec les timecodes de chaque bloc.',
     'Vos cinq preuves datées notées pendant la séance, à rallonger chaque soir.'],
  ],
  'mc-estime-miroir-interieur': [
    ['Le PDF feuille de route 21 jours : les quatre déclarations traduites, le journal des preuves et le protocole de recadrage.',
     'La feuille de route 21 jours du livret participant : les quatre déclarations traduites, le journal des preuves et le protocole de recadrage.'],
    ['Le replay intégral accessible 30 jours, avec les timecodes de chaque bloc.',
     'Votre phrase intérieure réécrite sur une carte, à relire chaque matin devant le miroir.'],
  ],
  'mc-etudiants-focus-et-sens': [
    ['La fiche bloc profond : préparation, trois règles, note de fin — une page (PDF).',
     'La fiche bloc profond : préparation, trois règles, note de fin — la page du livret participant.'],
    ['Le replay intégral avec la pratique guidée et les réponses indexées.',
     'Votre plan de révision type noté pendant la séance, avec vos créneaux de bloc déjà posés.'],
  ],
  'mc-habitudes-40-jours': [
    ['Le replay intégral des deux ateliers guidés, accessible trente jours.',
     "Vos trois gestes d'aménagement écrits pendant la séance, dont un à exécuter ce soir en trois minutes."],
  ],
  'mc-habitudes-baraka-40-jours': [
    ['PDF du système complet (triptyque, feuille de départ, tableau 40 jours)',
     'Le système complet du livret participant : triptyque, feuille de départ, tableau 40 jours'],
    ["Checklist des creux d’istighfār (PDF imprimable)",
     'La checklist des creux d’istighfār, imprimable, avec les greffes choisies pour chacun'],
    ['Replay disponible 30 jours',
     'Vos déclencheurs de chute notés pendant la séance, avec la version minimale de reprise'],
  ],
  'mc-jeunes-focus-et-baraka': [
    ['Le PDF feuille de route 21 jours : la semaine type de l’étudiant, sessions rythmées et carnet de grâces.',
     'La feuille de route 21 jours du livret participant : la semaine type de l’étudiant, sessions rythmées et carnet de grâces.'],
    ['Le replay intégral accessible 30 jours, avec les timecodes de chaque bloc.',
     'Votre plan de semaine type résumé sur une carte, à photographier et coller sur le bureau.'],
  ],
  'mc-khushu-priere-vivante': [
    ['Le PDF feuille de route 21 jours : le seuil avant la salāt, les deux prières travaillées et le relevé du soir.',
     'La feuille de route 21 jours du livret participant : le seuil avant la salāt, les deux prières travaillées et le relevé du soir.'],
    ['Le replay intégral accessible 30 jours, avec les timecodes de chaque bloc.',
     'Vos trois seuils de salāt notés pendant la séance, à tenir dès la prochaine prière.'],
  ],
  'mc-lacher-prise-art-d-accepter': [
    ['Le replay intégral de la pratique guidée, accessible trente jours.',
     'Vos batailles non choisies relevées pendant la séance, à relire les jours de tension.'],
  ],
  'mc-leadership-du-coeur': [
    ["PDF « La grille d'équité » : critères, exemples et erreurs fréquentes pour vos arbitrages",
     "La grille d'équité du livret participant : critères, exemples et erreurs fréquentes pour vos arbitrages"],
    ['Replay accessible pendant 30 jours',
     "Le compte rendu de votre shûrâ d'entraînement, avec la décision retenue et sa date de revue"],
  ],
  'mc-meditation-construire-sa-pratique': [
    ['Le replay intégral des pratiques guidées, accessible trente jours.',
     'Vos trois doses de plancher écrites pendant la séance, chacune avec son lieu et son déclencheur.'],
  ],
  'mc-pardon-liberation-du-coeur': [
    ['Le PDF feuille de route 21 jours : le tri du fardeau, les actes de pardon et le relevé du poids.',
     'La feuille de route 21 jours du livret participant : le tri du fardeau, les actes de pardon et le relevé du poids.'],
    ['Le replay intégral accessible 30 jours, avec les timecodes de chaque bloc.',
     'Votre relevé du poids noté pendant la séance, à comparer à la relecture du jour vingt et un.'],
  ],
  'mc-pardon-se-liberer': [
    ['Le PDF des trois notions : pardon, réconciliation, renoncement à la vengeance, avec les critères de décision et les cas limites.',
     'Les trois notions du livret participant : pardon, réconciliation, renoncement à la vengeance, avec les critères de décision et les cas limites.'],
    ['Le replay intégral accessible 30 jours, avec les timecodes de chaque bloc.',
     'Vos lettres non envoyées planifiées, avec leur passe d’écriture et leur lieu sûr.'],
  ],
  'mc-parent-serenite-education': [
    ['PDF « Scripts de phrases » : les reformulations types pour matinée, écran et conflits',
     'Les scripts de phrases du livret participant : les reformulations types pour matinée, écran et conflits'],
    ['Replay accessible pendant 30 jours',
     'Vos scènes chaudes relevées pendant la séance, avec le script choisi pour chacune'],
  ],
  'mc-parler-en-public-baraka': [
    ['Le PDF feuille de route 21 jours : l’échelle d’exposition en cinq paliers et le débrief en trois lignes.',
     'La feuille de route 21 jours du livret participant : l’échelle d’exposition en cinq paliers et le débrief en trois lignes.'],
    ['Le replay intégral accessible 30 jours, avec les timecodes de chaque bloc.',
     'Vos trois paliers d’exposition datés pendant la séance, du plus léger au plus exigeant.'],
  ],
  'mc-qiyam-batir-ses-nuits': [
    ['PDF du protocole Q en pas-à-pas (trois segments, versions debout et assise)',
     'Le protocole Q en pas-à-pas du livret participant : trois segments, versions debout et assise'],
    ['Tableau de suivi 21 jours (PDF imprimable)',
     'Le tableau de suivi 21 jours, imprimable, avec la version minimale des nuits courtes'],
    ['Replay disponible 30 jours',
     'Vos créneaux de nuit testés pendant la séance, avec l’heure de coucher associée'],
  ],
  'mc-reussir-sans-se-perdre': [
    ["PDF « Le filtre d'iḥsān en dix questions » à appliquer à toute décision professionnelle",
     "Le filtre d'iḥsān en dix questions du livret participant, à appliquer à toute décision professionnelle"],
    ['Replay accessible pendant 30 jours',
     'Votre charte de limites remplie pendant la séance, avec la clause de revue du premier dimanche'],
  ],
  'mc-rituel-matin-soir-ancrage': [
    ['Le replay intégral de la pratique guidée du matin, accessible trente jours.',
     'Vos deux ancrages de seuil écrits pendant la séance, un pour le matin, un pour le soir.'],
  ],
  'mc-rizq-provision-et-confiance': [
    ["PDF « Audit du rizq » : la grille d'inventaire — colonne monétaire et colonne non monétaire",
     "L'audit du rizq du livret participant : la grille d'inventaire — colonne monétaire et colonne non monétaire"],
    ['Replay accessible pendant 30 jours',
     'Vos provisions non monétaires relevées pendant la séance, à rallonger chaque soir'],
  ],
  'mc-silence-et-presence-initiation': [
    ['Le récapitulatif des trois exercices avec durées et consignes exactes (PDF, 2 pages).',
     'Le récapitulatif des trois exercices du livret participant, avec durées et consignes exactes.'],
    ['Le replay intégral de la session, accessible 30 jours.',
     'Vos créneaux de silence choisis pendant la séance, chacun avec son lieu de pratique.'],
  ],
  'mc-sommeil-retrouver-la-nuit': [
    ['La routine de coucher complète sur une page, avec les quatre temps chronométrés (PDF).',
     'La routine de coucher complète du livret participant, avec les quatre temps chronométrés.'],
    ['Le replay intégral, pratique guidée et rituel indexés dans le temps.',
     'Vos seuils de décharge écrits pendant la séance, à tenir dès ce soir.'],
  ],
  'mc-tawakkul-au-travail': [
    ['PDF « Le Protocole U pas à pas », avec les formulations du dépôt',
     'Le protocole U pas à pas du livret participant, avec les formulations du dépôt'],
    ['Replay accessible pendant 30 jours',
     'Vos trois dossiers répartis en cases pendant la séance, avec l’acte de main de chacun'],
  ],
  'mc-tawakkul-lacher-prise': [
    ['PDF du protocole U en pas-à-pas (grille à trois cases incluse)',
     'Le protocole U en pas-à-pas du livret participant, grille à trois cases incluse'],
    ['Tableau de suivi 21 jours (PDF imprimable)',
     'Le tableau de suivi 21 jours, imprimable, avec la case de remise du soir'],
    ['Replay disponible 30 jours',
     'Vos tests de la nuit notés pendant la séance, à relire à trois heures si le sujet rouvre'],
  ],
  'mc-tristesse-aube-apres-nuit': [
    ['Le PDF feuille de route 21 jours : le rituel d’aube minimal, les versets de la sourate traduits et le journal d’état.',
     'La feuille de route 21 jours du livret participant : le rituel d’aube minimal, les versets de la sourate traduits et le journal d’état.'],
    ['Le replay intégral accessible 30 jours, avec les timecodes de chaque bloc.',
     'Votre rituel d’aube minimal résumé sur une carte, posée près de la lampe du réveil.'],
  ],
  'mc-tristesse-retrouver-la-lumiere': [
    ['Le PDF « Cercle du retrait et plan 21 jours » : cartographie, colonnes de suivi, règles de relance.',
     'Le cercle du retrait et le plan 21 jours du livret participant : cartographie, colonnes de suivi, règles de relance.'],
    ['Le replay intégral accessible 30 jours, avec les timecodes de chaque bloc.',
     'Vos micro-actions les plus légères notées pendant la séance, pour les jours sans prise.'],
  ],
};

/* ── 2. Phrases « replay » dans les contenus de segments ───────────────────── */

const CONTENT_OPS: Record<string, Array<[string, string]>> = {
  'mc-abondance-mental-argent': [
    ['Le replay reste disponible trente jours.',
     'Le livret participant vous attend sous vingt-quatre heures, audit et seuils inclus.'],
  ],
  'mc-anxiete-presence-apaisante': [
    ['Le replay reste disponible trente jours : refaites la pratique guidée en autonomie dès la première semaine',
     'Le livret participant reprend la pratique guidée pas à pas : refaites-la en autonomie dès la première semaine'],
  ],
  'mc-burnout-rallumer-la-flamme': [
    ['le replay reste disponible trente jours — revoyez la pratique guidée seule, autant de fois que nécessaire.',
     'le livret reprend la pratique guidée pas à pas — revenez-y seul, autant de fois que nécessaire.'],
  ],
  'mc-burnout-recuperer-l-energie': [
    ['Le replay reste disponible trente jours — refaites le body scan en autonomie dès cette semaine.',
     'Le livret reprend le body scan pas à pas — refaites-le en autonomie dès cette semaine.'],
  ],
  'mc-burnout-travail-energie-baraka': [
    ['Le replay reste disponible trente jours ; refaites la cartographie en semaine deux',
     'Le livret reprend la cartographie pas à pas ; refaites-la en semaine deux'],
  ],
  'mc-colere-apaiser-le-feu': [
    ['Le replay reste disponible trente jours pour refaire la pratique guidée en autonomie.',
     'Le livret reprend le protocole pas à pas pour refaire la pratique guidée en autonomie.'],
  ],
  'mc-colere-miroir-relationnel': [
    ['Le replay reste disponible trente jours ; la pratique guidée de la scène se refait en autonomie dès la première semaine.',
     'Le livret reprend la scène au ralenti pas à pas ; la pratique guidée se refait en autonomie dès la première semaine.'],
  ],
  'mc-couple-connexion-profonde': [
    ['Le replay reste disponible trente jours.',
     'Le livret participant, avec le pacte et les rituels, vous attend sous vingt-quatre heures.'],
  ],
  'mc-culpabilite-auto-compassion': [
    ['Le replay reste disponible trente jours pour refaire la pratique guidée en autonomie.',
     'Le livret reprend la séquence pas à pas pour refaire la pratique guidée en autonomie.'],
  ],
  'mc-culpabilite-tawba-trois-actes': [
    ['Le replay reste disponible trente jours ; refaites la lettre des trois colonnes sur un second dossier dès la semaine deux.',
     'Le livret reprend les trois actes pas à pas ; refaites la lettre des trois colonnes sur un second dossier dès la semaine deux.'],
  ],
  'mc-decider-clarte-mentale': [
    ['Le replay reste disponible trente jours.',
     'Le livret participant, avec la matrice et la fiche, vous attend sous vingt-quatre heures.'],
  ],
  'mc-decisions-et-silence': [
    ['Le replay reste disponible trente jours ; refaites la pratique guidée sur une seconde décision en semaine deux',
     'Le livret reprend le protocole pas à pas ; refaites la pratique guidée sur une seconde décision en semaine deux'],
  ],
  'mc-deuil-mer-de-l-ame': [
    ['Le replay reste disponible trente jours ; la pratique se refait en autonomie dès la première semaine.',
     'Le livret reprend la munājāt pas à pas ; la pratique se refait en autonomie dès la première semaine.'],
  ],
  'mc-deuil-traverser-la-perte': [
    ['Le replay reste disponible trente jours pour refaire la pratique guidée en autonomie.',
     'Le livret reprend le rituel de contenant pas à pas pour refaire la pratique guidée en autonomie.'],
  ],
  'mc-dhikr-du-coeur-methode': [
    ['elle ne le remplace jamais. replay reste disponible trente jours.',
     'elle ne le remplace jamais. Le livret reprend la séance complète pas à pas.'],
  ],
  'mc-dormir-en-paix-nuit-apaisee': [
    ['Le replay et les bonus vous attendent.',
     'Le livret et les bonus vous attendent.'],
  ],
  'mc-ecrans-presence-numerique': [
    ['Le replay et les bonus vous attendent.',
     'Le livret et les bonus vous attendent.'],
  ],
  'mc-ecrans-sans-esclavage': [
    ['Le replay reste disponible trente jours : refaites l',
     'Le livret reprend l’audit pas à pas : refaites l'],
  ],
  'mc-estime-de-soi-solide': [
    ['Le replay reste disponible trente jours pour refaire la pratique guidée en autonomie.',
     'Le livret reprend la restructuration pas à pas pour refaire la pratique guidée en autonomie.'],
  ],
  'mc-estime-miroir-interieur': [
    ['Le replay reste disponible trente jours ; refaites la pratique guidée sur une seconde phrase dès la première semaine.',
     'Le livret reprend la méditation pas à pas ; refaites la pratique guidée sur une seconde phrase dès la première semaine.'],
  ],
  'mc-habitudes-40-jours': [
    ['Le replay reste disponible trente jours — refaites les deux ateliers en autonomie avant de lancer votre deuxième habitude au jour 40.',
     'Le livret reprend les deux ateliers pas à pas — refaites-les en autonomie avant de lancer votre deuxième habitude au jour 40.'],
  ],
  'mc-habitudes-baraka-40-jours': [
    ['La formation indiquée prolonge ce travail sur 24 épisodes ; le replay reste disponible trente jours.',
     'La formation indiquée prolonge ce travail sur 24 épisodes ; le livret reprend la séance du shukr pas à pas.'],
  ],
  'mc-jeunes-focus-et-baraka': [
    ['Le replay et les bonus vous attendent, avec les timecodes de chaque bloc.',
     'Le livret et les bonus vous attendent, avec la fiche de session rythmée prête à recopier.'],
  ],
  'mc-khushu-priere-vivante': [
    ['Le replay et ses timecodes vous attendent, les bonus sont dans votre espace.',
     'Le livret et les bonus vous attendent, prêts à être recopiés ce soir.'],
  ],
  'mc-lacher-prise-art-d-accepter': [
    ['Le replay reste disponible trente jours — rejouez la pratique guidée en autonomie dès cette semaine.',
     'Le livret reprend la carte de défusion pas à pas — rejouez la pratique guidée en autonomie dès cette semaine.'],
  ],
  'mc-leadership-du-coeur': [
    ["Le replay reste disponible trente jours ; la grille d'équité et le template de shûrâ se réutilisent tels quels",
     'Le livret reprend la grille et le déroulé pas à pas ; ils se réutilisent tels quels'],
  ],
  'mc-meditation-construire-sa-pratique': [
    ['Le replay reste disponible trente jours : rejouez les pratiques guidées en autonomie dès la première semaine.',
     'Le livret reprend les déroulés pas à pas : rejouez les pratiques guidées en autonomie dès la première semaine.'],
  ],
  'mc-pardon-liberation-du-coeur': [
    ['Le replay et les bonus vous attendent.',
     'Le livret et les bonus vous attendent.'],
  ],
  'mc-pardon-se-liberer': [
    ['Le replay reste disponible trente jours : refaites la lettre en autonomie dès la première semaine',
     'Le livret reprend la lettre pas à pas : refaites-la en autonomie dès la première semaine'],
  ],
  'mc-parent-serenite-education': [
    ['Le replay reste disponible trente jours.',
     'Le livret participant, avec les scripts et les routines, vous attend sous vingt-quatre heures.'],
  ],
  'mc-parler-en-public-baraka': [
    ['Le replay et les bonus vous attendent, avec les timecodes de chaque bloc.',
     'Le livret et les bonus vous attendent, avec le rituel de scène prêt à recopier.'],
  ],
  'mc-qiyam-batir-ses-nuits': [
    ['sur 24 épisodes ; le Une limite',
     'sur 24 épisodes. Une limite'],
    ['pas. replay reste disponible trente jours — la pratique guidée s’y regarde seule, autant de fois que votre nuit le demande.',
     'pas. Le livret reprend le protocole pas à pas — la pratique guidée s’y déroule seule, autant de fois que votre nuit le demande.'],
  ],
  'mc-reussir-sans-se-perdre': [
    ['Si vous revoyez cette masterclass en replay, respectez la même coupure',
     'Si vous refaites cette séance un autre jour, respectez la même coupure'],
    ["Le replay reste disponible trente jours : refaites les deux pratiques guidées, c'est à ce passage que les critères deviennent des réflexes.",
     "Le livret reprend les deux pratiques pas à pas : refaites-les, c'est à ce passage que les critères deviennent des réflexes."],
  ],
  'mc-rituel-matin-soir-ancrage': [
    ['Le replay reste disponible trente jours — refaites la pratique guidée du matin en autonomie dès cette semaine.',
     'Le livret reprend les rituels pas à pas — refaites la pratique guidée du matin en autonomie dès cette semaine.'],
  ],
  'mc-rizq-provision-et-confiance': [
    ['Et si vous revoyez cette séance en replay, tenez la même règle',
     'Et si vous refaites cette séance un autre jour, tenez la même règle'],
    ["jamais. replay reste disponible trente jours ; refaites l'audit complet au jour vingt et un",
     "jamais. Le livret reprend l'audit pas à pas ; refaites-le complet au jour vingt et un"],
  ],
  'mc-tawakkul-au-travail': [
    ['Le replay reste disponible trente jours : refaites la pratique guidée du bloc quatre sur un second dossier en semaine deux',
     'Le livret reprend le protocole pas à pas : refaites la pratique guidée du bloc quatre sur un second dossier en semaine deux'],
  ],
  'mc-tawakkul-lacher-prise': [
    ['La formation indiquée prolonge ce travail sur 24 épisodes ; le replay reste disponible trente jours.',
     'La formation indiquée prolonge ce travail sur 24 épisodes ; le livret reprend la recentralisation pas à pas.'],
  ],
  'mc-tristesse-aube-apres-nuit': [
    ['Le replay reste disponible trente jours ; refaites la pratique guidée au matin, dès la première semaine.',
     'Le livret reprend le rituel d’aube pas à pas ; refaites la pratique guidée au matin, dès la première semaine.'],
  ],
  'mc-tristesse-retrouver-la-lumiere': [
    ['Le replay reste disponible trente jours pour refaire la pratique guidée en autonomie.',
     'Le livret reprend la remise en route pas à pas pour refaire la pratique guidée en autonomie.'],
  ],
};

function replaceOnce(haystack: string, find: string, replace: string, where: string): string {
  const first = haystack.indexOf(find);
  if (first < 0) throw new Error(`INTROUVABLE (${where}) : ${JSON.stringify(find.slice(0, 90))}`);
  const second = haystack.indexOf(find, first + 1);
  if (second >= 0) throw new Error(`NON UNIQUE (${where}) : ${JSON.stringify(find.slice(0, 90))}`);
  return haystack.slice(0, first) + replace + haystack.slice(first + find.length);
}

async function main() {
  const rows = await db.masterclass.findMany({
    select: { id: true, slug: true, bonus: true, segments: true },
    orderBy: { slug: 'asc' },
  });

  const touched = new Set<string>([...Object.keys(BONUS_OPS), ...Object.keys(CONTENT_OPS)]);
  for (const slug of touched) {
    if (PROTECTED.has(slug)) throw new Error(`Opération sur une masterclass protégée : ${slug}`);
  }

  let bonusLines = 0, contentLines = 0;

  for (const row of rows as any[]) {
    const slug: string = row.slug;
    if (PROTECTED.has(slug)) continue;

    const bonus: string[] = JSON.parse(row.bonus || '[]');
    const segs: Array<{ t: string; title: string; objective: string; content: string }> = JSON.parse(row.segments);
    let changed = false;

    // 1. lignes bonus
    for (const [find, replace] of BONUS_OPS[slug] ?? []) {
      const idx = bonus.findIndex((b) => b === find);
      if (idx < 0) throw new Error(`BONUS INTROUVABLE (${slug}) : ${JSON.stringify(find.slice(0, 90))}`);
      if (bonus.filter((b) => b === find).length > 1) throw new Error(`BONUS NON UNIQUE (${slug}) : ${find}`);
      bonus[idx] = replace;
      bonusLines++;
      changed = true;
    }

    // 2. phrases replay dans les contenus
    for (const [find, replace] of CONTENT_OPS[slug] ?? []) {
      for (const s of segs) {
        if (s.content.includes(find)) {
          s.content = replaceOnce(s.content, find, replace, `${slug} / « ${s.title} »`);
          contentLines++;
          changed = true;
        }
      }
    }

    if (changed) {
      await db.masterclass.update({
        where: { slug },
        data: { bonus: JSON.stringify(bonus), segments: JSON.stringify(segs) },
      });
    }
  }

  console.log(`Lignes bonus réécrites : ${bonusLines}`);
  console.log(`Phrases « replay » réécrites dans les contenus : ${contentLines}`);

  // Vérification
  const after = await db.masterclass.findMany({ select: { slug: true, bonus: true, segments: true } });
  let badBonus = 0, badContent = 0;
  for (const r of after as any[]) {
    if (PROTECTED.has(r.slug)) continue;
    const bonus = JSON.parse(r.bonus || '[]') as string[];
    const segs = JSON.parse(r.segments) as Array<{ content: string }>;
    for (const b of bonus) {
      if (/replay/i.test(b)) { badBonus++; console.log('REPLAY BONUS RESTANT:', r.slug, '|', b); }
      if (/PDF/i.test(b)) { badBonus++; console.log('PDF BONUS RESTANT:', r.slug, '|', b); }
    }
    for (const s of segs) {
      if (/replay/i.test(s.content)) { badContent++; console.log('REPLAY CONTENU RESTANT:', r.slug, '|', s.title); }
    }
  }
  console.log(`Mentions replay/PDF restantes (hors MC protégées) — bonus : ${badBonus}, contenus : ${badContent}`);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => db.$disconnect());
