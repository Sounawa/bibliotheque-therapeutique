/**
 * PROTOCOLES P1 — B à K (famille clinique)
 * Rédigé selon le contrat de types.ts (calibré sur PROTOCOLE_A).
 * Règles respectées : scripts verbatim entre « guillemets », 60-160 mots par phase,
 * HTML simple (<strong>, <em>, <br><br>), aucune citation arabe re-transcrite de mémoire,
 * aucune promesse de guérison, orientation professionnelle explicite sur les sujets à risque.
 */

import { ProtocoleDef } from "./types";

export const PROTOCOLES_P1: ProtocoleDef[] = [
  {
    id: "B",
    nom: "Anxiété — La Présence Apaisante",
    famille: "clinique",
    verset: "13:28, 65:2-3",
    duree: "40'",
    consigne:
      "Le rythme du dhikr comme régulateur du système nerveux ; l'horizon du long terme remet chaque angoisse à sa taille.",
    objectif:
      "Installer le dhikr rythmé et compté comme régulateur du système nerveux, puis replacer l'angoisse à sa taille réelle par une exposition légère au pire scénario et par l'horizon du long terme.",
    materiel:
      "Pièce calme à porte fermable · deux chaises en angle · carnet et stylo du participant · verre d'eau · minuteur discret",
    securite:
      "Si l'anxiété s'accompagne de crises de panique quotidiennes, d'agoraphobie installée, de troubles du sommeil majeurs ou d'une consommation d'anxiolytiques en augmentation, un suivi médical ou psychothérapeutique est requis : cette séance s'ajoute au suivi, elle ne le remplace jamais. Aucune promesse d'apaisement garanti : l'objectif est un entraînement, pas une suppression de l'angoisse.",
    publicCible: "musulman",
    trancheAge: "Adultes",
    paire: "W",
    deroule: [
      {
        nom: "Accueil et mesure de l'agitation",
        duree: "5 min",
        corps:
          "Demandez : « Sur une échelle de 0 à 10, à quel point l'anxiété vous traverse cette semaine ? » Notez le chiffre — il servira de repère en fin de séance.<br><br>Installez le cadre : « Aujourd'hui, nous n'allons pas chasser l'angoisse. Nous allons apprendre un rythme qui l'apaise, et remettre ce que vous craignez à sa vraie taille. »<br><br>Rappel de sécurité en une phrase : « Si l'anxiété vous empêche de sortir de chez vous ou de dormir la plupart des nuits, cette séance s'ajoute à un suivi professionnel — elle ne le remplace jamais. »<br><br>Observez les mains et la respiration du participant : ce sont vos indicateurs de départ. Si l'agitation est très haute, allongez le silence d'accueil de deux minutes avant de parler.",
      },
      {
        nom: "Dhikr rythmé — le régulateur",
        duree: "10 min",
        corps:
          "Installez la posture : deux pieds au sol, dos soutenu, paumes ouvertes sur les cuisses.<br><br>Guidez d'abord le souffle : inspiration 4 temps, expiration 6 temps, trois cycles. « L'expiration plus longue que l'inspiration : c'est elle qui indique au corps qu'il peut relâcher. »<br><br>Introduisez ensuite le dhikr rythmé : « Choisissez une formule courte que vous connaissez — par exemple une formule d'istighfār que vous récitez habituellement. Répétez-la mentalement en suivant votre expiration : une répétition par souffle. Comptez les cycles : dix, puis dix encore. »<br><br>Faites trois séries de dix, avec une pause de silence entre chaque série. Si la pensée fuit vers l'inquiétude, ne corrigez pas brutalement : « Ramenez simplement le compteur à un, sans vous reprocher la dérive. »<br><br>Ce que vous observez : épaules qui descendent, souffle qui s'allonge. Ne commentez pas pendant l'exercice ; notez pour la clôture.",
      },
      {
        nom: "La carte de l'angoisse",
        duree: "5 min",
        corps:
          "Sortez le carnet. Demandez au participant de noter <strong>une seule</strong> inquiétude actuelle, la plus pesante, en une phrase concrète : « Ce n'est pas “tout va mal” — quoi, exactement ? Le rendez-vous ? L'argent ? Un proche ? »<br><br>Faites poser trois questions d'échelle à cette inquiétude écrite : « Quelle probabilité réelle, sur 100 ? Si elle arrivait, que pourriez-vous encore faire ? Dans combien de temps appartiendra-t-elle au passé ? »<br><br>Chaque réponse s'écrit sous la phrase. Vous ne débattez pas du contenu : « Je ne vais pas vous convaincre — c'est votre main qui écrit, c'est votre regard qui relira. »<br><br>Gardez la feuille visible : elle sert à la phase suivante. Si une deuxième inquiétude surgit, notez-la en marge et revenez à la première — une séance, une cible.",
      },
      {
        nom: "Exposition légère — le pire scénario replacé",
        duree: "10 min",
        corps:
          "Annoncez et faites accepter : « Nous allons regarder le pire scénario pendant deux minutes — pas pour y rester, pour le replacer à sa taille. Êtes-vous d'accord ? » En cas de refus, restez sur la carte précédente : c'est déjà un travail suffisant.<br><br>Deux minutes de formulation complète du pire, à voix haute, en une phrase entière. Vous écoutez sans réagir, sans rassurer.<br><br>Repli guidé immédiat : main sur le sternum, dhikr de la phase précédente, deux séries de dix cycles. Puis trois questions notées : « Que resterait-il debout autour de cette scène ? Qui pourrait vous aider si elle arrivait ? Quel est le scénario le plus probable, lui ? »<br><br>Clôturez explicitement : « Le pire a été regardé et mesuré ; il retourne à sa place. Le dhikr reste votre porte de sortie — elle fonctionne. » Si l'activation reste haute — souffle court, mains moites — allongez le dhikr avant de poursuivre.",
      },
      {
        nom: "L'horizon du long terme (65:2-3)",
        duree: "5 min",
        corps:
          "Reprenez la feuille du pire scénario et posez la question du temps : « Où en sera cette même inquiétude dans trois ans ? » Laissez la question agir — elle décentre plus qu'elle ne console.<br><br>Introduisez le verset par sa référence : « En 65:2-3, il est dit à celui qui craint Dieu qu'une issue lui sera donnée et qu'il recevra de là où il ne comptait pas. Relisez-le chez vous dans une traduction fiable — je ne le récite pas pour vous : ce verset doit être le vôtre. »<br><br>Formulez le lien sans promesse : « Ce verset ne dit pas que rien n'arrivera. Il dit que l'issue existe et qu'elle peut venir de là où votre angoisse ne regarde pas. »<br><br>Faites écrire une phrase-personnelle du type : mon horizon n'est pas cette semaine. Elle sera relue chaque matin, avec le dhikr compté.",
      },
      {
        nom: "Clôture et prescription de la semaine",
        duree: "5 min",
        corps:
          "Reprenez l'échelle de départ : « Toujours le même chiffre ? Un de moins ? Un écart modeste est une marche gagnée. »<br><br>Prescription en doses précises : dhikr compté — deux séries de dix cycles, deux fois par jour, au lever et avant le coucher ; la feuille du pire scénario relue une fois par jour au maximum, jamais la nuit. « La règle est simple : quand l'angoisse monte, vous comptez dix cycles avant toute décision. »<br><br>Rappelez la vigilance : si troubles du sommeil ou évitements s'installent entre deux séances, contact avant de poursuivre, et orientation vers un suivi si nécessaire.<br><br>Terminez par une munajat brève et silencieuse, chacun pour soi. Fixez le rendez-vous suivant avant que le participant ne quitte la pièce.",
      },
    ],
  },
  {
    id: "C",
    nom: "Dépression — L'Aube après la Nuit",
    famille: "clinique",
    verset: "93:1-11, 12:86",
    duree: "40' (jamais < 30')",
    consigne:
      "La perspective temporelle coranique : la nuit n'est pas l'état naturel. L'anhédonie totale (3 semaines+) = orientation systématique.",
    objectif:
      "Réinstaller la perspective temporelle de la sourate 93 — la nuit n'est pas l'état naturel —, déverser la plainte par écrit vers Dieu, puis choisir UNE micro-action d'activation réellement faisable cette semaine.",
    materiel:
      "Pièce calme, lumière douce · deux chaises en angle · carnet et stylo · feuille de travail vierge · verre d'eau",
    securite:
      "Anhédonie totale depuis trois semaines ou plus, idées noires, idéation suicidaire, deuil récent compliqué : orientation systématique vers un médecin ou psychothérapeute AVANT toute poursuite de ce protocole. La séance s'ajoute au suivi, elle ne le remplace jamais. Ne jamais promettre la sortie de la dépression ; ne jamais suggérer d'arrêter un traitement en cours.",
    publicCible: "musulman",
    trancheAge: "Adultes",
    paire: "X",
    deroule: [
      {
        nom: "Accueil et dépistage de sécurité",
        duree: "7 min",
        corps:
          "Accueillez sans attendre de « bonne énergie » : la séance avance à la vitesse du participant, jamais au-delà.<br><br>Effectuez le dépistage de sécurité à voix haute, calmement : « Depuis combien de temps rien ne vous fait plus plaisir — ni repas, ni rencontre, ni réussite ? » Si la réponse atteint trois semaines ou plus, ou si des idées de mort apparaissent, annoncez-le clairement : « Alors mon premier travail est de vous orienter vers un suivi médical ou une psychothérapie. Cette séance peut s'ajouter à ce suivi ; elle ne le remplacera jamais. »<br><br>Si le dépistage est négatif, posez le cadre : « Aujourd'hui : comprendre la nuit, écrire la plainte, choisir une seule micro-action. Rien de plus. »<br><br>Notez l'humeur de départ sur 10 : elle servira de repère en clôture. Ne demandez pas de « motivations » : le protocole fonctionne sans elles.",
      },
      {
        nom: "Sourate 93 — la nuit n'est pas l'état naturel",
        duree: "10 min",
        corps:
          "Annoncez la perspective temporelle : « Nous allons lire la structure de la sourate 93 — Ad-Duḥā — non pour consoler — désinstaller une fausse évidence : la nuit croit qu'elle durera toujours. »<br><br>Guidez la lecture par références, sans transcrire le texte : « Relisez la sourate entière chez vous, dans une traduction fiable. Remarquez la séquence : jurée la matinée, jurée la nuit quand elle couvre — la nuit est dite couvrante, pas définitive. Vient ensuite le refus de l'abandon, puis trois rappels du passé : l'orphelin recueilli, l'égarement redressé, la pauvreté enrichie. Le verset final consigne une tâche : annoncer la grâce. »<br><br>Formulez la clé : « La dépression raconte que la nuit est l'état naturel. La sourate raconte l'inverse : la matinée est advenue avant, elle adviendra encore. »<br><br>Ne promettez rien : « Je ne sais pas quand votre matinée vient. Je sais que la nuit n'est pas le pays entier. »",
      },
      {
        nom: "Écriture — la plainte adressée (12:86)",
        duree: "8 min",
        corps:
          "Introduisez le droit de se plaindre à Dieu : « En 12:86, Yaʿqūb dit qu'il ne se plaint qu'à Dieu de son chagrin. C'est une autorisation : la plainte est permise — adressée. Écrire vers Dieu n'est pas un manque de foi ; c'est une foi qui parle. »<br><br>Écriture de six minutes, consigne stricte : « Écrivez tout ce que la nuit dit en vous — sans style, sans politesse, sans surveiller. Personne ne relira ce texte, pas même moi. » Vous ne lisez pas le carnet ; vous observez la posture, la respiration, la main qui avance ou s'arrête.<br><br>Au terme, une seule ligne supplémentaire sous le texte : et ce que je demande à Dieu pour la prochaine étape — complétée en une phrase.<br><br>Si la main reste bloquée : « Écrivez alors seulement : je ne peux pas. C'est déjà une adresse, pas un silence. »",
      },
      {
        nom: "Activation douce — UNE micro-action",
        duree: "8 min",
        corps:
          "Annoncez la règle : « En dépression, l'envie ne précède pas l'action — c'est l'action qui, parfois, ramène un peu d'envie. Nous choisissons donc une seule micro-action. Une. »<br><br>Faites générer trois candidats concrets et minuscules : « Pas reprendre le sport. Plutôt : sortir cinq minutes à la même heure demain ; appeler une personne ; ranger un seul tiroir. » Le participant choisit <strong>une</strong> action, que vous faites écrire avec le jour, l'heure exacte, la durée et ce qui sera noté après coup.<br><br>Vérifiez la taille : « Si vous hésitez à la faire, elle est trop grande — réduisez de moitié. » Le succès doit être quasi certain : une action réussie pèse plus qu'un projet.<br><br>Ajoutez l'ancrage spirituel : la micro-action est précédée de la basmala et suivie d'une phrase d'action de grâces, même si elle a semblé vide — surtout si elle a semblé vide.",
      },
      {
        nom: "Clôture et pont vers la semaine",
        duree: "7 min",
        corps:
          "Reprenez l'humeur de départ sur 10, sans forcer la comparaison : « Si le chiffre bouge d'un point, je le note. S'il ne bouge pas, nous notons aussi que vous avez tenu la séance entière — dans la dépression, tenir est déjà un travail. »<br><br>Prescription de la semaine, en trois items écrits : lecture lente de la sourate 93 une fois ; la micro-action à son heure exacte, avec note après coup ; l'écriture de plainte une fois, jamais relue pour être jolie.<br><br>Rappelez le filet : « Si les idées noires apparaissent, ou si rien ne fait plus aucun plaisir pendant plus de trois semaines, le premier geste est l'orientation vers un professionnel — ce n'est pas un échec de votre part, c'est le protocole. »<br><br>Fixez le rendez-vous suivant. Terminez par une munajat silencieuse, chacun pour soi — sans demander de résultat, seulement la suite du chemin.",
      },
    ],
  },
  {
    id: "D",
    nom: "Colère — Le Miroir Relationnel",
    famille: "clinique",
    verset: "3:134",
    duree: "40'",
    consigne:
      "La colère reconvertie en munajat écrite de 5 lignes, jamais actionnée vers l'autre.",
    objectif:
      "Entraîner la pause physique qui interrompt la montée de colère, puis reconvertir l'énergie en munajat écrite de 5 lignes adressée à Dieu — jamais actionnée vers l'autre.",
    materiel:
      "Pièce calme avec accès possible à un point d'eau ou à l'extérieur · deux chaises en angle · carnet et stylo · verre d'eau · mouchoirs",
    securite:
      "Si la colère s'est déjà traduite par des violences physiques envers autrui, une orientation vers un accompagnement spécialisé (thérapeute, programme de gestion de la violence) précède ce protocole. La munajat n'est jamais un substitut à un recours nécessaire (abus, injustice avérée) : les voies légitimes de plainte restent ouvertes et se traitent en séance dédiée.",
    publicCible: "musulman",
    trancheAge: "Adultes",
    paire: "Y",
    deroule: [
      {
        nom: "Accueil et cadre",
        duree: "5 min",
        corps:
          "Demandez : « Racontez la dernière colère en une phrase factuelle — qui, quand, quoi. Sans la rejouer. » Notez les mots employés : ils reviendront en phase d'écriture.<br><br>Vérifiez d'abord la sécurité : « Cette colère s'est-elle déjà traduite par des gestes, des objets cassés, des paroles qui blessent durablement ? » Si des violences physiques sont en jeu, annoncez un accompagnement spécialisé en parallèle — cette séance s'ajoute, elle ne remplace pas.<br><br>Posez le cadre : « La colère n'est pas interdite ni niée aujourd'hui. Elle sera déplacée : de l'autre vers Dieu, du cri vers l'écriture. » Rappelez 3:134 par référence — ceux qui répriment leur rage et pardonnent : « Réprimer n'est pas étouffer : tenir la main avant qu'elle n'agisse. » Verrouillez la règle d'or : « Rien de ce qui se dit ici ne sera actionné vers l'autre — la séance produit une munajat, pas un contentieux. »",
      },
      {
        nom: "La pause physique — quitter la scène",
        duree: "10 min",
        corps:
          "Entraînez la pause corporelle comme un réflexe à réutiliser en situation réelle. Si le lieu le permet, faites littéralement sortir le participant quelques instants : « Quand la chaleur monte, on quitte la scène avant de parler — c'est une règle physique, pas un signe de faiblesse. »<br><br>Dehors ou près d'un point d'eau, faites une ablution symbolique si possible : passer de l'eau sur les mains, la face, les avant-bras. Sinon, un verre d'eau bu lentement suffit. « L'eau n'efface pas la cause ; elle interrompt le corps. »<br><br>De retour assis, trois respirations guidées : inspiration 4 temps, expiration 8 temps. Nommez ce que fait l'organisme : « Votre tension vient de descendre d'un cran : c'est mesurable, pas imaginaire. »<br><br>Faites consigner la séquence dans le carnet comme un plan en quatre gestes : sortir — eau — respirer — revenir. Elle sera appliquée à la prochaine montée réelle, avant toute parole.",
      },
      {
        nom: "Nommer la source, pas la cible",
        duree: "8 min",
        corps:
          "Distinguez la cible de la source : « L'autre est la cible de votre colère. La source est presque toujours autre chose : une limite franchie, un besoin non dit, une peur — humiliation, perte de contrôle, injustice. »<br><br>Reprenez la phrase factuelle de l'accueil et creusez avec trois questions notées : « Quelle limite précise a été franchie ? Quel besoin de vous est resté sans voix ? Quelle peur sous-jacente ? »<br><br>Si le participant ne souhaite pas creuser, respectez : « Le simple fait de tenir la plume au lieu de tenir le téléphone suffit aujourd'hui. »<br><br>Ce travail ne produit <strong>aucun</strong> message destiné à l'autre : aucun brouillon de conversation, aucune lettre de reproche. Si un tel projet apparaît, recadrez : « Nous écrivons vers Dieu, pas contre quelqu'un. La conversation avec l'autre, si elle devient nécessaire, se préparera à froid, dans une autre séance, avec un cadre. »",
      },
      {
        nom: "La munajat écrite de 5 lignes",
        duree: "12 min",
        corps:
          "Installez le silence. Annoncez la forme : « Cinq lignes, pas plus. La munajat a une structure : louange vraie, plainte entière, demande précise. Écrivez à Dieu, à la première personne, sans style. »<br><br>Guidez ligne par ligne si la main bloque : ligne 1, une louange qui reste vraie — pas de flatterie forcée ; lignes 2-3, la plainte exacte : ce qui a blessé, l'ampleur du feu ressenti, nommés sans détour mais sans injure contre autrui ; ligne 4, la demande — le calme, ou la justice, ou la sortie de la situation ; ligne 5, la remise : « Le compte est entre Tes mains. »<br><br>Laissez huit minutes d'écriture pleine. Ne relisez pas, ne commentez pas le contenu. Si des larmes montent, laissez-les couler : « Ce sont les mêmes portes que la munajat ouvre par écrit. »<br><br>À la fin, la feuille est pliée ou fermée : elle appartient à Dieu, pas à la discussion.",
      },
      {
        nom: "Clôture et règle des 24 heures",
        duree: "5 min",
        corps:
          "Reprenez la règle d'or et faites-lui accepter à voix haute : « Rien ne sera actionné vers l'autre dans les prochaines 24 heures — ni message, ni conversation. Si le sujet est vraiment nécessaire, il se traitera après une nuit de sommeil et, si possible, avec un tiers. »<br><br>Prescription de la semaine : une munajat de 5 lignes à chaque montée de colère réelle, sur papier, jamais dans un message ; le plan en quatre gestes — sortir, eau, respirer, revenir — appliqué avant la première ligne.<br><br>Rappelez le sens de 3:134 : réprimer la rage et pardonner est un entraînement, pas un trait de caractère. « Vous venez d'entraîner le muscle une fois ; la semaine en fera d'autres répétitions. »<br><br>Terminez par une munajat silencieuse commune, très brève. Fixez le rendez-vous suivant avant la sortie.",
      },
    ],
  },
  {
    id: "E",
    nom: "Estime de soi — Le Miroir Intérieur",
    famille: "clinique",
    verset: "16:97, 2:286",
    duree: "40'",
    consigne:
      "La valeur est donnée, pas fabriquée ; discerner ce que Dieu dit de vous de ce que la spirale arme contre vous.",
    objectif:
      "Installer le socle « la valeur est donnée, pas fabriquée », puis trier par écrit ce que Dieu dit de vous de ce que la spirale intérieure arme contre vous — jusqu'à ce que la voix sans source ne décide plus à votre place.",
    materiel:
      "Pièce calme · deux chaises en angle · carnet et stylo · feuille A4 préparée en deux colonnes · traduction fiable du Coran à posséder chez soi",
    securite:
      "Honte globalisante (« je suis pourri en tout »), sentiment d'être nul depuis l'enfance, humiliations graves ou abus passés : le noyau relève de la psychothérapie — ce protocole s'ajoute plus tard, jamais à la place. Si une auto-dévaluation extrême apparaît en séance, stoppez l'exercice et orientez. Aucun compliment thérapeutique : le travail est un tri, pas un leurre.",
    publicCible: "musulman",
    trancheAge: "Adultes",
    paire: "Z",
    deroule: [
      {
        nom: "Accueil et la spirale intérieure",
        duree: "5 min",
        corps:
          "Demandez : « Quand vous faites une erreur, quelle est la phrase intérieure qui monte ? Dites-la mot pour mot. » Notez-la exactement — je ne sers à rien, je vais encore décevoir… Cette phrase est la voix de la spirale : elle sera confrontée plus loin.<br><br>Posez le cadre : « Aujourd'hui, nous ne fabriquons pas de la confiance avec des compliments. Nous vérifions une chose plus solide : votre valeur est donnée, pas fabriquée — elle ne dépend donc pas de vos performances. »<br><br>Distinguez d'emblée : « Il ne s'agit pas de se trouver supérieur, mais de cesser de se trouver inférieur par habitude. »<br><br>Notez le chiffre de valeur ressentie sur 10 : il servira de repère en clôture. Si la phrase intérieure contient du mépris global en bloc, notez-le aussi : c'est un signal de honte toxique, à surveiller jusqu'à la fin de séance.",
      },
      {
        nom: "La valeur donnée, pas fabriquée (2:286, 16:97)",
        duree: "8 min",
        corps:
          "Exposez le socle en deux références à relire chez soi, sans transcrire le texte : « En 2:286, Dieu ne charge une âme que selon sa capacité : votre charge a une mesure, votre faiblesse a une place. En 16:97, quiconque — homme ou femme — œuvre en croyant se voit promettre une vie bonne : la valeur est attachée à la foi et à l'œuvre, pas au regard des autres ni au miroir. »<br><br>Formulez l'axe : « Si la valeur était à fabriquer, les faibles seraient condamnés. Puisque la valeur est donnée, l'effort devient un chemin, pas un examen d'entrée. »<br><br>Demandez une réaction honnête : « Qu'est-ce qui résiste en vous à cette phrase ? » Écoutez la résistance sans la corriger : elle montre où la spirale est la plus armée.<br><br>Notez-la au carnet : la confrontation vient à la phase suivante — jamais en débat oral, qui réarme la spirale.",
      },
      {
        nom: "Écriture en deux colonnes",
        duree: "12 min",
        corps:
          "Tracez la feuille en deux colonnes intitulées : « Ce que Dieu dit » / « Ce que la spirale dit ».<br><br>Colonne gauche : le participant note, par référence à relire chez lui, ce que les deux versets avancent — capacité mesurée (2:286), vie bonne attachée à l'œuvre croyante (16:97) — puis trois faits vérifiables sur lui-même. « Pas des qualités cosmiques : des faits — nourrir ses enfants, tenir un poste cinq ans, une promesse jamais trahie. »<br><br>Colonne droite : reprendre la phrase de la spirale notée à l'accueil, mot pour mot, puis toutes ses variantes reconnues, écrites telles quelles, sans adoucir.<br><br>Règle d'animation : vous ne discutez aucun contenu ; vous faites écrire. « Les deux colonnes vont coexister quelque temps — c'est normal, nous trions plus loin. » Si la colonne droite déborde vers la honte globale, passez du général au cas par cas : « Un exemple précis à la fois. »",
      },
      {
        nom: "Trier les voix",
        duree: "8 min",
        corps:
          "Confrontez colonne à colonne, à froid : « Une ligne de droite à voix haute, puis sa réponse de gauche. » Pour chaque paire, la question du tribunal : « Qui a intérêt à ce que vous croyiez la droite ? Qui parle quand vous êtes fatigué, humilié, comparé ? »<br><br>Introduisez le critère d'authenticité : « La voix qui dit capacité mesurée et vie promise porte une source ; la voix qui dit que vous ne servez à rien ne cite jamais rien. Une voix sans source ne légifère pas. »<br><br>Faites barrer d'un trait ce que la spirale avance sans preuve — barrer, pas rayer : les phrases reviendront ; le trait montre qu'elles ont été jugées. La colonne gauche devient la liste des paroles crédibles.<br><br>Si une honte globalisante monte — toute la personne attaquée — ralentissez et orientez : un noyau de ce type se poursuit en psychothérapie ; ici, on reste sur des faits datés.",
      },
      {
        nom: "Clôture et exercice de la semaine",
        duree: "7 min",
        corps:
          "Reprenez le chiffre de valeur ressentie sur 10 et comparez sans exagérer : « Un point gagné par un acte tient davantage qu'un compliment. »<br><br>Prescription de la semaine : relire la colonne gauche chaque matin à voix basse, une minute ; à chaque montée de la phrase-spirale, la traiter par écrit en une ligne — cette phrase a été jugée, source : aucune. Datez la ligne.<br><br>Reformulez l'objectif pour éviter la promesse : « Nous ne cherchons pas à vous faire sentir formidable. Nous cherchons à ce que la voix sans source ne décide plus à votre place. »<br><br>Rappelez l'orientation : si la honte globalisante ou un passé d'humiliation grave émerge entre deux séances, le suivi psychothérapeutique prime sur ce protocole.<br><br>Fixez le rendez-vous suivant, puis munajat silencieuse brève, chacun pour soi.",
      },
    ],
  },
  {
    id: "F",
    nom: "Deuil — La Mer de l'Âme",
    famille: "clinique",
    verset: "12:86, 93:4-5",
    duree: "40'",
    consigne:
      "La maintenir par l'invocation en faveur du défunt — pas par l'acharnement de son portrait.",
    objectif:
      "Maintenir le lien avec le défunt par l'invocation EN SA FAVEUR et le dhikr offert — plutôt que par l'acharnement du portrait — en dosant les souvenirs et en réinstallant la vie qui continue.",
    materiel:
      "Pièce calme · deux chaises en angle · carnet et stylo · mouchoirs à portée de main · verre d'eau · accès à l'extérieur ou à un point d'eau si possible",
    securite:
      "Deuil compliqué : idées noires, consommation d'alcool, incapacité à fonctionner au-delà de quelques semaines, culpabilité persécutrice liée au décès — orientation vers un professionnel du deuil ou psychothérapeute avant de poursuivre. Ne jamais forcer l'évocation de la scène du décès ; le souvenir reste choisi et dosé. Aucune promesse sur l'au-delà : le geste est un acte d'amour adressé, pas une garantie.",
    publicCible: "musulman",
    trancheAge: "Adultes",
    paire: "AA",
    deroule: [
      {
        nom: "Accueil et cadre du deuil",
        duree: "6 min",
        corps:
          "Accueillez sans diriger : « Ici, on ne va pas aller mieux de force. Le deuil n'est pas une maladie à guérir vite ; c'est un amour qui cherche une adresse. »<br><br>Cartez en une question : « Depuis le décès, où va votre attention quand elle revient vers lui ou elle ? » Les réponses dessinent souvent l'acharnement du portrait — rejouer des images, relire des messages, imaginer des scènes. Notez-les : c'est le point de travail.<br><br>Posez le cadre : « Nous allons maintenir le lien — un deuil qui coupe le lien fait plus de dégâts. Mais le lien change d'adresse : de l'image vers l'invocation en sa faveur. »<br><br>Rappelez la sécurité : si le deuil s'accompagne d'idées noires, d'alcool ou d'une incapacité à fonctionner, l'orientation professionnelle prime — cette séance s'ajoute, elle ne remplace pas.",
      },
      {
        nom: "Doser les souvenirs — un seul",
        duree: "8 min",
        corps:
          "Annoncez la règle de dosage : « Les souvenirs ne sont pas interdits — ils sont dosés. Aujourd'hui : un seul, choisi par vous, et on le referme. »<br><br>Le participant choisit un souvenir neutre ou doux — pas la scène du décès, pas la pire image — et le raconte en deux minutes maximum : un lieu, un geste, une parole ordinaire. Vous écoutez sans creuser.<br><br>Après le récit, un retour guidé au présent par les sens : « Nommez ce que vous voyez ici maintenant : trois objets de la pièce, un son, le contact des pieds au sol. » Ce retour ancre la dose.<br><br>Fermez explicitement : « Ce souvenir est visité, pas habité. Il remonte dans sa boîte, avec notre gratitude. » Si le participant insiste pour raconter le plus dur, refusez avec soin : « Pas aujourd'hui — et une séance qui sait attendre est une bonne séance. »",
      },
      {
        nom: "L'invocation en faveur du défunt",
        duree: "10 min",
        corps:
          "Retournez l'énergie du lien : « Ce que vous voulez leur donner — des mots, un geste, une présence — l'islam leur a ménagé une adresse : l'invocation en leur faveur. Elle traverse là où les images ne passent plus. »<br><br>Faites construire la munajat écrite en 4 lignes : sa miséricorde demandée, ses fautes pardonnées, sa place élargie, le calme demandé aux vivants. « Utilisez vos mots d'abord ; les formules consacrées viendront ensuite — la langue vraie avant la langue apprise. »<br><br>Chaque ligne s'énonce à voix basse une fois, paumes ouvertes. Vous ne tranchez pas les questions théologiques fines : vous les renvoyez à un enseignant compétent.<br><br>Prescrivez le rythme : cette invocation aux moments où le manque frappe — l'heure du décès, avant de dormir — en remplacement de la rumination d'images. « À chaque envie de rejouer le portrait, une invocation à sa place : le lien reste, l'adresse change. »",
      },
      {
        nom: "Le dhikr offert",
        duree: "8 min",
        corps:
          "Introduisez le geste offert : « La tradition rapporte que le don atteint le défunt selon les croyants — vérifiez les références avec un enseignant de confiance. Ce qui est à votre portée dès aujourd'hui : votre propre dhikr, fait avec l'intention de l'offrir. »<br><br>Installez la posture, paumes ouvertes. Guidez : formule courte connue du participant, répétée mentalement, une par expiration, trois séries de dix cycles.<br><br>Au milieu, une pause de silence de trente secondes : « Le silence aussi est offert. Vous n'avez rien à produire. »<br><br>À la fin, une phrase de remise : « Que ce cycle parvienne à qui vous aimez, là où il se trouve. » Ne promettez rien sur l'au-delà : le geste est un acte d'amour adressé, pas une transaction garantie.<br><br>Observez la respiration : elle doit sortir apaisée avant la clôture — sinon, allongez une série avant de continuer.",
      },
      {
        nom: "La vie continue (93:4-5)",
        duree: "5 min",
        corps:
          "Ouvrez la perspective par référence : « En 93:4-5, il est dit que l'au-delà est meilleure que le présent, et qu'une donation viendra qui satisfera. Relisez ce passage chez vous dans une traduction fiable. Il ne console pas en niant la perte : il élargit le temps. »<br><br>Faites écrire une phrase-personnelle : ce que je dois encore vivre ici-bas — une tâche, une personne à nourrir, une œuvre à finir. « La vie qui continue n'est pas une trahison du défunt : c'est la suite du chemin où votre invocation pourra le rejoindre. »<br><br>Ne forcez pas l'espoir : « Si cette phrase sonne fausse aujourd'hui, écrivez : je ne sais pas encore. C'est une phrase honnête, elle est acceptée. »",
      },
      {
        nom: "Clôture",
        duree: "3 min",
        corps:
          "Reprenez en trois items : le souvenir dosé — un par jour au maximum, choisi, refermé ; l'invocation en faveur du défunt aux heures du manque ; le dhikr offert — trois séries de dix cycles quand les images poussent.<br><br>Rappelez le filet : idées noires, alcool, incapacité à fonctionner au-delà de quelques semaines — contact professionnel avant la prochaine séance.<br><br>« La mer de l'âme a ses marées : rien de ce qui remonte n'est un échec. » Fixez le rendez-vous suivant, puis terminez par une munajat silencieuse brève, chacun pour soi.",
      },
    ],
  },
  {
    id: "G",
    nom: "Peur — Le Spectre",
    famille: "clinique",
    verset: "9:40, 65:2-3",
    duree: "40'",
    consigne:
      "Réduire le spectre à une donnée nommable, dans la lumière du dhikr régularisé, sans le nier.",
    objectif:
      "Réduire la peur de spectre indéfini à une donnée nommable et mesurable, l'accompagner d'un dhikr régularisé à créneau fixe, puis entamer une mini-exposition graduelle à partir de la marche la plus légère.",
    materiel:
      "Pièce calme · deux chaises en angle · carnet et stylo · fiche « identification du spectre » en 5 questions · minuteur discret",
    securite:
      "Peur ancrée dans un danger réel non exploré (symptômes physiques, menace avérée) : le professionnel compétent passe avant toute exposition. Crises de panique fréquentes, phobie sévère avec évitement massif : orientation psychothérapeutique d'abord — l'exposition graduelle se fait alors encadrée. Jamais d'exposition forcée ni de marche sautée ; le refus du participant arrête l'exercice sans justification.",
    publicCible: "musulman",
    trancheAge: "Adultes",
    paire: "AB",
    deroule: [
      {
        nom: "Accueil et cadre",
        duree: "5 min",
        corps:
          "Demandez : « De quoi avez-vous peur, nommé avec précision ? » Non pas « plein de choses » : un objet, un lieu, une situation, un verdict. Notez le mot exact.<br><br>Posez le cadre : « Nous ne nions pas la peur. Nous la réduisons de spectre à donnée : une chose nommable, mesurable, qui a une taille — pas une ombre qui occupe toute la pièce. »<br><br>Rappelez le verset par référence : « En 9:40, deux personnes dans la caverne, et la parole : ne t'attriste pas, Dieu est avec nous. La peur y coexiste avec la compagnie divine — elle n'est pas disqualifiée, elle est accompagnée. »<br><br>Verrouillez la sécurité : si la peur touche la santé physique — symptômes non explorés — ou une menace réelle, le chemin passe d'abord par le professionnel compétent ; cette séance s'ajoute, elle ne remplace jamais.",
      },
      {
        nom: "La fiche d'identification du spectre",
        duree: "10 min",
        corps:
          "Faites remplir à l'écrit la fiche du spectre, question par question : de quoi exactement ? que dit-il qu'il va arriver ? quand a-t-il eu raison la dernière fois — date réelle ? que fait-il interdire dans votre vie aujourd'hui ? quelle est sa vraisemblance en pourcentage ?<br><br>Chaque réponse s'écrit ; vous ne commentez pas pendant l'écriture. Puis relisez la fiche à voix haute ensemble : « Voici votre spectre : il a un nom, une prophétie, un taux de réussite, un périmètre d'interdiction. Ce n'est plus une brume. »<br><br>Faites encercler la phrase la plus coûteuse — celle qui interdit le plus de vie : elle sera la cible d'exposition de la phase suivante et de la semaine.<br><br>Si plusieurs peurs se bousculent, une seule entre dans la fiche : « Les autres attendent dans le couloir ; nous travaillons une porte par séance. »",
      },
      {
        nom: "Le dhikr régularisé — créneau fixe",
        duree: "7 min",
        corps:
          "Installez le principe : « Face à la peur, le dhikr n'est pas un parapluie qu'on ouvre sous la pluie ; c'est un créneau fixe qui stabilise avant l'averse. »<br><br>Guidez maintenant l'entraînement : posture, inspiration 4 temps, expiration 6 temps ; formule courte connue du participant, une répétition par expiration, trois séries de dix cycles comptés.<br><br>Ensuite, fixez le créneau avec lui : « Quel moment de la journée tient sans exception ? Le lever ? Le trajet du retour ? » Le créneau s'écrit : jour, heure, durée — cinq minutes — lieu.<br><br>« La régularité fait le travail : à force de venir à cette heure, le cœur apprend qu'il y a une adresse fixe quand le spectre revient. »<br><br>Renvoyez à 13:28 par référence — le rappel de Dieu et le cœur qui s'apaise — à relire chez vous dans une traduction fiable.",
      },
      {
        nom: "Mini-exposition graduelle",
        duree: "10 min",
        corps:
          "Annoncez : « Nous allons approcher l'objet de peur le plus léger de votre échelle — pas le plus dur. »<br><br>Faites construire l'échelle orale en 5 marches, de la plus légère à la plus lourde : « Exemple : prononcer le mot — le visualiser une minute — regarder une image — entrer dans le lieu — y rester. » Adaptez les marches à l'objet réel.<br><br>Travaillez uniquement la marche 1 : la prononcer à voix haute trois fois, chaque fois suivie d'une série de dix cycles de dhikr compté. Observez entre les répétitions : « L'activation descend-elle d'un cran ? Alors on avance. Sinon on reste — rester est un résultat. »<br><br>Interdiction absolue de sauter à une marche haute « pour en finir » : « La peur ne se brise pas ; elle se démonte. » Terminez : « Vous venez de tenir le mot dans la pièce — et la pièce vous a gardé. »",
      },
      {
        nom: "Plan de la semaine et clôture",
        duree: "8 min",
        corps:
          "Écrivez le plan de la semaine : marche 1 chaque jour à heure fixe, suivie du dhikr compté ; marche 2 seulement après trois jours où l'activation descend sous la moitié. « On ne monte pas par courage ; on monte par désensibilisation vérifiée. »<br><br>Rappelez la fiche : relue une fois par semaine, vraisemblance mise à jour — « le spectre perd du poids à chaque donnée ». Rappelez le créneau de dhikr : il reste fixe même les jours sans peur ; c'est lui qui tient le cadre.<br><br>Reprenez la sécurité : danger réel — symptôme non exploré, menace — : l'étape suivante est le professionnel compétent, pas la marche suivante. Crises de panique fréquentes : orientation d'abord.<br><br>Terminez : « La lumière ne vient pas de l'absence de spectre ; elle vient de ce qui reste fixe quand il revient. » Munajat silencieuse brève, chacun pour soi.",
      },
    ],
  },
  {
    id: "H",
    nom: "Solitude — Le Retour à Soi",
    famille: "clinique",
    verset: "57:4",
    duree: "40'",
    consigne:
      "Compagnie verticale, puis horizontale : la solitude reconvertie en cercle de murāqaba partagée.",
    objectif:
      "Installer d'abord la compagnie verticale par la murāqaba guidée (57:4), puis construire un plan horizontal minimal et concret : une personne, un créneau, un geste — la solitude reconvertie en lien orienté.",
    materiel:
      "Pièce calme à porte fermable · deux chaises en angle · chaise stable pour la murāqaba (pieds au sol) · carnet et stylo · verre d'eau",
    securite:
      "Isolement total depuis plusieurs semaines, perte des fonctions (travail, hygiène, repas), idées noires : orientation médicale ou psychothérapeutique systématique avant de poursuivre — le plan horizontal de cette séance ne remplace jamais un encadrement. Si la solitude révèle un deuil ou une rupture récente, évaluer la pertinence du protocole de deuil avant de poursuivre ici.",
    publicCible: "musulman",
    trancheAge: "Adultes",
    paire: "AC",
    deroule: [
      {
        nom: "Accueil et carte de la solitude",
        duree: "6 min",
        corps:
          "Demandez : « À quels moments la solitude pèse-t-elle le plus — heure, lieu, jour ? » Notez la carte : elle indique où le plan horizontal devra se placer.<br><br>Posez le cadre : « Nous allons travailler dans l'ordre inverse de l'habitude : d'abord la compagnie verticale — Dieu présent —, ensuite seulement le plan avec les humains. Qui cherche d'abord le remplissage horizontal revient plus seul. »<br><br>Rappelez le verset par référence : « En 57:4, il est dit qu'Il est avec vous où que vous soyez. Ce verset n'est pas une consolation : c'est une donnée de géographie intérieure — vous n'êtes jamais dans une pièce vide. » À relire chez vous dans une traduction fiable.<br><br>Vérifiez la sécurité : si la solitude tourne en isolement total, perte des fonctions ou idées noires, l'orientation professionnelle prime sur ce protocole.",
      },
      {
        nom: "Murāqaba guidée — la compagnie verticale",
        duree: "12 min",
        corps:
          "Guidez la murāqaba pas à pas, voix lente, pauses longues.<br><br>Posture : pieds au sol, dos soutenu, paumes ouvertes. Respiration : inspiration 4 temps, expiration 6 temps, quatre cycles.<br><br>Puis l'attention par paliers : « Portez l'attention sur le fait d'être su — connu jusque dans votre intérieur le plus clos. Restez sur ce fait trois respirations. Ne fabriquez aucune image. »<br><br>« Puis élargissez : la pièce contient vos meubles, vos murs — et une Présence qui n'occupe pas d'espace et n'en quitte aucune. Vous n'êtes pas seul dans cette pièce : c'est la murāqaba — contempler la compagnie établie par le verset 57:4, pas l'imaginer. »<br><br>Si l'imagination dérive vers des visions, recentrez sans reproche : « Nous restons sur le fait sec du verset. » Terminez par trois cycles de dhikr compté, puis sortez lentement et nommez ce qui s'est déplacé — plus calme, moins pressé, ou rien : tout est admissible.",
      },
      {
        nom: "Écriture — ce que la solitude dit",
        duree: "7 min",
        corps:
          "Faites écrire cinq minutes, consigne stricte : « La solitude dit quelque chose. Écrivez sa phrase — mot pour mot. Pas “je me sens seul” : la phrase complète, telle qu'elle tourne en vous. »<br><br>Derrière la phrase, cherchez la demande cachée en trois questions écrites : « À qui voudriez-vous parler, en vérité ? De quoi ? Et qu'est-ce qui a barré la route jusqu'à cette personne ? »<br><br>Souvent la solitude est reconvertie en honte — dire que l'on est seul paraît une confession d'échec. Désarmez-la : « Demander de la compagnie n'est pas une confession d'échec ; c'est une invocation horizontale. Dieu a mis le réconfort aussi dans les créatures — le verset ne supprime pas le plan horizontal, il le classe second. »<br><br>Ne relisez pas le texte à voix haute ; demandez seulement : « Quelle ligne de ce que vous venez d'écrire est vraie à 100 % ? »",
      },
      {
        nom: "Le plan horizontal — une personne, un créneau, un geste",
        duree: "8 min",
        corps:
          "Construisez le plan en trois décisions écrites, ni plus ni moins.<br><br>Une personne : « Une seule. La moins coûteuse à contacter — pas la plus idéale. » Un créneau : jour et heure exacts de la prise de contact, notés comme un rendez-vous médical. Un geste : la forme concrète — un café, un appel de dix minutes, marcher ensemble après la prière.<br><br>Vérifiez la taille : « Si hésitation forte, réduisez : l'appel devient message ; le message devient une réponse nourrie. » La réussite doit être quasi certaine : la chaîne du lien commence par un maillon minuscule.<br><br>Ancrage : le geste est précédé de la basmala et remis à Dieu en une ligne — Ô Dieu, mets du bien dans ce lien. Le résultat ne vous appartient pas ; la tentative, si.<br><br>Prescrivez la répétition : ce geste une fois par semaine minimum, au même créneau, jusqu'à la prochaine séance.",
      },
      {
        nom: "Clôture et cercle partagé",
        duree: "7 min",
        corps:
          "Reprenez les deux plans et vérifiez leur cohérence : « La murāqaba n'a pas remplacé l'appel ; l'appel ne remplace pas la murāqaba. Le vertical d'abord, l'horizontal ensuite — jamais l'un sans l'autre. »<br><br>Prescription écrite de la semaine : murāqaba de dix minutes chaque jour au créneau fixe ; le geste de contact à son jour et son heure ; la phrase de la solitude relue une fois — pour vérifier si elle a perdu du poids, pas pour la nourrir.<br><br>Proposez la piste du cercle : « À terme, la solitude se reconvertit : un cercle de murāqaba partagée — deux personnes ou plus, même heure chaque semaine, même exercice. Ce n'est pas de la sociabilité : c'est de la compagnie orientée dans la même direction. »<br><br>Rappelez le filet : isolement croissant ou idées noires — contact professionnel avant la prochaine séance. Fixez le rendez-vous suivant, puis munajat silencieuse brève, chacun pour soi.",
      },
    ],
  },
  {
    id: "I",
    nom: "Addictions — La Soif de l'Âme",
    famille: "clinique",
    verset: "13:28, 71:10-11",
    duree: "40' + 40 jours",
    consigne:
      "La fausse source et la Source réelle ; un dhikr de substitution à l'heure des rituels perdus. Accompagnement médical toujours requis.",
    objectif:
      "Discerner la fausse source (substance, geste) de la Source réelle, entraîner un dhikr de substitution aux heures des rituels perdus, puis poser le plan d'entraînement des 40 jours — sous couvert médical permanent.",
    materiel:
      "Pièce calme · deux chaises en angle · carnet et stylo · feuille de cartographie horaire · chapelet ou main · verre d'eau · coordonnées écrites du médecin ou du service d'addictologie du participant",
    securite:
      "Accompagnement médical TOUJOURS requis : le sevrage non supervisé (alcool, benzodiazépines, opioïdes notamment) peut être dangereux et parfois mortel. Ce protocole s'ajoute au suivi médical et addictologique, jamais à sa place ; tout symptôme de sevrage physique = contact médical immédiat. Si aucun suivi n'existe, l'orientation médicale est la première prescription, avant toute étape spirituelle.",
    publicCible: "musulman",
    trancheAge: "Adultes",
    paire: "AE",
    deroule: [
      {
        nom: "Accueil et vérification du cadre médical",
        duree: "6 min",
        corps:
          "Ouvrez sans détour, sans jugement : « Ici, pas de morale. Un mécanisme, une soif, une source. Et d'abord une vérification qui prime sur tout le reste. »<br><br>Établissez le cadre médical à voix haute : « Quel est votre suivi médical actuel ? Qui sait ? Un sevrage non supervisé — alcool, médicaments, opioïdes — peut être dangereux, parfois mortel. Ce protocole suppose un accompagnement médical en place ; s'il n'existe pas, c'est LA première étape, avant toute spiritualité. »<br><br>Si aucun suivi : orientez explicitement aujourd'hui, notez-le comme tâche numéro un, et réduisez la séance à l'ancrage et à la cartographie, sans travail sur la substance.<br><br>Si le cadre existe, posez le plan de séance : « Comprendre la soif, cartographier les heures, entraîner une substitution, poser le plan des 40 jours. » Notez le niveau d'envie actuel sur 10 : repère de clôture.",
      },
      {
        nom: "La fausse source et la Source",
        duree: "9 min",
        corps:
          "Dégagez la logique : « Toute dépendance est une soif qui a trouvé une fausse source : elle donne un soulagement, jamais une désaltération — d'où le retour, chaque jour plus fort. »<br><br>Reprenez la carte du participant : « Qu'est-ce que la substance vous a vraiment apporté — une seule valeur : oubli, courage, vide moins douloureux, sommeil ? » Nommez-la : « Cette valeur est légitime ; le fournisseur est défaillant. »<br><br>Reliez à la Source par référence : « En 13:28, le cœur ne se rassasie que par le rappel de Dieu — à relire chez vous dans une traduction fiable. Ce verset ne promet pas un sevrage facile ; il indique la seule source qui ne crée pas de dette. »<br><br>Faites écrire la boussole du protocole : ma soif est réelle ; mon fournisseur est faux. Cette phrase sera relue à chaque montée d'envie — elle replace la fausse source à son rang.",
      },
      {
        nom: "Cartographie des heures des rituels perdus",
        duree: "8 min",
        corps:
          "Faites cartographier à l'écrit les rituels perdus : « Les heures où la dépendance avait pris un format : la première de la journée, l'après-repas, le soir devant l'écran, l'heure du stress. Notez heure, lieu, déclencheur, ce que vous faisiez, ce que vous cherchiez. »<br><br>Identifiez ensemble les deux ou trois créneaux les plus chauds : « Ce ne sont pas des tentations au hasard — ce sont des horaires. Le corps a une mémoire d'horaire : c'est elle qu'on occupe, pas qu'on supprime. »<br><br>Précisez le scénario de chaque créneau chaud : quoi remplacer, où, avec quoi dans les mains — eau, carnet, chapelet. « Une heure vide est un terrain abandonné : on ne le désertifie pas, on le replante. »<br><br>Vérification de sécurité à ne pas sauter : si un créneau correspond à un usage à risque physique immédiat, le plan médical prime — la substitution spirituelle se combine au suivi, elle ne le remplace jamais.",
      },
      {
        nom: "Entraînement du dhikr de substitution",
        duree: "9 min",
        corps:
          "Entraînez le geste de substitution à blanc, avant la situation réelle.<br><br>Posture : assis, pieds au sol, chapelet ou main. Guidez : inspiration 4 temps, expiration 6 temps ; formule courte connue — par exemple une formule d'istighfār — une répétition par expiration, trois séries de dix cycles comptés.<br><br>Précisez le protocole d'usage : « À l'heure chaude, avant tout autre geste : dix cycles comptés, un verre d'eau bu lentement, changement de pièce. L'envie est une vague de quinze à vingt minutes : le dhikr traverse la vague — il ne la supprime pas, il vous empêche de la surfer. »<br><br>Faites répéter la séquence en imagination : « Imaginez l'heure chaude de ce soir. Vous vous y tenez : dix cycles, l'eau, la pièce. »<br><br>Renvoyez à 71:10-11 par référence, à relire chez vous : l'istighfār appelé comme porte d'issue — sans en tirer de promesse mécanique.",
      },
      {
        nom: "Prescription — le plan des 40 jours",
        duree: "6 min",
        corps:
          "Posez le plan des 40 jours, écrit et signé par le participant : « Quarante jours, comme une retraite d'entraînement. Chaque jour, trois présences fixes : le dhikr de substitution aux heures chaudes cartographiées ; le créneau du matin — trois séries de dix cycles ; une ligne de carnet le soir : vague traversée ou non, sans humiliation si non. »<br><br>Établissez la règle de reprise : « Si rechute, le lendemain recommence — le compteur n'incarne pas un juge, il entraîne. La rechute n'annule pas les jours passés ; elle informe le plan : quel créneau a manqué de relais ? »<br><br>Verrouillez la double voie : « Ce plan accompagne, il ne traite pas. Le suivi médical et, si nécessaire, le soutien psychothérapeutique continuent sans interruption — jamais en dessous, jamais à la place. »<br><br>Fixez le point de contact intermédiaire : un appel à mi-chemin des 40 jours, convenu avant la sortie.",
      },
      {
        nom: "Clôture et filet de sécurité",
        duree: "2 min",
        corps:
          "Reprenez l'échelle d'envie de départ et notez celle de fin, sans commenter l'écart.<br><br>Trois rappels, une phrase chacun : « La soif est réelle, le fournisseur est faux » ; « les heures chaudes ont désormais un plan » ; « quarante jours, un jour à la fois ».<br><br>Confirmez le filet : tout symptôme physique de sevrage — tremblements, sueurs, confusion — impose le contact médical immédiat, avant toute autre étape.<br><br>Fixez le rendez-vous suivant, puis terminez par une munajat silencieuse brève, chacun pour soi : « Demandez la force du jour — le jour suffit ; les quarante jours se gagnent un par un. »",
      },
    ],
  },
  {
    id: "J",
    nom: "Burnout — Rallumer la Flamme",
    famille: "clinique",
    verset: "2:286, 16:97",
    duree: "40'",
    consigne:
      "Le repos comme ʿibāda, non comme échec ; l'arrêt de travail prescrit est une prescription spirituelle.",
    objectif:
      "Reclasser le repos en ʿibāda et faire respecter l'arrêt prescrit comme une prescription spirituelle, via un inventaire d'énergie écrit et la pose d'UNE limite concrète — pour que la flamme se rallume sur un combustible respecté.",
    materiel:
      "Pièce calme · deux chaises en angle · carnet et stylo · feuille en deux colonnes (vide/remplit) · copie de l'arrêt de travail si existant · verre d'eau",
    securite:
      "Burnout sévère : troubles du sommeil majeurs, idées noires, incapacité fonctionnelle, comorbidité dépressive — suivi médical et psychothérapeutique requis ; ce protocole accompagne l'arrêt de travail prescrit, il ne le remplace jamais. Ne jamais conseiller de reprendre le travail « pour se tester » ni de modifier un traitement. Si aucune prescription d'arrêt n'existe alors que l'état le justifie, l'avis médical est la première étape.",
    publicCible: "musulman",
    trancheAge: "Adultes",
    paire: "AF",
    deroule: [
      {
        nom: "Accueil et inventaire d'énergie",
        duree: "8 min",
        corps:
          "Demandez : « Racontez votre semaine en une phrase — pas votre travail : votre corps. » Notez les mots physiques qui reviennent : fatigue en pluie fine, sommeil cassé, tensions.<br><br>Faites l'inventaire d'énergie écrit : « Listez ce qui vous vide — tâches, personnes, horaires — et ce qui vous remplit, même à cinq pour cent. Deux colonnes, huit minutes d'honnêteté. » Vous observez plutôt que vous ne commentez : les colonnes parlent d'elles-mêmes.<br><br>Interrogez le cadre médical : « Un arrêt de travail a-t-il été prescrit ? Un suivi existe-t-il ? » Si l'épuisement s'accompagne de troubles du sommeil majeurs, d'idées noires ou d'une incapacité fonctionnelle, l'orientation médicale prime : ce protocole l'accompagne, il ne la remplace jamais.<br><br>Notez l'énergie ressentie sur 10 : repère de clôture.",
      },
      {
        nom: "Le repos comme ʿibāda",
        duree: "9 min",
        corps:
          "Retournez la culpabilité du repos : « Vous traitez l'arrêt comme une dette à rembourser en travail clandestin. Reclassons : votre religion ne veut pas de l'âme brûlée. En 2:286, Dieu ne charge une âme que selon sa capacité — la capacité a un plancher ; quand il est atteint, continuer n'est plus fidélité, mais surenchère. » À relire chez vous dans une traduction fiable.<br><br>Formulez le repos comme ʿibāda : « Dormir pour récupérer, manger pour reprendre, prier sans courir : tout cela est compté. Le corps qui se répare exécute un ordre — le sommeil n'est pas une interruption de la vie du croyant, c'est une de ses machines de miséricorde. »<br><br>Vérifiez l'adhésion : « Qu'est-ce qui résiste en vous à cette reclassification ? » La résistance nommée — peur de décevoir, image du « fiable » — se note : c'est elle la cible de la phase suivante.",
      },
      {
        nom: "L'arrêt prescrit est une prescription",
        duree: "7 min",
        corps:
          "Faites respecter la prescription comme une ordonnance : « Si un médicament est prescrit pour sept jours, personne ne décide d'en faire douze d'un coup, ni zéro par bravoure. L'arrêt prescrit suit la même logique : dose, durée, respect. Y déroger par zèle n'est pas de la piété — c'est de la désobéissance thérapeutique. »<br><br>Faites écrire les règles d'arrêt réelles : heure de fin de journée, jours sans consultation des messages professionnels, téléphone hors de la chambre. Une à trois règles, réalistes, datées de leur début.<br><br>Traitez l'exception par écrit aussi : « Et si l'employeur insiste ? » — un canal unique de contact en urgence réelle, tout le reste au retour. « Une porte d'urgence, pas une porte de service. »<br><br>Observez la culpabilité qui monte à l'écriture ; nommez-la sans la combattre : « Elle parlera encore cette semaine — nous ne lui donnons plus les clés. »",
      },
      {
        nom: "Poser UNE limite concrète",
        duree: "10 min",
        corps:
          "Choisissez avec le participant UNE limite, une seule : « Celle qui protège le plus d'énergie pour le moindre coût relationnel. Pas la grande conversation sur toute votre charge : une règle, un périmètre. »<br><br>Faites la formuler en trois temps écrits : la règle — par exemple, aucun message professionnel après 19 h ; le périmètre ou la personne concernée ; la phrase exacte qui l'annoncera, courte, sans justification interminable : « À partir de lundi, je réponds jusqu'à 19 h. En urgence : téléphone. »<br><br>Répétez la phrase à voix haute deux fois : « La limite se tient par la répétition de la même phrase, pas par des explications nouvelles. » Anticipez : « Quelqu'un poussera. Votre réponse reste la phrase, plus une ligne au maximum. »<br><br>Ancrage : la limite est précédée d'une intention en une ligne et remise à Dieu — protéger ce qui vous a été confié n'est pas un manquement.",
      },
      {
        nom: "Clôture et rallumage graduel",
        duree: "6 min",
        corps:
          "Reprenez l'inventaire : « Quelle ligne qui remplit coûte le moins d'énergie à remettre en route cette semaine ? » Une seule activité de remplissage, minuscule, datée : la flamme se rallume par braise, pas par bûche.<br><br>Prescription de la semaine, écrite : les règles d'arrêt réelles appliquées dès ce soir ; la phrase-limite dite à sa date ; une activité de remplissage ; le dhikr du matin — trois séries de dix cycles, comme ancrage ; la relecture de 2:286 et 16:97 dans une traduction fiable : la capacité mesurée, la vie bonne attachée à l'œuvre juste.<br><br>Rappelez le filet : aggravation physique ou psychique — professionnel d'abord. « La flamme ne revient pas par décision ; elle revient quand le combustible est respecté. Notre travail : respecter le combustible. »<br><br>Fixez le rendez-vous suivant, puis munajat silencieuse brève, chacun pour soi.",
      },
    ],
  },
  {
    id: "K",
    nom: "Culpabilité — Le Poids du Passé",
    famille: "clinique",
    verset: "39:53, 66:8",
    duree: "40'",
    consigne:
      "Tawba en 3 actes : regret, arrêt, réparation — puis poser le poids sur LA Table, elle est assez large.",
    objectif:
      "Conduire une tawba complète en trois actes (regret exact, arrêt réel, réparation concrète) sur UNE faute choisie, puis remettre le poids par référence à 39:53 — en distinguant responsabilité utile et rumination.",
    materiel:
      "Pièce calme à porte fermable · deux chaises en angle · carnet et stylo · mouchoirs · feuille en deux colonnes (responsabilité/rumination) · verre d'eau",
    securite:
      "Honte toxique globalisante (« je suis mauvais en bloc ») ou antécédents d'abus — subis en tant que victime — : le travail relève de la psychothérapie, ce protocole s'ajoute plus tard, jamais à la place. Fautes dont la réparation implique des procédures légales ou une tierce personne vulnérable : cadrer avec un professionnel avant toute action. La séance ne garantit ni la disparition de la culpabilité ni un « pardon ressenti » : elle produit des actes datés.",
    publicCible: "musulman",
    trancheAge: "Adultes",
    paire: "AG",
    deroule: [
      {
        nom: "Accueil et dépistage — culpabilité ou honte",
        duree: "7 min",
        corps:
          "Accueillez sans minimiser ni dramatiser. Distinguez d'emblée : « La culpabilité dit : j'ai fait une chose mauvaise. La honte dit : je suis une chose mauvaise. La première mène au travail ; la seconde écrase. Nous allons trier. »<br><br>Dépistage de sécurité, posé à voix haute : « Ce poids touche-t-il toute votre personne, en bloc, depuis toujours ? Y a-t-il des événements d'abus — subis, pas commis — dans le tableau ? » En cas de honte globalisante ou d'antécédents d'abus, orientation claire et immédiate : « Ce travail-là se fait en psychothérapie ; ce protocole s'ajouterait plus tard, jamais à la place. » Notez la décision dans le dossier.<br><br>Si le tableau est une faute précise avec regret, posez le cadre du jour : « Aujourd'hui : une faute, trois actes, une remise. Pas le tribunal complet de votre vie. » Notez le poids ressenti sur 10 : repère de clôture.",
      },
      {
        nom: "Choisir UNE faute",
        duree: "5 min",
        corps:
          "Établissez la règle du singulier : « Une faute par séance. La liste complète attendra : aujourd'hui, une affaire traitée jusqu'au bout vaut dix affaires effleurées. »<br><br>Faites choisir la faute : « Ni la plus spectaculaire ni la plus refoulée : celle qui pèse le plus utilement — dont la réparation est à votre portée. » Elle s'écrit en une phrase factuelle : quoi, quand, devant qui, quel tort. « Factuelle : sans adjectifs de condamnation. Les faits suffisent au travail ; les injures à vous-même ne l'aident pas. »<br><br>Vérifiez l'appartenance : « Cette faute est-elle la vôtre en entier, ou partagée avec des circonstances et des personnes ? » Si elle est partagée, la part de chacun se note en marge : on travaille la vôtre seulement. « Vous n'êtes pas le seul tribunal du monde ; vous êtes votre seule part. »",
      },
      {
        nom: "Acte 1 — le regret exact",
        duree: "8 min",
        corps:
          "Installez un silence court, puis l'acte d'écriture : « Le regret exact — pas la rumination. Une page, réponses écrites : en quoi ai-je failli, précisément ? Quel tort réel ai-je causé, à qui ? Qu'est-ce que je savais ou aurais-je dû savoir ? »<br><br>Distinguez au vol : « Le regret regarde l'acte ; la rumination regarde votre valeur et tourne en boucle sans produire de phrase nouvelle. Si l'écriture répète la même phrase d'auto-condamnation, revenez à la question du tort : le tort est datable ; votre valeur n'est pas à la question. »<br><br>Clôturez l'acte par l'istighfār formulé une fois, à voix basse, la faute nommée : « Une fois, claire, nommée — pas cinquante fois floues. Le nombre n'achète rien ; la précision ouvre. »<br><br>Observez le corps : l'acte exact a une fin. Si le participant relance la boucle, rappelez la page et passez à l'acte suivant.",
      },
      {
        nom: "Actes 2 et 3 — arrêt réel, réparation concrète",
        duree: "10 min",
        corps:
          "Acte 2 — l'arrêt réel : « Qu'est-ce qui s'est arrêté ? Quand ? Qu'est-ce qui le maintient arrêté ? » Si l'acte se poursuit caché, l'arrêt se planifie en décision datée : milieu, moyen, jour. « Une tawba sans arrêt est une intention, pas encore une tawba. »<br><br>Acte 3 — la réparation concrète : « Une seule réparation, à votre portée : rendre le bien, réparer auprès de la personne, ou — inaccessible — une action en sa faveur ou une aide à quelqu'un de sa situation. » Précisez quoi, quand, comment.<br><br>Prescrivez-la comme acte daté de la semaine, précédé de la basmala. « La réparation n'achète pas le pardon : elle désarme le mensonge d'un regret qui ne changerait rien. »<br><br>Vérifiez le triptyque : regret exact, arrêt réel, réparation concrète — les trois écrits. Si la réparation relève d'une procédure légale ou d'une personne vulnérable, cadrez-la avec un professionnel avant l'action.",
      },
      {
        nom: "La remise du poids (39:53)",
        duree: "6 min",
        corps:
          "Introduisez le verset par référence : « En 39:53, l'appel est lancé à ceux qui ont dépassé les limites contre eux-mêmes : ne désespérez pas de la miséricorde de Dieu — Il pardonne tout. Relisez-le chez vous dans une traduction fiable. Ce verset ne dit pas que ce n'était pas grave : il dit que la gravité n'atteint pas le plafond de la miséricorde. »<br><br>Geste de remise, physiquement : les deux mains ouvertes devant soi, la page du regret relue une dernière fois à voix basse, puis la munajat en trois lignes — le regret remis, la réparation promise, la demande d'être tenu ferme.<br><br>« La Table est assez large : posez le poids dessus. Vous pouvez le reprendre en main tant que la réparation est en cours — c'est son seul usage légitime. »<br><br>Observez : la remise n'efface pas l'émotion en une séance ; elle retire le poids du poste de pilotage.",
      },
      {
        nom: "Responsabilité utile vs rumination",
        duree: "4 min",
        corps:
          "Tracez la distinction finale à l'écrit, deux colonnes brèves : « Responsabilité utile : ce qui se fait — réparation datée, arrêt maintenu, excuse prononcée si possible. Rumination : ce qui tourne — rejouer la scène, se condamner en bloc, refuser le pardon reçu. »<br><br>Reprenez le poids de départ sur 10 et comparez sans exagérer : « Un point de moins, tenu par un acte réel, pèse davantage qu'une séance d'émotion. »<br><br>Prescription de la semaine : la réparation à sa date ; la munajat de remise chaque soir, trois lignes ; à chaque retour de boucle, la question unique — y a-t-il une action encore due ? Si oui, elle se fait. Si non, la boucle est une rumination : elle se remet avec le même geste des mains ouvertes.<br><br>Fixez le rendez-vous suivant, puis munajat silencieuse brève, chacun pour soi.",
      },
    ],
  },
];
