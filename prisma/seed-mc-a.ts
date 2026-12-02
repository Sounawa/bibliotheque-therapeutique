/**
 * Seed des masterclasses — Pilier CŒUR (lot A). Six intensifs de 2h en direct + replay.
 * Rédaction intégrale dans le style de l'écosystème (tadabbur / murāqaba, pratique + journal).
 * Contrat de types : seed-mc-types.ts — aucune modification de slug, prix ou durée.
 */
import type { MCSeed } from "./seed-mc-types";

const P = (...paras: string[]) => paras.join("<br><br>");

export const DATA: MCSeed[] = [
  /* ————————————————— 1. Anxiété — Protocole B (13:28) ————————————————— */
  {
    slug: "mc-anxiete-presence-apaisante",
    title: "Anxiété : la Présence apaisante",
    tagline: "Deux heures pour comprendre la mécanique de votre anxiété et apprendre à la traverser par la présence, pas par la lutte.",
    pillar: "coeur",
    voie: "musulman",
    audience: "Adultes musulmans en quête d’apaisement",
    duration: 2,
    price: 49,
    method: "Protocole B — La Présence Apaisante (13:28)",
    promise:
      "Une séance de travail complet sur l’anxiété : ce qu’elle fait au corps, à la pensée et au cœur, et le protocole coranique de l’apaisement par la présence. Vous repartez avec une pratique guidée que vous savez mener seul et un plan de vingt et un jours. Sobre, concret, sans promesse médicale.",
    outcomes: [
      "Diagnostiquer votre profil d’anxiété : peur de l’avenir, peur du regard, angoisse diffuse ou besoin de contrôle.",
      "Expliquer en vos mots le mécanisme du verset 13:28 et ce que « l’évocation » fait concrètement au corps et à la pensée.",
      "Pratiquer seul l’ancrage de la présence en quinze minutes : posture, respiration, récitation lente, retour au corps.",
      "Repérer les déclencheurs de vos montées d’angoisse et appliquer le protocole au moment où elles surgissent.",
      "Installer un plan de 21 jours avec deux temps quotidiens courts, une mesure simple et un critère de continuation.",
    ],
    forWho:
      "Adultes musulmans qui vivent de l’inquiétude récurrente, des anticipations catastrophiques ou une angoisse diffuse, et qui veulent une voie précise articulant foi et fonctionnement intérieur. Aucun bagage nécessaire : les versets sont traduits et les pratiques sont guidées pas à pas. Ce n’est pas pour vous si vous cherchez un substitut à un traitement en cours, si vous traversez une crise aiguë avec attaques de panique répétées ou des idées noires — dans ce cas, consultez d’abord un médecin ou un psychothérapeute —, ou si vous attendez une séance de motivations générales : ici, on travaille.",
    segments: [
      {
        t: "00:00 — 00:15",
        title: "Ouverture — votre anxiété a une logique",
        objective:
          "À la fin de ce bloc, vous connaissez le plan de travail de la séance et vous avez nommé votre anxiété par écrit.",
        content: P(
          "Cette masterclass ne promet pas de supprimer votre anxiété : elle vous apprend à la traverser avec une méthode. <strong>On ne gagne pas contre une vague en la frappant : on gagne en cessant d’être emporté.</strong> Le Protocole B — la Présence Apaisante, construit autour du verset 13:28, repose sur cette idée exacte. Deux heures de travail réel, avec une pratique guidée complète et un plan de vingt et un jours à repartir.",
          "L’anxiété a une structure constante que nous allons démonter. Une pensée quitte le présent et court vers un futur incertain ; le corps croit à la pensée et se prépare à un danger qui n’existe pas encore ; le cœur accélère, les épaules se ferment, la respiration se raccourcit. Le système d’alerte n’est pas cassé : il est déclenché au mauvais moment, par un scénario plutôt que par un événement. C’est pourquoi la lutte directe échoue, et pourquoi la méthode passe par trois niveaux à la fois : la pensée qui court, le corps qui s’arme, le cœur qui se dépose. On ne nie aucun des trois ; on les reprend ensemble. <strong>L’anxiété est une alarme déclenchée au mauvais moment, pas une panne.</strong>",
          "Une cadre de trente-huit ans que j’ai accompagnée en novembre dernier décrit parfaitement le mécanisme inversé : elle gérait des équipes exigeantes sans trembler, et s’effondrait chaque dimanche soir devant une seule phrase — « demain, ils vont voir que je ne suis pas à la hauteur ». Sa montée n’attendait pas la réunion : elle démarrait au coucher du soleil, sur un scénario écrit deux cents fois. Le protocole ne lui a pas demandé d’affronter sa réunion ; il lui a appris à reprendre la main sur les quatre-vingt-dix premières secondes du dimanche soir — là où la vague prenait son élan.",
          "Une objection honnête d’abord : « l’anxiété ne se commande pas, alors comment suivre une méthode ? » Juste — on ne commande pas la vague, on entraîne le retour ; la méthode ne réclame pas de calme préalable, dix minutes et une phrase écrite. Une limite aussi, posée dès l’ouverture : si vos crises sont fréquentes et invalidantes, cette séance s’ajoute à un suivi médical ou psychothérapeutique, elle ne le remplace pas. <em>Micro-instruction : écrivez en une phrase ce que votre anxiété vous répète le plus souvent cette semaine.</em> Cette phrase sera votre matériel de travail dans la pratique guidée. Ce que l’on écrit cesse de tourner en rond ; ce que l’on nomme commence à devenir manipulable."
        ),
      },
      {
        t: "00:15 — 00:35",
        title: "Anatomie de l’anxiété : le futur qui envahit",
        objective:
          "À la fin de ce bloc, vous distinguez les quatre profils d’anxiété et vous savez lequel pilote vos montées.",
        content: P(
          "Toute montée d’angoisse suit le même circuit : un déclencheur, une pensée d’interprétation, une réaction du corps, puis un comportement d’évitement. Le point crucial est le dernier maillon : <strong>l’évitement soulage sur l’instant et nourrit l’angoisse sur la durée.</strong> Chaque situation fuie confirme au système que le danger était réel, et la liste des territoires interdits s’agrandit. Comprendre ce circuit, c’est déjà le desserrer : là où l’on croyait affronter mille dangers, il n’y a qu’un seul mécanisme à traiter.",
          "Le Coran décrit la peur comme une épreuve réelle, jamais comme une honte : <blockquote>« Nous vous éprouverons par un peu de peur et par la faim, et par des pertes de biens, de personnes et de fruits. Annonce la bonne nouvelle à ceux qui sont patients. » (2:155)</blockquote> La bonne nouvelle annoncée aux patients est précisément ce que fait le protocole : la peur n’est pas retirée d’abord, elle est traversée. Quatre profils couvrent la quasi-totalité des cas, et vous allez diagnostiquer le vôtre : <strong>1.</strong> la peur de l’avenir — argent, santé, travail, une catastrophe anticipée qui tourne en boucle dès que l’attention se relâche ; <br> <strong>2.</strong> la peur du regard — avant un appel, une réunion, une entrée en salle : un jury imaginaire déjà installé ; <br> <strong>3.</strong> l’angoisse diffuse — sans objet précis, une tension de fond qui monte le soir et gâche les veillées ; <br> <strong>4.</strong> le besoin de contrôle — tout vérifier, tout anticiper, et s’épuiser à vouloir tenir l’imprévisible.",
          "Le diagnostic n’est pas un exercice d’étiquetage : il choisit le levier. Un contrôleur de gestion de quarante-cinq ans, que j’ai suivi en février, devait présenter un compte-rendu le lendemain : dès le matin, la pensée « ils vont juger » déclenchait la boucle, et le corps passait en alerte avant même la scène — profil deux, peur du regard. Pour lui, la méthode ne commençait pas par la veillée d’armes sur le dossier, mais par un ancrage court avant l’événement et la réduction de la scène à sa plus petite unité — une seule phrase à dire, pas un discours parfait. <strong>Un profil identifié donne une cible, pas une croyance.</strong>",
          "Une nuance pour finir : les profils se mélangent dans la vraie vie, et le dominant peut changer de saison — le diagnostic est une photo, pas un verdict ; on la refait quand le paysage bouge. <em>Micro-instruction : notez votre profil dominant en une ligne, puis le contexte où il frappe le plus fort.</em> La précision de ce contexte — salle, heure, personne — fera la différence entre un plan vague et un plan utilisable."
        ),
      },
      {
        t: "00:35 — 00:55",
        title: "Le verset 13:28 : le mécanisme de l’apaisement",
        objective:
          "À la fin de ce bloc, vous expliquez ce que l’évocation d’Allah fait au cœur, et ce qu’elle n’est pas censée faire.",
        content: P(
          "Le verset fondateur du protocole : <blockquote>« Ce sont ceux qui ont cru et dont les cœurs s’apaisent à l’évocation d’Allah. N’est-ce pas qu’à l’évocation d’Allah les cœurs s’apaisent ? » (13:28)</blockquote> Le verset décrit un mécanisme, pas une formule magique. <strong>L’apaisement ne vient pas d’un changement de situation, mais de l’ancrage du cœur pendant l’épreuve.</strong> La mention — le dhikr — ramène l’attention dans le présent réel, là où Dieu est, alors que la pensée s’était enfuie dans un scénario catastrophe qui n’existe nulle part : un déplacement de lieu, avant d’être un changement d’état.",
          "Ce déplacement a une traduction physiologique : la pensée catastrophe maintient le système d’alerte en service, et le corps traite un futur imaginaire comme un présent dangereux. La récitation lente — au rythme de l’expiration — freine le rythme cardiaque, allonge le souffle, et l’attention posée sur un contenu sûr sort la pensée de sa boucle — ni suggestion, ni distraction. Et le verset ajoute la condition : « ceux qui ont cru » — le sens reçu nourrit la pratique ; on ne récite pas un mot vide, on s’adresse à Celui qui entend. <strong>La récitation lente est un frein physiologique autant qu’un acte de foi.</strong>",
          "Concrètement, une sage-femme de trente-deux ans que j’ai accompagnée en avril utilisait le fragment « à l’évocation d’Allah les cœurs s’apaisent » dans le couloir de sa maternité, entre deux urgences. Elle ne se cachait pas, elle ne fermait pas les yeux : trois respirations longues répétées au rythme de l’expiration, puis le retour au geste. Ce qui a changé : la vitesse de retour — de vingt minutes de tension résiduelle à deux environ. Le dhikr n’a pas transformé la salle d’accouchement ; il a transformé son temps de redressement.",
          "Deux précisions pour éviter les impasses. Première : l’évocation n’exige pas l’absence d’émotion — le verbe est un verbe de mouvement ; l’agitation existe au début, le calme vient dans la durée. Deuxième : le dhikr ne remplace pas les moyens permis — se soigner, dormir, limiter les écrans, traiter par écrit un vrai dossier sont des actes de confiance, pas des actes de doute. <strong>La main qui agit et le cœur qui se rappellent ne se contredisent pas.</strong> Et une autorisation du Prophète ﷺ à reprendre telle quelle : <blockquote>Selon le sens du hadith rapporté par al-Bukhârî : « Ô Allah, je cherche refuge auprès de Toi contre l’anxiété et la tristesse, contre l’impuissance et la paresse, contre l’avarice et la lâcheté, contre le poids de la dette et la domination des hommes. »</blockquote> L’anxiété a le droit d’être nommée devant Allah — une réalité à traiter, pas une honte à cacher. <em>Micro-instruction : recopiez le fragment « à l’évocation d’Allah les cœurs s’apaisent » en tête de votre feuille — c’est lui que la pratique guidée répètera.</em>"
        ),
      },
      {
        t: "00:55 — 01:10",
        title: "Pratique guidée : l’ancrage de la présence",
        objective:
          "À la fin de ce bloc, vous savez mener seul les cinq étapes de l’ancrage, en quinze minutes chrono.",
        content: P(
          "Vous pratiquez maintenant, quinze minutes, sur la phrase d’anxiété notée à l’ouverture. Installez-vous assis, pieds à plat au sol, mains sur les cuisses, dos droit sans raideur, yeux mi-clos. Le rythme est lent et les silences sont des étapes à part entière : ne les comblez pas. Si une pensée de performance arrive — « est-ce que je fais bien ? » — traitez-la comme toute autre pensée : nommez-la, revenez au geste.",
          "Le déroulé complet : <strong>1.</strong> Deux minutes de respiration lente — inspirez sur quatre temps, expirez sur six, sans forcer ; l’expiration longue est le frein naturel du système d’alerte. <br> <strong>2.</strong> Nommez une seule fois, en silence, votre phrase d’anxiété, puis lâchez la suite ; si elle revient, revenez simplement à la respiration, sans vous gronder. <br> <strong>3.</strong> Cinq sens, trente secondes chacun : trois sons, deux points de contact du corps avec le siège, un détail visuel, une odeur, le goût dans la bouche — chaque sens vous ramène dans la pièce réelle. <br> <strong>4.</strong> Récitation lente du verset 13:28 en traduction, puis répétition du fragment « à l’évocation d’Allah les cœurs s’apaisent », sept fois, au rythme de l’expiration. <br> <strong>5.</strong> Une note de deux lignes : intensité avant sur dix, intensité après sur dix, ce qui a le plus aidé.",
          "Un critère de réussite juste : ce n’est pas le calme maximal, c’est la répétition du retour. Une montée d’angoisse dure rarement plus de quelques minutes quand on cesse de la nourrir de scénarios. Chaque retour à la respiration est une répétition d’entraînement, pas un échec à punir. <strong>La réussite se mesure aux retours, jamais à la perfection du geste.</strong>",
          "Une précaution honnête pour finir : si la pratique fait monter la panique plutôt que la baisser — cela arrive après des périodes de crises rapprochées — réduisez la durée de moitié et consultez en parallèle ; la méthode s’ajuste au corps réel, jamais l’inverse. Et une règle de reprise : si vous interrompez la séance, notez-le à l’étape cinq comme « adaptée » — l’interrompu documenté compte comme une séance tenue, l’interrompu nié se transforme en culpabilité."
        ),
      },
      {
        t: "01:10 — 01:25",
        title: "Obstacles : quand le dhikr ne suffit pas (encore)",
        objective:
          "À la fin de ce bloc, vous savez traiter les trois blocages classiques et adapter le protocole à votre profil.",
        content: P(
          "Trois blocages reviennent dans presque toutes les séances, et chacun a sa parade précise. Le premier : « je récite et rien ne change ». Souvent, la mesure est mal prise — <strong>le dhikr agit d’abord sur la montée, le sommeil et la rumination nocturne, pas sur la disparition d’un dossier réel.</strong> À un vrai problème répondent une vraie action et, si besoin, une vraie consultation, avec le dhikr à côté. Le deuxième : « je n’arrive pas à me concentrer ». Normal : une mentalité anxieuse produit des interruptions en série ; le protocole compte les retours, jamais les échecs. Le troisième : « je me sens coupable d’être anxieux » — l’angoisse n’est ni un péché ni un défaut de foi, c’est une charge à porter avec les moyens donnés, dont le dhikr et le médecin.",
          "Un étudiant en troisième année de médecine que j’ai suivi en mai résumait le deuxième blocage : dix minutes d’ancrage, trente interruptions, la conviction d’avoir échoué. Nous avons changé une seule chose — compter les retours au lieu de compter les pensées — et noter le chiffre chaque soir. Deux semaines plus tard, le chiffre n’avait pas beaucoup baissé ; mais son rapport à la pratique avait changé : il ne se jugeait plus, il s’entraînait. <strong>Le compteur de retours remplace le tribunal intérieur.</strong> C’est exactement le passage de la performance à l’entraînement, et il se produit par écrit, pas par décision de volonté.",
          "L’adaptation au profil fait le reste. Peur du regard : pratiquez l’ancrage avant l’événement redouté, pas après, et réduisez la scène à sa plus petite unité — une seule phrase à dire, pas un discours parfait. Peur de l’avenir : fixez une heure de souci, quinze minutes pour traiter le dossier par écrit ; le reste de la journée, la pensée est renvoyée à cette heure. Angoisse diffuse : ancrez deux séances à heures fixes, surtout le matin et avant le sommeil. Besoin de contrôle : laissez délibérément une petite chose non vérifiée chaque jour, et notez le soir que le monde a tenu. Et si la peur du regard reste paralysante après trois semaines d’entraînement, un accompagnement spécialisé s’ajoute au protocole — la honte sociale sévère se soigne, et le demander est un acte de lucidité.",
          "Quand la peur du regard parle le plus fort, le verset répond : <blockquote>« Ceux à qui l’on a dit : les gens se sont rassemblés contre vous, craignez-les — et dont la foi en a augmenté — répondirent : Allah nous suffit, et Il est notre meilleur garant. » (3:173)</blockquote> Ce n’est pas une interdiction de préparer : c’est une répartition — la main prépare la réunion, le cœur ne prépare pas le verdict des gens. <em>Micro-instruction de la semaine : une seule montée d’angoisse travaillée par jour avec l’audio guidé.</em> La qualité du retour compte plus que le nombre de séances empilées."
        ),
      },
      {
        t: "01:25 — 01:35",
        title: "Pause — dix minutes sans écran, sans effort",
        objective:
          "À la fin de ce bloc, votre corps a redescendu un niveau et vous savez réutiliser cette micro-pause un jour de pleine charge.",
        content: P(
          "La pause fait partie de l’enseignement : on n’apprend pas l’apaisement dans l’empilement continu. Dix minutes, debout si possible, sans écran, sans actualité, sans conversation de travail. Le but n’est pas de se reposer parfaitement, mais de prouver à votre système qu’un arrêt court et volontaire est sûr.",
          "Le déroulé : <strong>1.</strong> Levez-vous et marchez dans la pièce ou sur le palier, au rythme naturel, sans objectif de performance. <br> <strong>2.</strong> Buvez un verre d’eau lentement, en pleine attention sur le geste. <br> <strong>3.</strong> Près d’une fenêtre si possible, trois cycles de respiration quatre-six. <br> <strong>4.</strong> Une phrase de dhikr au fil de la marche, sans compter, sans effort : « subḥānallāh wa-bi-ḥamdih », ou le fragment du verset du jour. <br> <strong>5.</strong> Au retour, notez une seule chose : où était votre attention pendant la marche — dans la pièce, ou déjà dans la suite du programme.",
          "Cette micro-pause est directement réutilisable : c’est la version debout de l’ancrage, deux à trois minutes, pour les journées sans répit. Vous venez de l’apprendre par le corps plutôt que par les mots — c’est exactement la voie du protocole."
        ),
      },
      {
        t: "01:35 — 01:50",
        title: "Votre plan 21 jours — installer la présence",
        objective:
          "À la fin de ce bloc, vous repartez avec un plan de trois semaines écrit, daté, mesuré, avec un critère de suite.",
        content: P(
          "Trois semaines, une progression : comprendre, expérimenter, installer. Semaine un — le diagnostic tenu. Chaque soir, trois lignes : le déclencheur du jour, le profil concerné, la pratique faite ou non. Aucun jugement, des données seulement : <strong>on ne corrige bien que ce qu’on voit clairement.</strong> C’est cette colonne de faits qui rendra les semaines suivantes utiles — un journal qui juge s’abandonne, un journal qui relève se lit.",
          "Semaine deux — l’expérimentation. Deux ancrages quotidiens fixes : dix minutes le matin après la prière, puis un second moment choisi, avec l’audio guidé ou la pratique seule ; plus un ancrage d’urgence à chaque montée notable. Notez intensité avant, intensité après, à chaque fois — la moyenne de la semaine dira plus que n’importe quel ressenti isolé. Une mère de famille que j’ai suivie en janvier a tenu ce protocole entre deux emplois : son ancrage du matin était greffé sur la première prière, celui du soir sur la vaisselle finie ; aucun des deux n’a jamais été « trouvé », ils étaient attachés à des poteaux existants. <strong>Une habitude se fixe sur un poteau existant, jamais dans le vide.</strong>",
          "Semaine trois — l’installation. Une seule pratique quotidienne, celle qui vous a le plus aidé, à heure fixe, dans un lieu fixe ; et la règle de relance : <strong>un jour manqué ne se rattrape pas, le lendemain reprend sans dette.</strong> Le jalon final : relire vos vingt et un jours et écrire trois lignes honnêtes — ce qui a fait descendre la fréquence des montées, ce qui n’a rien fait, ce que vous gardez. <em>Micro-instruction : écrivez dès ce soir vos deux heures d’ancrage de la semaine deux — matin et soir — et le poteau auquel chacune est attachée.</em>",
          "Le critère de suite, posé clairement : si après trois semaines les montées restent fréquentes et envahissantes, ajoutez un accompagnement professionnel au protocole. Les deux voies se renforcent ; elles ne s’opposent jamais. Et une nuance sur la mesure : le plan ne cherche pas l’absence d’angoisse — irréaliste —, il cherche la descente du pic et la réduction du temps de récupération : moins souvent, moins fort, plus vite redressé. C’est cette triple courbe que vos trois lignes quotidiennes rendront visible."
        ),
      },
      {
        t: "01:50 — 02:00",
        title: "Questions-réponses et clôture",
        objective:
          "À la fin de ce bloc, vos questions les plus urgentes ont une réponse actionnable et vous savez exactement où commencer demain.",
        content: P(
          "Trois questions reviennent toujours. « Le dhikr à quelle heure, si mes journées sont pleines ? » — greffez-le sur un existant : après une prière déjà tenue, dans la voiture avant de rentrer, à la première pause. Une habitude se fixe sur un poteau, jamais dans le vide. « Puis-je méditer le verset en français ? » — oui pour le travail thérapeutique ; gardez l’arabe pour la récitation de la prière, et alternez les deux pour que le sens nourrisse la lettre. « Et si l’angoisse revient au bout de deux jours ? » — c’est prévu : un plan n’est pas une ligne descendante, c’est un entraînement ; les jours de retour font partie de la courbe, ils ne l’annulent pas.",
          "Clôture. Vous repartez avec trois choses : un profil d’anxiété écrit, une pratique de quinze minutes que vous savez mener seul, un plan daté de vingt et un jours. La présence apaisante n’est pas un état à atteindre une fois pour toutes : c’est un muscle qui se teste à chaque montée, et qui grossit à chaque retour réussi. Demain matin, une seule séance — le reste suit. Le replay reste disponible trente jours : refaites la pratique guidée en autonomie dès la première semaine, c’est elle qui porte le protocole."
        ),
      },
    ],
    bonus: [
      "Le PDF feuille de route 21 jours : les trois temps quotidiens, les versets traduits et le tableau de suivi.",
      "L’audio guidé de l’ancrage de la présence (15 minutes), à utiliser le matin ou au moment des montées d’angoisse.",
      "La checklist hebdomadaire pour mesurer fréquence, intensité et récupération, sans vous transformer en cas clinique.",
      "Le replay intégral accessible 30 jours, avec les timecodes de chaque bloc.",
    ],
    upsellFormation: "formation-1-musulman",
    upsellNote:
      "Pour prolonger ce travail semaine après semaine, la formation F1 « Méditer le Coran — Musulman » déploie la même méthode de méditation coranique sur 24 épisodes guidés.",
  },

  /* ————————————————— 2. Tristesse — Protocole C (93:1-11) ————————————————— */
  {
    slug: "mc-tristesse-aube-apres-nuit",
    title: "Tristesse et déprime : l’Aube après la nuit",
    tagline: "Deux heures pour trier la tristesse de la déprime, comprendre la logique de la sourate Ad-Duha et reconquérir le matin.",
    pillar: "coeur",
    voie: "musulman",
    audience: "Adultes musulmans en quête d’apaisement",
    duration: 2,
    price: 49,
    method: "Protocole C — L’Aube après la Nuit (93:1-11)",
    promise:
      "Un travail complet sur la tristesse et la déprime, guidé par le Protocole C — l’Aube après la Nuit, construit sur la sourate Ad-Duha. Vous apprenez à nommer votre état, à distinguer ce qui relève du chagrin ordinaire et ce qui demande un médecin, et à installer une routine d’aube sur vingt et un jours. Le cadre est posé dès l’ouverture : le soin médical ne se remplace pas, il s’accompagne.",
    outcomes: [
      "Distinguer la tristesse réactionnelle, la déprime installée et la dépression qui exige un suivi médical.",
      "Expliquer les trois mouvements de la sourate Ad-Duha : le réconfort, la promesse, la mission.",
      "Pratiquer la méditation de la promesse (93:4-5) en quinze minutes, seul, au matin de préférence.",
      "Identifier votre micro-action d’aube et la tenir sans surcharge ni perfectionnisme.",
      "Repérer les signaux d’alerte — anhédonie durable, idées noires — et savoir vers qui tourner en premier.",
    ],
    forWho:
      "Adultes musulmans qui traversent une période basse — tristesse persistante, perte de goût, matins lourds — et qui veulent un cadre précis, à la fois spirituel et lucide. Aucune condition préalable : les versets sont traduits, les pratiques guidées pas à pas. Ce n’est pas pour vous si vous traversez une dépression installée — humeur effondrée ou anhédonie depuis plus de trois semaines, idées noires même passagères — sans suivi : le rendez-vous médical précède cette séance ; il n’y a aucune contre-indication à faire les deux, mais le soin d’abord.",
    segments: [
      {
        t: "00:00 — 00:10",
        title: "Ouverture — la nuit a une fin annoncée",
        objective:
          "À la fin de ce bloc, vous connaissez le cadre de la séance, ses garde-fous, et vous avez posé par écrit l’état de votre semaine.",
        content: P(
          "La sourate Ad-Duha ouvre la séance et en fixe la logique : <strong>l’aube vient après la nuit, par structure, pas par mérite.</strong> Le Protocole C — l’Aube après la Nuit — travaille cette promesse pour la rendre praticable : nommer l’état, trier ce qui relève du chagrin ordinaire et ce qui demande un soin, puis reconquérir le matin par des gestes mesurés. Deux heures de travail, une pratique guidée complète, un plan de vingt et un jours. Rien dans cette séance ne demande d’être positif : tout demande de nommer, de trier, d’agir petit.",
          "Pourquoi commencer par le matin ? Parce que la période basse détruit d’abord les seuils du jour : le réveil est le moment où l’humeur se dit la plus vraie, avant que les obligations et les visages ne la masquent. Travailler l’aube, c’est travailler le terrain où tout le reste pousse. Et pourquoi un protocole plutôt qu’un conseil ? Parce qu’en déprime, la volonté reste disponible mais l’organisation ne l’est plus : les décisions les plus simples — se lever, s’habiller, répondre — coûtent un effort que l’entourage ignore. La méthode ne remplace pas cette énergie ; elle la dose et la place. <strong>En période basse, la dose vaut mieux que le programme.</strong>",
          "Un enseignant de quarante et un ans, consulté en février, résumait son état en trois mots : lourd, gris, coupé. Ce que la méthode a changé pour lui n’a pas été une vague d’enthousiasme — elle n’est jamais venue en promesse — mais une structure : lumière à la fenêtre dès le réveil, trois lignes de journal, un message envoyé à un ami le mardi. Au jour dix-huit, son humeur n’était pas « réparée » ; ses matinées avaient cessé d’être un tunnel. <strong>La structure remplace l’inspiration là où l’inspiration ne vient pas</strong> — c’est ce genre de déplacement, mesurable et humble, que vise la séance.",
          "Un cadre posé avant tout, sans détour : cette masterclass ne remplace pas un suivi médical ou psychothérapeutique. Si vous traversez un effondrement installé — humeur basse ou perte de plaisir qui dure depuis plus de trois semaines, sommeil et appétit déréglés, idées noires même passagères — le premier pas est de consulter un médecin. Le protocole coranique s’ajoute au soin ; il ne s’y substitue jamais, et la méthode coranique elle-même invite à prendre les moyens. <em>Micro-instruction : écrivez en une phrase l’état de votre semaine — pas son analyse, son état.</em> Un mot suffit : lourd, gris, vide, instable, coupé des autres, ou simplement « ça va ». Cette phrase ouvre votre journal de travail ; elle sera relue au jour vingt et un pour mesurer le chemin réel, sans imagination ni complaisance."
        ),
      },
      {
        t: "00:10 — 00:35",
        title: "Tristesse, déprime, dépression : le triple tri",
        objective:
          "À la fin de ce bloc, vous savez classer votre état dans l’une des trois cases et connaître la démarche que chacune appelle.",
        content: P(
          "Le monde confond trois réalités que le protocole sépare. La tristesse réactionnelle répond à une perte réelle : elle a une cause datée, des ondes qui montent et descendent, et elle laisse passer des moments de répit — elle est humaine, permise, et son traitement est le temps, l’accompagnement et la parole à Allah. La déprime installée descend d’un cran : la baisse d’humeur s’installe sans cause nette, le goût des choses s’affaiblit, les matins deviennent lourds. La dépression, elle, est clinique : deux semaines au moins d’humeur effondrée ou d’anhédonie, avec retentissement sur le corps et le fonctionnement — elle appelle le médecin en premier, avant tout protocole. <strong>Trier l’état, c’est déjà choisir la bonne porte.</strong>",
          "Un test simple pour trier, à faire sur votre semaine : <strong>1.</strong> puis-je encore ressentir du bien, même bref, dans une rencontre ou une activité ? <br> <strong>2.</strong> mon état a-t-il une cause identifiable et datée ? <br> <strong>3.</strong> est-ce que le sommeil, l’appétit ou l’énergie sont déréglés depuis plus de trois semaines ? <br> Deux réponses négatives à la première question, ou oui à la troisième, orientent vers un avis médical — c’est une décision de lucidité, pas un abandon. Et le cadre spirituel de l’épreuve soutient au lieu de condamner : <blockquote>Selon le sens du hadith rapporté par Muslim : la situation du croyant est étonnante — tout ce qui le touche est un bien ; si le bonheur le touche, il remercie, et c’est un bien pour lui ; si le malheur le touche, il est patient, et c’est un bien pour lui.</blockquote>",
          "Une mère de famille à Rabat que j’ai accompagnée en janvier illustre le coût de l’absence de tri. Elle se disait « ingrate » depuis des mois : mari présent, enfants en bonne santé, maison tenue — et une nuit sans saveur. Son tri réel : une déprime installée après un deuil de six mois plus tôt, jamais nommée. Une fois la case nommée, la culpabilité a perdu son poste — elle n’était pas ingrate, elle était endeuillée — et le plan a pu se construire sur la bonne porte : lumière, micro-action, et un rendez-vous de suivi en parallèle. <strong>Nommer la bonne case retire la fausse accusation.</strong>",
          "La foi ne s’oppose à aucune de ces cases. Le Prophète ﷺ lui-même a traversé l’année appelée l’année de la tristesse : la déprime n’est pas un scandale de foi, c’est une condition humaine à traiter avec ses moyens. Et une objection à traiter : « et si je me trompe de case ? » — le test se refait chaque semaine ; le tri n’est pas un diagnostic définitif, c’est une boussole à relire. <em>Micro-instruction : écrivez votre case probable et la première démarche qu’elle demande.</em>"
        ),
      },
      {
        t: "00:35 — 00:55",
        title: "La sourate Ad-Duha : trois mouvements vers l’aube",
        objective:
          "À la fin de ce bloc, vous connaissez les trois mouvements de la sourate et savez lequel est le vôtre aujourd’hui.",
        content: P(
          "Contexte d’abord. La sourate répond à une période où la révélation s’était interrompue et où les moqueurs s’en emparaient. Elle ouvre par un double serment : <blockquote>« Par le matin, et par la nuit quand elle couvre de son obscurité : ton Seigneur ne t’a pas abandonné et Il ne t’a pas haï. » (93:1-3)</blockquote> La nuit est jurée comme partie du cycle, pas comme punition — et la réponse est au futur, tout de suite posée : <blockquote>« Et pour l’avenir, ton Seigneur te donnera bientôt ce qui te comblera. » (93:5)</blockquote>",
          "Trois mouvements structurent ensuite le texte, et le protocole les reprend pas à pas. <strong>Un — le réconfort :</strong> avant toute consigne, la relation est réparée ; <strong>personne ne se reconstruit en étant d’abord sommé de performer.</strong> <strong>Deux — la promesse :</strong> 93:5 — une promesse datée dans la langue, sans date précise dans le calendrier : c’est une attente active, pas une certitude magique. <strong>Trois — la mission :</strong> <blockquote>« Quant à l’orphelin, ne le contrarie pas ; quant au mendiant, ne le repousse pas ; et proclame la grâce de ton Seigneur. » (93:9-11)</blockquote> Le mouvement de sortie passe par les mains, pas seulement par la tête. Pourquoi cet ordre fonctionne-t-il ? Parce qu’il respecte la séquence réelle du rétablissement — d’abord le lien, ensuite l’horizon, enfin l’action ; l’inverse — exiger l’action avant le réconfort — est l’erreur la plus commune de l’entourage bienveillant, et elle produit de la honte en plus de la fatigue.",
          "Le verset 93:5 mérite un arrêt : la promesse de ce qui « comblera » est la colonne vertébrale du protocole. Elle ne dit pas que la douleur disparaîtra d’un coup ; elle dit que Dieu a déjà placé pour vous une chose qui la dépassera. Une participante de vingt-sept ans que j’ai suivie en avril a traduit cette promesse en une phrase écrite sur son bureau : « quelque chose m’attend plus loin que cette nuit » — et elle relisait cette phrase les matins où la sourate paraissait lointaine. <strong>La promesse se récite, elle ne se fabrique pas.</strong> Ce qui a changé pour elle : le matin n’avait plus à produire une émotion, seulement à relire une phrase — la charge du réveil a baissé d’elle-même.",
          "Une nuance honnête : certains jours, aucun des trois mouvements ne se sent — les trois se traversent quand même, à dose minimale ; c’est précisément ce que la pratique guidée va installer. <em>Micro-instruction : identifiez votre mouvement du jour — réconfort à recevoir, promesse à tenir, mission à accomplir — et écrivez-le en une ligne ; les trois se suivent, ils ne se sautent pas.</em>"
        ),
      },
      {
        t: "00:55 — 01:10",
        title: "Pratique guidée : méditer la promesse de l’aube",
        objective:
          "À la fin de ce bloc, vous savez pratiquer seul la méditation de l’aube, quinze minutes, au matin de préférence.",
        content: P(
          "Pratique guidée, quinze minutes, de préférence au matin près d’une source de lumière naturelle ; si vous êtes en séance le soir, la même pratique vaut, la lumière passant au plan de demain. Assis, dos droit, pieds au sol, la feuille de votre phrase d’état posée devant vous. La règle du jeu est unique : on ne cherche pas à produire un sentiment, on cherche à réciter vraiment — le reste est le travail d’Allah, pas le vôtre.",
          "Le déroulé : <strong>1.</strong> Trois minutes de respiration quatre-six, sans objectif d’humeur — on ne cherche pas à se forcer le sourire, seulement à poser le corps. <br> <strong>2.</strong> Lecture lente, deux fois, des versets 93:1 à 93:5 en traduction, au rythme de l’expiration ; laissez chaque phrase finir avant d’enchaîner. <br> <strong>3.</strong> Arrêt sur le fragment « ton Seigneur te donnera bientôt ce qui te comblera », répété sept fois, en silence ; si la phrase paraît lointaine, c’est normal — on la récite, on ne la fabrique pas. <br> <strong>4.</strong> Une munājāt de trois lignes, dans vos mots : nommez l’état, demandez l’aube, remettez le calendrier à Allah. <br> <strong>5.</strong> Une note de deux lignes : l’état avant et après, et l’image — si faible soit-elle — que la promesse a fait surgir.",
          "Règle de réalisme : certains jours, la séance sera sèche, sans goût ni lumière intérieure. La sécheresse fait partie du chemin ; la fidélité sans goût vaut plus que l’enthousiasme qui fuit. Ce que vous notez le soir n’est pas le score du jour, c’est le fait du jour : séance tenue, voilà la donnée. <strong>Le carnet enregistre la saison, il ne la précipite pas.</strong>",
          "Un cas d’école pour tenir la règle : une participante que j’ai accompagnée en mars notait « rien » pendant huit jours d’affilée ; au neuvième, elle a écrit une image — une porte entrouverte. Elle n’avait rien forcé ; elle avait continué de noter. Et le garde-fou, répété à chaque étape : si des idées noires apparaissent pendant ou après la pratique, le rendez-vous médical précède tout ajustement : prendre les moyens fait partie de la méthode."
        ),
      },
      {
        t: "01:10 — 01:25",
        title: "Le levier de l’action : sortir par les mains",
        objective:
          "À la fin de ce bloc, vous savez choisir et tenir une micro-action quotidienne qui remet le corps en mouvement avant l’envie.",
        content: P(
          "La logique du troisième mouvement de la sourate est contre-intuitive : quand l’humeur s’effondre, on attend de retrouver l’envie pour agir — et elle ne revient pas, parce que l’attente vide le calendrier. Le levier fonctionne dans l’autre sens : <strong>l’action remet le corps en mouvement, et le goût suit souvent après, jamais avant.</strong> Ce n’est pas un slogan de motivation, c’est la mécanique observée : une action finie, même minuscule, produit une trace de réussite que la rumination ne peut pas occuper. La psychologie l’atteste depuis des décennies — l’activation comportementale précède l’amélioration de l’humeur — et la sourate l’écrit depuis toujours : la sortie passe par l’orphelin et le demandeur, c’est-à-dire par les mains.",
          "Le protocole C en tire trois familles de micro-actions, à choisir petites au point d’être impossibles à rater : <strong>1.</strong> lumière et mouvement — dix minutes de marche au matin, fenêtre ouverte au réveil ; <br> <strong>2.</strong> une tâche finie — un seul dossier mené jusqu’au bout, plutôt que cinq entamés ; <br> <strong>3.</strong> un acte vers autrui — un message, un appel, une aide, en écho direct aux versets sur l’orphelin et le demandeur (93:9-10). Et une règle de constance qui protège la dose : <blockquote>Selon le sens du hadith rapporté par al-Bukhârî et Muslim : les actes les plus aimés d’Allah sont les plus constants, même s’ils sont légers.</blockquote> En période basse, la constance légère est la seule ambition tenable — et la seule qui plaise.",
          "Une participante de trente-quatre ans, en déprime depuis novembre, a installé « café à la fenêtre et trois lignes de journal » comme unique rituel du matin pendant une semaine. Rien d’héroïque — et c’est précisément le point : la dose est fixée pour être tenue les mauvais jours, pas les bons. Ce qui a changé pour elle : au jour cinq, elle a anticipé le rituel la veille — signe que le matin avait cessé d’être une falaise. <strong>La micro-action réussie réécrit la prévision du lendemain.</strong>",
          "Et une objection à traiter, très fréquente : « si c’est si petit, est-ce que ça compte ? » — oui, et c’est vérifiable : le verset 93:11 demande de proclamer la grâce, pas l’ampleur ; le carnet des petites doses le prouvera au jour vingt et un. <em>Micro-instruction : choisissez dès maintenant votre micro-action d’aube pour demain, une seule, et notez-la dans le plan de vingt et un jours.</em>"
        ),
      },
      {
        t: "01:25 — 01:35",
        title: "Pause — lumière, mouvement, silence",
        objective:
          "À la fin de ce bloc, vous avez testé la pause d’aube du protocole et vous savez la réutiliser à chaque matin lourd.",
        content: P(
          "Dix minutes de pause, conçues comme la répétition générale de votre rituel d’aube. Levez-vous, ouvrez une fenêtre ou allez près d’une source de lumière. Pas d’écran, pas d’actualité, pas de liste mentale : la pause est un acte, pas une consommation.",
          "Le déroulé : <strong>1.</strong> Deux minutes de regard vers la lumière, sans fixer, paupières souples — laissez la lumière atteindre les yeux, c’est un signal direct pour l’humeur. <br> <strong>2.</strong> Une marche lente, cinq minutes, dans la pièce ou le couloir, au rythme naturel. <br> <strong>3.</strong> Une phrase de dhikr au fil des pas, sans compter : « lā ḥawla wa-lā quwwata illā billāh », ou le fragment de la promesse de la sourate. <br> <strong>4.</strong> Au retour, une ligne : l’état d’avant la pause, l’état d’après, en un mot chacun.",
          "Cette pause est votre première micro-action d’aube, déjà faite. Le plan de vingt et un jours la reprendra telle quelle : lumière, mouvement, dhikr, une ligne. Ce que vous venez de tester ne demande ni énergie ni inspiration — c’est exactement le critère d’une pratique tenable dans une période basse."
        ),
      },
      {
        t: "01:35 — 01:50",
        title: "Votre plan 21 jours — reconquérir l’aube",
        objective:
          "À la fin de ce bloc, vous repartez avec un plan de trois semaines écrit, dosé bas, avec jalon de fin et critère médical.",
        content: P(
          "Le plan est volontairement dosé bas : en période basse, <strong>la fidélité à une petite dose vaut mieux qu’un programme impressionnant abandonné au jour quatre.</strong> Semaine un — l’aube minimale : chaque matin, lumière dès le réveil, votre micro-action unique, et une ligne de journal — l’état du jour en un mot. Aucun objectif d’humeur : des données seulement. Si la ligne dit « lourd » quinze fois de suite, ce n’est pas un échec du plan : c’est une information qui a déjà un usage — orienter vers le suivi médical si elle s’aggrave.",
          "Semaine deux — la méditation et la mission : la pratique guidée de l’aube chaque matin, et une micro-action vers autrui par jour, même minuscule — un message, une aide, une écoute. C’est la semaine où la promesse de 93:5 devient un calendrier actif : on ne compte pas les jours qui restent, on remplit le jour présent. Un retraité de cinquante-sept ans que j’ai accompagné en décembre a choisi pour toute mission hebdomadaire : arroser les plantes de la mosquée du quartier, le mardi. Modestie totale, effet réel : une sortie datée, un lieu, des gens qui le saluent. <strong>La mission se choisit à la taille du jour, pas à la taille du rêve.</strong>",
          "Semaine trois — la consolidation : la pratique passe à heure fixe, la micro-action d’aube reste, et vous ajoutez la règle de relance — un jour manqué ne se rattrape pas, le lendemain reprend. Le jalon final : relire la phrase d’état de l’ouverture, relire les vingt et un jours, et écrire trois lignes honnêtes — ce qui a bougé, ce qui n’a rien fait, ce que vous gardez. <em>Micro-instruction : écrivez dès ce soir la ligne d’état du jour — un mot — et l’heure exacte de votre pratique de demain matin.</em>",
          "Le critère médical, répété en clair : si après trois semaines l’anhédonie persiste, si le sommeil et l’appétit restent déréglés, ou si des idées noires apparaissent — même passagères — le rendez-vous médical précède tout ajustement du protocole. C’est la décision la plus conforme à la méthode : prendre les moyens. Et le garde-fou vaut aussi pendant les trois semaines : le plan ne remplace jamais une prescription en cours — il se construit autour d’elle, jamais contre."
        ),
      },
      {
        t: "01:50 — 02:00",
        title: "Questions-réponses et clôture",
        objective:
          "À la fin de ce bloc, vos questions reçoivent des réponses franches et vous savez exactement quoi faire demain à l’aube.",
        content: P(
          "Trois questions récurrentes, en réponses franches. « Si je prie et rien ne change, est-ce que je prie mal ? » — non : la prière n’est pas un distributeur dont le ticket serait votre humeur ; elle est le lieu où l’état se dépose, et le protocole est le lieu où il se traite. « Ressentir de la tristesse, est-ce un péché ? » — non ; la plainte contre le décret est à retirer, le chagrin déposé devant Allah est un droit que les prophètes ont exercé. « Quand consulter, exactement ? » — dès que l’état dure plus de trois semaines ou qu’il empiète sur le fonctionnement ; le protocole continue en parallèle, jamais à la place.",
          "Clôture. Vous repartez avec un triple tri écrit, une pratique guidée que vous savez mener seul, une micro-action d’aube choisie et un plan daté de vingt et un jours. L’aube après la nuit n’est pas une métaphore consolante : c’est une structure — la nuit finit parce qu’elle est créée pour finir. Demain matin : lumière, micro-action, une ligne de journal. Le replay reste disponible trente jours ; refaites la pratique guidée au matin, dès la première semaine."
        ),
      },
    ],
    bonus: [
      "Le PDF feuille de route 21 jours : le rituel d’aube minimal, les versets de la sourate traduits et le journal d’état.",
      "L’audio guidé de la méditation de la promesse (15 minutes), à faire au matin près d’une source de lumière.",
      "La checklist hebdomadaire avec le triple tri et le tableau des micro-actions, dosée pour être tenue les mauvais jours.",
      "Le replay intégral accessible 30 jours, avec les timecodes de chaque bloc.",
    ],
    upsellFormation: "formation-1-musulman",
    upsellNote:
      "La formation F1 « Méditer le Coran — Musulman » prolonge ce chemin sur 24 épisodes guidés, dont un trésor de versets consacré à la tristesse et au deuil.",
  },

  /* ————————————————— 3. Colère — Protocole D (3:134) ————————————————— */
  {
    slug: "mc-colere-miroir-relationnel",
    title: "Colère : le Miroir relationnel",
    tagline: "Deux heures pour comprendre vos montées de colère, les retenir à temps, lire ce qu’elles révèlent et réparer ce qu’elles ont abîmé.",
    pillar: "coeur",
    voie: "musulman",
    audience: "Adultes musulmans en quête d’apaisement",
    duration: 2,
    price: 39,
    method: "Protocole D — Le Miroir Relationnel (3:134)",
    promise:
      "Une séance complète sur la colère : physiologie de la montée, lecture du miroir relationnel, et les deux gestes du verset 3:134 — retenir, puis pardonner. Vous repartez avec un protocole en trois temps, une scène réelle déjà travaillée et un plan de vingt et un jours axé sur le journal du miroir. Garde posé d’entrée : si la colère devient violence, l’accompagnement spécialisé précède tout.",
    outcomes: [
      "Décrire la courbe de votre montée de colère et repérer vos signaux d’alerte avant le seuil.",
      "Lire une colère comme un miroir : attente blessée, peur sous-jacente, besoin non dit.",
      "Appliquer les gestes de retenue du Protocole D pendant la montée : silence, posture, respiration, déplacement.",
      "Conduire une réparation relationnelle en trois phrases, sans fuite ni capitulation.",
      "Installer le journal du miroir sur 21 jours, avec des règles de prévention et un critère de réussite mesurable.",
    ],
    forWho:
      "Adultes musulmans qui débordent au moment de la montée — mots trop durs, messages regrettés, silences punitifs — et qui veulent un protocole concret plutôt que des serments de volonté. Aucun prérequis : les versets sont traduits, la pratique se fait sur votre propre scène, notée à l’ouverture. Ce n’est pas pour vous si la colère a déjà produit des violences physiques ou une atmosphère de terreur à la maison — un accompagnement spécialisé passe avant cette séance, qui peut ensuite s’y ajouter —, ou si vous cherchez des techniques pour gagner les conflits : le protocole ne fabrique pas des champions du débat.",
    segments: [
      {
        t: "00:00 — 00:15",
        title: "Ouverture — la colère n’est pas votre ennemie",
        objective:
          "À la fin de ce bloc, vous avez le cadre de la séance et votre dernière scène de colère est notée comme matériel de travail.",
        content: P(
          "Le cadre de la séance tient en une phrase : la colère n’est pas un ennemi à éradiquer, c’est une énergie d’alerte qui signale une atteinte perçue — <strong>le problème commence quand elle prend le volant.</strong> Le Protocole D — le Miroir Relationnel, construit sur le verset 3:134 — apprend trois gestes : retenir la montée avant l’éclat, lire ce que la colère révèle de vos attentes, puis réparer ce qu’elle a abîmé. Deux heures de travail, une pratique guidée sur une scène réelle, un plan de vingt et un jours. La séance ne promet pas une personne « calme » à la fin : elle promet une personne qui sait ce qu’elle fait pendant les quatre-vingt-dix secondes où tout se décide.",
          "Pourquoi « miroir » ? Parce que chaque colère pointe quelque chose qui vous tient : un respect attendu, une justice espérée, un contrôle menacé, une considération blessée. La colère est donc une source d’information rare sur soi — à condition de la lire au calme, jamais au pic. Et les personnes qui disent « je n’ai pas de problème de colère, les autres me provoquent » travaillent le même miroir, à une différence près : leur lecture s’arrête à l’attitude des autres et ne descend jamais à la leur. Le mécanisme est celui d’une dette perçue : l’attente non dite crée un manquement imaginé, le manquement crée l’offense, l’offense appelle la sanction. <strong>La colère traduit une dette perçue : le travail remonte jusqu’à l’attente</strong> — le seul maillon qui se négocie.",
          "Un père de famille de quarante-quatre ans que j’ai suivi en octobre dernier résumait le piège : il « explosait » une fois par mois sur ses enfants pour des choses minuscules — un sac au sol, une vaisselle non faite — puis passait trois jours à se mépriser. La scène travaillée au ralenti a montré l’attente réelle : sous le sac, la phrase « on ne respecte rien de ce que je fais ». L’éclat n’a jamais porté sur le sac. Le protocole lui a donné deux remplacements : la phrase du calme, préparée et écrite, et la réparation en trois phrases avec ses enfants — que la maison n’avait jamais entendue. <strong>Ce que la colère refuse de dire, la réparation le dit.</strong>",
          "Premier geste, maintenant — <em>Micro-instruction : écrivez votre dernière scène de colère en trois informations — qui était présent, ce qui s’est passé, et le premier moment où vous avez senti la montée.</em> Sans jugement, sans version définitive : c’est un document de travail, il sera relu au ralenti dans la pratique guidée. Ce que l’on raconte une fois en désordre, on peut le replacer ensuite image par image. Et un garde posé d’entrée : si la colère a déjà produit des violences physiques ou une atmosphère de terreur à la maison, un accompagnement spécialisé passe avant cette séance — qui peut ensuite s’y ajouter."
        ),
      },
      {
        t: "00:15 — 00:30",
        title: "La montée : physiologie et miroir relationnel",
        objective:
          "À la fin de ce bloc, vous décrivez la courbe de votre montée et vous avez identifié vos trois premiers signaux d’alerte.",
        content: P(
          "La montée de colère suit une courbe physiologique que vous pouvez apprendre à lire : déclencheur, charge, pic, puis redescente. Le système d’alerte se met en service en secondes ; si la vague n’est pas alimentée — par des phrases intérieures qui rejouent l’offense —, elle redescend souvent en moins de deux minutes. C’est un fait décisif : la plupart des regrets de colère sont produits dans les quatre-vingt-dix premières secondes, quand la phrase lâchée ou le geste posé dépassent l’intention. <strong>Tenir les quatre-vingt-dix premières secondes est le cœur du protocole.</strong>",
          "Le mécanisme tient dans le rapport entre corps et pensée. Le corps réagit d’abord — adrénaline, chaleur, mâchoire — parce qu’il traite la scène comme une menace physique ; la pensée arrive ensuite, et c’est elle qui décide d’alimenter ou non : « comment ose-t-il », « encore une fois », « il le fait exprès ». Chaque phrase rejouée relance la décharge hormonale ; c’est pourquoi la montée entretenue peut durer des heures alors que la vague brute dure deux minutes. Les signaux d’alerte sont corporels et précoces : chaleur au visage, mâchoire qui se serre, voix qui monte, main qui gesticule, pulsation aux tempes. Chacun a les siens, dans un ordre stable. Les repérer est un avantage tactique considérable : <strong>on ne décide pas de se calmer au pic, on décide au signal.</strong> <em>Micro-instruction : notez vos trois premiers signaux, dans l’ordre où ils apparaissent — ce sera votre détecteur personnel pour les vingt et un jours.</em>",
          "Le miroir, maintenant. Reprenez votre scène : derrière l’éclat, il y a presque toujours une attente blessée — « il devait me respecter », « elle devait répondre », « on devait me remercier ». Un développeur de trente et un ans que j’ai suivi en mai en a fourni le cas d’école : un message laissé sans réponse pendant deux jours ne le blessait pas par le silence lui-même, mais par ce qu’il semblait dire — « tu n’es pas prioritaire ». La montée était venue par message vocal, la honte par le même canal une heure après. La méthode lui a appris à écrire l’attente avant la relance : une phrase — « j’ai besoin d’une réponse pour caler ma semaine » — envoyée au calme. Le conflit a perdu son combustible ; le silence de l’autre n’était plus une insulte à venger mais une information à relayer. <strong>On ne répare pas une relation en criant sur un silence : on reparle de l’attente qui a saigné.</strong>",
          "Lire cette attente ne justifie pas l’éclat — la nuance est capitale : comprendre la dette ne remet pas le volant à la colère. Et le Coran donne la voie du haut de la courbe : <blockquote>« Repousse le mal par ce qui est plus beau : celui contre qui tu as de l’inimitié deviendra alors comme un ami chaleureux. » (41:34)</blockquote> Ce n’est pas une injonction à l’innocence : c’est une tactique — répondre un cran au-dessus du ton reçu coupe l’escalade là où elle naît."
        ),
      },
      {
        t: "00:30 — 00:55",
        title: "Retenir, pardonner : les deux gestes du verset",
        objective:
          "À la fin de ce bloc, vous savez distinguer retenir et étouffer, et pardonner ne signifie pas capituler.",
        content: P(
          "Le verset fondateur : <blockquote>« Ceux qui dépensent dans l’aisance comme dans la gêne, qui retiennent leur colère et pardonnent aux gens — Allah aime les bienfaisants. » (3:134)</blockquote> Deux gestes sont nommés, dans cet ordre : retenir la montée, puis pardonner. Le premier mot décrit un geste physiologique — al-kāẓimīn, ceux qui avalent la vague avant l’éclat. Le second décrit une décision prise plus tard, au calme. <strong>Retenir n’est pas étouffer : on reporte le dossier au calme.</strong>",
          "La distinction est capitale. Étouffer, c’est faire comme si de rien n’était : la dette s’accumule, la colère froide s’installe, et elle sortira par un autre chemin — distance, ironie, silences punitifs. Retenir, c’est ne rien faire pendant la montée — pas de décision, pas de message, pas de verdict — et garder le dossier pour le calme. La sunna en donne la mesure exacte : <blockquote>Selon le sens du hadith rapporté par al-Bukhârî et Muslim : le fort n’est pas celui qui renverse les gens ; le fort est celui qui se possède dans sa colère.</blockquote> Selon le sens du hadith rapporté par Ahmad, dans la montée : se taire. La parole suspendue n’est pas de l’hypocrisie, c’est un délai technique.",
          "Une enseignante de trente-six ans que j’ai accompagnée en mars en a fait la démonstration inversée. Elle « retenait » depuis des années — jamais un éclat, toujours un silence — et son équipe la décrivait comme « impossible à lire ». Sa retenue était de l’étouffement : la colère sortait en froideur. Le protocole lui a appris la seconde moitié du verset : après la montée traversée, la réparation en trois phrases, dite. Au terme des vingt et un jours, son directeur a noté le changement — « tu dis enfin quand quelque chose ne va pas ». <strong>La retenue sans réparation fabrique la colère froide ; la retenue avec réparation fabrique la confiance.</strong>",
          "Le pardon, ensuite, n’est pas la capitulation. Trois échelons existent : renoncer à exiger la réparation, pardonner de cœur, faire du bien en retour — le verset les contient dans l’iḥsān. On peut garder une limite et pardonner l’offense : « ce comportement ne passera plus », sans rumination. Le Coran mesure la valeur du geste : <blockquote>« La rétribution d’une mauvaise action est une action pareille à elle : quiconque pardonne et réforme, son salaire est auprès d’Allah. » (42:40)</blockquote> La dépense qui ouvre le verset 3:134 n’est pas décorative : donner son temps, son aide, son pardon entraîne directement l’élasticité du cœur. Selon le sens du hadith rapporté par Abû Dâwûd, celui qui est debout dans la colère change de position : le corps est le premier levier du cœur. <em>Micro-instruction : écrivez la phrase exacte que vous vous direz au premier signal — une seule, mémorisable.</em>"
        ),
      },
      {
        t: "00:55 — 01:10",
        title: "Pratique guidée : ralentir une scène réelle",
        objective:
          "À la fin de ce bloc, vous savez rouler une scène de colère au ralenti et produire la réponse du calme en trois phrases.",
        content: P(
          "Pratique guidée, quinze minutes, sur la scène notée à l’ouverture. Assis, pieds au sol, mains détendues sur les cuisses. La consigne générale : tout se passe au ralenti — aucune décision rapide ne se prend pendant la séance, seulement des lectures. Si la charge monte en rejouant la scène, arrêtez une étape : trois respirations, puis reprenez ; la séance doit rester une salle d’analyse, pas une salle de revanche.",
          "Le déroulé : <strong>1.</strong> Deux minutes de respiration quatre-six, épaules relâchées, pour installer le terrain calme avant de rouvrir le dossier. <br> <strong>2.</strong> Reprenez la scène image par image : où était le premier signal corporel ? Nommez-le précisément — chaleur, mâchoire, voix. <br> <strong>3.</strong> Relevez la phrase intérieure exacte de ce moment, celle qui a nourri la charge — écrivez-la, elle sera plus utile que dix analyses. <br> <strong>4.</strong> Descendez à l’attente blessée : quelle dette perçue le comportement de l’autre touchait-il ? Une phrase. <br> <strong>5.</strong> Écrivez maintenant la réponse du calme en trois phrases : ce que j’ai observé, ce que cela m’a fait, ce que je demande désormais. Pas de « mais » qui efface, pas d’ironie, pas de dossier historique : trois phrases.",
          "Vérification finale : relisez vos trois phrases et demandez-vous si elles seraient dicibles en face à face, à voix posée. Si oui, elles sont prêtes pour la réparation de la semaine trois. Si non, c’est le signe que la scène a été rejouée à chaud : refaites l’étape cinq après quelques respirations. La réponse du calme est un texte court — <strong>les longues plaidoiries appartiennent au pic, jamais à la réparation.</strong>",
          "Et un critère de qualité pour finir : <strong>une réparation qui veut gagner le débat a déjà perdu la relation.</strong> Si vos trois phrases contiennent un « tu as toujours » ou un dossier remontant à deux ans, elles se préparent à gagner, pas à réparer — reprenez l’étape quatre : la dette perçue du moment, pas l’historique du couple."
        ),
      },
      {
        t: "01:10 — 01:25",
        title: "Le protocole au quotidien : trois temps de travail",
        objective:
          "À la fin de ce bloc, vous savez appliquer le protocole aux trois temps — la montée, la soirée, la semaine — et adapter le cas de la colère froide.",
        content: P(
          "Le protocole D se déploie sur trois temps, et chacun a ses gestes. <strong>Temps un — dans la montée :</strong> au premier signal, silence volontaire, changement de posture — s’asseoir si l’on est debout —, respiration longue, déplacement si possible ; l’ablution, quand elle est accessible, double le signal au corps qu’une autre voie est ouverte. Rien ne se décide ici : on retient, on ne juge pas. Ce temps n’a pas d’ambition : il ne cherche ni le calme ni la sagesse, il cherche la suspension — quelques minutes où rien d’irréversible ne se produit.",
          "<strong>Temps deux — la soirée :</strong> le journal du miroir, cinq lignes maximum — la scène, le premier signal, la phrase intérieure, l’attente blessée, la réponse du calme. Cinq lignes tiennent parce qu’elles sont bornées ; les journaux infinis s’arrêtent au jour trois. <strong>Temps trois — la semaine :</strong> la réparation là où il y a eu éclat — les trois phrases écrites, dites en face à face si c’est possible, compensées par un acte si les mots ne suffisent pas. Un cas réel : une infirmière de vingt-neuf ans que j’ai suivie en juin tenait son journal avec une régularité parfaite et ne réparait jamais — « ça va passer tout seul ». Au jour quatorze, son mari a dit la phrase exacte : « tu écris tout et tu ne dis rien ». Le journal sans réparation est une doublure ; la réparation est le vêtement qui se porte devant les gens. <strong>Cinq lignes tiennent parce qu’elles sont bornées ; la réparation les rend vraies.</strong>",
          "Deux adaptations à prévoir. La colère froide — distances, silences punitifs, ironie — suit le même protocole, avec un accent sur le temps deux : elle est moins une explosion qu’une accumulation, et le journal en révèle les gouttes. Et la limite sérieuse, posée sans détour : si la montée devient violence physique, cassure d’objets, terreur dans la maison, l’accompagnement spécialisé précède tout — <strong>la sécurité de l’entourage passe avant toute méthode</strong>, et c’est une question de sécurité, pas de spiritualité.",
          "<em>Micro-instruction : choisissez votre heure de journal — la soirée seule protège la nuit des ruminations de colère.</em> Et une nuance sur le temps trois : la réparation ne se décrète pas pour tout — on répare les éclats réels, pas chaque irritation notée ; le tri se fait sur les scènes qui ont blessé quelqu’un, pas sur celles qui vous ont irrité seul."
        ),
      },
      {
        t: "01:25 — 01:35",
        title: "Pause — marcher, boire, se laver les mains",
        objective:
          "À la fin de ce bloc, votre corps connaît la version courte du protocole de montée et vous savez la réutiliser en pleine journée.",
        content: P(
          "Dix minutes de pause, utilisées comme un entraînement déguisé : vous allez exécuter la version courte du protocole de montée, dans un contexte calme, pour qu’elle soit disponible dans un contexte chargé. Le corps retient ce qu’il a répété au calme ; au pic, il ne découvre rien, il rejoue.",
          "Le déroulé : <strong>1.</strong> Levez-vous et marchez trois minutes, au rythme naturel, sans destination ni téléphone. <br> <strong>2.</strong> Buvez de l’eau lentement, par petites gorgées, attention pleine sur la fraîcheur. <br> <strong>3.</strong> Passez les mains sous l’eau, les avant-bras aussi, comme une ablution allégée — le geste rattache le protocole à son ancrage cultuel. <br> <strong>4.</strong> Trois cycles de respiration quatre-six, puis une phrase de dhikr au fil des pas : « lā ḥawla wa-lā quwwata illā billāh », dite comme un rappel, pas comme un sortilège. <br> <strong>5.</strong> Au retour, une ligne : quel signal corporel a le plus lâché pendant la pause.",
          "Cette pause est votre répétition générale : la prochaine montée réelle appellera exactement ces gestes — marcher, boire, l’eau, respirer, la phrase. Cinq minutes suffisent ; c’est leur taille même qui les rend disponibles au moment où tout le reste déborde."
        ),
      },
      {
        t: "01:35 — 01:50",
        title: "Votre plan 21 jours — le journal du miroir",
        objective:
          "À la fin de ce bloc, vous repartez avec un plan de trois semaines daté, avec réparation programmée et critère de réussite mesurable.",
        content: P(
          "Semaine un — la cartographie. Chaque irritation, même petite, est notée le soir en trois informations : déclencheur, premier signal, intensité sur dix. Pas de changement de comportement exigé cette semaine : on apprend à voir. À la fin de la semaine, deux constats s’imposent d’eux-mêmes — vos situations à haut risque et votre heure à haut risque. Un chauffeur-livreur de quarante-deux ans que j’ai suivi en août a découvert la sienne en une semaine : la fin de tournée, entre dix-sept et dix-huit heures, la faim et la circulation. <strong>L’heure à haut risque se gère comme une zone de travaux : on la ralentit, on ne la traverse pas à pleine vitesse.</strong>",
          "Semaine deux — la retenue et le journal. Au premier signal de chaque montée : silence, posture, respiration, déplacement. Le soir, le journal du miroir en cinq lignes. Objectif mesurable : moins d’éclats qu’en semaine un, pas zéro — <strong>le zéro n’est pas une étape, c’est un mythe.</strong> Chaque montée traversée sans éclat se note comme une répétition d’entraînement réussie.",
          "Semaine trois — la réparation et la prévention. Conduisez une réparation réelle avec vos trois phrases — face à face si possible, acte compensatoire si les mots ne passent pas. Puis écrivez vos règles personnelles de prévention : pas de discussion lourde à telle heure, pas de réponse immédiate aux messages qui piquent, une pause systématique au premier signal. Le jalon final : relire les vingt et un jours et écrire trois lignes honnêtes — ce qui a descendu l’intensité, ce qui n’a rien fait, ce que vous gardez. <em>Micro-instruction : écrivez dès ce soir vos deux premières règles de prévention — l’heure à haut risque et la pause au premier signal.</em>",
          "Le critère de suite : si les éclats violents persistent ou s’aggravent malgré l’entraînement, l’accompagnement spécialisé s’ajoute au protocole — la sécurité de l’entourage passe avant toute méthode. Et une nuance de lucidité pour finir : le plan ne vise pas un homme « calme » — les montées continueront de venir ; il vise un homme qui ne délègue plus ses décisions à son sang. C’est une compétence d’entraînement : elle se mesure en répétitions, pas en traits de caractère."
        ),
      },
      {
        t: "01:50 — 02:00",
        title: "Questions-réponses et clôture",
        objective:
          "À la fin de ce bloc, vos questions les plus fréquentes ont des réponses franches et vous savez quoi faire à la première montée.",
        content: P(
          "Trois questions, des réponses franches. « Retenir sa colère, n’est-ce pas hypocrite ? » — non : l’hypocrisie cache le dossier, la retenue le reporte ; le verset ordonne les deux gestes séparés — retenir d’abord, traiter ensuite. « Et si l’autre recommence ? » — le pardon ne supprime pas les limites : on peut avoir pardonné l’offense passée et poser une règle claire pour l’avenir ; les deux phrases se disent au calme, jamais au pic. « Et la colère contre soi-même ? » — c’est le même miroir retourné, avec la rumination en face ; elle se traite dans la séance consacrée à la culpabilité, et le journal du miroir fonctionne aussi pour elle.",
          "Clôture. Vous repartez avec trois choses : vos trois signaux d’alerte écrits, une scène réelle déjà travaillée au ralenti avec sa réponse en trois phrases, et un plan daté de vingt et un jours. La maîtrise de la colère n’est pas une vertu de caractère — c’est une compétence d’entraînement, qui se gagne en répétitions courtes. À la prochaine montée, vous n’aurez qu’une seule mission : tenir les quatre-vingt-dix premières secondes. Le replay reste disponible trente jours ; la pratique guidée de la scène se refait en autonomie dès la première semaine."
        ),
      },
    ],
    bonus: [
      "Le PDF feuille de route 21 jours : cartographie des déclencheurs, journal du miroir en cinq lignes, règles de prévention.",
      "L’audio guidé de la scène au ralenti (15 minutes), à refaire sur une nouvelle situation dès la première semaine.",
      "La checklist hebdomadaire : signaux d’alerte, montées traversées, réparations engagées.",
      "Le replay intégral accessible 30 jours, avec les timecodes de chaque bloc.",
    ],
    upsellFormation: "formation-1-musulman",
    upsellNote:
      "La formation F1 « Méditer le Coran — Musulman » prolonge ce travail sur 24 épisodes guidés, avec un module dédié aux versets de la colère et de la culpabilité.",
  },

  /* ————————————————— 4. Culpabilité — Protocoles R + K (39:53) ————————————————— */
  {
    slug: "mc-culpabilite-tawba-trois-actes",
    title: "Culpabilité : la Tawba en trois actes",
    tagline: "Deux heures pour transformer le remords en réparation, arrêter la rumination et déposer le poids du passé.",
    pillar: "coeur",
    voie: "musulman",
    audience: "Adultes musulmans en quête d’apaisement",
    duration: 2,
    price: 39,
    method: "Protocoles R + K — Tawba en trois actes, Le Poids du Passé (39:53)",
    promise:
      "Une séance complète sur la culpabilité : distinguer le remords qui construit de la rumination qui broie, comprendre ce que la tawba ouvre en trois actes, et traiter le poids du passé par écrit. Vous repartez avec une lettre en trois colonnes, une réparation engagée et un plan de vingt et un jours. Garde posé d’entrée : quand la culpabilité devient obsessionnelle, elle relève d’un accompagnement, pas d’un effort de volonté.",
    outcomes: [
      "Trier votre culpabilité en trois catégories : remords sain, rumination sans acte, honte identitaire.",
      "Expliquer les trois actes de la tawba et les répartir entre droits d’Allah et droits des gens.",
      "Rédiger la lettre des trois colonnes pour un passé précis, sans minimiser ni vous écraser.",
      "Conduire une réparation réelle : nommer, reconnaître, compenser, à la mesure du possible.",
      "Installer 21 jours d’actes au lieu de ruminations, avec une règle anti-rumination et un critère de passage vers l’accompagnement.",
    ],
    forWho:
      "Adultes musulmans qui portent un passé lourd — actes regrettés, paroles non réparées, dossiers qui tournent la nuit — et qui veulent transformer le sentiment en démarche. Aucun jugement dans cette salle : le verset fondateur s’adresse précisément à ceux qui se sont fait du tort. Ce n’est pas pour vous si la culpabilité est devenue obsessionnelle — confession répétée sans fin sur le même point, scrupules qui bloquent la prière et la vie quotidienne — : c’est un trouble du scrupule qui demande un accompagnement spécialisé d’abord ; cette séance peut ensuite s’y ajouter.",
    segments: [
      {
        t: "00:00 — 00:15",
        title: "Ouverture — remords ou rumination ?",
        objective:
          "À la fin de ce bloc, vous avez le cadre de la séance et votre dossier de culpabilité le plus lourd est posé par écrit.",
        content: P(
          "Le cadre de la séance tient en deux phrases. La culpabilité n’est pas votre ennemie : c’est la conscience qui signale qu’un acte a blessé — <strong>elle devient ennemie quand elle tourne en boucle sans jamais produire d’acte.</strong> La tawba n’est pas un sentiment à prolonger : <strong>c’est un protocole en trois actes</strong>, et le Protocole R — la Tawba en trois actes, appuyé sur le verset 39:53 — va la rendre praticable, avec le Protocole K — le Poids du Passé — pour trier ce que vous portez encore. La séance transforme un état en démarche : c’est tout son travail, et il se fait par écrit.",
          "Pourquoi par écrit ? Parce que la culpabilité vit dans le flou : elle mélange les faits, les intentions supposées des autres et le verdict sur soi. Le papier force le tri — un fait par ligne, un acte par colonne — et le flou, privé de son terrain, tourne au ralenti. La rumination se nourrit de scènes sans bord ; la lettre donne des bords. C’est le même principe que pour l’angoisse et pour la colère : ce qui se nomme et se borne se traite. <strong>Le format fait la moitié du soin.</strong>",
          "Une institutrice de trente-trois ans que j’ai accompagnée en septembre apportait un dossier de cinq ans : une promesse non tenue à sa propre sœur, resservie à chaque dispute familiale. Ce que la méthode a changé pour elle : en une séance, le « je suis une personne qui abandonne » est devenu une feuille en trois colonnes — les faits, la tawba, la réparation. La réparation a pris trois semaines : un appel, un droit rendu, une décision écrite. Le dossier s’est fermé sans cérémonie — parce qu’il avait enfin un calendrier. <strong>La culpabilité se dissout par le calendrier, pas par la volonté.</strong>",
          "Une limite posée d’entrée : si la culpabilité est devenue obsessionnelle — confession répétée sans fin sur le même péché, scrupules qui bloquent la vie quotidienne, incapacité de fonctionner — c’est un trouble du scrupule qui relève d’un accompagnement, pas d’un effort de volonté. Ce travail peut alors s’ajouter au soin, jamais le remplacer. <em>Micro-instruction : écrivez en une phrase le dossier qui vous occupe le plus — sans adjectifs qui jugent, juste les faits : qui, quoi, quand.</em> Ne détaillez pas encore ; une phrase suffit. Ce dossier est votre matériel de travail pour la lettre des trois colonnes, et il restera votre document : ce que l’on écrit cesse de tourner, ce que l’on nomme peut enfin être traité acte par acte."
        ),
      },
      {
        t: "00:15 — 00:30",
        title: "Le triple tri : remords, rumination, honte",
        objective:
          "À la fin de ce bloc, vous savez classer votre culpabilité dans l’une des trois cases et connaître l’action que chacune appelle.",
        content: P(
          "Trois réalités partagent le même nom courant et demandent des voies différentes. Le remords sain dit : « j’ai fait quelque chose de mal » — il est daté, il pousse à l’acte, et il se dissout une fois la tawba faite et la réparation engagée. La rumination dit le même contenu sans jamais produire d’acte : elle rejoue la scène en boucle, ajoute des variantes, et son seul produit est l’épuisement — c’est une punition que l’on s’inflige au lieu d’accomplir la réparation. La honte, enfin, ne parle plus de l’acte mais de la personne : « je suis mauvais » — elle attaque l’identité, et elle est fausse théologiquement : l’acte est condamnable, pas l’âme que Dieu a créée et à qui Il propose Son pardon. <strong>La honte parle de l’être : elle est toujours fausse.</strong>",
          "Le test de tri, à faire sur votre dossier : <strong>1.</strong> est-ce que mes pensées sur ce dossier produisent un acte concret cette semaine ? <br> <strong>2.</strong> est-ce que la même scène est rejouée sans nouvelle information ? <br> <strong>3.</strong> est-ce que je parle de l’acte ou de mon être ? <br> La case un appelle la tawba ; la case deux appelle le protocole anti-rumination de cette séance ; la case trois appelle le recadrage par le verset — et parfois un accompagnement quand elle occupe tout le terrain. Le recadrage par le verset est celui-ci : <blockquote>« Celui qui se repent, croit et accomplit une œuvre bonne : ses mauvaises actions seront remplacées par de bonnes actions. » (25:70)</blockquote> Le verset ne dit pas « pardonnées à peine » : il dit remplacées — la direction reprend le dessus sur l’archive.",
          "Un étudiant en troisième année que j’ai suivi en avril avait basculé de la case un à la case trois : un mensonge dit à son père deux ans plus tôt, d’abord traité par le remords, puis par la conviction « je suis un menteur, c’est ma nature ». Le triple tri a remis chaque chose à sa place : l’acte était condamnable et réparable ; l’être ne l’était pas. La réparation — dire la vérité, assumer la réaction — a pris trois semaines ; la honte, elle, a perdu son poste en une heure de tri. <strong>Séparer l’acte de l’être, c’est reprendre le dossier à la bonne cour.</strong>",
          "Selon le sens du hadith rapporté par at-Tirmidhî, tout fils d’Adam péche, et les meilleurs parmi les repentants sont les meilleurs des pécheurs revenus — non les plus immaculés. La règle du terrain découle de là : <strong>ce n’est pas l’intensité du sentiment qui mesure la tawba, c’est le changement de direction.</strong> Et une objection à traiter : « le remords, n’est-ce pas le signe d’un cœur vivant ? » — oui, et c’est pourquoi il est utile ; mais un remords qui ne produit aucun acte depuis des mois n’est plus un signe de vie, c’est une usure. <em>Micro-instruction : écrivez la case de votre dossier et l’action que cette case appelle.</em>"
        ),
      },
      {
        t: "00:30 — 00:50",
        title: "39:53 : la tawba en trois actes",
        objective:
          "À la fin de ce bloc, vous connaissez les trois actes de la tawba et la répartition entre droits d’Allah et droits des gens.",
        content: P(
          "Le verset qui ouvre tout le protocole : <blockquote>« Dis : Ô Mes serviteurs qui avez été injustes envers eux-mêmes, ne désespérez pas de la miséricorde d’Allah. Allah pardonne tous les péchés. C’est Lui le Pardonneur, le Très Miséricordieux. » (39:53)</blockquote> Le verset a un contexte connu : selon le sens du hadith rapporté par al-Bukhârî et Muslim, il fut révélé à propos d’un homme qui avait tué cent âmes — et le texte visé ne dit pas « certains péchés », il dit tous. Il s’adresse à ceux qui se sont fait du tort à eux-mêmes : <strong>la porte s’ouvre depuis l’intérieur de la faute, pas depuis une absence de faute.</strong>",
          "La tawba classique se décrit en trois actes, et le protocole les rend concrets. <strong>Acte un — l’arrêt et le regret :</strong> le sentiment ne compte que s’il produit un arrêt immédiat ; le regret est un acte de décision, pas un état à prolonger. <strong>Acte deux — l’abandon :</strong> sortir du péché dans l’instant, sans négociation de calendrier, avec les moyens du terrain — changer de lieu, de téléphone, de compagnie si nécessaire. <strong>Acte trois — la résolution ferme :</strong> la décision de ne pas revenir, écrite, avec le plan de relance pour le jour de rechute — la rechute relance le protocole, elle ne le vide pas. Et la mécanique qui soutient l’ensemble : <blockquote>« Accomplis la prière aux deux extrémités du jour et aux heures de la nuit : les bonnes actions effacent les mauvaises. » (11:114)</blockquote> On ne ronge pas le passé : on ajoute du bien — c’est lui qui efface.",
          "La répartition capitale, ensuite : les droits d’Allah se traitent par la tawba directe ; les droits des gens exigent la réparation — rendre, excuser, compenser. Le pardon d’Allah ne remplace pas la dette humaine ; il la rend supportable et possible. Un commercial de quarante-sept ans que j’ai suivi en novembre portait deux dossiers mêlés : un oubli de prière installé et un argent de caisse non rendu douze ans plus tôt. Le tri a fait le travail : la tawba directe pour le premier ; un virement plus une excuse téléphonée pour le second — ce qu’il décrivit comme « la plus chère et la plus légère des sommes ». <strong>Confondre les deux droits est ce qui maintient le poids.</strong>",
          "<em>Micro-instruction : écrivez pour votre dossier la répartition — ce qui relève d’Allah, ce qui relève des gens.</em> Et une nuance honnête : la réparation des gens exige parfois l’impossible — la personne disparue, le droit irréparable ; dans ce cas, le protocole déporte vers la compensation, et c’est le sujet du bloc suivant, pas un échec de la tawba."
        ),
      },
      {
        t: "00:50 — 01:10",
        title: "Pratique guidée : la lettre des trois colonnes",
        objective:
          "À la fin de ce bloc, vous avez transformé votre dossier le plus lourd en un document en trois colonnes avec un acte daté.",
        content: P(
          "Pratique guidée, vingt minutes, sur le dossier noté à l’ouverture. Assis, papier en main, sans téléphone. Le principe : la rumination tourne parce qu’elle n’a pas de format borné — la lettre en donne un, et le format fait le soin. Si l’émotion monte en écrivant, arrêtez une étape : trois respirations longues, puis reprenez ; la feuille doit rester un lieu de travail, pas une salle de jugement.",
          "Le déroulé : <strong>1.</strong> Trois minutes de respiration quatre-six, épaules relâchées — on n’écrit pas sous charge, on écrit après avoir posé le corps. <br> <strong>2.</strong> Colonne un — les faits : ce qui s’est passé, en phrases courtes, sans adjectifs de jugement ni récits des pensées de l’autre ; cinq lignes maximum. <br> <strong>3.</strong> Colonne deux — la tawba : les trois actes pour ce dossier — l’arrêt déjà fait ou à faire, l’abandon concret avec ses moyens, la résolution écrite et le plan de relance. <br> <strong>4.</strong> Colonne trois — la réparation ou le dépôt : l’acte envers la personne si elle est atteignable ; sinon une compensation — ṣadaqa, bienfait en son nom ; et à part, la liste des rejeux de rumination, déposés par écrit. <br> <strong>5.</strong> Fermez par une munājāt de trois lignes : nommez l’acte, demandez le pardon, remerciez pour la porte ouverte — puis relisez la colonne trois : ce qui y reste est traitable, ce qui est déposé est déposé.",
          "Vérification finale : votre document contient-il au moins un acte daté — cette semaine ? Si oui, le protocole est lancé ; si non, le dossier est encore un sentiment. La tawba se reconnaît à son calendrier, pas à son niveau de larmes. <strong>Une lettre sans acte daté est une rumination mise en page.</strong>",
          "Et une exception prévue : si la personne à réparer est injoignable, la colonne trois porte la compensation choisie : c’est un acte complet, pas un pis-aller. La feuille, ensuite, ne se relit pas au fil de la semaine : elle attend son heure de souci, fixée au bloc suivant — c’est elle qui la rouvre, jamais l’insomnie."
        ),
      },
      {
        t: "01:10 — 01:25",
        title: "Le poids du passé : droits d’Allah, droits des gens",
        objective:
          "À la fin de ce bloc, vous savez traiter les dossiers anciens et bloquer la rumination par une règle simple et tenable.",
        content: P(
          "Le Protocole K — le Poids du Passé — s’applique aux dossiers qui datent. Trois cas reviennent. Le passé récent et actif : tawba complète plus réparation directe. La personne injoignable — disparue, éloignée, introuvable : la réparation se déporte — ṣadaqa à son nom, bienfait réel rendu à quelqu’un d’autre, lettre d’excuse écrite et jamais envoyée si l’envoi blesserait. Le passé très ancien, y compris d’avant la pratique religieuse ou d’enfance : ce qu’on ne pouvait pas savoir ne se juge pas avec la conscience d’aujourd’hui ; la tawba s’applique au regret sincère, et l’énergie passe dans le bien présent. <strong>Le passé se juge avec la conscience d’alors, pas avec celle d’aujourd’hui.</strong>",
          "La rumination, ensuite, se bloque par une règle simple : l’heure de souci. Quinze minutes par jour, à heure fixe, pour traiter le dossier par écrit — en colonnes, pas en cercle ; le reste de la journée, la pensée est renvoyée à cette heure. La règle paraît étrange et elle fonctionne : la rumination exige l’illégalité de l’horloge pour tourner ; bornée, elle devient un travail. <strong>La rumination exige l’illégalité de l’horloge pour tourner.</strong> Un cas de terrain : une mère de famille de cinquante-deux ans que j’ai accompagnée en février ruminait un conflit de succession depuis 2014. Son heure de souci était fixée à dix-huit heures trente, cuisine, minuteur réglé. Au jour douze, elle écrivit cette phrase : « le dossier n’a pas changé ; c’est moi qui ai changé de place » — le conflit était enfin un dossier, plus une pièce où elle vivait.",
          "Et un rappel théologique ferme, car c’est ici que le scrupule frappe le plus fort : <blockquote>Selon le sens du hadith rapporté par Muslim : celui qui se repent sincèrement d’un péché est comme celui qui n’a pas de péché.</blockquote> Repasser la tawba sur un dossier déjà clos relève du scrupule, non de la dévotion ; la répétition du repentir sur le même acte clos réinstalle en secret le doute sur la miséricorde — c’est l’inverse exact de la tawba.",
          "La limite sérieuse, répétée : si les confessions se répètent sans fin sur le même point, si la vie quotidienne se bloque, l’accompagnement spécialisé précède l’effort de volonté — le scrupule est un trouble connu, et il se soigne. <em>Micro-instruction : fixez l’heure exacte de votre heure de souci, à partir de demain.</em> Une heure, un lieu, un minuteur : trois coordonnées, écrites."
        ),
      },
      {
        t: "01:25 — 01:35",
        title: "Pause — déposer la plume",
        objective:
          "À la fin de ce bloc, votre corps est posé après l’écriture et vous savez clôturer une séance de travail sur le passé sans la rouvrir.",
        content: P(
          "Dix minutes de pause, après l’effort d’écriture : le travail sur le passé fatigue, et la clôture d’une séance s’apprend comme son ouverture. On ne relit pas la lettre, on ne la partage pas maintenant, on ne la photocopie pas dans la tête. La séance est close ; la pause le prouve au corps.",
          "Le déroulé : <strong>1.</strong> Levez-vous, plume posée, feuilles retournées face contre table — un geste concret de dépôt. <br> <strong>2.</strong> Marchez trois minutes, au rythme naturel, sans destination. <br> <strong>3.</strong> Buvez de l’eau lentement, par petites gorgées. <br> <strong>4.</strong> Une formule légère d’istighfār, trois fois, sans comptage anxieux ni rejeu du dossier : la demande de pardon se fait sans rouvrir les colonnes. <br> <strong>5.</strong> Au retour, une ligne : ce que je laisse ce soir à la colonne trois — nommez-le une fois, puis laissez-le à son heure fixée.",
          "Cette micro-pause s’exporte telle quelle après chaque séance de travail sur le passé : le corps doit savoir qu’une séance a une fin, sinon l’esprit la prolonge en toute la nuit. Le dépôt concret — la feuille retournée, la marche, l’eau — est exactement ce que le plan de vingt et un jours réutilisera."
        ),
      },
      {
        t: "01:35 — 01:50",
        title: "Votre plan 21 jours — agir au lieu de ruminer",
        objective:
          "À la fin de ce bloc, vous repartez avec un plan de trois semaines écrit où chaque rumination possible a un acte qui la remplace.",
        content: P(
          "Semaine un — la tawba réelle et la lettre. Une tawba complète sur un point précis : les trois actes, datés, écrits. Puis la lettre des trois colonnes sur votre dossier principal, refaite au propre. Et l’heure de souci installée : quinze minutes, heure fixe, format borné. Objectif de la semaine : que chaque rejeu de rumination ait un renvoi — à l’heure fixe ou à la colonne trois. <strong>Chaque rejeu renvoyé à son heure est un rejeu désarmé.</strong>",
          "Semaine deux — la réparation. Engagez l’acte concret envers la personne atteignable : l’excuse en trois phrases, la restitution, la compensation ; ou le déport pour la personne injoignable — ṣadaqa à son nom, bienfait réel. Une seule réparation à la fois : la qualité passe avant la liste. Chaque acte fini se note au journal — ce sont les preuves accumulées qui font descendre la rumination, pas les résolutions. Un cas : une mère de famille à Casablanca que j’ai suivie en mai a réparé en trois actes échelonnés — un appel, un objet rendu, un billet écrit à son frère ; le troisième seul a débloqué le sommeil. <strong>La réparation se dose comme un traitement : un acte à la fois, à l’heure.</strong>",
          "Semaine trois — la consolidation. La ṣadaqa régulière prend sa place — petite et fixe. La règle de relance s’écrit pour la rechute : si le péché revient, la tawba se refait sans abîme, en un jour, avec les mêmes trois actes. Le jalon final : relire la lettre du début et les vingt et un jours, puis écrire trois lignes honnêtes — ce qui est réellement réparé, ce qui reste à faire, ce qui a été déposé pour de bon.",
          "Le critère médical, posé en clair : si le scrupule bloque toujours la vie — prière refaite sans fin, confession répétée, insomnie d’auto-accusation — le rendez-vous spécialisé précède tout ajustement. C’est la voie lucide, pas l’échec. Et une nuance pour finir : ce plan ne promet pas une mémoire sans ombre — il promet un rapport différent aux dossiers clos : visités à l’heure, traités en colonnes, relâchés après. C’est tout ce qu’une conscience bien portante peut demander. <em>Micro-instruction : écrivez dès ce soir l’heure exacte de votre heure de souci et l’acte de réparation de la semaine — une ligne chacun.</em>"
        ),
      },
      {
        t: "01:50 — 02:00",
        title: "Questions-réponses et clôture",
        objective:
          "À la fin de ce bloc, vos questions reçoivent des réponses franches et vous savez quoi faire dès demain matin.",
        content: P(
          "Trois questions récurrentes, en réponses franches. « Comment savoir si c’est vraiment pardonné ? » — la tawba acceptée se reconnaît à ses signes, pas à un reçu : la direction a changé, les moyens ont bougé, la vie avance ; attendre la sensation de pardon, c’est réinstaller la rumination sous un autre nom. « On ne peut pas se pardonner soi-même, alors ? » — juste : le pardon ne vous vient pas de vous ; votre travail est l’acte, le dépôt et la réparation — le verdict appartient à Allah, et le verset l’a déjà annoncé du côté de la miséricorde. « Et le péché majeur ? » — le verset 39:53 dit tous les péchés ; la porte n’est pas graduée selon la taille de la faute, elle est ouverte selon la condition du cœur qui revient.",
          "Clôture. Vous repartez avec un triple tri écrit, les trois actes de la tawba appliqués à un dossier réel, une lettre en trois colonnes, une heure de souci fixée et un plan daté de vingt et un jours. La culpabilité ne se dissout pas par la volonté de ne plus y penser : elle se transforme en actes, puis elle n’a plus d’objet. Demain : la tawba écrite, puis l’heure de souci. Le replay reste disponible trente jours ; refaites la lettre des trois colonnes sur un second dossier dès la semaine deux."
        ),
      },
    ],
    bonus: [
      "Le PDF feuille de route 21 jours : les trois actes de la tawba, la lettre en trois colonnes et la règle de l’heure de souci.",
      "L’audio guidé de la lettre des trois colonnes (20 minutes), à refaire sur un second dossier dès la semaine deux.",
      "La checklist hebdomadaire : actes de tawba, réparations engagées, ruminations renvoyées à l’heure fixe.",
      "Le replay intégral accessible 30 jours, avec les timecodes de chaque bloc.",
    ],
    upsellFormation: "formation-1-musulman",
    upsellNote:
      "La formation F1 « Méditer le Coran — Musulman » reprend cette méthode sur 24 épisodes guidés, dont un trésor de versets dédié à la culpabilité et au pardon.",
  },

  /* ————————————————— 5. Deuil — Protocole F (12:86, 93:4-5) ————————————————— */
  {
    slug: "mc-deuil-mer-de-l-ame",
    title: "Deuil : traverser la mer de l’âme",
    tagline: "Deux heures pour traverser le chagrin sans le nier ni l’étouffer, avec le protocole de la Mer de l’Âme.",
    pillar: "coeur",
    voie: "musulman",
    audience: "Adultes musulmans en quête d’apaisement",
    duration: 2,
    price: 39,
    method: "Protocole F — La Mer de l’Âme (12:86, 93:4-5)",
    promise:
      "Une séance sobre pour vivre le deuil avec son cadre : le droit au chagrin, la distinction entre chagrin déposé devant Allah et plainte contre le décret, et les rituels qui maintiennent le lien avec le défunt sans figer la vie. Vous repartez avec la munājāt du chagrin et un plan de vingt et un jours. Garde répété d’entrée : cette masterclass ne remplace ni un médecin ni un psychothérapeute quand les signaux d’alerte sont là.",
    outcomes: [
      "Nommer votre phase de deuil et les vagues qui la déclenchent : dates, objets, lieux, rêves.",
      "Distinguer le chagrin déposé devant Allah, la plainte contre le décret et le désespoir qui demande du soin.",
      "Pratiquer la munājāt du chagrin en quinze à vingt minutes, seul, sans mise en scène.",
      "Mettre en place trois rituels de souvenir : invocation régulière, ṣadaqa au nom du défunt, mémoire choisie.",
      "Repérer les signaux qui imposent un suivi médical avant tout protocole — et savoir vers qui tourner.",
    ],
    forWho:
      "Adultes musulmans endeuillés — récemment ou depuis des années — qui veulent traverser le chagrin avec un cadre, sans qu’on leur demande de « bien aller » trop vite. La séance ne suppose ni date précise de perte ni récit public : tout se fait par écrit, pour soi. Ce n’est pas pour vous si la perte s’accompagne d’un effondrement installé — anhédonie depuis plus de trois semaines, fonctionnement cassé, idées noires même passagères — sans suivi : le rendez-vous médical ou psychothérapeutique précède cette séance ; les deux peuvent ensuite avancer ensemble.",
    segments: [
      {
        t: "00:00 — 00:10",
        title: "Ouverture — le chagrin n’est pas une panne de foi",
        objective:
          "À la fin de ce bloc, vous connaissez le cadre de la séance, ses garde-fous, et vous avez posé par écrit ce que la perte a laissé.",
        content: P(
          "Le cadre de la séance, posé dès la première minute. Le deuil n’est pas une panne de foi : <strong>c’est le prix réel d’un lien réel</strong> — et le Coran n’a jamais demandé de ne pas chagriner ; il a demandé de ne pas désespérer. Le Protocole F — la Mer de l’Âme, construit sur le verset 12:86 et la promesse de 93:4-5 — vous apprend à traverser : nommer la vague, déposer le chagrin au bon destinataire, maintenir le lien avec le défunt par des rituels qui ne figent pas la vie. La séance ne demande aucun récit public : tout se fait par écrit, pour soi, à votre rythme.",
          "Pourquoi une mer ? Parce que le deuil ne descend pas en pente régulière : il avance par vagues — et préparer la vague, c’est déjà en réduire la noyade. La plupart des endeuillés reçoivent deux discours contradictoires : « il faut avancer » et « il ne faut pas oublier ». Les deux se tiennent, à une condition : séparer le chagrin du cap. <strong>Le chagrin se dépose, le cap se tient.</strong> La méthode organise cette séparation, et c’est ce qui rend la traversée praticable pour un adulte qui travaille, parente, veille — sans jamais exiger de « bien aller » trop vite.",
          "Une veuve de cinquante-huit ans que j’ai accompagnée en novembre dernier résumait son premier mois : des journées tenues, des nuits cassées, et la honte de « ne pas aller bien alors que tout le monde va mieux ». Ce que la méthode a changé : le chagrin a eu un canal — une munājāt écrite chaque soir — et le jour a eu une structure — lumière au réveil, un appel hebdomadaire à une amie de sa sœur disparue. Au jour vingt et un, elle écrivit : « je ne vais pas mieux ; je vais autrement ». C’est exactement l’objectif de la séance : changer le rapport à la vague, pas supprimer la mer.",
          "Le garde-fou, avant tout le reste : cette masterclass ne remplace pas un suivi médical ou psychothérapeutique. Si le plaisir des choses a disparu depuis plus de trois semaines, si le sommeil, l’appétit ou le travail ne tiennent plus, ou si des idées noires sont passées — même une seule fois — le rendez-vous médical précède tout protocole. C’est un critère de lucidité, pas un aveu d’échec : la méthode coranique prend les moyens, tous. Premier geste, maintenant : <em>micro-instruction : écrivez en une phrase ce que la perte a laissé — un vide précis si vous pouvez : les appels du matin, la voix dans la maison, le numéro que l’on ne compose plus.</em> Pas d’analyse, une donnée. Cette phrase ouvrira la munājāt du chagrin dans la pratique guidée, et elle sera relue au jour vingt et un pour mesurer ce qui a bougé réellement."
        ),
      },
      {
        t: "00:10 — 00:30",
        title: "Ce que le deuil fait au cœur et au corps",
        objective:
          "À la fin de ce bloc, vous savez décrire vos vagues de deuil et trier le chagrin permis de la plainte et du désespoir.",
        content: P(
          "Le deuil ne suit pas des étapes en ligne droite : il avance en vagues. Une date approche, un objet surgit, une chanson passe, un rêve s’ouvre — et la vague déferle, même des années après. Ce n’est pas une régression : <strong>c’est la forme normale du chagrin.</strong> Le corps, lui, porte sa part — sommeil cassé, appétit flottant, fatigue sans cause, maladies banales qui s’installent. Savoir cela évite un double piège : se croire anormal quand on est normal, ou croire qu’une vague qui revient veut dire que rien n’a avancé.",
          "Le cadre religieux est précis, et il libère plus qu’il ne pèse. À la mort de son fils Ibrāhīm, le Prophète ﷺ a pleuré — et la scène est rapportée avec ses larmes, pas malgré elles : <blockquote>Selon le sens du hadith rapporté par al-Bukhârî : le cœur s’attriste, l’œil verse des larmes, et nous ne disons que ce qui agrée le Seigneur.</blockquote> Les larmes sont permises, l’attristement est humain ; ce qui est retiré, c’est autre chose. Trois formes à trier : <strong>1.</strong> le chagrin déposé devant Allah — permis, encouragé même, quand il s’exprime en invocation ; <br> <strong>2.</strong> la plainte contre le décret — à retirer, car elle accuse Celui qui donne et reprend avec sagesse ; <br> <strong>3.</strong> le désespoir — interdit, et signal d’accompagnement quand il s’installe.",
          "Un fils de vingt-neuf ans qui a perdu sa mère en mars, que j’ai accompagné en juin, portait le deuxième piège : il refusait de pleurer « pour montrer la bonne patience », et la tension passait dans le corps — mâchoire serrée, insomnie, dos verrouillé. Le tri lui a rendu son droit : les larmes ont été nommées permises, la plainte a été identifiée — « pourquoi elle, maintenant » — et redirigée vers la munājāt. Ce qui a changé pour lui : le chagrin a quitté la mâchoire pour retourner dans la prière. <strong>Un chagrin sans canal paie son loyer dans le corps.</strong>",
          "<em>Micro-instruction : écrivez vos trois déclencheurs de vague — une date, un objet, un lieu par exemple — et la case où votre chagrin se tient le plus souvent.</em> Ce que l’on nomme se traverse ; ce qui reste flou déborde à l’improviste. Et une nuance : les déclencheurs évoluent — la première année multiplie les vagues, ensuite elles s’espacent sans disparaître ; le journal des vagues suivra ce mouvement, sans le juger."
        ),
      },
      {
        t: "00:30 — 00:50",
        title: "Yaʿqūb : dire le chagrin au bon destinataire",
        objective:
          "À la fin de ce bloc, vous savez distinguer la patience admirable de la répression du chagrin, et vous avez votre verset d’ancrage.",
        content: P(
          "Le modèle de la séance est un prophète en deuil depuis des décennies. <blockquote>« Il dit : je ne me plains qu’à Allah de mon chagrin et de ma douleur, et je sais de la part d’Allah ce que vous ne savez pas. » (12:86)</blockquote> Yaʿqūb a perdu Yūsuf, il pleure jusqu’à perdre la vue — et il reste un prophète. Le Coran ne corrige pas ses larmes ; il corrige la destination : <strong>le chagrin remonte vers Allah, il ne se répand pas en accusations contre le décret.</strong>",
          "C’est le sens de la patience admirable — ṣabr jamīl — que Yaʿqūb revendique lui-même : une patience sans plainte contre Dieu, pas une patience sans chagrin. La distinction est capitale pour tout endeuillé : on ne vous demande pas de ne rien sentir, on vous propose un canal. Le chagrin qui monte vers Allah nourrit la relation ; le chagrin qui tourne contre le décret, contre soi, ou contre les vivants use les trois à la fois. Et le verset donne la carte du long cours : <blockquote>« La vie dernière est meilleure pour toi que la vie présente, et ton Seigneur te donnera bientôt ce qui te comblera. » (93:4-5)</blockquote> Ces versets adressés au Prophète ﷺ valent règle générale : la perte n’est pas le dernier mot du dossier.",
          "La différence entre les deux canaux se voit en séance. Une femme de soixante-quinze ans que j’ai suivie en février portait deux phrases : devant Allah, « rends-la près de Toi » ; devant ses enfants, « pourquoi le décret, pourquoi elle ». Le même chagrin, deux destinataires, deux effets : la première phrase apaisait la nuit, la seconde blessait le matin. Le protocole n’a pas supprimé le chagrin ; il a déplacé son adresse — et c’est tout le mécanisme de 12:86 : <strong>le destinataire du chagrin décide de son effet.</strong>",
          "La mer de l’âme se traverse avec cette carte : on ne navigue pas contre les vagues, on traverse par étapes, avec un cap. Et une objection honnête à traiter : « si je dépose mon chagrin, est-ce que je trahis l’ampleur de la perte ? » — non : le dépôt n’est pas une diminution ; Yaʿqūb a déposé et il n’a jamais cessé d’aimer. <em>Micro-instruction : écrivez le fragment que vous retiendrez comme ancre — 12:86 pour déposer, 93:5 pour tenir le cap.</em>"
        ),
      },
      {
        t: "00:50 — 01:10",
        title: "Pratique guidée : la munājāt du chagrin",
        objective:
          "À la fin de ce bloc, vous savez pratiquer seul la munājāt du chagrin, quinze à vingt minutes, sans mise en scène.",
        content: P(
          "Pratique guidée, quinze à vingt minutes, au moment calme de votre journée — le soir souvent, près d’une lumière douce. Assis, pieds au sol, mains ouvertes sur les cuisses. La munājāt est le dialogue confidentiel : pas de mise en scène, pas de longues préfaces ; on parle comme à Celui qui connaît déjà.",
          "Le déroulé : <strong>1.</strong> Trois minutes de respiration quatre-six, épaules relâchées — le corps d’abord, la parole ensuite. <br> <strong>2.</strong> Nommez la personne et le vide précis, une phrase : « ce qui me manque, c’est… » — reprenez la phrase écrite à l’ouverture. <br> <strong>3.</strong> Déposez trois mots restés non dits : ce que vous auriez voulu dire et n’avez pas eu le temps de dire — chacun en une phrase, sans rejeu de la scène. <br> <strong>4.</strong> Priez pour le défunt dans vos mots : le pardon, la lumière, la largeur de la demeure — en écho aux invocations rapportées du Prophète ﷺ, selon le sens du hadith rapporté par Muslim : « la paix sur vous, habitants des demeures croyantes », et la demande que Dieu tienne Sa promesse aux défunts. <br> <strong>5.</strong> Reprenez lentement le verset 12:86, sept fois, au rythme de l’expiration — le chagrin remonte vers son destinataire à chaque répétition. <br> <strong>6.</strong> Une note de deux lignes : l’état avant et après, et le mot non dit qui a pesé le plus.",
          "Règle de réalisme : certains soirs, il n’y aura rien à ressentir — la séance vaut quand même, parce que le canal est entretenu. Ce que l’on note n’est pas le score du chagrin, c’est le fait du dépôt."
        ),
      },
      {
        t: "01:10 — 01:25",
        title: "Traverser : rituels, vagues et souvenirs",
        objective:
          "À la fin de ce bloc, vous avez choisi vos trois rituels de souvenir et savez préparer vos dates à vagues.",
        content: P(
          "Traverser la mer ne veut pas dire oublier : <strong>le lien continue, mais il change de canal.</strong> Le protocole installe trois rituels de souvenir, choisis pour être tenables et non douloureux par excès : <strong>1.</strong> l’invocation régulière pour le défunt — après la prière, à un moment fixe, en vos mots ou avec les invocations rapportées ; <br> <strong>2.</strong> la ṣadaqa en son nom — un bienfait réel et continu, petite somme fixe, parce que l’invocation jointe au geste pèse plus que l’émotion seule ; <br> <strong>3.</strong> la mémoire choisie — un moment mensuel dédié : raconter une histoire, préparer un plat, revoir des photos à date fixée, jamais au fil des envies nocturnes.",
          "La logique de ces rituels est écrite dans la sunna : <blockquote>Selon le sens du hadith rapporté par Muslim : quand l’homme meurt, ses œuvres s’interrompent, sauf de trois choses — une aumône continuée, une science utile, ou un enfant droit qui prie pour lui.</blockquote> Les rituels du protocole branchent le lien sur ces canaux vivants : l’invocation est la prière du vivant pour le mort, la ṣadaqa est l’œuvre continuée, la mémoire choisie est la transmission. Le lien change de main — il passe des mains qui tenaient la personne aux mains qui œuvrent pour elle. <strong>Le souvenir non daté ronge ; le souvenir daté porte.</strong>",
          "Les vagues, ensuite, se préparent : anniversaires, fêtes, dates d’hôpital — notez-les toutes au calendrier avec un plan simple pour chacune : un rituel prévu, une personne à joindre ce jour-là. Un frère de quarante-cinq ans que j’ai suivi en août a appris ce point par contraste : la première fête de l’Aïd sans sa mère l’avait pris sans préparation, au milieu du repas ; l’année suivante, la date était au calendrier avec un plan — ṣadaqa le matin, invocation après la prière, la table chez sa sœur. Il écrivit après : « la vague est passée, mais elle a passé dans un port ». <strong>La vague annoncée ne noie pas comme la vague surprise.</strong>",
          "Et les vivants : le deuil isole quand chacun pleure en silence ; un appel hebdomadaire à quelqu’un qui a connu la personne tient le pont. Reprendre la vie n’est pas une trahison — continuer à vivre, aimer, travailler, même rire, c’est rendre à celui qui est parti une vie qui n’a pas été annulée avec lui. <em>Micro-instruction : choisissez vos trois rituels — un de chaque famille — et la première date à vague à préparer.</em> Écrivez les trois dans le plan de vingt et un jours, ils en sont la colonne vertébrale."
        ),
      },
      {
        t: "01:25 — 01:35",
        title: "Pause — respirer au bord de la mer",
        objective:
          "À la fin de ce bloc, votre corps connaît la respiration étirée des nuits de deuil et vous savez la réutiliser les soirées lourdes.",
        content: P(
          "Dix minutes de pause, pensées comme un bord de mer : le deuil fatigue, et le corps a besoin d’un arrêt qui ne rouvre rien. Debout ou assis près d’une fenêtre, sans écran, sans photos, sans conversation sur la perte.",
          "Le déroulé : <strong>1.</strong> Respiration étirée, trois minutes : inspirez sur quatre temps, expirez sur huit si le souffle suit — l’expiration longue est le frein direct du système d’alerte, et les nuits de deuil en manquent. <br> <strong>2.</strong> Regard au loin, deux minutes, paupières souples — laisser les yeux reposer de ce qu’ils ont porté. <br> <strong>3.</strong> Marche lente, trois minutes, au rythme naturel. <br> <strong>4.</strong> Le verset du retour au fil des pas, une fois puis une fois encore, sans compter : « nous appartenons à Allah et c’est vers Lui que nous retournons » (2:156) — dit comme un rappel, pas comme un ordre. <br> <strong>5.</strong> Au retour, une ligne : le lieu où votre corps s’est le plus détendu.",
          "Cette pause se réutilise telle quelle les nuits d’insomnie de deuil, au lit, sans la marche : respiration étirée, la phrase du retour. Le corps apprend par répétition au calme ce qu’il rejouera aux heures lourdes."
        ),
      },
      {
        t: "01:35 — 01:50",
        title: "Votre plan 21 jours — traverser par étapes",
        objective:
          "À la fin de ce bloc, vous repartez avec un plan de trois semaines écrit, en étapes tenables, avec les rituels installés et le garde-fou rappelé.",
        content: P(
          "Semaine un — le canal du dépôt : la munājāt du chagrin cinq à sept fois sur la semaine, au moment calme ; le journal des vagues chaque soir, une ligne — la vague du jour, son déclencheur, son intensité sur dix. Aucune exigence de mieux : des données, et un canal ouvert. <strong>Le journal des vagues rend le deuil lisible.</strong>",
          "Semaine deux — les trois rituels : l’invocation régulière à heure fixe, la première ṣadaqa en son nom, le premier moment de mémoire choisi — daté, borné, avec quelqu’un si possible. Chaque rituel fini se note ; ce sont les pierres du chemin, pas des obligations de plus. Une sœur de trente-quatre ans que j’ai suivie en avril a réduit son moment de mémoire de « revoir toutes les photos » à « une photo par mois, racontée à sa fille » — la dose juste a remplacé l’océan. <strong>Un rituel qui broie s’allège, il ne s’abandonne pas.</strong>",
          "Semaine trois — les vivants et le cap : un appel à quelqu’un qui a connu la personne, une sortie préparée à l’avance, et la première date à vague traitée selon son plan. Le jalon final : relire la phrase d’ouverture, relire les vingt et un jours, et écrire trois lignes honnêtes — ce qui a allégé la mer, ce qui n’a rien changé, ce que vous gardez. Et la mesure honnête du deuil n’est pas l’absence de vagues : c’est la vitesse du retour au bord — moins souvent, moins fort, plus vite regagné, ce que le journal des vagues rendra visible semaine après semaine.",
          "Le garde-fou, rappelé en clair au jalon final : si l’anhédonie persiste au-delà de trois semaines, si le fonctionnement ne revient pas, ou si des idées noires sont passées — le rendez-vous médical précède tout. La traversée prend les moyens ; c’est exactement ce que la méthode coranique demande : faire confiance, et agir. Et une dernière nuance : le plan ne promet pas l’oubli ni la fin des vagues — il promet une mer navigable, avec un canal pour déposer et un cap pour avancer. C’est beaucoup ; c’est tenable. <em>Micro-instruction : écrivez dès ce soir la première ligne du journal des vagues — la vague du jour, son déclencheur, son intensité sur dix.</em>"
        ),
      },
      {
        t: "01:50 — 02:00",
        title: "Questions-réponses et clôture",
        objective:
          "À la fin de ce bloc, vos questions reçoivent des réponses franches et vous savez quoi faire dès le soir même.",
        content: P(
          "Trois questions récurrentes, en réponses franches. « Faut-il arrêter de pleurer, à un moment ? » — non : les larmes restent permises toute la vie ; ce qui change, c’est le canal — les pleurs qui déposent devant Allah et les pleurs qui accusent le décret ne sont pas le même événement. « Les rêves du défunt, qu’en faire ? » — on les accueille avec douceur, on en tire une invocation pour lui, et on n’y construit ni doctrine ni verdict ; le confort reçu est un don, pas un message à décoder. « Comment parler de lui sans rouvrir la plaie à chaque fois ? » — avec les rituels choisis : la mémoire a une date et un format, et le reste de la semaine reprend.",
          "Clôture. Vous repartez avec trois choses : vos vagues et leurs déclencheurs écrits, une munājāt du chagrin que vous savez mener seul, trois rituels de souvenir choisis et un plan daté de vingt et un jours. La mer de l’âme ne se vide pas : elle se traverse, à chaque vague, avec un cap tenu — le chagrin déposé au bon destinataire ne noie pas, il porte. Ce soir, si le cœur en a la force : la munājāt, une seule fois. Le replay reste disponible trente jours ; la pratique se refait en autonomie dès la première semaine."
        ),
      },
    ],
    bonus: [
      "Le PDF feuille de route 21 jours : le journal des vagues, la munājāt du chagrin pas à pas et les trois rituels de souvenir.",
      "L’audio guidé de la munājāt du chagrin (15-20 minutes), à refaire au moment calme de la journée.",
      "La checklist hebdomadaire avec le calendrier des dates à vagues et le tableau des rituels tenus.",
      "Le replay intégral accessible 30 jours, avec les timecodes de chaque bloc.",
    ],
    upsellFormation: "formation-1-musulman",
    upsellNote:
      "La formation F1 « Méditer le Coran — Musulman » prolonge cette traversée sur 24 épisodes guidés, avec un module entier sur les versets de la tristesse et du deuil.",
  },

  /* ————————————————— 6. Estime de soi — Protocole E (16:97) ————————————————— */
  {
    slug: "mc-estime-miroir-interieur",
    title: "Estime de soi : ce que Dieu dit de vous",
    tagline: "Deux heures pour cesser de mesurer votre valeur au regard des autres et apprendre le miroir qui ne ment pas.",
    pillar: "coeur",
    voie: "musulman",
    audience: "Adultes musulmans en quête d’apaisement",
    duration: 2,
    price: 39,
    method: "Protocole E — Le Miroir Intérieur (16:97)",
    promise:
      "Une séance de travail sur l’image de soi : les trois miroirs qui cassent — regard des autres, comparaison, performance — et le miroir que Dieu tient sur vous, verset après verset. Vous repartez avec une pratique de recadrage écrite et un journal des preuves sur vingt et un jours. Le ton est sobre : ni complaisance, ni dénigrement — un comptable honnête de votre valeur.",
    outcomes: [
      "Identifier lequel des trois miroirs cassés pilote votre dévalorisation du moment.",
      "Citer et expliquer quatre déclarations coraniques sur votre valeur : honneur, capacité, considération, vie bonne.",
      "Recadrer une auto-critique brutale en langue coranique, par écrit, en cinq minutes.",
      "Distinguer l’humilité du dénigrement de soi dans trois situations réelles de votre semaine.",
      "Tenir 21 jours le journal des preuves : une déclaration, un fait daté, une action bonne.",
    ],
    forWho:
      "Adultes musulmans dont l’image de soi dépend du feedback — likes, retours professionnels, silences d’autrui — et qui veulent une source de mesure qui ne s’écroule pas à chaque réaction extérieure. Aucun prérequis : les versets sont traduits, la pratique se fait sur vos propres phrases, notées à l’ouverture. Ce n’est pas pour vous si l’auto-dévalorisation est massive et envahit le sommeil, les relations et le travail depuis longtemps — un accompagnement psychothérapeutique s’ajoute alors au protocole, il ne s’y remplace pas —, ou si vous cherchez une séance d’auto-encouragement sans travail : ici, on écrit, on vérifie, on prouve.",
    segments: [
      {
        t: "00:00 — 00:15",
        title: "Ouverture — qui vous dit ce que vous valez ?",
        objective:
          "À la fin de ce bloc, vous savez comment la séance va travailler et votre dernière phrase de dévalorisation est notée.",
        content: P(
          "La question d’ouverture est littérale : qui vous dit ce que vous valez ? Chacun porte une estimation de soi — jamais un fait, toujours une estimation — et cette estimation dépend entièrement de la source à laquelle elle se réfère. <strong>Changez la source de mesure, et le chiffre change.</strong> La séance travaille exactement là : remplacer progressivement les miroirs qui cassent par le miroir qui tient, celui que Dieu tient sur vous, verset après verset. Le Protocole E — le Miroir Intérieur, construit sur le verset 16:97 — donne la méthode complète en deux heures : diagnostic, déclarations, recadrage écrit, plan de vingt et un jours.",
          "Pourquoi une méthode et pas un encouragement ? Parce que l’estime basse n’est pas une humeur : c’est un système de mesure qui tourne en continu et rend des verdicts à chaque événement — un silence, une réunion, une photo. On ne démonte pas un système de mesure avec des compliments : on le remplace par une source plus fiable, puis on vérifie ses données. C’est pourquoi la séance écrit, compte, prouve — le style est celui d’un comptable honnête plus que d’un orateur. <strong>Une estimation de soi n’est jamais un fait : c’est une mesure.</strong>",
          "Une cadre bancaire de trente-neuf ans que j’ai accompagnée en octobre résumait son système : chaque réunion était notée — « j’ai parlé deux fois, j’ai été relancée une fois » — et sa valeur du jour suivait. Ce que la méthode a changé : la valeur a quitté le tribunal de la salle pour un relevé écrit — chaque soir, une déclaration du miroir divin et un fait daté. Au jour douze, elle écrivit : « j’ai parlé deux fois et ma valeur n’a pas bougé ». La phrase sonne plate ; elle est le premier vrai relevé. <strong>La valeur qui ne bouge pas avec le regard est une valeur qui a changé de source.</strong>",
          "Premier geste, maintenant : <em>micro-instruction : écrivez mot pour mot la dernière phrase de dévalorisation entendue dans votre tête cette semaine — la formulation exacte, pas son résumé.</em> « Je suis nul » ne vaut pas « je n’ai pas su répondre à cette question précise ». La formulation exacte sera votre matériel de recadrage dans la pratique guidée, et sa réécriture à la fin du plan mesurera le chemin réel. Un cadre enfin : ce travail ne remplace pas un accompagnement psychothérapeutique quand l’auto-dévalorisation est massive et ancienne — il peut s’y ajouter, jamais s’y substituer."
        ),
      },
      {
        t: "00:15 — 00:40",
        title: "Les trois miroirs cassés du regard sur soi",
        objective:
          "À la fin de ce bloc, vous identifiez le miroir cassé qui pilote votre dévalorisation et vous savez pourquoi il ment.",
        content: P(
          "Trois miroirs cassés produisent la quasi-totalité des effondrements d’estime. <strong>Un — le regard des autres :</strong> un jury variable, jamais clos ; les mêmes actes reçoivent des verdicts opposés selon la salle, l’humeur, l’intérêt de chacun — bâtir sa valeur sur un tribunal aussi instable garantit l’instabilité. <strong>Deux — la comparaison :</strong> elle mesure l’intérieur d’un — vos doutes, vos nuits, vos échecs — contre l’extérieur des autres — leur vitrine, leurs réussites affichées, leurs images choisies ; la comparaison est un calcul déformé par construction, jamais un relevé honnête. <strong>Trois — la performance :</strong> la valeur indexée au rendu — celui qui ne produit plus ne vaudrait plus ; le chômage, la maladie, l’âge deviennent des condamnations d’être, alors qu’ils sont des situations.",
          "Le mécanisme commun, à retenir : ces trois miroirs rendent votre valeur dépendante de variables que vous ne contrôlez pas — l’humeur d’autrui, la vitrine d’autrui, le rendu du jour. <strong>Une valeur dépendante est une valeur prisonnière : elle monte avec les likes et s’écroule avec un silence.</strong> La neurologie de l’attention explique la force du piège : le cerveau retient la critique bien mieux que le compliment — un mécanisme d’alarme hérité, pas un verdict de vérité. Ce qui veut dire qu’un relevé de dévalorisation est biaisé par construction : il échantillonne la douleur et ignore le reste.",
          "Un jeune développeur de vingt-six ans que j’ai suivi en janvier fournissait le cas d’école du deuxième miroir : il comparait son parcours — deux échecs de projet visibles — aux portraits affichés de ses anciens camarades. Ce que la méthode a changé : le compteur a changé de colonne — au lieu de « où ils sont », il notait chaque soir « ce que j’ai fait aujourd’hui, daté ». Au jour quinze, la comparaison n’avait pas disparu ; elle avait perdu son monopole : elle se produisait dans une colonne et non plus dans tout le registre. <strong>La comparaison se dégonfle quand un relevé réel existe à côté.</strong>",
          "Exemple du premier miroir aussi, le plus banal : la publication sans réponse, ou la réunion où votre phrase n’a pas été relevée — rien d’objectif n’a changé, la source de mesure a juste affiché son vrai prix : zéro fiabilité. <em>Micro-instruction : écrivez le miroir dominant — regard, comparaison ou performance — et la dernière situation où il a tranché votre valeur sans preuve.</em> Ce diagnostic guidera tout le reste : on ne recadre pas une phrase au hasard, on la recadre dans le miroir qui l’a produite."
        ),
      },
      {
        t: "00:40 — 00:55",
        title: "Le miroir divin : quatre déclarations à l’épreuve",
        objective:
          "À la fin de ce bloc, vous connaissez quatre déclarations coraniques sur votre valeur et savez les distinguer de l’orgueil.",
        content: P(
          "Le miroir que Dieu tient ne se devine pas : il se cite. Quatre déclarations, à l’épreuve de votre semaine. <blockquote>« Nous avons honoré les fils d’Adam. » (17:70)</blockquote> L’honneur est donné au genre humain entier, avant toute performance : il n’est pas gagné, donc il ne peut pas être perdu. <blockquote>« Allah n’impose à une âme que selon sa capacité. » (2:286)</blockquote> La charge est calibrée par Celui qui connaît le mieux la capacité réelle : ce que vous portez n’est pas une preuve de faiblesse, mais une mesure plus juste que la vôtre. <blockquote>« Et Nous avons élevé pour toi ton renom. » (94:4)</blockquote> La considération est un don annoncé, pas un verdict à arracher au jury humain.",
          "Et la déclaration centrale du protocole : <blockquote>« Quiconque accomplit une action bonne, croyant homme ou femme, Nous lui ferons vivre une vie bonne. Et Nous rétribuerons selon le meilleur de ce qu’ils faisaient. » (16:97)</blockquote> La vie bonne est liée à la foi et à l’action, pas au rang social, pas au rendu spectaculaire — <strong>la rétribution se prend au meilleur acte, pas au pire : Dieu compte autrement que le miroir cassé.</strong> Et le hadith donne la même mesure du côté des regards : <blockquote>Selon le sens du hadith rapporté par Muslim : Allah ne regarde ni vos images ni vos corps, mais Il regarde vos cœurs et vos actes.</blockquote> Ni l’image ni la vitrine ne passent la porte du jugement : le cœur et l’acte, seulement.",
          "Pourquoi ces déclarations tiennent-elles quand les miroirs humains cassent ? Parce qu’elles ne dépendent d’aucune variable sociale : ni vote, ni comparaison, ni rendu. Une valeur donnée par une source omnisciente et constante ne fluctue pas avec la salle — elle peut seulement être reçue ou oubliée. Une étudiante de vingt-deux ans que j’ai suivie en janvier a écrit 17:70 en tête de son agenda : la question du dimanche soir est passée de « où est-ce que je classe » à « qu’est-ce que Dieu dit de moi ». Le travail de la séance n’est pas de « se sentir mieux » : c’est de réinstaller une source plus fiable, puis d’entraîner l’attention à la consulter en premier. Le lieu du combat n’est pas l’émotion ; c’est l’ordre des questions : <strong>que dit ma source, avant « que dit la salle ».</strong>",
          "Une distinction à tenir ferme : cette estime n’est pas l’orgueil. L’orgueil compare et se hisse ; l’estime ici ne compare pas — elle reçoit un rang donné gratuitement et le vérifie dans les faits. L’humilité, elle non plus, n’est pas le dénigrement de soi : <strong>dire de soi plus mal que réalité n’est pas humilité, c’est une autre forme d’injustice.</strong> <em>Micro-instruction : recopiez les quatre déclarations en tête de votre journal des preuves.</em>"
        ),
      },
      {
        t: "00:55 — 01:10",
        title: "Pratique guidée : méditer ce que Dieu dit de vous",
        objective:
          "À la fin de ce bloc, vous savez mener seul la méditation du miroir intérieur et produire votre premier recadrage écrit.",
        content: P(
          "Pratique guidée, quinze minutes, sur la phrase de dévalorisation notée à l’ouverture. Assis, dos droit, la feuille devant vous, stylo prêt — cette pratique écrit, elle ne rôde pas. Si la phrase paraît trop brutale pour être relue, c’est précisément le signe qu’elle a besoin d’être traitée sur le papier plutôt que portée dans la tête.",
          "Le déroulé : <strong>1.</strong> Trois minutes de respiration quatre-six, épaules relâchées — le corps posé avant la phrase traitée. <br> <strong>2.</strong> Relisez votre phrase de dévalorisation, une fois, à voix intérieure ; notez le miroir cassé qui la prononce — regard, comparaison, performance. <br> <strong>3.</strong> Lecture lente, deux fois, du verset 16:97 en traduction, au rythme de l’expiration ; laissez la condition se préciser : foi et action bonne, rien d’autre exigé. <br> <strong>4.</strong> Réécrivez la phrase de dévalorisation en réponse alignée au verset : la charge réelle d’un côté — ce qui est factuel et traitable — et le rang donné de l’autre ; la réécriture se fait sur le papier, jamais dans la tête. <br> <strong>5.</strong> Répétez le fragment « Nous lui ferons vivre une vie bonne », sept fois, au rythme de l’expiration. <br> <strong>6.</strong> Une note de deux lignes : l’intensité de la phrase avant, l’intensité après, et le fait réel — si petit soit-il — qui soutient la réécriture.",
          "Le critère de réussite est précis : une réécriture honnête contient toujours un fait daté et une déclaration coranique. Une phrase d’auto-encouragement sans preuve ni verset n’est pas un recadrage, c’est un pansement qui tombera à la prochaine douche froide. <strong>Le recadrage se vérifie : une déclaration et un fait daté.</strong>",
          "Et une exception prévue : si aucun fait ne vient — cela arrive dans les périodes réellement basses — notez-le tel quel ; le fait cherché est un fait, pas une performance, et « j’ai tenu la journée » compte. Si l’absence de faits dure au-delà de deux semaines, c’est une donnée clinique : le rendez-vous d’accompagnement s’ajoute au protocole, et ce n’est pas un recul."
        ),
      },
      {
        t: "01:10 — 01:25",
        title: "La voix critique : la reconnaître, lui répondre",
        objective:
          "À la fin de ce bloc, vous savez identifier la voix critique, nommer ses mensonges récurrents et lui répondre en deux temps.",
        content: P(
          "La voix critique a une signature : elle parle au « tu », elle généralise vite — « toujours », « jamais », « comme tout le monde » — et elle recycle trois mensonges de base. Premier mensonge : « tu es ce que tu produis » — votre valeur serait votre dernier rendu. Deuxième : « tout le monde fait mieux que toi » — calcul du comparateur, vitrine contre coulisses. Troisième : « il est trop tard » — votre historique serait un verdict définitif. Reconnaître la signature est la première défense : <strong>une voix qui généralise n’est pas un relevé de vérité, c’est un miroir cassé qui parle.</strong>",
          "Pourquoi la signature d’abord et pas le contenu ? Parce que la dispute avec la voix la renforce : chaque argument que vous lui opposez devient une scène où elle répond. La méthode court-circuite le débat : on nomme le locuteur, puis on répond par écrit, hors du flux. La réponse se fait en deux temps, toujours par écrit. Temps un : nommer la voix — « c’est le miroir de la comparaison qui parle », en une ligne. Temps deux : répondre par le couple complet — une déclaration du miroir divin, et un fait daté qui l’atteste : « Allah n’impose à une âme que selon sa capacité (2:286) — hier, j’ai tenu ce dossier avec ce que j’avais ». <strong>La déclaration sans fait est un slogan ; le fait sans déclaration est un chiffre sans sens.</strong>",
          "Une restauratrice de quarante-deux ans que j’ai suivie en mai avait une voix critique particulièrement audible : elle dictait ses verdicts à la fermeture — « une mauvaise note aujourd’hui, comme toujours ». Le relevé écrit a produit l’inverse en trois semaines : sept soirées sur dix sans mauvaise note, deux avis positifs non comptés par la voix. Le mensonge de généralisation s’est effondré sur ses propres données. Ce qui a changé pour elle n’est pas l’absence de critique — la voix continue de passer —, c’est son droit de vote : la critique a été confinée à une colonne, la décision rendue par le relevé. <strong>La voix critique perd son pouvoir quand elle perd son monopole.</strong>",
          "Ce que ce travail n’est pas : ni déni des défauts, ni auto-complaisance. Le miroir divin ne dit pas que tout est parfait chez vous ; il remet les défauts à leur place — des charges à travailler, listées, datées — et il retire à la critique son pouvoir d’identité. <em>Micro-instruction : écrivez les trois mensonges que votre voix recycle le plus, avec vos formulations exactes.</em>"
        ),
      },
      {
        t: "01:25 — 01:35",
        title: "Pause — une marche sans téléphone",
        objective:
          "À la fin de ce bloc, votre corps a pratiqué la marche d’observation et vous savez attraper les comparaisons en plein vol.",
        content: P(
          "Dix minutes de pause, conçues comme un exercice d’observation déguisé : une marche, sans téléphone, dans la pièce, le couloir ou le quartier selon la place disponible. Pas de but, pas de podcast, pas de messages — la marche est nue.",
          "Le déroulé : <strong>1.</strong> Marchez au rythme naturel, regard souple, sans ralentir ni accélérer. <br> <strong>2.</strong> Attrapez les comparaisons en plein vol : dès qu’une pensée mesure — untel, son avancement, son confort, son image — nommez-la en silence : « comparaison ». Ne la discutez pas, nommez-la et revenez au pas. <br> <strong>3.</strong> Au retour, une ligne : combien de prises, et laquelle a pesé le plus.",
          "La ligne notée vous a probablement surpris : les comparaisons courent en continu, et la marche sans distraction les expose toutes. C’est exactement le but — on ne répare pas ce qu’on ne voit pas. Cette micro-pratique se réutilise telle quelle dans le plan de vingt et un jours : trois minutes de marche-observation quand la comparaison commence, le nommage comme seul outil. Le corps apprend au calme ce que la journée chargée rejouera sans prévenir."
        ),
      },
      {
        t: "01:35 — 01:50",
        title: "Votre plan 21 jours — le journal des preuves",
        objective:
          "À la fin de ce bloc, vous repartez avec un plan de trois semaines écrit où chaque jour produit une déclaration, un fait et une action.",
        content: P(
          "Semaine un — la déclaration et le fait : chaque matin, une déclaration du miroir divin — les quatre en rotation — et, chaque soir, un fait qui l’atteste, daté et court : « j’ai aidé untel », « j’ai tenu la séance malgré la fatigue ». Une ligne par jour, pas plus : <strong>le format court est celui qui se tient.</strong>",
          "Semaine deux — le recadrage et l’action : à chaque phrase de dévalorisation notée, le recadrage écrit en deux temps — nommer le miroir, répondre par le couple déclaration plus fait. Et une action bonne réelle par jour, petite et précise, en écho direct au verset 16:97 : la vie bonne suit les actes, donc on sème des actes. Ce sont les preuves du mois prochain que vous écrivez aujourd’hui. Un cas de terrain : un retraité de soixante-trois ans que j’ai accompagné en décembre n’avait aucune « action bonne » à déclarer les premiers jours — sa grille mentale ne comptait que le productif. Au jour huit, sa ligne disait : « j’ai appris à mon petit-fils à faire ses lacets ». La valeur qui ne se produit pas se transmet ; le relevé l’a retrouvée. <strong>L’action bonne est définie par son bien, jamais par son ampleur.</strong>",
          "Semaine trois — la consolidation : le journal passe à trois lignes — déclaration, fait, action — et la règle de relance s’écrit : un jour manqué ne se rattrape pas, le lendemain reprend. Le jalon final : relire la phrase d’ouverture de la séance, relire les vingt et un jours, puis écrire trois lignes honnêtes — quel miroir a perdu du terrain, ce qui n’a rien fait, ce que vous gardez.",
          "Le critère de suite : si l’auto-dévalorisation reste massive et occupe la vie — sommeil, relations, travail — l’accompagnement psychothérapeutique s’ajoute au protocole ; l’estime profondément blessée par un passé lourd se soigne avec des moyens, pas avec de la volonté. Et une nuance de lucidité pour finir : ce plan ne fabrique pas une personne insensible au regard des autres — il fabrique une personne dont la valeur ne dépend plus du regard des autres ; la différence est immense, et elle se mesure au journal. <em>Micro-instruction : écrivez dès ce soir la première ligne du journal — la déclaration de demain matin et le fait du jour présent.</em>"
        ),
      },
      {
        t: "01:50 — 02:00",
        title: "Questions-réponses et clôture",
        objective:
          "À la fin de ce bloc, vos questions reçoivent des réponses franches et vous savez quoi faire dès demain matin.",
        content: P(
          "Trois questions récurrentes, en réponses franches. « Et si j’ai réellement des défauts, des échecs, des fautes ? » — le miroir divin ne les nie pas : il les déplace — des charges à travailler, listées et datées, jamais une identité ; l’acte se corrige, l’âme ne se condamne pas. « Est-ce que ce travail contredit la tawba et l’humilité ? » — non : reconnaître un acte fautif n’autorise pas à condamner la personne ; la tawba traite l’acte, le miroir répare l’estime, les deux protocoles se complètent sans se marcher dessus. « Et si les gens continuent à me dévaloriser ? » — leur verdict reste un miroir cassé ; vous pouvez poser des limites concrètes et laisser la valeur au seul tribunal qui ne ment pas.",
          "Clôture. Vous repartez avec trois choses : votre miroir cassé dominant identifié, un premier recadrage écrit selon la méthode — déclaration, fait — et un plan daté de vingt et un jours, journal des preuves compris. L’estime de soi ne se reconstruit pas en se répétant qu’on vaut quelque chose : elle se reconstruit en changeant de source de mesure et en rassemblant ce que la nouvelle source dit vrai. Demain matin : une déclaration. Demain soir : un fait. Le replay reste disponible trente jours ; refaites la pratique guidée sur une seconde phrase dès la première semaine."
        ),
      },
    ],
    bonus: [
      "Le PDF feuille de route 21 jours : les quatre déclarations traduites, le journal des preuves et le protocole de recadrage.",
      "L’audio guidé de la méditation du miroir intérieur (15 minutes), à refaire sur une nouvelle phrase dès la semaine une.",
      "La checklist hebdomadaire : déclarations tenues, faits datés, actions bonnes, comparaisons attrapées.",
      "Le replay intégral accessible 30 jours, avec les timecodes de chaque bloc.",
    ],
    upsellFormation: "formation-1-musulman",
    upsellNote:
      "La formation F1 « Méditer le Coran — Musulman » prolonge ce réapprentissage sur 24 épisodes guidés, pour ancrer la méditation coranique dans toute la vie spirituelle.",
  },
];
