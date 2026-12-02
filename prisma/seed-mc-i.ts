/**
 * Seed des masterclasses — Lot I : la VOIE UNIVERSELLE (2 pro + 2 famille).
 * De toute culture et conviction, sans prérequis religieux : fondation scientifique,
 * langage séculier, outils écrits. Paires jumelles de la voie musulmane
 * (seed-mc-c et seed-mc-e) : mêmes sujets, deux manières d'emmener.
 * Contrat de types : seed-mc-types.ts — aucune modification de slug, prix ou durée.
 */
import type { MCSeed } from "./seed-mc-types";

const P = (...paras: string[]) => paras.join("<br><br>");

export const DATA: MCSeed[] = [
  /* ————————————————— 1. Abondance — apaiser son mental face à l’argent ————————————————— */
  {
    slug: "mc-abondance-mental-argent",
    title: "Abondance : apaiser son mental face à l’argent",
    tagline: "Deux heures pour comprendre la boucle de la rareté, réécrire vos scripts mentaux d’argent et repartir avec un plan financier apaisé.",
    pillar: "pro",
    voie: "universel",
    pairSlug: "mc-rizq-provision-et-confiance",
    audience: "Professionnels actifs de toute culture et conviction",
    duration: 2,
    price: 79,
    method: "Psychologie de la rareté et de l’abondance + scripts mentaux + plan financier apaisé",
    promise:
      "Deux heures pour transformer votre relation à l’argent sans promesse de revenu : comprendre la boucle de rareté qui fabrique l’inquiétude, réécrire les scripts mentaux qui l’entretiennent, poser trois seuils écrits qui tiennent même en période serrée. Vous repartez avec un audit complet de vos provisions réelles et un plan de vingt et un jours.",
    outcomes: [
      "Diagnostiquer votre visage dominant de la rareté — comparaison, urgence, honte ou contrôle — et le contexte où il frappe.",
      "Dresser l’audit élargi de vos provisions réelles, colonne monétaire et colonne non monétaire.",
      "Réécrire vos scripts mentaux d’argent en phrases vraies, ancrées à un geste quotidien.",
      "Poser trois seuils écrits — sécurité, plaisir, générosité — sans anxiété ni dilution.",
      "Installer un plan de 21 jours avec l’audit hebdomadaire de dix minutes et sa revue finale.",
    ],
    forWho:
      "Salariés en fin de mois tendu, indépendants au revenu irrégulier, dirigeants qui portent des charges — de toute culture et de toute conviction : la méthode repose sur la psychologie de la rareté et sur des outils écrits, sans aucun prérequis religieux. Ce n’est pas pour vous si vous cherchez des recettes d’enrichissement rapide, des promesses de rendement ou un conseil en investissement : cette masterclass travaille la relation mentale à l’argent, pas la prédiction du chiffre. En cas d’endettement lourd, elle s’ajoute à un accompagnement financier spécialisé — elle ne le remplace pas.",
    segments: [
      {
        t: "00:00 — 00:15",
        title: "Ouverture — la phrase du compte en banque",
        objective:
          "À la fin de ce bloc, vous avez identifié la phrase mentale qui ouvre chaque relevé bancaire.",
        content: P(
          "Deux foyers au même revenu : l’un vit sous tension permanente, l’autre tranquille. La différence ne se lit pas sur le relevé : elle se lit dans la conversation intérieure autour du chiffre. Cette masterclass ne promet donc aucun revenu — elle promet une relation apaisée à l’argent, qui est la seule variable qui vous obéisse. <strong>La relation à l’argent se réécrit ; elle ne se subit pas.</strong> <blockquote>« La provision qui vous obéit, c’est d’abord celle que vous savez compter. »</blockquote>",
          "Pourquoi commencer par la phrase et non par le chiffre : parce que la menace financière agit d’abord sur la cognition. Quand le cerveau classe une information comme menace — et le découvert annoncé en fait partie —, il lui alloue l’essentiel de la bande passante : la mémoire de travail se réduit, la décision se raccourcit, l’horizon se resserre. C’est le mécanisme de la rareté mentale : on ne devient pas plus mauvais avec l’argent quand il manque — on devient plus étroit. <strong>La rareté mentale rétrécit l’horizon avant de réduire le compte.</strong> Toute la séance attaque ce rétrécissement par écrit : ce qui est posé sur le papier cesse de tourner dans la tête.",
          "Deux heures, trois outils : la psychologie de la rareté — comprendre la boucle qui fabrique l’inquiétude ; les scripts mentaux — réécrire les phrases qui l’entretiennent ; le plan financier apaisé — des seuils écrits qui tiennent même en période serrée. Le cadre est ouvert à toutes les convictions. Si vous avez une tradition spirituelle, elle pourra nourrir votre pratique — sinon la méthode tient entièrement par elle-même. Cas type d’entrée : un père de famille au revenu stable qui relisait son compte quinze fois par jour et dormait mal — non par manque, mais parce que la conversation intérieure avait installé la pénurie comme décor permanent. Le problème n’était pas le solde ; c’était le narrateur.",
          "Une honnêteté d’emblée : en cas d’endettement lourd, ce travail s’ajoute à un accompagnement financier spécialisé, il ne le remplace pas — aucun outil de relation mentale ne négocie un échéancier à votre place. Et maintenant, le premier geste : <em>Micro-instruction :</em> écrivez la phrase exacte que votre tête prononce quand vous ouvrez votre compte en banque — mot pour mot, sans la politiser. Cette phrase — souvent inconsciente — dit plus sur votre relation à l’argent que votre relevé : c’est elle que nous réécrirons dans la pratique guidée."
        ),
      },
      {
        t: "00:15 — 00:30",
        title: "La psychologie de la rareté : la boucle du manque",
        objective:
          "À la fin de ce bloc, vous expliquez la boucle de la rareté et vous connaissez votre visage dominant.",
        content: P(
          "La psychologie de la rareté décrit un mécanisme précis : quand le manque occupe l’esprit, l’attention se resserre sur la menace. On ne voit plus les ressources, seulement le trou ; on décide plus vite, plus court, plus cher — pas par manque d’intelligence, par manque de bande passante. <strong>La rareté capture l’attention avant de vider le compte.</strong> C’est un mécanisme, pas un défaut de caractère : ce qui se démonte se comprend.",
          "La physiologie du mécanisme est mesurable : sous menace perçue, le corps libère du cortisol, la mémoire de travail perd ses capacités latérales, et le jugement se replie sur le court terme. Les études sur la rareté montrent l’effet à toutes les classes de revenu : ce n’est pas la pauvreté qui trouble l’esprit, c’est la rareté — l’écart perçu entre ce qui est disponible et ce qui est réclamé. Deux moteurs alimentent ensuite la boucle. La <strong>comparaison sociale</strong> vole deux fois : elle fait désirer la provision d’un autre et aveugle sur la vôtre. La <strong>surveillance anxieuse</strong> — le compte consulté vingt fois par jour — donne l’illusion de contrôle et entretient l’alarme : chaque consultation sans bonne nouvelle relance la boucle. <strong>Plus on vérifie, plus la boucle tourne : l’instrument de mesure devient le générateur du symptôme.</strong>",
          "Quatre visages couvrent la plupart des cas : la comparaison ; l’urgence — chaque facture paraît devoir être réglée aujourd’hui ; la honte — on n’en parle pas, donc elle pèse ; et le contrôle — tout verrouiller, tout anticiper, et s’épuiser. Cas type : une infirmière aux revenus réguliers qui vivait en urgence permanente depuis un découvert de jeunesse — quinze ans plus tard, la peur était toujours à l’œuvre, sur un compte apuré depuis longtemps. Le visage était l’urgence ; le remède était le seuil écrit, pas plus d’argent. La distinction des visages n’est pas de la taxonomie : chaque visage appelle son outil, et le mauvais outil fatigue sans corriger.",
          "Une nuance honnête : nommer un visage ne le fait pas partir — la répétition de l’outil fait le travail, et les périodes de vraie difficulté financière gardent leur gravité propre ; on ne « psychologue » pas une facture impayée. <em>Micro-instruction :</em> écrivez votre visage dominant en une ligne, puis le contexte où il frappe le plus fort — l’heure, l’écran, la personne. Un profil identifié donne une cible ; une méthode générale donne des résultats lents."
        ),
      },
      {
        t: "00:30 — 00:45",
        title: "Compter toute votre provision : l’audit élargi",
        objective:
          "À la fin de ce bloc, vous savez dresser l’audit élargi de vos provisions, au-delà de la colonne bancaire.",
        content: P(
          "L’abondance ne se mesure pas qu’en euros. Le temps récupéré, la santé tenue, les compétences apprises, les relations fidèles, le toit, les opportunités ouvertes : tout cela est de la provision réelle — et la boucle de rareté l’efface parce qu’elle ne comptabilise qu’une colonne. Le premier outil de la séance est donc un audit élargi, par écrit, en deux colonnes : la colonne monétaire — revenus, économies — et la colonne non monétaire — tout le reste, daté de l’année écoulée. <strong>Ce qui n’est pas compté n’existe pas pour la boucle : comptez tout.</strong>",
          "Pourquoi l’outil fonctionne : la boucle de rareté se nourrit d’un compteur unique. Tant qu’un seul chiffre mesure votre sécurité, ce chiffre concentre tout le sens du mot « provision » — et chaque baisse, même passagère, devient une mise en cause de la personne entière. Dès qu’il existe deux colonnes, la perception rouvre ; l’inquiétude garde son objet, mais elle perd son monopole. C’est le principe de toute restructuration cognitive : on ne dément pas une pensée par la force, on la corrige par des données qu’elle avait omises. <strong>Une pensée ne se démente pas : elle se corrige par l’inventaire.</strong> L’audit élargi est une correction par l’inventaire — factuelle, datée, vérifiable.",
          "Cas type : l’indépendant qui compare son chiffre d’affaires à celui d’un pair, et ignore qu’il a gagné cette année-là du temps avec ses enfants, un client fidèle et un problème de santé évité — de la provision que le comparatif bancaire n’affiche jamais. Quand il a écrit la seconde colonne, le sentiment de manque n’a pas disparu du jour au lendemain ; mais il a cessé d’avoir le dernier mot : une donnée non monétaire au-dessus de chaque angoisse monétaire. Ce changement d’échelle est le vrai produit de l’outil — la feuille ne remplit pas le compte, elle réoccupe l’attention.",
          "Objection fréquente : « la colonne non monétaire, c’est de la consolation — les factures ne se paient pas en temps récupéré ». C’est vrai, et c’est précisément le point : l’audit ne remplace pas la colonne monétaire, il lui ôte le monopole ; les deux colonnes restent, et la deuxième tient la première à sa juste taille. <em>Micro-instruction (3 minutes) :</em> listez trois provisions non monétaires reçues cette année, chacune datée. Si la feuille reste vide, c’est que le compteur n’a jamais été installé : c’est exactement ce que la pratique guidée fera avec vous."
        ),
      },
      {
        t: "00:45 — 01:00",
        title: "Scripts mentaux : réécrire les phrases qui appauvrissent",
        objective:
          "À la fin de ce bloc, vous savez repérer un script de rareté et le réécrire en phrase vraie et orientée geste.",
        content: P(
          "Un script mental, c’est la phrase automatique qui précède le geste. « On n’a jamais eu de chance. » « Je suis nul en argent. » « Ça va encore finir au découvert. » La phrase précède la décision ; tant qu’elle reste invisible, elle vote à votre place. <strong>Tant que la phrase reste invisible, elle vote à votre place.</strong> Les scripts ne se combattent pas par la volonté — ils se réécrivent par écrit.",
          "Le mécanisme est celui de la pensée automatique : une phrase apprise tôt — dans la famille, dans une période difficile — se déclenche par le contexte, sans délibération, et met la décision en harmonie avec elle. Si le script dit « on finira au découvert », chaque geste d’argent devient soit une fuite, soit une preuve du script : la prévision devient une prophétie. La réécriture agit sur trois niveaux en même temps : le déclencheur est identifié — la phrase ne frappe plus par surprise ; le contenu est contesté par écrit — le mental doit concilier deux versions au lieu d’exécuter la sienne ; et le geste est réorienté — la nouvelle phrase contient toujours une action, jamais une morale.",
          "La méthode tient en trois temps. <strong>1.</strong> Repérer le déclencheur : l’heure, l’écran, la conversation qui ouvre le script. <strong>2.</strong> Écrire la phrase exacte, mot pour mot, sans la politiser. <strong>3.</strong> La remplacer par une phrase vraie — c’est la règle d’or : ni positiver à vide, ni dramatiser. « Les comptes sont serrés ce mois-ci ; voici le seul geste qui compte aujourd’hui » est une phrase vraie et orientée geste. « Tout va bien, l’argent coule de source » est un mensonge que votre expérience démentira chaque matin — et un mensonge démenti chaque matin construit la preuve inverse de celle qu’il prétendait installer. <strong>La phrase nouvelle doit passer l’épreuve du réel.</strong>",
          "Cas type : une commerçante qui remplaçait « je suis nulle en argent » par « je gère » — et sabotait chaque mois ; la phrase fausse ne tenait pas face au relevé. Sa réécriture finale : « je vérifie mes trois chiffres le lundi, et je décide sur ces chiffres » — plate, exacte, tenue. La réécriture s’ancre ensuite à un geste quotidien — l’ouverture de la banque en ligne, la revue du dimanche soir — pour que le cadre s’installe avant le chiffre. <em>Micro-instruction :</em> écrivez votre script dominant en une phrase, puis sa réécriture vraie en une phrase — aucune ne dépassera vingt mots."
        ),
      },
      {
        t: "01:00 — 01:15",
        title: "Pratique guidée — réécriture et ancrage",
        objective:
          "À la fin de ce bloc, vous avez réécrit vos deux scripts dominants et ancré le premier à un geste quotidien.",
        content: P(
          "Vous pratiquez maintenant, quinze minutes, sur vos phrases réelles. Installez-vous assis, carnet ouvert, téléphone en silence hors de portée. <strong>1.</strong> Quatre minutes de respiration lente : inspirez sur quatre temps, expirez sur six — l’expiration longue baisse l’activation physiologique, et un mental calmé lit mieux ses propres phrases sans les défendre. Relisez ensuite la phrase notée à l’ouverture et notez ce qu’elle provoque dans le corps : serrement, fatigue, chaleur — le corps donne souvent la première preuve que la phrase n’est pas neutre. <br> <strong>2.</strong> Cinq minutes de réécriture : vos deux scripts dominants, chacun en une phrase vraie, courte, orientée geste. Test de la phrase : elle doit survivre à votre relevé du matin — ni euphorique, ni dramatisée, ni moralisante. Si elle sonne comme un discours, raccourcissez. <br> <strong>3.</strong> Quatre minutes d’ancrage : choisissez le geste quotidien qui portera la première phrase — l’ouverture du compte, la revue du dimanche — et écrivez-la où le geste la rencontrera : note dans l’application, papier collé, fond d’écran. L’ancrage lieu-geste remplace la mémoire de la volonté : c’est le lieu qui rappelle, pas vous. <br> <strong>4.</strong> Deux minutes de mesure : intensité avant sur dix, intensité après sur dix, ce qui a le plus aidé.",
          "Le critère de réussite est juste : ce n’est pas l’euphorie, c’est la répétition. Une phrase vraie prononcée chaque jour réorganise la boucle ; une phrase parfaite prononcée une fois ne fait rien. Si la réécriture résiste — la phrase refuse de venir, ou sonne fausse — ne forcez pas : notez simplement la phrase actuelle et son coût, et reprenez demain ; la résistance est une information, pas un échec. Ce que vous venez de faire se refait seul, quinze minutes, dès cette semaine — c’est le cœur du plan de vingt et un jours."
        ),
      },
      {
        t: "01:15 — 01:30",
        title: "Le plan financier apaisé : trois seuils écrits",
        objective:
          "À la fin de ce bloc, vous avez posé trois seuils financiers écrits, calibrés et réels.",
        content: P(
          "L’improvisation financière produit deux extrêmes : l’accumulation anxieuse — tout retenir « au cas où » — et la dilution — dépenser par vagues de culpabilité ou d’élan. Le remède n’est pas plus de discipline : c’est un cadre écrit. Un seuil écrit rend la décision déjà prise ; la fatigue décisionnelle baisse, la culpabilité disparaît, et le plaisir cesse d’être un péché puisqu’il est prévu. <strong>Le seuil écrit décide à froid ce que la chaleur ne négocie plus.</strong> <strong>Le plaisir prévu cesse d’être un péché.</strong>",
          "Pourquoi le cadre agit plus fort que la volonté : les dépenses sous émotion — peur, envie, honte — se prennent dans la fenêtre où la bande passante est la plus basse. Le seuil déplace la décision en amont, dans un moment calme où l’on peut peser une fois pour toutes ; ensuite, il ne reste qu’à lire le chiffre, pas à débattre avec soi-même. La psychologie le confirme : les règles simples et pré-écrites battent les intentions générales, parce qu’elles suppriment le débat au moment critique — il n’y a plus rien à trancher, seulement à appliquer.",
          "Trois seuils suffisent. <strong>La sécurité :</strong> une épargne de précaution calibrée une fois — le montant qui, atteint, vous fait respirer ; fixé une fois pour toutes, il travaille en silence. <strong>Le plaisir :</strong> un plafond assumé, dépensé sans justification, sans excuse, sans note à rendre — le plafond fait le travail moral que la culpabilité prétendait faire. <strong>La générosité :</strong> un montant régulier, même modeste, même discret — c’est la ligne qui désamorce le plus efficacement la peur du manque, parce qu’elle prouve par l’acte que l’argent n’est pas prisonnier. <blockquote>« La peur du manque ne se dissipe pas en accumulant : elle se dissout en donnant. »</blockquote>",
          "Objection légitime : « je ne peux pas fixer de seuils, mon revenu bouge trop ». Réponse : les seuils deviennent des pourcentages — la sécurité d’abord, le plaisir et la générosité réglés sur chaque entrée, quelle qu’en soit la taille. Le cadre suit le revenu au lieu de le juger. <em>Micro-instruction (3 minutes) :</em> écrivez vos trois seuils en chiffres réels — ou en pourcentages — pas en intentions. Un seuil sans chiffre est un vœu ; un seuil chiffré est un cadre. Ils rejoignent le template livré avec la séance, et le plan de vingt et un jours les mettra à l’épreuve du réel."
        ),
      },
      {
        t: "01:30 — 01:45",
        title: "Sortir de la comparaison : protéger son attention",
        objective:
          "À la fin de ce bloc, vous avez identifié votre source de comparaison et posé deux garde-fous concrets.",
        content: P(
          "La comparaison a une source : le compte, la personne, le fil d’actualité dont la provision fausse la vôtre. La repérer n’est pas de la jalousie à traiter — c’est de la calibration d’instrument : tant que la source reste ouverte, votre audit se lit dans une monnaie déformée. <strong>La comparaison déforme l’instrument avant de déformer la vie.</strong>",
          "Le mécanisme est double et il ne se règle pas dans la tête. D’abord la sélection : les vitrines montent ce qu’elles veulent montrer — les revenus affichés, jamais les dettes ; les réussites publiées, jamais les nuits blanches. Comparer votre intérieur complet à un extérieur trié garantit une lecture fausse. Ensuite la répétition : chaque contact avec la source ranime la mesure déformée, dix fois par jour si dix fois elle est là. La volonté ne tient pas dix assauts par jour ; l’environnement tient mieux : <strong>on ne résiste pas à une fenêtre ouverte, on la ferme.</strong>",
          "Deux garde-fous concrets. <strong>La mise en silence :</strong> une période choisie — quatre semaines pour commencer — sans consultation de la source, renouvelée si elle fait du bien. Ce n’est pas fuir le monde : c’est choisir la fenêtre par laquelle il entre. <strong>Le remplacement :</strong> le créneau libéré devient l’audit hebdomadaire de dix minutes — les deux colonnes, une ligne de provisions comptées. L’attention se déplace de la vie des autres vers la vôtre : c’est tout le sens du travail. Cas type : le dirigeant qui vérifiait son compte vingt fois par jour et le consulte désormais chaque lundi à heure fixe — même information, et une anxiété qui n’a plus de créneau permanent pour s’installer.",
          "Nuance honnête : la mise en silence n’est pas un paradis — les premières semaines, l’attention cherche sa source comme un doigt cherche une cicatrice ; c’est le signe du travail, pas son échec. Et il existe une comparaison utile : celle qui inspire une méthode — on peut lire un parcours sans avaler la vitrine ; la différence est l’intention, et elle se note honnêtement. <em>Micro-instruction :</em> écrivez le nom de votre source principale de comparaison et la date de fin de sa mise en silence — quatre semaines, datées. La source identifiée et datée transforme un réflexe en expérience testable."
        ),
      },
      {
        t: "01:45 — 02:00",
        title: "Plan 21 jours, questions et clôture",
        objective:
          "À la fin de ce bloc, vous repartez avec un plan de 21 jours daté et vos réponses aux cas urgents.",
        content: P(
          "Trois semaines, dix minutes par jour. <strong>Semaine un — voir :</strong> l’audit élargi complet, la phrase réécrite collée à son geste, le premier audit hebdomadaire de dix minutes ; chaque soir, une ligne — une provision comptée aujourd’hui, monétaire ou non. <strong>Semaine deux — cadres :</strong> les trois seuils appliqués à chaque transaction notable, la mise en silence de la source de comparaison, les deux scripts travaillés à chaque déclencheur. <strong>Semaine trois — installer :</strong> relire le journal, ajuster les seuils une seule fois, garder le rituel ; l’audit du jour vingt et un se compare à celui du jour sept.",
          "Ce que le plan mesure : la régularité du rituel, la tranquillité à l’ouverture du compte, la tenue des seuils — jamais le revenu, qui ne vous obéit pas. Le jalon final : trois lignes honnêtes sur ce qui a apaisé, ce qui n’a rien fait, ce que vous gardez.",
          "Trois questions courtes. Dettes lourdes : accompagnement spécialisé d’abord, cette méthode à côté — les deux voies se renforcent. Revenu irrégulier : des seuils en pourcentage plutôt qu’en montants fixes. Conjoint d’un autre avis : commencez par votre seule moitié — un cadre tenu parle plus fort qu’un projet imposé. Vous repartez avec l’audit, les scripts, les seuils : le reste est de la répétition. Le replay reste disponible trente jours."
        ),
      },
    ],
    bonus: [
      "PDF « Audit d’abondance » : la grille d’inventaire en deux colonnes — monétaire et non monétaire",
      "Fiches « Scripts mentaux » : les réécritures types avec exemples remplis",
      "Template « Plan financier apaisé » : les trois seuils calibrés en une page",
      "Replay accessible pendant 30 jours",
    ],
    upsellFormation: "formation-4-pro-tout-public",
    upsellNote:
      "La formation compagnon prolonge ce travail : scripts mentaux approfondis, revue mensuelle du plan financier, gestion des périodes de revenu irrégulier. Elle reprend les mêmes outils à un rythme compatible avec un emploi du temps chargé.",
  },

  /* ————————————————— 2. Décider — retrouver la clarté mentale ————————————————— */
  {
    slug: "mc-decider-clarte-mentale",
    title: "Décider : retrouver la clarté mentale",
    tagline: "Deux heures pour décharger la fatigue décisionnelle, peser avec une matrice écrite et fermer enfin les dossiers qui traînent.",
    pillar: "pro",
    voie: "universel",
    pairSlug: "mc-decisions-et-silence",
    audience: "Professionnels actifs de toute culture et conviction",
    duration: 2,
    price: 79,
    method: "Matrices de décision + gestion de la fatigue décisionnelle + intuition structurée",
    promise:
      "Deux heures pour retrouver la clarté qui précède tout choix : comprendre pourquoi votre tête sature, distinguer rumination et réflexion, peser avec une matrice écrite puis décider une fois — et ne pas rouvrir. Vous repartez avec une fiche de décision, une clause de révision et un plan de vingt et un jours.",
    outcomes: [
      "Reconnaître les signaux de votre fatigue décisionnelle et décharger la réserve avant les grands choix.",
      "Distinguer rumination et réflexion avec le test des trois critères et la mise à plat écrite.",
      "Construire une matrice de décision pondérée — trois critères, chaque option notée, écart lu.",
      "Interroger votre intuition de façon structurée et la peser avec les faits, jamais à leur place.",
      "Rédiger une fiche de décision datée avec clause de révision, puis fermer le dossier.",
    ],
    forWho:
      "Salariés, indépendants et dirigeants qui portent des choix structurants — poste, partenariat, départ, investissement —, de toute culture et de toute conviction : la méthode repose sur la gestion de la fatigue décisionnelle et sur des outils écrits, sans aucun prérequis religieux. Ce n’est pas pour vous si vous cherchez une méthode pour éviter de choisir : la matrice ne remplace pas votre jugement, elle le rend lisible. Les décisions juridiques ou financières lourdes exigent les conseils de leur domaine — ce travail s’y ajoute, il ne s’y substitue pas.",
    segments: [
      {
        t: "00:00 — 00:15",
        title: "Ouverture — la décision qui attend depuis des semaines",
        objective:
          "À la fin de ce bloc, vous avez nommé la décision structurante qui servira de terrain à la séance.",
        content: P(
          "Vous savez probablement déjà ce que vous devriez faire. Le poste à refuser, le partenariat à conclure, le départ à préparer, l’investissement à trancher — l’information est là, depuis des semaines. Ce qui manque n’est pas la donnée : c’est l’état intérieur dans lequel une décision peut se tenir debout. Cette masterclass ne choisit pas à votre place : elle répare la clarté qui précède tout choix. <strong>Le problème n’est presque jamais l’information : c’est la réserve d’attention.</strong>",
          "Pourquoi réparer la clarté plutôt que forcer le choix : parce que décider est la dépense cognitive la plus coûteuse de la journée. Chaque option envisagée se maintient en mémoire de travail, se pèse, se rejoue ; tenir dix options ouvertes dix heures durant coûte plus que tout autre travail mental — et la tête ne le montre pas, sinon par cette impression singulière d’avoir travaillé sans avoir rien produit. La rumination est précisément ce coût sans produit : elle repasse les mêmes options sans jamais produire de critère. <strong>La rumination est un coût sans produit.</strong> La méthode de la séance transforme ce coût en progression : mise à plat, matrice, fiche — trois formats écrits qui sortent la décision du mental pour la poser sur la table.",
          "Le déroulé tient en quatre temps : comprendre la fatigue décisionnelle — pourquoi votre tête sature ; distinguer rumination et réflexion ; peser avec une matrice écrite ; puis interroger l’intuition de façon structurée — avant de décider une fois, par écrit, et de fermer. Le cadre est ouvert à toutes les convictions. Si vous avez une tradition spirituelle, elle pourra nourrir votre pratique — sinon la méthode tient entièrement par elle-même. Terrain de la séance : la décision que vous allez nommer dans un instant — une seule, la plus structurante.",
          "Une limite honnête : la méthode exige d’écrire — ceux qui décident tout en tête vont la trouver lente au début ; c’est le prix de sortie de la boucle, et il se paie une fois par décision. <em>Micro-instruction (2 minutes) :</em> écrivez la décision qui vous attend — une seule, la plus structurante, celle qui traîne depuis plus d’un mois dans vos notes ou vos conversations. Elle servira de terrain à l’atelier. Si plusieurs se bousculent, retenez celle qui, une fois réglée, en débloque le plus autour d’elle."
        ),
      },
      {
        t: "00:15 — 00:30",
        title: "La fatigue décisionnelle : le cerveau en surcharge",
        objective:
          "À la fin de ce bloc, vous reconnaissez les signaux de votre fatigue décisionnelle et connaissez les trois décharges.",
        content: P(
          "La fatigue décisionnelle a une mécanique simple : chaque choix — même minuscule — puise dans la même réserve d’attention. En début de journée, un « quel restaurant ? » ne coûte rien ; en fin de journée, après deux cents micro-décisions, le même choix bascule dans la procrastination, l’impulsivité ou la délégation au hasard. Vos grandes décisions traînent souvent pour cette raison : elles sont examinées aux heures où la réserve est vide. <strong>La décision reportée est souvent une décision examinée à vide.</strong>",
          "Ce mécanisme s’explique sans mystère : décider demande de retenir plusieurs options, d’inhiber les distractions, de tolérer l’inconfort du choix non tranché — trois fonctions qui partagent la même ressource d’attention et s’épuisent avec l’usage, comme un muscle. La réserve se recharge par le sommeil, la marche, les vraies pauses — et se défend par le design : moins de choix à faible enjeu dans la journée. C’est pourquoi les décideurs efficaces portent souvent la même tenue et mangent le même déjeuner : ce n’est pas de l’excentricité, c’est de la gestion de réserve.",
          "Les signaux sont reconnaissables : des dossiers qui passent de liste en liste ; des choix repoussés chaque semaine au dimanche soir ; des erreurs sur des sujets simples après une journée lourde ; une irritabilité qui monte juste après avoir décidé. Aucun de ces signaux ne dit un défaut de volonté : ils disent une réserve basse. <strong>Ces signaux disent une réserve basse, pas un défaut de volonté.</strong> Le remède n’est pas plus de volonté : c’est moins de choix à faible enjeu. <strong>Automatiser</strong> — la même tenue, le même créneau sportif, le même menu de semaine. <strong>Regrouper</strong> — les consultations du compte et des mails à heures fixes. <strong>Déléguer</strong> — ce qu’un autre peut décider aussi bien, avec une règle de retour claire : « viens me voir seulement si tel seuil est dépassé ». La réserve ainsi gardée alimente les choix qui méritent votre clarté.",
          "Nuance honnête : la fatigue décisionnelle n’excuse pas tout — certaines décisions traînent parce qu’elles sont réellement difficiles, pas parce que la réserve est basse ; le test viendra avec la matrice. Et les journées saturées ne se redessinent pas toutes : commencez par protéger la fenêtre où vos vraies décisions se tranchent — même trente minutes, même tôt. <em>Micro-instruction :</em> listez cinq micro-choix récurrents à automatiser cette semaine — cinq décisions gagnées, c’est cinq fois plus de réserve pour la vraie."
        ),
      },
      {
        t: "00:30 — 00:45",
        title: "Rumination ou réflexion : le test des trois critères",
        objective:
          "À la fin de ce bloc, vous distinguez rumination et réflexion et vous savez faire une mise à plat d’une page.",
        content: P(
          "Ruminer et réfléchir se ressemblent et ne se valent pas. La rumination repose la question en boucle sans produire de critère ; la réflexion avance par questions fermées qui la ferment par étapes. Le test est simple : après vingt minutes de pensée, pouvez-vous écrire trois critères de choix ? Si non, vous ruminez — et le remède n’est pas plus de pensée : c’est de sortir de la tête et d’écrire. <strong>La rumination repose la question ; la réflexion la ferme.</strong>",
          "Pourquoi l’écriture débloque ce que la pensée tourne en rond : la mémoire de travail tient à peu près quatre éléments à la fois — une décision structurante en mobilise souvent davantage, entre les options, les inconnues et les conséquences. Maintenue en tête, la question dépasse la capacité du contenant ; posée sur le papier, elle s’étale au grand jour et laisse de la place au raisonnement. La page fait ce que la tête seule ne peut pas faire — tout montrer à la fois, et séparer ce qui se sait de ce qui se devine.",
          "La mise à plat tient sur une page : <strong>1.</strong> la question en une phrase — « le poste à Lyon en juin », pas « ma carrière » ; <strong>2.</strong> les faits connus, sans interprétation ; <strong>3.</strong> les faits manquants — ce qu’il manque vraiment, avec la source qui peut le donner ; <strong>4.</strong> la date butoir : une décision sans échéance devient une rumination avec rendez-vous. <strong>Une décision sans échéance devient une rumination avec rendez-vous.</strong> Cette page sépare les deux — et c’est là son travail décisif. La plupart des décisions qui traînent mélangent les deux — on rumine sur l’inconnu comme s’il était connu. Cas type : un manager qui ruminait un départ depuis un an ; la mise à plat a tenu en une page — et révélé trois faits manquants jamais collectés : le coût réel, la clause, la conversation avec sa direction.",
          "Objection courante : « écrire, c’est figer avant d’avoir toutes les données ». La mise à plat ne fige rien : elle date. Chaque colonne se complète à mesure que les faits arrivent — la page est faite pour être relue et enrichie, pas gravée. <em>Micro-instruction (5 minutes) :</em> faites la mise à plat de votre décision. Si la colonne des faits manquants est plus longue que celle des faits connus, votre prochaine action est une collecte d’information datée — pas de la pensée supplémentaire."
        ),
      },
      {
        t: "00:45 — 01:00",
        title: "La matrice de décision : peser sans se noyer",
        objective:
          "À la fin de ce bloc, vous savez construire une matrice de décision pondérée et lire son résultat correctement.",
        content: P(
          "La matrice de décision est l’outil qui rend visible ce que la tête confond. Son principe : trois critères au plus — au-delà, la grille devient un jeu —, pondérés une fois, chaque option notée critère par critère. Le chiffre ne décide pas à votre place : il montre où va votre pesée, et il la montre par écrit, hors de la boucle mentale. <strong>Trois critères au plus : au-delà, la grille ne pèse plus.</strong> <strong>Le chiffre ne décide pas : il montre où va votre pesée.</strong>",
          "Pourquoi la matrice apaise autant qu’elle oriente : quand toutes les options et tous les critères tiennent sur la même page, le mental cesse de simuler la comparaison en boucle — la comparaison a eu lieu, elle est sous les yeux, datée et pondérée. La pondération faite à froid protège aussi du biais du moment : un critère surestimé sous fatigue ou sous enthousiasme se voit, parce que son poids est écrit avant la notation. Et la notation critère par critère empêche l’effet d’aura — une option jugée globalement « séduisante » finit par écraser les autres ; décomposée, elle montre ses forces et ses coûts réels.",
          "La construction tient en quatre gestes. <strong>1.</strong> Choisir les critères qui trancheront vraiment — pas ceux qui brillent : impact réel, coût de revient, réversibilité, selon votre cas. <strong>2.</strong> Pondérer de un à trois, une seule fois, avant de noter quoi que ce soit. <strong>3.</strong> Noter chaque option critère par critère, en silence. <strong>4.</strong> Lire deux choses : le total, puis l’écart entre les options — un écart serré dit une chose précieuse : les deux voies se valent, et le temps passé à hésiter coûte plus que le mauvais choix. <blockquote>« Un écart serré entre deux voies se lit ainsi : le temps qui hésite coûte plus cher que la voie qui faillit. »</blockquote>",
          "Et la matrice révèle souvent ceci : la décision était déjà prise sous les chiffres. Si le résultat vous indigne, la donnée manquante n’est pas dans la grille — c’est généralement l’acceptation, pas l’information. Les deux diagnostics appellent des remèdes différents, et l’atelier suivant les fera passer par écrit. Cas type : un consultant qui pesait deux offres à cinq cents euros d’écart — l’écart serré a révélé que les deux lui convenaient ; la vraie question était la peur du renoncement, pas la grille. <em>Micro-instruction :</em> écrivez en une ligne la réaction que vous prévoyez face au résultat — elle servira de diagnostic dans l’atelier."
        ),
      },
      {
        t: "01:00 — 01:15",
        title: "Atelier — votre matrice sur un cas réel",
        objective:
          "À la fin de ce bloc, vous avez construit la matrice de votre décision réelle et classé le problème qu’elle révèle.",
        content: P(
          "Passons à votre cas réel — celui noté à l’ouverture. <strong>Étape 1 (5 minutes) :</strong> écrire vos trois critères et leur pondération de un à trois, avant toute note. Si un quatrième critère réclame sa place, écrivez-le à part : il vous dira ce qui vous occupe vraiment. <strong>Étape 2 (6 minutes) :</strong> noter chaque option critère par critère, en silence, téléphone à distance — la notation sous regard extérieur se déforme, et la vôtre d’abord. Si une option manquante surgit en cours de route, notez-la sans la traiter : l’inventaire des options fait partie de la collecte, pas de la matrice du jour.",
          "<strong>Étape 3 (4 minutes) :</strong> lire le total, puis l’écart, puis noter votre réaction en une ligne : soulagé, indigné, encore serré ? Cette ligne est la donnée la plus utile de l’atelier — elle classe le problème. Soulagé : la matrice a confirmé une décision déjà mûre, on passe à la fiche. Indigné : l’acceptation manque, pas l’information — et c’est un autre travail que de forcer une note. Encore serré avec un écart faible : les deux voies se valent, trancher vite libère la réserve d’attention. <strong>Étape 4 (2 minutes) :</strong> préparer, si la colonne des faits manquants est longue, une seule question de collecte — à qui demander quoi, avant quelle date. Une question datée vaut dix intentions de réfléchir.",
          "Gardez la feuille : elle rejoindra la fiche de décision du bloc suivant. Et si votre décision n’était pas prête pour une matrice — trop de faits manquants —, l’atelier a quand même servi : il a converti une rumination en liste de collecte datée. C’est exactement ce qu’on lui demande. Une règle pour la suite : ne refaites pas la matrice le soir même — la pondération faite à froid reste valable jusqu’à un fait nouveau ; la relire dix fois ne l’améliore pas, elle l’effrite."
        ),
      },
      {
        t: "01:15 — 01:30",
        title: "Intuition structurée : écouter sans obéir aveuglément",
        objective:
          "À la fin de ce bloc, vous savez interroger votre intuition après les faits et examiner un écart sans lui céder.",
        content: P(
          "L’intuition n’est pas mystique : c’est de l’expérience compressée qui parle vite. Elle est parfois juste — elle voit une configuration que les critères n’ont pas encodée — et parfois obsolète : sous peur, elle répète un vieux réflexe qui ne dit plus rien du présent. D’où la règle de cette masterclass : l’intuition se consulte après les faits, jamais à leur place. <strong>L’intuition se consulte après les faits, jamais à leur place.</strong>",
          "Pourquoi cet ordre précis : la logique rapide du cerveau — celle qui reconnaît une situation sans la décomposer — est puissante et silencieuse ; elle produit une réponse avant que la conscience ait fini de poser la question. Consultée d’abord, elle décide sans qu’on puisse l’auditer ; consultée ensuite, elle devient une donnée parmi les autres — un signal du corps qui dit quelque chose de réel sur votre expérience, à confronter aux faits écrits. <strong>Un signal du corps est une donnée à auditer, pas un ordre.</strong> La psychologie des expertises le confirme : l’intuition vaut à hauteur de l’expérience qu’elle compresse — fiable dans un domaine pratiqué depuis des années, peu fiable dans un domaine neuf ou sous forte émotion.",
          "La méthode tient en trois temps. <strong>1.</strong> La matrice d’abord — les faits pesés par écrit. <strong>2.</strong> Puis le signal du corps : deux minutes, chaque option évoquée une à une, et l’observation franche — serrement, ouverture, fatigue, énergie. Notez une ligne par option, sans interpréter. <strong>3.</strong> Puis l’écart : une intuition qui va contre la matrice vaut un examen, pas un verdict. La question qui fait travailler : « qu’est-ce que cette réaction sait que mes critères ignorent ? » — avec obligation d’écrire la réponse.",
          "Cas type : l’offre parfaite sur le papier qui serre le cœur depuis des semaines. L’examen révèle un critère absent de la grille — le rythme de vie, un temps familial sacrifié — ; la matrice se corrige, la décision suit, et le serrement a dit vrai. Mais l’écart ne se répète pas indéfiniment : si trois examens écrits ne révèlent rien, le signal du corps n’apporte plus de données — c’est de la peur de trancher, et le remède est la décision, pas l’analyse. Si rien ne vient à la question écrite, la matrice tient : l’intuition a parlé, elle n’a pas voté. <em>Micro-instruction :</em> écrivez votre signal corporel pour chaque option, une ligne chacune, sans le commenter."
        ),
      },
      {
        t: "01:30 — 01:45",
        title: "Décider, écrire, fermer : la fiche et la clause",
        objective:
          "À la fin de ce bloc, vous savez rédiger une fiche de décision complète avec clause de révision.",
        content: P(
          "Un choix non écrit se rouvre chaque soir ; le malléable se rouvre à chaque doute ambiant — un article pessimiste, une remarque de beau-frère, une fatigue. La fiche de décision termine le travail : la question en une phrase, les trois critères, la décision, la date — et la pièce qui manque chez la plupart des décideurs : <strong>la clause de révision</strong>. <blockquote>« Une décision écrite et datée vaut dix décisions parfaites dans la tête. »</blockquote>",
          "Pourquoi la clause change tout : le doute n’est pas un défaut à éliminer — c’est un contrôle qualité qui revient vérifier sa livraison. Sans clause, il revient sans rendez-vous, à chaque ambience ; avec une clause, il a un bureau : « je rouvrirai uniquement si tel fait objectif survient ». L’événement se choisit à froid, quand la tête est claire — une échéance non tenue, un marché signé, une évolution de santé. <strong>Le doute a un bureau : il attend l’événement convenu.</strong> Le doute devient alors un contrôle avec critère d’entrée : il attend l’événement convenu, il ne squatte plus chaque soir. <strong>Une décision correcte peut sembler fausse si on la relit deux cents fois.</strong> La clause supprime les cent quatre-vingt-dix-neuf relectures qui n’apportaient rien.",
          "La règle de la porte fermée complète la fiche : annoncer aux personnes concernées — puis ne pas rouvrir. L’annonce convertit la décision en réalité sociale : elle a un témoin, une date, des conséquences visibles — c’est le meilleur antidote au retour de la boucle mentale. L’envie de rouvrir se note sur le papier — une ligne : « envie de rouvrir, ce soir, raison : fatigue » — elle ne s’exécute pas sans l’événement convenu. Ce journal des envies de rouvrir enseigne vite une chose : la plupart des envies portent le nom d’une émotion, pas d’un fait.",
          "Nuance honnête : fermer n’est pas s’entêter — si un fait objectif de la clause survient, la révision est un devoir, pas une faiblesse ; la clause existe précisément pour distinguer le doute ambiant du signal réel. <em>Micro-instruction (5 minutes) :</em> rédigez la fiche complète de votre décision, datée du jour, clause incluse. Notez la date d’annonce : une décision annoncée commence à vivre, une décision gardée dans un tiroir continue à tirer sur vous."
        ),
      },
      {
        t: "01:45 — 02:00",
        title: "Plan 21 jours, questions et clôture",
        objective:
          "À la fin de ce bloc, vous repartez avec un plan de 21 jours et une bibliothèque de décisions à venir.",
        content: P(
          "Trois semaines, une progression : décharger, peser, fermer. <strong>Semaine un — décharger :</strong> les cinq micro-choix automatisés, une mise à plat par décision notable, l’heure fixe de consultation des mails et du compte. <strong>Semaine deux — peser :</strong> trois matrices minimum, de tailles diverses — la main prend le geste sur les petites décisions ; une fiche datée pour la décision structurante. <strong>Semaine trois — fermer :</strong> clause de révision sur chaque fiche, la discipline du non-rouvrir — chaque envie de rouvrir notée, jamais suivie d’effet sans l’événement convenu —, puis la relecture de l’ensemble.",
          "Ce que le plan produit : une bibliothèque de décisions — vos critères réels, écrits sous pression réelle. C’est l’actif le plus sous-estimé d’un professionnel : la prochaine décision majeure se prépare en relisant la précédente.",
          "Deux questions courtes. Décision à deux — associé, conjoint : construisez les matrices séparément, puis comparez les écarts ; la discussion porte alors sur les critères, pas sur les personnes, et elle devient courte. Peur de choisir faux : une décision réversible se prend vite et se corrige en marchant ; une irréversible mérite la matrice complète — la durée d’examen doit suivre la réversibilité, pas l’anxiété. Vous repartez avec la mise à plat, la matrice, la fiche : le reste est de la répétition. Le replay reste disponible trente jours."
        ),
      },
    ],
    bonus: [
      "PDF « Matrice de décision » : le gabarit pondéré avec un exemple rempli",
      "Checklist « Fatigue décisionnelle » : les dix choix à automatiser, regrouper ou déléguer",
      "Template « Fiche de décision » : critères, date, clause de révision",
      "Replay accessible pendant 30 jours",
    ],
    upsellFormation: "formation-4-pro-tout-public",
    upsellNote:
      "La formation compagnon prolonge la méthode : matrices avancées, décisions à deux, bibliothèque de décisions entretenue sur la durée. Chaque épisode reprend un outil de la masterclass et le pousse jusqu’à l’automatisme.",
  },

  /* ————————————————— 3. Parentalité sereine — éduquer sans s’épuiser ————————————————— */
  {
    slug: "mc-parent-serenite-education",
    title: "Parentalité sereine : éduquer sans s’épuiser",
    tagline: "Deux heures pour tenir la double posture — chaleureux et ferme —, traverser les tempêtes sans crier et installer des routines qui apaisent tout le foyer.",
    pillar: "famille",
    voie: "universel",
    pairSlug: "mc-elever-un-enfant-serein",
    audience: "Parents de toute culture et conviction, enfants 3-12 ans",
    duration: 2,
    price: 49,
    method: "Parentalité positive + régulation co-émotionnelle + routines familiales",
    promise:
      "Deux heures pour installer la brique qui précède toutes les autres : votre propre régulation. La parentalité positive n’est pas la permissivité : c’est la chaleur constante alliée à un cadre ferme. Vous repartez avec des scripts de phrases, deux routines familiales et un rituel du soir de dix minutes — sans prérequis religieux ni jargon.",
    outcomes: [
      "Repérer dans votre corps les signaux de montée avant de crier, et agir sur le premier d’entre eux.",
      "Tenir la double posture de la parentalité positive : chaleur constante, cadre ferme.",
      "Accompagner une émotion forte chez votre enfant sans céder sur la limite, dans le bon ordre.",
      "Installer deux routines familiales avec support visuel pour désamorcer les moments chauds.",
      "Mener un dialogue réparateur après une escalade et tenir le rituel du soir de dix minutes.",
    ],
    forWho:
      "Pour les parents d’enfants de 3 à 12 ans, de toute culture et de toute conviction : les outils viennent de la parentalité positive et de la régulation co-émotionnelle, sans aucun prérequis religieux. Mères, pères, grands-parents qui gardent régulièrement : chacun peut appliquer ce qui est enseigné. Ce n’est pas pour vous si votre enfant traverse une difficulté lourde — trouble du neurodéveloppement, souffrance psychique qui s’installe — ou si votre couple vit un conflit conjugal intense qui occupe tout l’espace : dans ces situations, un professionnel d’abord. La masterclass accompagne l’éducation ordinaire, elle ne remplace ni un diagnostic ni un suivi.",
    segments: [
      {
        t: "00:00 — 00:15",
        title: "Ouverture — le parent, thermostat du foyer",
        objective:
          "À la fin de ce bloc, vous connaissez le plan de la séance et vous avez écrit votre scène la plus chaude.",
        content: P(
          "La question que les parents apportent est presque toujours la même : « comment faire obéir sans crier ? ». La méthode répond par un ordre inverse : d’abord votre régulation, ensuite la sienne. Un enfant ne peut pas se calmer sur un parent qui s’emballe — il se cale sur ce qu’on appelle la co-régulation : il emprunte votre calme comme un thermostat emprunte sa consigne. <strong>L’enfant se règle sur votre système nerveux, pas sur vos explications.</strong> C’est la brique qui précède toutes les autres.",
          "Pourquoi cet ordre inverse : le système nerveux d’un enfant de trois à douze ans n’a pas encore l’infrastructure du frein — les circuits qui inhibent une impulsion se construisent encore jusqu’à l’adolescence, et ils se construisent dans la relation. Sous tempête, l’enfant ne traite pas vos mots : il traite votre ton, votre visage, votre respiration. Quand ces signaux disent « danger », son corps passe en alerte et les mots n’arrivent plus ; quand ils disent « sécurisé », les mêmes mots deviennent soudain audibles. <strong>Le calme ne se commande pas : il se transmet.</strong> Voilà la mécanique de la co-régulation — et c’est pourquoi la séance commence par vous, pas par lui.",
          "Deux heures, quatre outils : la parentalité positive — la double posture chaleureux et ferme ; la régulation co-émotionnelle — accueillir l’émotion puis tenir la limite ; les routines familiales — rendre les moments chauds prévisibles ; et la réparation — ce que vous faites après avoir craqué, parce que tout parent craque. Le cadre est ouvert. Si vous avez une tradition spirituelle, elle pourra nourrir votre pratique — sinon la méthode tient entièrement par elle-même. Cas type d’entrée : une mère de trois enfants dont les matins partaient en cri — la méthode n’a pas commencé par les enfants ; elle a commencé par ses trois signaux corporels d’alerte, une semaine avant toute routine nouvelle.",
          "Une honnêteté d’emblée : ce travail accompagne l’éducation ordinaire ; il n’assume ni diagnostic ni soin — les signaux qui imposent un professionnel seront redits en clôture, sans détour. <em>Micro-instruction (2 minutes) :</em> écrivez la scène qui vous fait le plus craquer — matinée, écran, coucher, fratrie — avec son déclencheur exact : le mot, le moment, la personne. C’est votre terrain de travail pour la séance."
        ),
      },
      {
        t: "00:15 — 00:30",
        title: "Parentalité positive : ferme et chaleureux",
        objective:
          "À la fin de ce bloc, vous situez votre posture par défaut et vous connaissez la double posture à entraîner.",
        content: P(
          "La parentalité positive ne dit pas « tout autoriser » : elle croise deux axes. La <strong>chaleur</strong> — le lien que l’enfant sent même quand il est en difficulté ; l’<strong>exigence</strong> — le cadre qui tient même quand il est fatigué. Croisés, ils dessinent quatre postures : dur et froid, l’autoritarisme qui obtient l’obéissance et coûte la confiance ; chaud mais laxiste, le laisser-faire qui gagne le court terme et perd le cadre ; froid et laxiste, l’absence ; chaleureux et ferme — la posture qui construit la sécurité, et celle que vous allez entraîner. <strong>La fermeté sans chaleur coûte la confiance ; la chaleur sans fermeté coûte le cadre.</strong> <blockquote>« La sécurité naît de la combinaison : chaleur et cadre, jamais l’un purifié de l’autre. »</blockquote>",
          "Le mécanisme qui explique le point contre-intuitif : la fermeté n’abîme pas la relation quand la chaleur est constante, parce que l’enfant intègre deux messages distincts et complémentaires — « quelqu’un s’occupe de moi » et « le monde a des règles ». L’un sans l’autre déséquilibre : la chaleur seule produit un enfant qui teste pour trouver la limite manquante ; la fermeté seule produit un enfant qui obéit par peur et cache ses erreurs. Céder sous la tempête enseigne à l’enfant que la tempête gagne ; tenir sans chaleur enseigne que personne ne le comprend ; tenir avec chaleur enseigne les deux vérités ensemble — le cadre tient, et tu n’es pas seul derrière lui.",
          "Le langage qui suit cette posture tient en deux phrases : l’émotion passe, la limite tient. « Je vois que tu es furieux — et le pinceau reste sur la table. » Pas de sursis, pas de négociation sous crise, pas d’humiliation. Cas type : un père qui ne tenait ses limites qu’en montant le ton ; la version ferme-chaleureuse a pris trois semaines à s’installer, et les escalades ont raccourci bien avant que les crises ne disparaissent : le parent a cessé d’être la deuxième tempête. <strong>Le parent calme n’est pas le parent mou.</strong>",
          "Objection fréquente : « et s’il ne faut jamais céder, comment garder de la souplesse ? » La posture se corrige à froid, pas sous crise : une limite mal calibrée se renégocie plus tard, posément, en assumant le changement — c’est un modèle, pas une faille. Ce qui ne se négocie jamais sous crise, c’est le principe qu’un non dit reste un non. <em>Micro-instruction :</em> notez votre quadrant par défaut sous pression — la plupart des parents savent déjà lequel ; le connaître suffit à ouvrir le choix."
        ),
      },
      {
        t: "00:30 — 00:45",
        title: "Régulation co-émotionnelle : accueillir, puis tenir",
        objective:
          "À la fin de ce bloc, vous savez accueillir une émotion puis tenir une limite, dans cet ordre, en deux phrases.",
        content: P(
          "La régulation co-émotionnelle suit une séquence précise : d’abord la connexion, ensuite la correction. Accueillir l’émotion — la nommer, la laisser exister — puis poser la limite et le geste attendu. Inverser l’ordre produit l’escalade : un enfant qu’on corrige sans accueil défend d’abord son émotion, pas le cadre. <blockquote>« L’émotion a toujours droit de cité ; le comportement a des limites. »</blockquote>",
          "Le mécanisme de la nomination est mesurable : dire « tu es déçu — tu voulais continuer à jouer, et c’est fini » fait deux choses à la fois — elle baisse l’intensité de l’alarme, parce qu’une émotion nommée cesse d’être une tempête anonyme, et elle donne à l’enfant le vocabulaire de son propre état, qui est la première marche de l’auto-régulation future. Les travaux sur l’étiquetage émotionnel convergent : <strong>nommer apaise ; nier enflamme.</strong> Une émotion niée devient une tempête qui cherche un nom par le comportement. Accueillir ne veut pas dire accepter tout le comportement : deux phrases, jamais une seule — « tu es furieux, c’est légitime ; frapper ne l’est pas ».",
          "Cas type : un enfant de six ans qui jetait son jouet à chaque fin de jeu ; la mère, habituée à sanctionner d’abord, a testé la séquence — la phrase d’émotion d’abord, dix secondes de silence, puis la limite et le rangement du jouet ensemble. Les jets n’ont pas disparu la première semaine ; ils ont perdu leur escalade : sans verdict à défendre, il n’y avait plus rien à défendre. <strong>L’accueil désarme la défense ; la limite reste entière.</strong> C’est le signe du mécanisme — et la leçon se garde en tête pour tous les âges : on ne discute pas le cadre avec un corps en alerte, on l’applique avec douceur.",
          "Et votre propre montée, car la co-régulation commence par vous : les signaux arrivent avant les mots — mâchoire serrée, poings, voix qui monte, épaules qui se ferment. L’action précoce vaut tous les discours : baisser le volume, ralentir le débit, une expiration longue avant la phrase suivante. Une objection honnête : accueillir sous fatigue coûte plus que crier — c’est vrai, et c’est la raison pour laquelle les routines du bloc suivant existent : elles retirent à la journée trois occasions de tester votre régulation en état d’épuisement. <em>Micro-instruction :</em> notez vos trois signaux corporels d’alerte — vous les utiliserez dans la pratique guidée comme déclencheurs de vos scripts."
        ),
      },
      {
        t: "00:45 — 01:00",
        title: "Routines familiales : rendre le quotidien prévisible",
        objective:
          "À la fin de ce bloc, vous savez installer une routine visuelle sur les trois moments chauds du quotidien.",
        content: P(
          "La crise aime l’imprévu. Un moment prévisible retire à l’enfant le besoin de tester — et au parent le coût de décider à chaud, trois fois par jour, sous fatigue. C’est la logique des routines familiales : elles ne rigidifient pas la vie, elles rendent les zones chaudes prévisibles, donc négociables d’avance et non chaque soir. <strong>La prévisibilité retire le test : ce qui est connu n’a plus à être contesté.</strong>",
          "Pourquoi ça marche : le test de limite est pour l’enfant une façon de vérifier que le monde est stable — « est-ce que ce non tient encore aujourd’hui ? ». Sur un terrain prévisible, la question a déjà sa réponse, et l’énergie du test se libère pour autre chose. Côté parent, la routine déplace les décisions de la fenêtre chaude vers un moment froid : l’ordre du coucher a été choisi un après-midi tranquille, pas décrété à vingt-deux heures sous fatigue — d’où sa tenue. La répétition fait le reste : chaque passage réussi rend le suivant plus facile, jusqu’à ce que le moment ne soit plus un champ de bataille mais un décor connu.",
          "Trois routines à haute valeur. <strong>La matinée :</strong> une séquence fixe et visuelle — toilette, petit-déjeuner, habillage, cartable — affichée à hauteur d’enfant. <strong>Le passage d’écran :</strong> l’alerte annoncée avant la fin, puis une transition ritualisée — le même geste, le même mot —, car c’est la surprise qui coûte, plus que l’arrêt. <strong>Le coucher :</strong> le même ordre chaque soir, cinq étapes au plus ; la répétition fait le cocon, pas la durée. <strong>C’est la surprise qui coûte, plus que l’arrêt.</strong> Le support qui change tout : la routine dessinée ou photographiée, affichée. Quand l’ordre vient de l’affiche, il ne vient plus du parent : le conflit change d’arbitre, et l’enfant coopère souvent mieux à une affiche qu’à une consigne — il n’obéit pas, il suit la journée. Cas type : une fratrie dont les matins partaient en conflit ; l’affiche photo a déplacé l’autorité du parent vers la journée elle-même — et le parent a cessé d’être la cible.",
          "Nuance honnête : la routine ne fait pas tout — un enfant très fatigué ou très anxieux testera malgré tout ; le cadre tient alors la tempête plus courte, ce n’est pas une promesse de silence. <em>Micro-instruction :</em> choisissez les deux routines à installer en priorité selon votre scène notée à l’ouverture — pas dix : deux, tenues, valent mieux que dix rêvées."
        ),
      },
      {
        t: "01:00 — 01:15",
        title: "Pratique guidée — vos scripts de phrases",
        objective:
          "À la fin de ce bloc, vous avez écrit vos scripts de connexion et de limite, ajustés à votre manière de parler.",
        content: P(
          "Vous écrivez maintenant ce que la prochaine tempête entendra. Carnet ouvert. <strong>Étape 1 (4 minutes) :</strong> reprendre la scène notée à l’ouverture et repérer le point de bascule — le mot, le geste, l’instant où ça monte. C’est ce point que vos scripts doivent précéder, toujours : un script qui arrive après la bascule est un commentaire, pas un outil. <strong>Étape 2 (5 minutes) :</strong> écrire votre script de connexion — l’émotion de l’enfant nommée, sans accusation, sans ironie : « tu es furieux, tu voulais continuer ». Trois mots d’interdits : « toujours », « jamais », « encore » — ils transforment un accueil en procès.",
          "<strong>Étape 3 (4 minutes) :</strong> écrire votre script de limite — le cadre tenu, le geste attendu, le choix réduit qui rend la demande praticable : « le pinceau reste sur la table ; tu préfères le finir maintenant ou après le dîner ? ». Le choix réduit n’est pas une négociation : les deux options vous conviennent — c’est le respect qui passe par le choix, pas le cadre. <strong>Étape 4 (2 minutes) :</strong> lire les deux scripts à voix haute et ajuster les mots jusqu’à ce qu’ils sonnent comme vous — un script qui ne sonne pas comme vous ne survivra pas à la tempête. Test final de chaque script : peut-il se dire en dix secondes, à voix basse, sans ironie ? Si oui, il est prêt.",
          "La règle qui gouverne tout : une demande par phrase. Les phrases courtes survivent à la montée ; les sermons se noient dans l’alerte. Si vous butez sur un mot, écrivez la version la plus simple possible — la simplicité tient sous pression mieux que l’élégance. Ces scripts rejoignent le PDF livré avec la séance — et la semaine un du plan les mettra à l’épreuve réelle."
        ),
      },
      {
        t: "01:15 — 01:30",
        title: "Quand vous craquez : réparer après l’escalade",
        objective:
          "À la fin de ce bloc, vous savez mener un dialogue réparateur en trois temps après une escalade.",
        content: P(
          "Tout parent craque — la question n’est pas l’échec, c’est le lendemain. La réparation enseigne plus que la perfection : elle montre à l’enfant que le lien survit aux tempêtes, ce qui est peut-être la leçon la plus précieuse d’un foyer. Un parent qui ne craque jamais n’existe pas ; un parent qui répare chaque fois, oui. <strong>La réparation enseigne plus que la perfection.</strong>",
          "Pourquoi la réparation est si formatrice : ce que l’enfant retient d’une escalade n’est pas le cri en lui-même, c’est ce qui suit. Si rien ne suit, la leçon implicite est « les liens craquent sous tension et personne n’en parle » ; si la réparation suit, la leçon devient « la tension passe, le lien reste, et les adultes réparent leurs gestes ». C’est le modèle de gestion de conflit que l’enfant copiera à l’école, puis dans ses propres relations. La réparation est donc un cours de vie déguisé en geste du soir — et elle désarme la honte du parent, qui est le vrai moteur des répétitions : un parent qui porte sa culpabilité en silence craque plus vite la fois suivante.",
          "Le dialogue réparateur parent-enfant tient en trois temps. <strong>1.</strong> Revenir à froid — jamais dans l’heure qui suit : l’alerte des deux côtés doit redescendre. <strong>2.</strong> Nommer votre part, sans transformer la scène en votre procès : « j’ai crié ; c’était trop dur pour moi de rester calme ». Ni excuse générale, ni reproche déguisé — « j’ai crié parce que tu… » rouvre la tempête. <strong>3.</strong> Nommer le nouveau plan : « la prochaine fois, je dis pause et je reviens dans deux minutes » — un plan court, testable, réel.",
          "Ce que réparer ne veut pas dire : annuler la limite. La limite tenue plus l’excuse sincère forment les deux messages dont l’enfant a besoin : le cadre existe, et le lien existe — l’un n’achète pas l’autre. <strong>La limite tenue et l’excuse sincère sont deux messages, pas un marché.</strong> L’auto-compassion n’est pas de l’indulgence : c’est se parler comme on parlerait à un ami parent — la honte ne corrige pas, elle cache et elle fatigue. Cas type : un couple de parents qui réparait chaque crise en chambre à coucher, sans l’enfant ; la réparation faite devant l’enfant — trois phrases, deux minutes — a rendu la leçon visible, et les crises ont perdu leur secret honteux. <em>Micro-instruction :</em> si une scène récente attend, fixez la date de sa réparation dès ce soir."
        ),
      },
      {
        t: "01:30 — 01:45",
        title: "Le rituel du soir : dix minutes de reconnexion",
        objective:
          "À la fin de ce bloc, vous savez conduire les dix minutes du soir qui réparent la journée.",
        content: P(
          "Le rituel du soir répare la journée avant qu’elle ne s’archive : dix minutes, un enfant — ou chacun à tour de rôle si la fratrie déborde —, le téléphone ailleurs. La présence seule ouvre la fenêtre ; sans elle, la journée se clôt sur la dernière tension, et la dernière tension devient le climat. <strong>La journée se clôt sur la dernière scène qu’on lui donne.</strong>",
          "Pourquoi dix minutes font autant que beaucoup plus : l’enfant ne mesure pas la durée de l’attention, il mesure sa qualité — une présence sans écran, sans tâche parallèle, lui dit que rien de plus important est en cours. <strong>L’enfant ne mesure pas la durée de l’attention : il mesure sa qualité.</strong> C’est aussi la fenêtre du récit : le cerveau du soir relit la journée, et ce que l’enfant raconte à ce moment-là fixe ce qu’il retiendra d’elle. Les deux questions — « le plus dur ? », « le plus beau ? » — donnent à cette relecture deux portes : l’une pour déposer, l’autre pour garder. La régularité crée la sécurité des réponses : les questions doivent être les mêmes, la variété détruit le rituel.",
          "Le déroulé tient en trois temps. <strong>1.</strong> Deux questions, toujours les mêmes : « le plus dur de ta journée ? », « le plus beau ? » — écoutez sans corriger, sans moraliser : ce bloc est un dépotage, pas un tribunal. <strong>2.</strong> Cinq minutes de lecture ou de jeu calme au choix de l’enfant : le choix lui appartient, le cadre vous appartient. <strong>3.</strong> Une phrase de clôture stable, la même chaque soir : la prévisibilité fait le cocon mieux qu’un discours. Cas type : une famille qui passait vingt minutes agitées au coucher ; les dix minutes tenues ont fait mieux que les vingt rêvées — moins de temps, plus de lien : c’est la règle du rituel.",
          "Ce que le rituel produit à moyen terme : moins de tests au coucher, parce que le moment n’a plus rien à prouver ; une fenêtre d’écoute où les vrais sujets finissent par sortir — et les jours où rien ne sort comptent autant ; un parent qui recharge en dix minutes ce que la journée a entamé. Nuance honnête : il y aura des soirs ratés — fatigue, retard, dispute juste avant ; le rituel manqué ne se rattrape pas à minuit, il reprend le lendemain, sans dette. <em>Micro-instruction :</em> fixez l’heure et l’ordre de votre rituel dès ce soir — l’agenda réel, pas l’intention : un rituel sans créneau est un vœu."
        ),
      },
      {
        t: "01:45 — 02:00",
        title: "Plan 21 jours, questions et clôture",
        objective:
          "À la fin de ce bloc, vous repartez avec un plan de 21 jours daté et les limites du travail redites.",
        content: P(
          "Trois semaines, une progression : vous, le cadre, l’installation. <strong>Semaine un — vous :</strong> les signaux d’alerte notés, les deux scripts testés à chaque scène chaude, une réparation menée si vous avez craqué. <strong>Semaine deux — le cadre :</strong> les deux routines installées avec leur support visuel, le rituel du soir à heure fixe. <strong>Semaine trois — l’installation :</strong> relire le carnet, mesurer la durée des crises — elles ne disparaissent pas, elles raccourcissent —, garder ce qui tient, rendre le reste. Règle du jour manqué : reprendre le lendemain, sans dette ni procès.",
          "Trois questions courtes. « Mon enfant ne répond pas au rituel » : réduisez à trois minutes — la régularité prime sur la durée, la fenêtre s’ouvre en son temps. « L’autre parent est plus dur » : commencez par votre seule moitié, sans corriger l’autre devant l’enfant — un protocole tenu propose mieux qu’un projet imposé. « Et à douze ans ? » : les outils s’adaptent — choix élargis, pacte écrit, réunion hebdomadaire —, les principes tiennent.",
          "Et le rappel honnête, une dernière fois : si votre enfant traverse une difficulté lourde — trouble du neurodéveloppement, souffrance psychique qui s’installe — ou si votre couple vit un conflit intense qui occupe tout l’espace, un professionnel d’abord ; cette masterclass accompagne l’éducation ordinaire, elle ne le remplace pas. Vous repartez avec vos scripts, vos routines, votre rituel du soir : le reste est de la répétition. Le replay reste disponible trente jours."
        ),
      },
    ],
    bonus: [
      "PDF « Scripts de phrases » : les reformulations types pour matinée, écran et conflits",
      "Gabarit « Routine visuelle » : le support à afficher pour les enfants de 3 à 12 ans",
      "Guide « Rituel du soir » : les dix minutes de reconnexion, pas à pas",
      "Replay accessible pendant 30 jours",
    ],
    upsellFormation: "formation-3-tout-public",
    upsellNote:
      "La formation compagnon prolonge la méthode : scripts par tranche d’âge, routines détaillées, rituels de reconnexion parent-enfant. Elle reprend les mêmes outils, à un rythme pensé pour des journées déjà bien pleines.",
  },

  /* ————————————————— 4. Couple — retrouver la connexion profonde ————————————————— */
  {
    slug: "mc-couple-connexion-profonde",
    title: "Couple : retrouver la connexion profonde",
    tagline: "Trois heures pour réparer vite, traverser les désaccords sans dégât et installer des rituels de connexion qui tiennent les mauvaises semaines.",
    pillar: "famille",
    voie: "universel",
    pairSlug: "mc-couple-et-baraka",
    audience: "Couples de toute culture et conviction",
    duration: 3,
    price: 59,
    method: "Dialogues réparateurs + gestion des désaccords + rituels de connexion",
    promise:
      "Trois heures pour transformer la façon dont votre couple traverse les désaccords : un dialogue réparateur en quatre temps, une pause qui arrête l’escalade avant la blessure, deux rituels de connexion tenables dans un agenda plein. Vous repartez avec un pacte de connexion écrit à deux — et la méthode tient sans aucun prérequis religieux.",
    outcomes: [
      "Conduire un dialogue réparateur en quatre temps, de la mise en place à la phrase d’avenir.",
      "Arrêter une escalade avant la cinquième minute avec le protocole de la pause.",
      "Reformuler la parole qui marque en parole qui règle : fait, effet, demande.",
      "Installer deux rituels de connexion hebdomadaires tenables dans un agenda réel.",
      "Écrire un pacte de connexion à cinq engagements mesurables et le relire à date fixe.",
    ],
    forWho:
      "Pour les couples de toute culture et de toute conviction, venus à deux ou à un : un seul partenaire peut installer un protocole et proposer à l’autre de l’essayer. Aucun prérequis, aucune nécessité de raconter votre histoire en public. Ce n’est pas pour vous si votre relation comporte violence, menace ou contrôle : adressez-vous d’abord à un professionnel et aux structures compétentes — la masterclass accompagne mais ne remplace pas. Les crises profondes — addiction, infidélité récente, souffrance psychique durable — demandent elles aussi un accompagnement dédié avant ou en parallèle de ce travail.",
    segments: [
      {
        t: "00:00 — 00:15",
        title: "Ouverture — la connexion se répare, elle ne s’invente",
        objective:
          "À la fin de ce bloc, vous avez noté vos trois derniers désaccords et vous connaissez le déroulé de la séance.",
        content: P(
          "La demande que les couples apportent est presque toujours la même : « comment retrouver ce qu’on avait ? ». La méthode répond par une inversion : la connexion ne se réinvente pas, elle se répare et s’entretient. <blockquote>« Les couples solides ne vivent pas moins de désaccords : ils réparent plus vite. »</blockquote> C’est une compétence, pas un état de grâce : elle s’apprend, comme tout geste qui se répète. <strong>La connexion est une compétence de réparation, pas un état de grâce.</strong>",
          "Pourquoi cette inversion est libératrice : chercher « ce qu’on avait » transforme chaque désaccord en preuve de déclin — et chaque preuve de déclin en découragement. Chercher une compétence de réparation transforme chaque désaccord en occasion d’entraînement : la question ne devient plus « pourquoi on se dispute ? » mais « combien de temps ça dure, et qui répare ? ». <strong>C’est la distance entre la blessure et la réparation qui fabrique les couples qui durent.</strong> Ce déplacement est le cœur des trois heures : un protocole de dialogue, une règle de pause, deux rituels — tout vise à raccourcir la distance entre la blessure et la réparation, parce que c’est cette distance, et non le nombre de désaccords, qui décide de la solidité.",
          "Trois heures, trois outils : le dialogue réparateur — la structure qui descend la dette ; la gestion des désaccords — la pause qui arrête l’escalade avant la blessure ; les rituels de connexion — les créneaux où les choses douces circulent. Et un pacte écrit à deux en fin de séance. Le cadre est ouvert à toutes les convictions. Si vous avez une tradition spirituelle, elle pourra nourrir votre pratique — sinon la méthode tient entièrement par elle-même. Vous pouvez suivre cette séance à deux, ou seul — un seul partenaire peut installer un protocole et proposer à l’autre de l’essayer ; chaque atelier le prévoit.",
          "Une honnêteté d’entrée : si votre relation comporte violence, menace ou contrôle, la séance ne travaille pas ces dossiers — un professionnel et les structures compétentes d’abord ; ce rappel reviendra en clôture. <em>Carte de départ :</em> notez vos trois derniers désaccords — le déclencheur, le mot qui a blessé, la façon dont ça s’est terminé. Nous y reviendrons à l’atelier un."
        ),
      },
      {
        t: "00:15 — 00:35",
        title: "Le dialogue réparateur : quatre temps, un sujet",
        objective:
          "À la fin de ce bloc, vous connaissez les quatre temps du dialogue réparateur et le rôle de chacun.",
        content: P(
          "Les blessures conjugales s’accumulent par dette non réglée : le désaccord clos sans être réparé se stocke, ressort à la prochaine occasion, et finit par devenir le climat. Le dialogue réparateur descend la dette avant qu’elle ne prenne la place ; il ne sert pas à gagner un procès, il sert à fermer un dossier. <strong>Le dialogue réparateur ferme un dossier ; il ne gagne pas un procès.</strong>",
          "Pourquoi la structure fait le travail : un désaccord à chaud se joue sous alerte physiologique — cœur rapide, ton monté, oreilles qui n’entendent que la menace ; dans cet état, aucune version n’atteint l’autre. Le dialogue réparateur déplace l’échange dans la fenêtre froide, où les deux cerveaux entendent de nouveau. La reformulation, cœur du protocole, n’est pas une politesse : elle force l’un à vérifier que la version de l’autre est bien reçue avant de défendre la sienne — et la moitié des disputes s’éteignent là. <strong>La plupart des disputes sont deux versions qui ne se rencontrent jamais.</strong>",
          "Les quatre temps. <strong>1. La mise en place</strong> — à froid, jamais dans la chaleur ; une heure annoncée dans l’agenda réel ; un seul sujet ; pas de téléphone sur la table. <strong>2. La reformulation</strong> — chacun dit la version de l’autre, à sa façon, jusqu’à validation : « ai-je bien compris ? ». C’est l’étape la plus efficace et la plus négligée. <strong>3. La part de chacun</strong> — son propre geste dans le désaccord, sans transformer la séance en procès de l’autre ; le mot « mais » efface tout ce qui le précède, il reste dehors. <strong>4. La phrase d’avenir</strong> — une seule demande, formulée en fait, effet et demande : « quand le téléphone reste sur la table du dîner, je me sens seul ; je propose qu’il dorme ailleurs après 21h ».",
          "Un sujet par séance, jamais la relation entière en une soirée : c’est ce qui rend chaque séance finissable, donc répétable — et c’est la répétition qui descend la dette. Cas type : un couple marié depuis huit ans qui réglait ses dossiers « sur le vif » et entassait les non-dits ; la première séance formelle a duré trente minutes pour un sujet minuscule — le lave-vaisselle — et a pourtant rouvert la conversation entière : le sujet léger était la porte, pas la question. Les sujets brûlants attendront leur tour : on apprend le geste sur du léger, on ne s’entraîne pas sur du feu."
        ),
      },
      {
        t: "00:35 — 01:00",
        title: "Atelier 1 — écrire votre dialogue réparateur",
        objective:
          "À la fin de ce bloc, vous avez écrit votre premier dialogue réparateur et fixé sa date.",
        content: P(
          "On écrit maintenant votre premier dialogue réparateur — sur du léger. <strong>Étape 1 (5 minutes) :</strong> dans vos trois désaccords notés à l’ouverture, choisir le plus léger — celui dont vous pourriez parler sans que la table chauffe. Les deux autres attendent leur tour : ils seront mieux traités par un couple qui a déjà la méthode. Le choix du léger n’est pas de la fuite : c’est du respect du protocole — on n’apprend pas le geste sur du feu.",
          "<strong>Étape 2 (7 minutes) :</strong> chacun écrit sa version brute du désaccord — cinq lignes au plus —, puis reformule la version de l’autre à voix haute, jusqu’à son acquiescement. Si vous êtes venu seul, écrivez votre version, puis la version que l’autre écrirait probablement : l’exercice garde toute sa valeur, et la reformulation vous servira telle quelle. <strong>Étape 3 (8 minutes) :</strong> écrire chacun sa part — « ma part dans ce désaccord » — sans « mais », sans généralisation, sans étiquette. Une part sincère désarme plus qu’un plaidoyer gagnant : elle ouvre la séance d’avenir. Si votre part refuse de venir, commencez par la plus petite phrase vraie : « j’ai élevé le ton » suffit — la précision viendra ensuite.",
          "<strong>Étape 4 (5 minutes) :</strong> écrire la phrase d’avenir à deux — une demande, en fait, effet et demande, qu’on puisse accorder ou renégocier demain. Ce qu’on note ce soir : le sujet choisi et la date du premier dialogue réel — dans l’agenda, à froid, pas en intention. <blockquote>« Une demande en fait, effet et demande vaut trois reproches qu’on n’aura pas à régler. »</blockquote> Si la phrase d’avenir vous paraît trop petite, c’est bon signe : les séances réparatrices avancent par petites demandes tenues, pas par grandes déclarations signées."
        ),
      },
      {
        t: "01:00 — 01:10",
        title: "Pause — dix minutes côte à côte",
        objective:
          "À la fin de ce bloc, vous avez laissé déposer le travail de l’atelier sans le renégocier.",
        content: P(
          "Dix minutes. Si vous êtes venus à deux, marchez côte à côte plutôt que face à face : la marche latérale détend ce que la table met en opposition. Buvez, respirez, ne relisez pas vos notes. Ce qui vient d’être écrit a besoin de se déposer — la pause fait partie du protocole, elle n’est pas une interruption de la séance. Une seule chose à garder en tête : la date du premier dialogue."
        ),
      },
      {
        t: "01:10 — 01:30",
        title: "Désaccords : la pause avant la cinquième minute",
        objective:
          "À la fin de ce bloc, vous savez arrêter une escalade avant la cinquième minute et tenir les règles de la pause.",
        content: P(
          "Une escalade suit une mécanique prévisible. Les premières minutes portent encore le sujet ; autour de la cinquième, la physiologie prend la main — cœur qui s’accélère, voix qui monte, mains qui bougent — et ce n’est plus le sujet qui parle : c’est l’alerte. <strong>Autour de la cinquième minute, ce n’est plus le sujet qui parle : c’est l’alerte.</strong> Passé ce point, aucune réparation n’est possible dans l’instant : chaque mot ajoute une marque, et la soirée qui devait régler un sujet fabrique une dette. La gestion des désaccords consiste donc à agir avant la cinquième minute.",
          "Pourquoi ce seuil est fiable : sous alerte, le corps mobilise ses ressources pour la défense — la mémoire de travail se rétrécit, l’audition devient sélective, et les phrases qu’on entend sont des attaques même quand elles ne le sont pas. C’est l’état où l’on cite des mots que l’autre n’a pas dits, où chaque silence est lu comme mépris. La recherche sur les couples le montre sans détour : passé ce seuil d’activation, les échanges ne traitent plus le sujet, ils traitent la menace — et plus on continue, plus la dette s’accumule. <strong>La pause n’interrompt pas la discussion : elle l’interrompt au bon endroit.</strong> Passé ce point, la même interruption devient un abandon ; avant, elle protège la discussion elle-même.",
          "Le protocole de la pause, à convenir avant d’en avoir besoin : <strong>1.</strong> l’un des deux pose la pause d’un seul mot convenu — « pause » — sans mépris, sans porte qui claque ; <strong>2.</strong> vingt minutes séparées pour se réguler : marcher, respirer, boire — surtout ne pas préparer son plaidoyer ; <strong>3.</strong> retour avec une phrase de réancrage : « je veux qu’on règle ça, je suis là » ; <strong>4.</strong> un seul sujet par soirée — jamais la relation entière. La pause n’est ni une fuite ni une punition : c’est pourquoi ses règles d’usage s’écrivent à froid — qui peut la poser, combien de temps, ce qu’on ne fait pas pendant. Cas type : un couple où la pause était posée comme une sanction — porte claquée, silence de trois jours ; le mot convenu et la durée écrite ont changé sa nature : la même interruption, redevenue un outil commun.",
          "Et la parole qui circule pendant le désaccord se surveille sur trois formes : la généralisation — « toujours », « jamais » ; l’étiquette — « tu es égoïste » ; le score — ressortir trois mois de dette pour remporter le point. La structure fait — effet — demande les remplace, mot pour mot. Nuance honnête : la pause ne se posera pas toujours à temps — la cinquième minute passée, la règle devient : minimiser les marques, reporter la séance, réparer le lendemain ; le protocole rate des fois, il ne meurt pas de ça. <em>Micro-instruction :</em> écrivez avec votre partenaire le mot convenu et la durée de la pause — la règle écrite à froid est la seule qui tienne à chaud."
        ),
      },
      {
        t: "01:30 — 01:55",
        title: "Atelier 2 — vos rituels de connexion",
        objective:
          "À la fin de ce bloc, vous avez choisi vos deux rituels de connexion et leurs créneaux réels.",
        content: P(
          "Un couple qui ne parle que d’urgence devient une entreprise : budget, devoirs, pannes. Les rituels de connexion créent le canal où les choses douces circulent — et ils protègent les mauvaises semaines mieux que les bonnes résolutions. Deux rituels suffisent ; dix ne survivent pas au premier mois chargé. <strong>Deux rituels tenus valent mieux que dix rêvés.</strong>",
          "<strong>Rituel 1 — la réunion hebdomadaire, quinze minutes</strong>, jour et heure fixés dans l’agenda réel : une gratitude chacun, précise — « merci d’avoir pris le relais mardi », pas « merci d’être toi » ; le calendrier de la semaine ; un seul sujet réglable choisi ensemble ; et une question ouverte — « de quoi tu as besoin cette semaine ? ». Jamais de cour de justice : un sujet par semaine, le reste attend son tour — c’est justement ce qui le rend réglable. <strong>Rituel 2 — les dix minutes sans écran</strong>, soir ou matin : deux questions — « comment tu as vécu ta journée ? », « de quoi tu as besoin ? » — le téléphone dort ailleurs ; sa présence seule ferme le canal.",
          "L’atelier. <strong>Étape 1 (7 minutes) :</strong> chacun liste trois moments où la connexion se rompt le plus dans votre semaine — les fenêtres perdues. <strong>Étape 2 (10 minutes) :</strong> choisir les deux rituels et leurs créneaux réels — jour, heure, durée : un créneau qui ne tient pas l’agenda n’est pas un rituel, c’est un vœu. <strong>Étape 3 (5 minutes) :</strong> écrire l’invitation de la première réunion en une ligne — proposer, pas imposer ; si vous êtes venu seul, cette ligne est votre outil de la semaine. Le critère des rituels : ils doivent tenir votre pire semaine, pas votre meilleure — c’est là qu’ils servent."
        ),
      },
      {
        t: "01:55 — 02:05",
        title: "Pause — laisser déposer",
        objective:
          "À la fin de ce bloc, vous avez stabilisé ce que l’atelier a mis en mouvement avant d’écrire le pacte.",
        content: P(
          "Dix minutes. L’atelier a mis des besoins et des créneaux sur la table : ne les renégociez pas maintenant — rien de décidé fatigué ne survit au matin. Levez-vous, marchez, buvez ; si vous êtes venus à deux, restez côte à côte, sans agenda caché. Gardez pour la suite une seule chose : l’invitation que vous ferez cette semaine. Le pacte qui suit n’exige plus d’inventer — seulement d’écrire ce qui est déjà en germe."
        ),
      },
      {
        t: "02:05 — 02:25",
        title: "Protéger le couple face au regard extérieur",
        objective:
          "À la fin de ce bloc, vous savez poser une frontière commune face aux verdicts extérieurs.",
        content: P(
          "Beaucoup de couples ne cassent pas d’abord de l’intérieur : ils s’épuisent sous les verdicts extérieurs — belle-famille qui commente l’éducation ou le rythme du foyer, amis qui tranchent vos choix, comparaison permanente avec des couples vitrines dont on ne voit que l’extérieur. L’erreur classique est double : laisser l’un des deux affronter seul, ou approuver le verdict pour rester en paix avec sa propre famille. L’alliance conjugale est la frontière primordiale : elle se protège à deux, y compris contre les nôtres. <strong>L’alliance conjugale se protège à deux, y compris contre les nôtres.</strong>",
          "Pourquoi la position commune est aussi déterminante : ce que le couple produit en public devient sa réalité privée. Si l’un des deux est contredit devant témoins, l’affront ne s’arrête pas au salon : il se rejoue en soirée privée, en reproches, en distance — le verdict extérieur a trouvé un allié à l’intérieur. Inversement, la position commune — même improvisée, même révisée plus tard à la maison — fait de chaque pression extérieure une affaire réglée par l’équipe : le couple devient un lieu sûr, et le lieu sûr, c’est précisément ce qui rend les désaccords internes réparables.",
          "Trois gestes de frontière. <strong>1.</strong> La position commune annoncée d’avance — « nous avons décidé » : jamais le « je » contre « il » ou « elle », qui transforme votre partenaire en adversaire devant témoins. <strong>2.</strong> Chacun gère les siens — le commentaire venu de votre famille appelle votre réponse d’abord ; déléguer à votre partenaire la correction de vos propres parents, c’est lui confier une guerre qui n’est pas la sienne. <strong>3.</strong> Refuser le débat : « c’est notre choix » — expliquer une frontière, c’est l’ouvrir au vote. <strong>Expliquer une frontière, c’est l’ouvrir au vote.</strong>",
          "Et côté vitrines : <strong>on compare toujours son intérieur à l’extérieur des autres</strong> — la connexion se juge chez vous, dans vos dix minutes sans écran, pas dans le fil d’un autre. Nuance honnête : la frontière ne devient jamais un mur contre toute voix — un proche qui voit une vraie difficulté et la dit avec soin mérite d’être entendu ; ce que la frontière refuse, c’est le verdict public et permanent. Après une scène lourde, le soir qui suit appartient au couple : dix minutes à deux pour découdre ce que la scène a remué — puis la porte fermée sur le sujet. <em>Micro-instruction :</em> écrivez à deux la phrase commune que vous direz à la prochaine pression — « nous avons décidé », en une formule qui sonne comme vous."
        ),
      },
      {
        t: "02:25 — 02:45",
        title: "Le pacte de connexion : cinq engagements",
        objective:
          "À la fin de ce bloc, vous savez construire le pacte de connexion et ses règles de relecture.",
        content: P(
          "Le pacte de connexion est une feuille unique, datée, signée : il dit ce que chacun tient quand tout va bien, pour tenir quand tout va mal. Il vaut mieux qu’un ton de voix, parce qu’il se relit — et un engagement écrit relégué dans un tiroir ne vaut rien ; il s’affiche là où vous vous croisez chaque matin. <strong>Un engagement écrit et affiché relit celui qui l’a signé, mieux qu’un souvenir.</strong>",
          "Pourquoi l’écrit fait une telle différence dans un couple : la parole donnée se souvient par humeur — elle flotte avec la fatigue, se réécrit sous dispute, se prête aux deux versions. L’écrit fixe une version commune au moment où les deux têtes sont claires ; sa relecture à date fixe remet les engagements au centre avant qu’ils ne soient jugés caducs. C’est aussi la protection du moins disant : dans un désaccord, la feuille rappelle ce que chacun a promis quand il n’était pas en colère — <strong>la dispute ne rouvre plus le contrat : elle le relit.</strong>",
          "Sa construction suit quatre gestes, à refaire à la maison si la séance se termine. <strong>1.</strong> Chacun liste trois besoins rarement dits — être remercié, dormir plus, un temps sans enfants, être consulté avant les décisions importantes. <strong>2.</strong> Traduire ces besoins en engagements mesurables — jamais des intentions : « être plus présent » ne se vérifie pas ; « je rends mon téléphone au dîner » se vérifie en trente secondes. <strong>3.</strong> Retenir cinq engagements au plus, au moins un par personne, rien qui dépende du comportement de l’autre pour démarrer — mieux vaut un engagement tenu qu’une liste héroïque. <strong>4.</strong> Signer, photographier, afficher — et fixer la relecture à date : vingt et un jours, pendant une réunion hebdomadaire.",
          "La règle qui protège le pacte : il se relit à date fixe, il ne se renégocie jamais à chaud. <blockquote>« Un pacte révisé sous tempête n’est plus un cadre : c’est une capitulation avec tampon. »</blockquote> Nuance honnête : un pacte trop exigeant se casse au premier mois chargé ; si trois engagements sur cinq n’ont pas tenu, on réécrit plus petit — la réduction n’est pas un échec, c’est le calibrage. Cas type : un couple dont le premier pacte tenait en douze lignes ; le second, en trois — et c’est celui qui a tenu l’année. <em>Micro-instruction :</em> écrivez vos trois besoins rarement dits et leur traduction mesurable — la séance ne signe rien : le pacte se signe à la maison, à froid."
        ),
      },
      {
        t: "02:45 — 03:00",
        title: "Plan 21 jours, questions et clôture",
        objective:
          "À la fin de ce bloc, vous repartez avec un plan de 21 jours daté et vos réponses aux cas urgents.",
        content: P(
          "Trois semaines, une progression : réparer, entretenir, sceller. <strong>Semaine un — réparer :</strong> le premier dialogue réparateur sur le sujet léger choisi à l’atelier, le mot-pause convenu et ses règles écrites. <strong>Semaine deux — entretenir :</strong> les deux rituels à leurs créneaux — la réunion hebdomadaire en quatre temps, les dix minutes sans écran. <strong>Semaine trois — sceller :</strong> le pacte écrit et signé, la date de relecture fixée, puis la relecture de votre carte de départ : la distance parcourue se voit rarement au jour le jour, elle se voit par comparaison.",
          "Règle du jour manqué : reprendre le lendemain, sans dette ni procès. Le progrès d’un couple ne se mesure pas à l’absence de désaccords — ils reviendront — mais à leur durée et à leurs marques : moins longs, moins profonds, réparés plus vite.",
          "Deux questions courtes. « L’autre ne veut rien savoir » : installez votre moitié, laissez les résultats parler vingt et un jours — un protocole proposé devient un refuge, un protocole imposé devient une arme. « Un sujet brûlant attend » : passez d’abord par la version légère — on apprend le geste avant la tempête, jamais pendant. Et les limites, une dernière fois : violence, menace, contrôle — professionnel d’abord, structures compétentes ; crise profonde — addiction, infidélité récente, souffrance psychique durable — accompagnement dédié. Vous repartez avec le dialogue, la pause, les rituels et le pacte : le reste est de la répétition. Le replay reste disponible trente jours."
        ),
      },
    ],
    bonus: [
      "PDF « Le dialogue réparateur » : les quatre temps avec exemples remplis",
      "Cartes « Rituels de connexion » : dix micro-rituels de 5 à 15 minutes à choisir",
      "Modèle « Pacte de connexion » : la feuille à remplir à deux, avec règles de relecture",
      "Replay accessible pendant 30 jours",
    ],
    upsellFormation: "formation-3-tout-public",
    upsellNote:
      "La formation compagnon prolonge le travail : dialogues réparateurs approfondis, désaccords récurrents, rituels de connexion au fil des saisons. Chaque épisode reprend un outil de la séance et l’installe jusqu’à l’automatisme.",
  },
];
