/**
 * Seed des masterclasses — Lot G : VOIE UNIVERSELLE, volet « pratiques du quotidien » (5 masterclasses).
 * Fondation scientifique séculière (MBSR, ACT, science du sommeil, psychologie des habitudes),
 * métaphores de nature, langage laïque — aucun prérequis religieux, aucun verset, aucun dhikr.
 * Jumelles de la voie musulmane : mc-burnout-rallumer-la-flamme, mc-dhikr-du-coeur-methode,
 * mc-qiyam-batir-ses-nuits, mc-tawakkul-lacher-prise, mc-habitudes-baraka-40-jours.
 * Fichier de données uniquement : export const DATA, aucun effet de bord.
 */
import type { MCSeed } from "./seed-mc-types";

const P = (...paras: string[]) => paras.join("<br><br>");

export const DATA: MCSeed[] = [
  /* ————————————————— 1. Burn-out : récupérer son énergie (2h, universel) ————————————————— */
  {
    slug: "mc-burnout-recuperer-l-energie",
    title: "Burn-out : récupérer son énergie",
    tagline:
      "Deux heures pour comprendre où votre énergie s’échappe, récupérer en direct et repartir avec un plan de réinsertion progressive — la méthode s’ajoute au soin, jamais l’inverse.",
    pillar: "public",
    voie: "universel",
    pairSlug: "mc-burnout-rallumer-la-flamme",
    audience: "Adultes de toute culture et conviction, sans prérequis religieux",
    duration: 2,
    price: 49,
    method: "Récupération active + hygiène énergétique + réinsertion progressive",
    promise:
      "Deux heures pour comprendre où votre énergie s’échappe et repartir avec un protocole praticable : body scan de récupération, hygiène énergétique, réinsertion progressive. Vous obtenez un plan de 21 jours qui réduit avant de réinstaller, et un garde-fou assumé : la méthode accompagne le suivi médical, elle ne le remplace jamais.",
    outcomes: [
      "mesurer votre énergie sur trois jauges — corps, cœur, sens — sans arrondir vers le haut ;",
      "mener seul le body scan de récupération en vingt minutes, matin ou soir ;",
      "fermer votre fuite d’énergie la plus coûteuse avec deux leviers d’environnement installés ;",
      "appliquer la respiration 4-6 au moment où la tension monte, sans que rien ne se voie ;",
      "dérouler un plan de réinsertion progressive sur 21 jours, avec un critère de suite honnête.",
    ],
    forWho:
      "Pour adultes de toute culture et de toute conviction, sans prérequis religieux : les techniques sont séculières, expliquées, guidées pas à pas. Particulièrement utile à ceux qui continuent de tenir alors que les jauges sont au plancher. Ce n’est pas pour vous si vous traversez une crise aiguë sans accompagnement — cette masterclass ne remplace pas un suivi médical : consultez d’abord un médecin ou un psychologue, venez ensuite —, ni si vous cherchez un substitut à un traitement prescrit ou à un arrêt de travail, qui se négocient avec votre médecin, pas avec une méthode.",
    segments: [
      {
        t: "00:00 — 00:12",
        title: "Ouverture — la cuve est vide, pas le moteur",
        objective:
          "À la fin de ce bloc, vous avez nommé votre niveau réel d’énergie sur trois jauges et vous connaissez le plan de la séance.",
        content: P(
          "Bienvenue. Si vous êtes là, c’est probablement que le réveil pèse, que la liste s’allonge et que des activités qui vous plaisaient ne produisent plus rien. <strong>Ce que l’on appelle burn-out n’est pas une panne de caractère : c’est un épuisement par surchauffe prolongée.</strong> Votre moteur fonctionne, mais la cuve est vide — et personne n’a regardé la cuve, parce que vous continuiez à tenir.",
          "Une précision importante dès la première minute : cette masterclass ne remplace pas un suivi médical. Si vous traversez un épisode dépressif, si des idées noires passent ou si un arrêt de travail vous a été prescrit, le soignant d’abord, la méthode ensuite — <strong>la méthode s’ajoute au soin, elle ne s’y substitue jamais</strong>. Ce cadre n’est pas une précaution de façade : c’est la condition pour que le travail tienne.",
          "Le fil des deux heures : comprendre où passe votre énergie, pratiquer un body scan de récupération en direct, poser une hygiène énergétique concrète, puis repartir avec un plan de réinsertion progressive sur 21 jours. Première mesure, maintenant : sur une feuille, notez trois chiffres de 1 à 10 — l’énergie du corps, l’énergie du cœur (ce qui vous donne envie), l’énergie du sens (pourquoi vous le faites). Sans arrondir vers le haut. Ces trois chiffres sont votre point de départ ; vous les re-noterez à la fin.",
          "Un cas d’abord, pour rendre la méthode visible. Une cadre bancaire de 38 ans, accompagnée en janvier dernier : deux équipes sous sa responsabilité, des journées sans creux, un « très bien » automatique à chaque « comment vas-tu ? ». Ses trois jauges du premier soir étaient à 3, 2 et 2. Six semaines plus tard — jauges notées chaque soir, body scan trois fois par semaine, une fuite fermée par semaine —, elle dormait avant minuit et avait rendu deux dossiers à ses équipes. Mesure, décharge, palier : rien d’exceptionnel.",
          "Une objection honnête, avant d’avancer : deux heures ne guérissent pas un épuisement — ce n’est pas le projet. Ces deux heures posent le premier étage : mesurer au lieu d’endurer, décharger au lieu de tenir, réduire avant de réinstaller. <strong>Micro-instruction : écrivez votre phrase de départ</strong> — « ce soir, mes jauges valent …, …, …, et ma fuite principale est … ». La suite se joue en dix minutes par jour, trois semaines durant.",
          "Un dernier mot d’accueil : cette séance est séculière de bout en bout. Si vous avez une tradition spirituelle, elle pourra nourrir votre pratique — sinon la méthode tient entièrement par elle-même."
        ),
      },
      {
        t: "00:12 — 00:32",
        title: "Anatomie de l’épuisement : trois fuites d’énergie",
        objective:
          "À la fin de ce bloc, vous identifiez vos trois fuites d’énergie dominantes et celle qui coûte le plus cher cette semaine.",
        content: P(
          "L’énergie ne disparaît pas au hasard : elle fuit par des canaux bien identifiables. Trois fuites reviennent dans presque tous les épuisements. La première est corporelle : une tension qui n’est jamais déchargée. Le corps se prépare à courir — épaules fermées, mâchoire serrée, souffle court — puis reste branché sur l’alerte à son bureau. <strong>L’alerte non consommée devient fatigue.</strong>",
          "La deuxième fuite est attentionnelle : l’hyperconnexion. Chaque notification arrache l’attention et la rend incomplète ; ce sont des centaines de micro-redémarrages par jour. Vous croyez vous reposer en faisant défiler un écran ; en réalité, vous demandez à un système fatigué de traiter encore du flux. <strong>Le repos du cerveau n’est pas l’ajout d’informations douces, c’est la réduction d’informations, tout court.</strong>",
          "La troisième fuite est celle du sens : vous donnez beaucoup à des activités qui ne nourrissent plus rien. L’épuisement des personnes engagées est souvent celui-là — tout faire, y compris ce que d’autres pourraient faire, y compris ce que personne n’a demandé. Le sens ne se vide pas d’un coup ; il se vidange goutte à goutte, chaque fois que l’on dit oui sans avoir regardé la cuve.",
          "L’hygiène énergétique commence par ce diagnostic : trois fuites, trois colonnes sur votre feuille. Sous chaque colonne, écrivez vos deux exemples réels de la semaine — pas des catégories abstraites : la réunion, le groupe, la tâche, la disponibilité permanente. Puis entourez celui qui coûte le plus cher. C’est votre cible de la semaine ; vous n’essayerez pas de tout fermer d’un coup, vous fermerez d’abord la fuite principale — le reste suit plus facilement qu’on ne le croit.",
          "Ces trois fuites ne pèsent jamais à égalité : l’une domine. Un chef de service hospitalier de 46 ans, accompagné à l’automne dernier, croyait manquer de temps ; son diagnostic disait autre chose — une tension jamais déchargée depuis des mois, un téléphone à deux mètres de l’oreiller. Sa fuite principale n’était ni le calendrier ni la charge : c’était l’alerte restée branchée. Body scan chaque soir, téléphone déplacé dans le couloir : son sommeil a bougé en dix jours, avant tout changement d’agenda.",
          "Nuance : la fuite dominante n’est pas toujours celle que vous suspectez. Beaucoup cherchent du côté de l’agenda quand le vrai canal est le corps ou l’attention — d’où l’intérêt d’écrire avant de décider. <strong>Micro-instruction : écrivez six exemples réels</strong>, deux sous chaque fuite, datés de cette semaine ; puis entourez la fuite la plus coûteuse. Ce diagnostic écrit, en cinq minutes, pilote tout le reste de la séance."
        ),
      },
      {
        t: "00:32 — 00:52",
        title: "Pratique guidée : le body scan de récupération",
        objective:
          "À la fin de ce bloc, vous savez mener seul un body scan de vingt minutes conçu pour décharger la tension, pas pour performer.",
        content: P(
          "Vous pratiquez maintenant, vingt minutes, guidés pas à pas. Installez-vous allongé si possible, sinon assis bien soutenu ; téléphone en mode avion, hors de portée ; une couverture si le corps refroidit quand il se relâche. Les yeux peuvent se fermer. Il n’y a rien à réussir : le seul objectif est de passer chaque région du corps en revue, <strong>en la laissant se relâcher si elle veut — jamais en la forçant.</strong>",
          "Le déroulé : <strong>1.</strong> Deux minutes de respiration lente — inspirez sur quatre temps, expirez sur six ; l’expiration longue est le frein naturel du système d’alerte. <br> <strong>2.</strong> Pieds et jambes : contact avec le sol, poids, picotements ; nommez ce qui est là, sans corriger. <br> <strong>3.</strong> Bassin, dos, épaules : cherchez les zones qui portent la journée et laissez-les descendre d’un cran à chaque expiration — un cran, pas dix. <br> <strong>4.</strong> Mains, bras, cou, mâchoire, front : les fuites silencieuses de la tension ; desserrez une à une. <br> <strong>5.</strong> Trois minutes de corps entier qui respire, comme une seule vague. <br> <strong>6.</strong> Sortie : trois respirations plus vives, ouvrez les yeux, re-notez vos trois jauges.",
          "Juste après, trois lignes d’écriture : intensité de tension avant sur dix, après sur dix, la région qui a le plus lâché. Ce n’est pas un examen : un body scan raté, c’est simplement un body scan où l’esprit est parti dix-sept fois et revenu dix-sept fois — ce qui, en pratique, ressemble à tous les body scans du monde. Vous réutiliserez cet exercice seul, matin ou soir : c’est votre outil de réinitialisation quotidienne, celui qui décharge l’alerte avant qu’elle ne s’installe.",
          "Une nuance : le body scan n’est pas de la relaxation sur commande. Certains jours le corps lâche, d’autres il reste braqué — les deux comptent comme séances ; ce qui s’entraîne, c’est le regard posé sur ce qui est. <strong>Micro-instruction : écrivez vos trois lignes de mesure</strong> — tension avant, tension après, région qui a le plus lâché."
        ),
      },
      {
        t: "00:52 — 01:02",
        title: "Pause — dix minutes de vrai repos",
        objective:
          "À la fin de ce bloc, vous avez connu un vrai arrêt court et vous savez le reproduire un jour de charge pleine.",
        content: P(
          "Levez-vous. Dix minutes de vrai repos, sans écran : marcher, ouvrir une fenêtre, boire de l’eau lentement, regarder au loin. Pas d’actualité, pas de messages — l’écran relancerait exactement la fuite attentionnelle que nous venons de décharger. Cette micro-pause est une démonstration : un arrêt court et volontaire est sûr, et votre système l’accepte mieux que la madeleine de fin de soirée. Reprenez place à votre rythme."
        ),
      },
      {
        t: "01:02 — 01:22",
        title: "Hygiène énergétique : le design d’environnement",
        objective:
          "À la fin de ce bloc, vous avez choisi deux leviers d’hygiène énergétique concrets et conçu votre environnement pour qu’ils deviennent faciles.",
        content: P(
          "L’hygiène énergétique ne repose pas sur la volonté : elle repose sur le design d’environnement. <strong>Ce qui est visible se fait, ce qui est rangé s’oublie</strong> — votre comportement suit vos meubles plus souvent que vos résolutions. Le principe est simple : <strong>rendre la récupération plus facile que la fuite, un meuble à la fois</strong>.",
          "Douze leviers, du plus facile au plus exigeant : un verre d’eau posé en vue chaque matin ; le téléphone qui charge hors de la chambre ; les chaussures de marche près de la porte ; une fenêtre ouverte cinq minutes au réveil ; les notifications coupées sur tout ce qui n’est pas humain ; un créneau de marche inscrit dans l’agenda comme une réunion ; la lumière forte du matin et la lumière basse du soir ; le lit réservé au sommeil ; un dossier « plus tard » où vont les demandes non prioritaires ; un objet de décompression sur le bureau — balle, ressort, caillou ; la liste du lendemain écrite avant de fermer l’ordinateur ; un jour par semaine sans aucune demande entrante, si votre activité le permet.",
          "Ajoutez le levier d’urgence : la respiration 4-6. Quand la tension monte — réunion, message, seuil de la maison —, quatre temps à l’inspiration, six à l’expiration, cinq cycles. Elle se pratique debout, en silence, sans que personne ne voie rien. Au moment de choisir : prenez deux leviers seulement, un pour le matin, un pour le soir, et aménagez l’environnement correspondant maintenant, pendant que nous sommes ensemble — le meuble, la prise, le dossier. Une habitude sans décor ne dure pas.",
          "Le décor fonctionne parce qu’il ne demande aucune volonté. Une infirmière de réanimation, 35 ans, suivie en mars dernier, perdait chaque matin la même bataille : le téléphone sur l’oreiller, consulté avant le premier pas. Nous n’avons rien changé à sa discipline — nous avons déplacé une prise. Le téléphone charge désormais dans la cuisine ; l’oreiller redevient un oreiller. Quinze nuits plus tard, elle relisait au lit au lieu de faire défiler un flux : un meuble déplacé avait fermé la fuite.",
          "<strong>Micro-instruction : écrivez vos deux leviers choisis</strong> — un pour le matin, un pour le soir — et la décision d’environnement qui les rend faciles : la prise déplacée, le verre posé, le créneau bloqué. Un levier sans décor est un souhait ; un levier avec décor est une mécanique. Testez la paire sept jours avant de juger.",
          "<blockquote>« L’énergie suit le décor, pas les résolutions. »</blockquote>"
        ),
      },
      {
        t: "01:22 — 01:42",
        title: "Réinsertion progressive : la règle des petits pas",
        objective:
          "À la fin de ce bloc, vous savez réintégrer activité et engagements par paliers, sans rejouer la surchauffe dès la première semaine.",
        content: P(
          "Récupérer n’est pas rester au repos jusqu’à ce que tout revienne d’un coup : c’est réintégrer par paliers. La règle des petits pas tient en une phrase — reprenez moins que ce que vous pourriez faire, et tenez le palier plusieurs jours avant de monter. <strong>La confiance d’un corps épuisé se reconstruit par des promesses tenues, pas par des sprints héroïques.</strong>",
          "Concrètement : choisissez une seule activité de reprise — la marche, un dossier, une sortie — et fixez sa plus petite unité honorable : dix minutes, une page, trente minutes de présence. Sous le seuil, toujours : quand l’envie de dépasser arrive — et elle viendra —, coupez quand même. <strong>Le dépassement est la signature du problème que nous traitons ; le respect du seuil en est déjà le traitement.</strong>",
          "Le même mécanisme sert à fermer les fuites : la boucle d’habitude — signal, routine, récompense — fonctionne aussi en sortie. Un signal qui revient chaque jour (le déjeuner, la sonnerie de fin de journée) devient le moment d’une routine de décharge : trois minutes de respiration 4-6, puis la liste du lendemain. La récompense est réelle : une frontière perçue par le corps, pas seulement décidée par la tête. Et pour chaque demande nouvelle qui arrive pendant les trois semaines à venir, une question unique : <em>est-ce que je la porte, ou est-ce qu’elle me porte ?</em> Répondre « je reviens vers vous dans dix jours » n’est pas un refus, c’est un palier.",
          "Le palier se montre mieux qu’il ne se démontre. Un consultant indépendant de 41 ans, en reprise après un arrêt de travail, au printemps dernier : sa plus petite unité honorable fut trente minutes de dossier par matin, chrono en main, coupées à la sonnerie — même les jours où tout roulait. La troisième semaine, il tenta de doubler ; nous avons remis le chrono. Six semaines plus tard, il tenait des demi-journées complètes sans payer la soirée : le seuil n’a pas ralenti sa reprise, c’est lui qui l’a rendue possible.",
          "Objection fréquente : couper quand ça va bien ferait perdre le rythme. C’est l’inverse — le jour où tout roule est précisément celui où le palier protège la suite, parce que le dépassement du jour se paie la semaine suivante. <strong>Micro-instruction : écrivez votre plus petite unité honorable</strong> — dix minutes, une page, trente minutes — et l’heure exacte de la coupe, avant de commencer.",
          "<blockquote>« Reprendre moins que possible, et tenir le palier. »</blockquote>"
        ),
      },
      {
        t: "01:42 — 01:52",
        title: "Votre plan de 21 jours de récupération",
        objective:
          "À la fin de ce bloc, vous repartez avec un plan de 21 jours écrit, daté, mesuré, et un critère de continuation honnête.",
        content: P(
          "Trois semaines, trois paliers. Semaine un — mesurer et décharger : les trois jauges chaque soir, le body scan trois fois dans la semaine, deux leviers d’environnement installés et non négociables. Rien d’autre. <strong>La tentation de tout changer d’un coup est le premier symptôme de rechute</strong> : résistez-y par le programme, pas par la discipline.",
          "Semaine deux — fermer la fuite principale : la cible entourée en début de séance reçoit une action par jour, même minuscule — un message envoyé, une tâche déléguée, un dossier créé. La respiration 4-6 s’installe à chaque montée notable : notez avant et après sur dix. Semaine trois — réinsérer : la plus petite unité honorable de votre activité de reprise, quatre jours sur sept, jamais deux paliers à la fois.",
          "Règles de survie : un jour manqué ne se rattrape pas — le lendemain reprend sans dette ; les jauges du soir comptent des faits, pas des humeurs. Et le critère de continuation est posé dès maintenant : si, après trois semaines, les trois jauges restent au plancher ou descendent, ajoutez un avis médical au plan. La méthode s’ajoute au soin — elle ne le remplace pas. Écrivez vos trois dates : fin de semaine un, deux, trois. <strong>Un plan non daté est un souhait.</strong>",
          "Une responsable RH de 44 ans a déroulé ce plan exact à l’hiver dernier : semaine un, les jauges et le body scan seulement — « c’est trop peu », disait-elle ; semaine deux, sa fuite principale fermée en micro-actions ; semaine trois, la reprise à dix minutes. À vingt et un jours, ses jauges étaient passées de 2 et 3 à 6 et 7, sans un seul jour héroïque. Le palier lent fut le raccourci.",
          "Nuance : ce plan n’est pas un contrat de performance, c’est un filet. Si une semaine déraille, on reprend au palier tenu, sans dette et sans rattrapage — le rattrapage fabrique exactement la surchauffe que nous démontons. <strong>Micro-instruction : posez le critère honnête dès ce soir</strong> — si les trois jauges restent au plancher après vingt et un jours, ajoutez un avis médical au plan ; la méthode accompagne le soin, elle ne le remplace jamais.",
          "<blockquote>« La récupération ne se mérite pas : elle se planifie. »</blockquote>"
        ),
      },
      {
        t: "01:52 — 02:00",
        title: "Questions-réponses et clôture",
        objective:
          "À la fin de ce bloc, vous avez des réponses actionnables à vos questions les plus urgentes et votre premier pas de demain est écrit.",
        content: P(
          "Trois questions reviennent à chaque séance. « Je n’ai pas le temps de récupérer » — c’est exactement la phrase que produit un système épuisé ; commencez par deux minutes de respiration 4-6 par jour, pas par la retraite d’une semaine : le premier pas se mesure en minutes. « Et si je rechute ? » — la rechute fait partie de la courbe, pas hors d’elle : reprenez au dernier palier tenu, sans dette, sans procès. « Puis-je pratiquer si je n’ai jamais rien médité de ma vie ? » — oui : le body scan ne demande aucune expérience, il se guide, il se répète, il s’apprend comme la marche.",
          "Clôture. Vous repartez avec quatre choses : trois jauges notées deux fois, un body scan que vous savez mener seul, deux leviers d’environnement installés, un plan de 21 jours daté. La récupération n’est pas un état que l’on atteint une fois pour toutes : c’est une compétence qui se re-entraîne à chaque période de charge. Demain, un seul geste : vos trois jauges du soir et une expiration longue au moment où tout déborde. Le replay reste disponible trente jours — refaites le body scan en autonomie dès cette semaine."
        ),
      },
    ],
    bonus: [
      "La grille des trois jauges (corps, cœur, sens) à re-noter chaque semaine.",
      "L’audio du body scan de récupération, vingt minutes, pour pratiquer en autonomie.",
      "La fiche hygiène énergétique : douze leviers classés du plus facile au plus exigeant.",
      "Le plan de réinsertion progressive imprimable : paliers, seuils, cases à cocher.",
    ],
    upsellFormation: "formation-3-tout-public",
    upsellNote:
      "Pour prolonger, la formation F3 Tout public déroule ce même travail sur 24 épisodes — attention, émotions, énergie, sommeil — ouverte à tous, sans exigence de conviction. Elle reprend les mêmes outils dans le même ton séculier et les installe durablement, domaine par domaine. C’est la suite naturelle pour transformer ces deux heures en système de récupération permanent.",
  },

  /* ————————————————— 2. Méditation : construire une pratique durable (3h, universel) ————————————————— */
  {
    slug: "mc-meditation-construire-sa-pratique",
    title: "Méditation : construire une pratique durable",
    tagline:
      "Trois heures pour apprendre à méditer sans dogme ni magie : body scan, respiration 4-6, bienveillance séculière — et un plan de 21 jours qui tient au-delà de la motivation.",
    pillar: "public",
    voie: "universel",
    pairSlug: "mc-dhikr-du-coeur-methode",
    audience: "Adultes de toute culture et conviction, sans prérequis religieux",
    duration: 3,
    price: 59,
    method: "Pleine conscience séculière (MBSR) : respiration, body scan, bienveillance",
    promise:
      "Trois heures pour apprendre à méditer sans dogme ni jargon : body scan, respiration 4-6, bienveillance séculière — trois pratiques que vous savez mener seul. Vous repartez avec un plan de 21 jours dimensionné sur votre journée réelle. La séance est séculière de bout en bout : aucun prérequis, aucune croyance demandée.",
    outcomes: [
      "mener seul un body scan complet de vingt-cinq minutes, avec ou sans audio ;",
      "pratiquer la respiration 4-6 pour descendre une montée de tension en cinq cycles ;",
      "conduire une méditation de bienveillance séculière avec vos trois phrases personnelles ;",
      "traiter les cinq blocages classiques — bruit, somnolence, impatience, inconfort, doute ;",
      "installer votre plan de 21 jours : dose de plancher, lieu fixe, déclencheur daté.",
    ],
    forWho:
      "Pour adultes de toute culture et de toute conviction, sans prérequis religieux : aucune expérience de méditation n’est demandée, chaque geste est guidé et expliqué. Convient aussi à ceux qui ont abandonné des applications après deux semaines et veulent comprendre pourquoi. Ce n’est pas pour vous si vous cherchez une thérapie pour une souffrance psychique installée — ces pratiques s’ajoutent aux soins, elles ne s’y substituent pas —, ni si vous attendez un cadre confessionnel : la séance est séculière de bout en bout.",
    segments: [
      {
        t: "00:00 — 00:15",
        title: "Ouverture — méditer n’est pas vider sa tête",
        objective:
          "À la fin de ce bloc, vous connaissez les trois pratiques de la séance et la règle qui les rend praticables dès ce soir.",
        content: P(
          "Commençons par démonter le mythe le plus coûteux : méditer ne consiste pas à vider sa tête. Demandez à un esprit de ne plus penser, il pense plus fort — ce n’est ni votre faute ni un échec, c’est le fonctionnement normal d’un organe fait pour produire des pensées. La pleine conscience séculière, issue des programmes dits MBSR, ne combat pas ce flux : elle vous apprend à le remarquer, puis à revenir. <strong>Le retour est l’exercice ; le calme n’est que son effet secondaire</strong>, parfois immédiat, souvent différé.",
          "Le fil des trois heures : un body scan complet en pratique guidée, une séance de respiration 4-6, une méditation de bienveillance séculière à personnaliser, puis la construction de votre pratique — dose, lieu, déclencheur — et un plan de 21 jours. Deux pauses rythment la séance ; elles font partie de la méthode : l’attention s’entraîne mieux dans un corps qui a bougé.",
          "Pour rendre cela concret : une ingénieure de 33 ans, venue en mai dernier après trois applications abandonnées. Deux minutes par jour, cinq heures du soir, chaise de cuisine — rien de spectaculaire. Au bout d’un mois, elle ne méditait pas « mieux » : elle revenait plus vite. À trois mois, elle interceptait la montée des tensions au bureau avant qu’elles ne débordent. C’est le seul résultat que cette séance garantit — la mécanique du retour — et c’est celui qui change les journées.",
          "Objection classique d’entrée : « je n’ai jamais rien médité ». C’est le meilleur profil de départ — aucune méthode à désapprendre. Ce que la séance demande : une dose honnête de dix minutes par jour et l’acceptation d’un esprit qui part. <strong>Micro-instruction : écrivez votre dose de plancher</strong> et l’heure du premier essai, ce soir. La séance se charge du reste.",
          "<blockquote>« Demandez le silence, vous aurez des pensées ; demandez le retour, vous aurez une pratique. »</blockquote>",
          "Une règle unique pour toute la séance : rien n’est exigé de votre ressenti. <strong>Ne pas « sentir quelque chose » fait partie de l’entraînement, pas son échec.</strong> Et une phrase d’accueil, dite une fois pour toutes. Si vous avez une tradition spirituelle, elle pourra nourrir votre pratique — sinon la méthode tient entièrement par elle-même."
        ),
      },
      {
        t: "00:15 — 00:40",
        title: "Pratique guidée 1 : le body scan complet",
        objective:
          "À la fin de ce bloc, vous avez vécu un body scan complet de vingt-cinq minutes et vous savez le rejouer sans audio.",
        content: P(
          "Première grande pratique, vingt-cinq minutes. Installez-vous allongé, ou assis avec le dos soutenu ; les yeux se ferment ; le téléphone est en mode avion, hors de la pièce si possible. Le body scan est l’exercice fondateur : passer chaque région du corps en revue, avec une attention curieuse et sans intention de changer quoi que ce soit. Ce que vous allez remarquer — picotements, chaleur, lourdeur, rien — est la bonne réponse ; il n’y a pas d’autre réponse attendue.",
          "Le déroulé : <strong>1.</strong> Trois minutes d’arrivée — respiration libre, puis cinq cycles où l’expiration s’allonge naturellement. <strong>2.</strong> Jambe gauche, du pied à la hanche : contact, poids, température ; puis la même chose à droite. <strong>3.</strong> Bassin et dos : zones de contact avec le support, creux et appuis. <strong>4.</strong> Ventre : il se soulève à l’inspiration — laissez-le faire, regardez-le faire. <strong>5.</strong> Poitrine et haut du dos : le rythme du souffle, sans le commander. <strong>6.</strong> Mains, bras, épaules, cou, mâchoire, visage : les régions qui stockent la journée ; aucune à forcer, chacune à visiter. <strong>7.</strong> Cinq minutes de corps entier — une seule vague qui respire. <strong>8.</strong> Sortie : trois respirations plus vives, bouger les doigts, ouvrir les yeux.",
          "Notez ensuite trois lignes : la région la plus « bruyante », la région la plus silencieuse, l’état de sortie en un mot. Vous disposez maintenant du premier pilier de votre pratique. Refaites-le seul dès ce soir, même en cinq minutes — la version courte est le même exercice, pas une version affaiblie : <strong>c’est la répétition qui instruit, pas la durée</strong>."
        ),
      },
      {
        t: "00:40 — 00:50",
        title: "Pause — dix minutes pour laisser déposer",
        objective:
          "À la fin de ce bloc, vous avez laissé la pratique se déposer dans un corps qui a bougé — et vous savez pourquoi la pause fait partie du protocole.",
        content: P(
          "Levez-vous. Dix minutes sans écran : marcher, ouvrir une fenêtre, boire un verre d’eau, regarder au loin. Après un body scan, l’œil a besoin d’un point lointain et le corps de circulation — la pratique se dépose pendant que vous bougez, pas pendant que vous faites défiler un flux. Ce n’est pas un temps mort : la transition fait partie de l’entraînement. Reprenez place à votre rythme, sans courir."
        ),
      },
      {
        t: "00:50 — 01:10",
        title: "L’esprit vagabonde : l’ancre et le retour",
        objective:
          "À la fin de ce bloc, vous expliquez pourquoi l’esprit vagabonde et vous maîtrisez le geste de retour, cœur de toute pratique d’attention.",
        content: P(
          "Pendant le body scan, votre esprit est parti — souvent, longtemps. Voici la bonne nouvelle : c’est exactement le sujet de la séance. Les travaux sur l’attention décrivent un mode par défaut du cerveau : quand rien ne le capte, il vagabonde — passé, futur, scénarios. Ce mode n’est pas un défaut de fabrication : il sert à planifier et à apprendre. <strong>Le problème n’est pas le vagabondage, c’est l’absence de retour.</strong>",
          "D’où la structure de tout exercice d’attention : une ancre — la respiration, le corps, un son — et le retour. L’esprit part ; vous remarquez qu’il est parti ; vous ramenez l’attention à l’ancre, sans récit ni reproche. Chaque retour est une répétition d’entraînement. Un entraînement où l’esprit resterait posé dix minutes d’affilée n’apprendrait rien : <strong>dix partants et dix retours valent mieux qu’un parfait immobilisme.</strong>",
          "L’ancre la plus disponible est le souffle, et elle se règle : la respiration 4-6 — quatre temps à l’inspiration, six à l’expiration. L’expiration longue agit comme un frein naturel sur le système d’alerte : le rythme cardiaque décélère, les épaules descendent. Ce n’est pas une croyance, c’est une mécanique : vérifiez-la sur vous, maintenant — cinq cycles, et notez ce qui a changé d’un cran.",
          "Un cas, pour désamorcer le verdict sévère. Un développeur de 29 ans, séance de dix minutes l’hiver dernier : « ça ne fait rien du tout », disait-il — son compteur affichait quarante retours. Six semaines plus tard, il interceptait la rumination au bureau au lieu de la suivre, et la séance produisait enfin un plateau de calme. Le muscle avait grandi pendant les quarante retours, invisible, exactement comme prévu.",
          "<strong>Micro-travail :</strong> pour le reste de la séance, chaque fois que vous remarquez que l’esprit est parti, notez mentalement « retour » — c’est tout. Vous compterez à la fin ; le chiffre est une mesure d’entraînement, pas une note.",
          "Nuance honnête : le mode par défaut ne disparaît pas avec l’entraînement — il devient familier. Vous ne gagnez pas un esprit immobile ; vous gagnez un retour plus court : d’une digression de dix minutes à une digression de dix secondes. C’est cette vitesse-là qui se transfère hors du coussin, dans les réunions comme dans les insomnies.",
          "<blockquote>« L’exercice n’est pas de ne pas partir : c’est de revenir. »</blockquote>"
        ),
      },
      {
        t: "01:10 — 01:30",
        title: "Pratique guidée 2 : la respiration 4-6",
        objective:
          "À la fin de ce bloc, vous pratiquez la respiration 4-6 en autonomie et vous savez l’utiliser en situation réelle, hors du coussin.",
        content: P(
          "Deuxième grande pratique, vingt minutes, assis cette fois : dos droit sans raideur, pieds au sol, mains sur les cuisses, yeux mi-clos ou fermés. La respiration 4-6 se pratique sans force — si six temps d’expiration raccourcissent votre souffle, prenez trois et cinq ; le rythme compte plus que la longueur.",
          "Le déroulé : <strong>1.</strong> Deux minutes d’installation — percevoir le souffle tel qu’il est, sans le toucher. <strong>2.</strong> Cinq minutes de respiration 4-6, en comptant silencieusement : quatre à l’inspire, six à l’expire ; si le compte s’égare, reprenez au chiffre un, sans commentaire. <strong>3.</strong> Cinq minutes d’attention posée sur l’air qui touche les narines — plus fine, plus difficile, plus intéressante. <strong>4.</strong> Cinq minutes où l’ancre s’élargit au corps entier qui respire. <strong>5.</strong> Sortie : trois cycles libres, notez l’état en un mot.",
          "L’essentiel arrive après la séance : le transfert hors du coussin. Choisissez dès maintenant deux contextes réels où la respiration 4-6 précédera une chose que vous faites déjà — avant d’ouvrir votre messagerie, à l’arrêt de la porte avant de rentrer, au début d’une réunion. C’est le principe de l’ancrage contextuel : on ne compte pas sur la motivation, on compte sur le contexte. Deux cycles suffisent dans la vraie vie ; la séance longue construit la force, l’usage court la dépense utilement.",
          "Une nuance d’honnêteté : la 4-6 n’est pas une technique d’apaisement magique, c’est un réglage — certains jours elle descend la tension d’un cran, d’autres à peine. Ce qui compte est la répétition en contexte réel, pas la sensation du moment. <strong>Micro-instruction : notez vos deux contextes de transfert</strong> et le nombre de cycles que vous y ferez — deux suffisent — puis appliquez dès ce soir, avant la première messagerie."
        ),
      },
      {
        t: "01:30 — 01:40",
        title: "Pause — dix minutes sans écran",
        objective:
          "À la fin de ce bloc, vous avez offert à votre attention une coupure vraie, réutilisable telle quelle un jour chargé.",
        content: P(
          "Deuxième pause, dix minutes, même protocole : debout, marcher, boire, regarder au loin, aucune notification. Si vous devez traiter quelque chose d’urgent, faites-le debout, puis revenez — la pause tolère la vie, elle n’exige pas la perfection. Remarquez une chose en revenant : votre niveau d’envie de la suite. C’est souvent ici que les participants se surprennent à vouloir méditer encore — effet secondaire honorable."
        ),
      },
      {
        t: "01:40 — 02:05",
        title: "La bienveillance séculière : se traiter en allié",
        objective:
          "À la fin de ce bloc, vous connaissez la structure de la méditation de bienveillance séculière et vous avez choisi vos trois phrases.",
        content: P(
          "Troisième pilier de la méthode : la méditation de bienveillance, dans sa version entièrement séculière. Le principe tient en une phrase : <strong>on ne s’apaise pas en se sermonnant, on s’apaise en changeant de ton intérieur</strong>. L’expérience converge — la voix qui rabaisse n’améliore rien ; elle apprend au système que le refuge n’existe pas ici. La bienveillance séculière construit ce refuge sans aucune croyance : c’est un entraînement de la voix, pas une conviction à acquérir.",
          "La structure est simple et se personnalise. Vous choisissez trois phrases courtes, à la première personne : par exemple « que je sois en sécurité », « que je sois traité avec justesse », « que je traverse cette période avec le moins de dureté possible ». Aucune phrase n’est imposée : les vôtres doivent sonner vrai dans votre bouche, pas dans celle d’un livre. On les adresse d’abord à soi ; plus tard, à un proche, puis à une personne neutre — jamais en commençant par la personne difficile : c’est la progression qui protège.",
          "Une aide-soignante de 42 ans, suivie à l’automne dernier, choisit une seule phrase : « que je me traite comme je traite les autres ». Six semaines de répétitions courtes, deux minutes le matin. Son constat : l’auto-critique du soir durait trois minutes au lieu d’une heure, et elle reprenait les gardes sans la corde serrée de la veille. Les circonstances n’avaient pas changé ; le ton intérieur, lui, avait baissé d’un cran.",
          "<strong>Mini-pratique guidée, cinq minutes :</strong> assis, respiration libre ; adressez vos trois phrases, lentement, à trois reprises, en laissant un silence entre chacune ; si rien ne se passe, c’est réussi — <strong>la répétition installe, le résultat suit</strong>. Ce n’est pas de la pensée magique : aucune phrase ne change l’extérieur ; elle change le ton avec lequel vous vous traversez. Beaucoup constatent, au bout de quelques semaines, que l’auto-critique perd sa vitesse — c’est tout l’objectif.",
          "Objection légitime : « se dire des phrases, c’est du conditionnement ». C’est exactement l’hypothèse — et elle se teste : adressez vos phrases pendant trois semaines et observez la vitesse de l’auto-critique, rien d’autre. <strong>Micro-instruction : écrivez vos trois phrases</strong>, à la première personne, dans votre vocabulaire à vous, et notez-les au dos de votre feuille de mesures ; elles serviront dans le plan de 21 jours.",
          "<blockquote>« La voix qui rabaisse n’améliore rien ; la voix qui accompagne fait tenir. »</blockquote>"
        ),
      },
      {
        t: "02:05 — 02:25",
        title: "Construire sa pratique : dose, lieu, déclencheur",
        objective:
          "À la fin de ce bloc, vous avez dimensionné votre pratique : durée réaliste, lieu fixe, déclencheur contextuel, rattachés à votre journée réelle.",
        content: P(
          "Une pratique durable ne dépend pas de l’inspiration : elle dépend d’une dose honnête, d’un lieu fixe et d’un déclencheur. <strong>La dose honnête est celle que vous tiendrez un mauvais jour</strong> — cinq minutes tenues pendant six mois construisent plus que vingt minutes tenues deux semaines. <strong>Choisissez votre dose de plancher, jamais votre dose de rêve.</strong>",
          "Le lieu : une chaise, toujours la même si possible — pas le lit, où l’attention confond entraînement et endormissement. Le déclencheur : un événement existant de votre journée qui deviendra le signal de séance — le café du matin, la fermeture de l’ordinateur, le coucher des enfants. C’est l’ancrage contextuel : l’habitude se greffe sur un poteau déjà planté, jamais dans le vide du « quand j’aurai le temps ». Et si vous voulez verrouiller, empilez : juste après votre dose de méditation, une action agréable déjà installée — le premier café, quelques lignes de journal — pour que la boucle d’habitude ait sa récompense. Le mécanisme est économique : chaque décision prise le matin coûte de l’attention que la journée réclamera ailleurs ; une pratique qui ne se décide plus — lieu fixe, heure donnée, dose écrite — rend cette attention disponible au lieu de la dépenser.",
          "Un chef de cuisine de 45 ans, lever à 5 h 30, a posé sa pratique en une phrase : après le premier café, je m’assois à la chaise de l’office pour cinq minutes. Ni coussin, ni silence parfait : la cuisine avant le service. Au jour 40, la séance tournait sans décision — le décor portait la pratique à sa place. La phrase, la chaise, le café : trois décisions une fois, zéro décision chaque matin.",
          "<blockquote>« Une intention formulée se teste ; une intention vague s’évapore. »</blockquote>",
          "Écrivez maintenant la phrase complète de votre pratique : <em>après [déclencheur], je m’assois à [lieu] pour [dose]</em>. Datez le premier jour. Une intention non formulée s’évapore ; une phrase datée se teste. Objection honnête : « je n’ai pas de lieu calme » — une chaise de cuisine suffit ; le lieu cherche la régularité, pas le silence parfait. Et prévoyez la variation du jour difficile : trois respirations 4-6 au réveil valent mieux que zéro — la pratique courte n’annule pas la série, elle la préserve."
        ),
      },
      {
        t: "02:25 — 02:45",
        title: "Obstacles : les cinq blocages classiques",
        objective:
          "À la fin de ce bloc, vous savez traiter les cinq blocages qui arrêtent la plupart des pratiques dans leurs trois premières semaines.",
        content: P(
          "Cinq blocages arrêtent presque toutes les pratiques naissantes. Le premier : « je n’y arrive pas, ma tête n’arrête pas » — c’est le fonctionnement normal de l’esprit ; <strong>votre réussite se mesure aux retours, pas au silence</strong>. Le deuxième : la somnolence — pratiquez assis, plus tôt dans la journée, les yeux mi-clos ; l’endormissement répété signale souvent une dette de sommeil à traiter pour elle-même.",
          "Le troisième : l’impatience des résultats — l’entraînement de l’attention ressemble à celui du muscle : invisible pendant des semaines, puis évident quand vous remarquez que la montée de stress redescend plus vite. Le quatrième : le dos, les jambes, l’inconfort — ajustez la posture sans culpabiliser ; bouger n’est pas échouer, rester figé dans la douleur n’est pas de la rigueur. Le cinquième : le doute — « est-ce que cela sert à quelque chose ? » ; tenez le cap des 21 jours avant de statuer, car <strong>une pratique jugée à la semaine trois est toujours jugée trop tôt</strong>.",
          "Un cas de dépannage réel. Une mère de trois enfants, 36 ans, suivie au printemps dernier : somnolence systématique à 21 h 30, pratique abandonnée trois soirs sur quatre. Nous avons déplacé la séance à 7 h 10, assise, les yeux mi-clos — et traité la somnolence pour ce qu’elle était : une dette de sommeil, pas un échec de méditation. Même personne, même durée, autre créneau : la série a tenu quarante jours.",
          "Nuance : aucun blocage ne se corrige par plus de volonté — chacun se corrige par un réglage : heure, posture, dose, attente. <strong>Micro-instruction : écrivez le blocage qui vous coûte le plus</strong> et son réglage en une ligne — « si X se produit, je fais Y ». Cette ligne vaut mieux qu’une résolution : elle est déjà un protocole.",
          "<blockquote>« Une pratique jugée à la semaine trois est toujours jugée trop tôt. »</blockquote>",
          "Une limite d’honnêteté, valable pour tout le programme : si une pratique fait remonter une souffrance intense ou persistante, raccourcissez, ouvrez les yeux, et parlez-en à un professionnel de santé — la méditation s’ajoute aux soins, elle ne s’y substitue pas."
        ),
      },
      {
        t: "02:45 — 03:00",
        title: "Plan 21 jours, questions et clôture",
        objective:
          "À la fin de ce bloc, vous avez écrit votre plan de 21 jours avec ses règles de survie et vous savez exactement où commencer demain.",
        content: P(
          "Votre plan tient sur trois paliers de sept jours. Semaine un : la dose de plancher, au lieu fixe, après le déclencheur — la seule case à cocher est « fait » ou « non fait ». Semaine deux : la dose monte d’un cran si la semaine un a tenu au moins cinq jours sur sept, et la note de trois lignes s’ajoute — retours, région bruyante, état de sortie. Semaine trois : la méditation de bienveillance remplace une séance sur deux, et une respiration 4-6 de deux cycles s’ancre sur un second contexte de la journée.",
          "Trois règles de survie : un jour manqué ne se rattrape jamais — le lendemain reprend sans dette ; jamais deux changements en même temps ; le critère de réussite du soir est la case cochée, jamais la qualité ressentie. Une séance agitée et cochée construit la pratique ; une séance « parfaite » non faite ne construit rien.",
          "Questions rapides avant de partir : « les applications suffisent-elles ? » — oui pour démarrer, à condition de garder le corps et la régularité au centre ; la méthode n’appartient à aucun service. « Combien de temps avant de sentir un changement ? » — tenez trois semaines avant de statuer, et jugez sur des faits : endormissement, ton intérieur, vitesse de récupération. Clôture : vous repartez avec trois pratiques que vous savez mener seul — body scan, respiration 4-6, bienveillance —, une phrase d’ancrage datée et un plan de 21 jours. Demain, une seule séance à votre dose de plancher. Le replay reste disponible trente jours : rejouez les pratiques guidées en autonomie dès la première semaine."
        ),
      },
    ],
    bonus: [
      "Le déroulé complet du body scan, étape par étape, pour pratiquer sans audio.",
      "Le script de la méditation de bienveillance, à personnaliser avec vos trois phrases.",
      "Le plan de 21 jours prérempli : dose de plancher, lieu, déclencheur, cases à cocher.",
      "Le replay intégral des pratiques guidées, accessible trente jours.",
    ],
    upsellFormation: "formation-3-tout-public",
    upsellNote:
      "La formation F3 Tout public prolonge cette initiation sur 24 épisodes — attention, émotions, sommeil, relations — ouverte à tous, sans exigence de conviction. Vous y retrouvez la même pédagogie séculière et les mêmes pratiques, approfondies contexte par contexte. C’est la suite logique pour faire de trois heures de base une pratique qui tient l’année.",
  },

  /* ————————————————— 3. Le rituel du matin et du soir (2h, universel) ————————————————— */
  {
    slug: "mc-rituel-matin-soir-ancrage",
    title: "Le rituel du matin et du soir",
    tagline:
      "Deux heures pour bâtir deux rituels courts qui cadrent vos journées et protègent vos nuits — par le design d’environnement, pas par la discipline héroïque.",
    pillar: "public",
    voie: "universel",
    pairSlug: "mc-qiyam-batir-ses-nuits",
    audience: "Adultes de toute culture et conviction, sans prérequis religieux",
    duration: 2,
    price: 39,
    method: "Design de rituel + ancrage contextuel + hygiène de sommeil",
    promise:
      "Deux heures pour bâtir deux rituels courts qui cadrent vos journées : trois blocs le matin, une hygiène de sommeil le soir. Vous repartez avec vos signaux choisis, votre décor aménagé et un plan de 21 jours avec ses versions courtes. La méthode repose sur le design d’environnement, pas sur la discipline héroïque.",
    outcomes: [
      "construire votre rituel du matin en trois blocs de cinq minutes, avec sa version courte ;",
      "pratiquer dix cycles de respiration 4-6 pour ouvrir la journée sans précipitation ;",
      "aménager votre décor du soir : feuille à soucis, lumière basse, téléphone hors de la chambre ;",
      "greffer vos deux rituels sur des signaux existants pour tenir sans motivation ;",
      "dérouler un plan de 21 jours matin-soir avec sa règle de reprise après jours manqués.",
    ],
    forWho:
      "Pour adultes de toute culture et de toute conviction, sans prérequis religieux, et pour tous ceux dont les journées commencent en courant et finissent en écran. Convient aux agendas décalés : le plan contient ses propres variantes. Ce n’est pas pour vous si vous souffrez d’un trouble du sommeil installé — l’hygiène de sommeil accompagne le repos, elle ne traite pas un trouble : consultez d’abord un médecin —, ni si vous attendez un cadre confessionnel : cette séance est séculière de bout en bout.",
    segments: [
      {
        t: "00:00 — 00:12",
        title: "Ouverture — les premiers et derniers quinze minutes",
        objective:
          "À la fin de ce bloc, vous avez repéré vos fenêtres réelles du matin et du soir et vous connaissez le plan de la séance.",
        content: P(
          "Votre journée se décide rarement à midi : elle se décide dans les quinze premières minutes et dans les quinze dernières. <strong>Le matin installe le ton — précipitation ou présence ; le soir clôt le dossier — ou le laisse ouvert jusqu’à l’insomnie.</strong> <strong>La plupart des journées désorganisées ne manquent pas de volonté : elles manquent de cadrage aux deux extrémités.</strong> C’est là que nous allons travailler, par le design plutôt que par la discipline.",
          "Une précision de méthode : un rituel n’est pas une cérémonie compliquée, c’est une séquence courte, toujours identique, qui ne dépend ni de l’humeur ni d’un moment libre. Nous allons construire la vôtre à partir de trois blocs le matin et d’une hygiène de sommeil le soir, avec des variantes courtes pour les jours sans. Aucun prérequis, aucun matériel : une chaise, un verre d’eau, une feuille.",
          "Une phrase d’accueil, dite une seule fois. Si vous avez une tradition spirituelle, elle pourra nourrir votre pratique — sinon la méthode tient entièrement par elle-même. Et maintenant, écrivez deux heures réelles : celle où vous vous réveillez en moyenne cette semaine — pas celle que vous voudriez — et celle où vous éteignez tout. Ces deux heures sont votre terrain de travail.",
          "Un cas pour cadrer l’ambition. Une gestionnaire de paie de 39 ans, suivie en février dernier : des journées qui commençaient par le réveil des enfants et finissaient par un écran au lit. Deux semaines après ses deux rituels — trois blocs de cinq minutes le matin, une séquence courte le soir —, elle décrivait la même vie « avec des rives » : un bord au réveil, un bord au coucher. Rien n’a été ajouté à son agenda ; les extrémités ont été réclamées.",
          "Objection courante : « je n’ai pas quinze minutes de plus ». Juste — et vous n’en aurez pas besoin : le rituel ne s’ajoute pas à la journée, il la cadence. Le verre d’eau remplace le geste égaré du réveil ; la feuille du soir remplace la rumination de l’oreiller. <strong>Micro-instruction : écrivez vos deux fenêtres réelles</strong> — l’heure moyenne de votre réveil et celle où vous éteignez tout —, elles encadrent tout le travail de la séance.",
          "<blockquote>« Le matin fixe le ton ; le soir referme le dossier. »</blockquote>"
        ),
      },
      {
        t: "00:12 — 00:32",
        title: "Pourquoi les rituels tiennent : signal et contexte",
        objective:
          "À la fin de ce bloc, vous expliquez la boucle signal-routine-récompense et vous avez choisi vos deux signaux d’ancrage.",
        content: P(
          "Les habitudes ne tiennent pas par la motivation — elle ment, elle disparaît au premier jour de fatigue. <strong>Elles tiennent par la boucle d’habitude : un signal qui déclenche, une routine qui s’exécute, une récompense qui referme.</strong> Le signal est le maillon que tout le monde néglige : sans lui, la routine attend un moment libre qui n’arrive jamais.",
          "L’ancrage contextuel exploite cela : on greffe la routine voulue sur un signal qui existe déjà et qui revient tous les jours. Le café, la sonnerie du réveil, la fermeture de la porte, la lumière de la salle de bain : autant de poteaux déjà plantés. <strong>La règle d’or : un signal pour une routine.</strong> Le café déclenche la respiration 4-6, pas « la journée parfaite ».",
          "La récompense referme la boucle et apprend au cerveau que cela valait le coup : la première gorgée de café après la séance, la lumière basse et la couverture le soir. Elle doit être immédiate et honnête — un plaisir réel, pas un certificat de vertu. Et l’environnement travaille pour vous : préparer la veille la chaise, le verre, la feuille, c’est déléguer la décision au décor. Le matin, votre esprit encore endormi n’aura qu’à suivre les meubles.",
          "Le signal bien choisi voyage mieux que l’horloge. Un chauffeur-livreur de 48 ans, aux horaires mouvants, retint le sien en une seconde : la clef de contact tournée — geste quotidien, court, impossible à rater. Après la clef, trois cycles de respiration 4-6 ; rien d’autre. Le rituel a suivi la clef dans tous les dépôts de sa région. Un signal qui revient chaque jour ne demande jamais l’heure.",
          "<strong>Micro-travail :</strong> choisissez maintenant votre signal du matin — un événement quotidien, stable, qui dure peu — et votre signal du soir. Écrivez-les : ce seront les portes d’entrée de vos deux rituels.",
          "Nuance : le signal peut échouer une fois — maladie, imprévu, oubli. Ce n’est pas l’échec du système, c’est un jour dans une série ; le lendemain, le signal est toujours là. Ce qui tue une boucle, c’est la conclusion « je ne suis pas fait pour ça », jamais le jour manqué lui-même.",
          "<blockquote>« La motivation prépare ; le signal exécute. »</blockquote>"
        ),
      },
      {
        t: "00:32 — 00:52",
        title: "Le rituel du matin : trois blocs de cinq minutes",
        objective:
          "À la fin de ce bloc, vous connaissez les trois blocs du matin — corps, souffle, intention — et leurs variantes courtes.",
        content: P(
          "Le rituel du matin tient en trois blocs de cinq minutes, dans cet ordre : corps, souffle, intention. Le corps d’abord, parce qu’on n’entre pas dans une journée depuis un corps encore en position de sommeil : un grand verre d’eau posé la veille, la lumière — fenêtre ouverte une minute, ou lumière forte si la saison est grise —, quelques mouvements debout : épaules, dos, une dizaine d’assouplissements. <strong>Rien de sportif : réveiller, pas performer.</strong>",
          "Le souffle ensuite : cinq cycles de respiration 4-6, assis, à votre signal choisi. Quatre temps à l’inspiration, six à l’expiration — l’expiration longue descend la tension et donne au réveil une vitesse choisie plutôt que subie. Si le réveil a été brutal — enfants, alerte, retard —, c’est précisément ce bloc qui remet la main sur le gouvernail.",
          "L’intention enfin, une ligne sur une feuille qui vit près du café : <em>aujourd’hui, la chose qui comptera</em>. Une seule. La journée en contient dix-sept ; votre rituel en choisit une, avant <strong>que les demandes des autres ne le fassent à votre place</strong>. Cette ligne est la récompense intellectuelle du rituel : elle referme la boucle en donnant un sens immédiat au geste.",
          "Et la variante courte pour les jours sans : deux minutes — un verre d’eau, trois cycles 4-6, la ligne d’intention à voix basse. <strong>Un rituel court fait reste une série ; un rituel sauté la casse.</strong> La version courte n’est pas la version affaiblie : c’est le garde-fou qui protège tous les autres jours.",
          "Une vendeuse de boulangerie de 29 ans, lever à 4 h 20, ramena son rituel à l’os : verre d’eau posé la veille, trois cycles 4-6 à la fenêtre, une ligne d’intention sur le carnet de caisse. Deux minutes, pas plus — et elle décrit des services qui « commencent par elle » au lieu de commencer par les clients. Le rituel n’a pas rallongé sa journée ; il lui a donné une première heure à elle.",
          "Objection : « et les jours où tout déraille dès 5 h ? ». C’est exactement le rôle de la variante courte : deux minutes tiennent dans le pire des réveils. <strong>Micro-instruction : écrivez vos trois blocs</strong> — corps, souffle, intention — avec leur version de trente secondes. Un rituel pensé pour ses mauvais jours survit ; un rituel pensé pour ses bons jours décore."
        ),
      },
      {
        t: "00:52 — 01:12",
        title: "Pratique guidée : votre matin répété en direct",
        objective:
          "À la fin de ce bloc, vous avez exécuté votre rituel du matin en miniature et vous savez le rejouer demain à l’identique.",
        content: P(
          "Nous répètons maintenant le rituel, en miniature et en direct, pour que demain matin il ne contienne aucune surprise. Asseyez-vous à l’endroit que vous choisiriez un vrai matin ; gardez une feuille et un stylo à portée ; le téléphone reste en mode avion pendant toute la pratique.",
          "Le déroulé, vingt minutes : <strong>1.</strong> Deux minutes de corps — se lever, ouvrir la fenêtre, boire de l’eau, rouler les épaules, sentir le sol sous les pieds. <strong>2.</strong> Huit minutes de souffle — dix cycles de respiration 4-6, en comptant silencieusement ; si l’esprit part, revenir au compte, sans reproche : les retours font l’exercice. <strong>3.</strong> Cinq minutes d’intention — écrire la ligne du jour, la relire deux fois, la formuler une fois à voix basse si l’endroit le permet. <strong>4.</strong> Cinq minutes de récompense et d’installation — faire l’action agréable choisie, puis préparer le décor du soir : feuille à soucis près du lit, lumière à tamiser, téléphone vers sa place de charge hors de la chambre.",
          "Notez ce qui a coincé : le froid, l’inconfort de la chaise, le stylo introuvable. Chaque accroc de ce soir est une décision d’environnement à prendre avant demain — déplacer la chaise, poser le stylo sur la tasse. Un rituel qui échoue n’échoue presque jamais sur la volonté : il échoue sur un détail de décor que cinq minutes d’arrangement règlent définitivement.",
          "Une nuance : la répétition en miniature n’est pas la répétition réelle — elle en est la répétition. Le corps retient la séquence ; demain, la séquence se rejouera à l’heure et à la lumière du vrai matin. <strong>Micro-instruction : programmez votre premier vrai matin</strong> — heure du réveil, chaise, feuille posée — avant de quitter cette séance."
        ),
      },
      {
        t: "01:12 — 01:22",
        title: "Pause — dix minutes de décélération",
        objective:
          "À la fin de ce bloc, vous avez offert à votre corps une vraie coupure et vous savez la réutiliser comme transition du soir.",
        content: P(
          "Levez-vous. Dix minutes sans écran ni conversation d’effort : marcher, boire, regarder au loin. Cette pause est aussi une démonstration de votre futur rituel du soir : c’est exactement le genre de transition qui annonce au corps que la journée ferme. Remarquez la tentation de vérifier une chose sur le téléphone — c’est elle que votre hygiène du soir apprendra à déplacer. Reprenez place à votre rythme."
        ),
      },
      {
        t: "01:22 — 01:42",
        title: "Le rituel du soir : l’hygiène de sommeil",
        objective:
          "À la fin de ce bloc, vous avez construit votre séquence du soir et choisi trois leviers d’hygiène de sommeil à installer cette semaine.",
        content: P(
          "Le soir, le problème n’est pas de s’endormir : c’est d’arrêter la journée. <strong>Le rituel du soir ferme ce qui traîne — dans la tête, dans la pièce, dans le corps</strong> — et laisse le sommeil venir, au lieu de le chasser. La séquence tient en quatre temps, trente à quarante minutes avant votre heure de coucher habituelle.",
          "Les quatre temps : <strong>1.</strong> La feuille à soucis — écrire trois lignes : ce qui reste ouvert, la première action de demain, une chose qui a bien tenu aujourd’hui. Le papier retient mieux que l’oreiller. <strong>2.</strong> La lumière — tout ce qui éclaire baisse d’un cran : <strong>la lumière du soir repousse l’endormissement, celle du matin l’appelle plus tôt</strong> ; votre horloge interne se règle sur ce contraste. <strong>3.</strong> Le corps — douche ou étirements ; la température qui descend après la chaleur aide la bascule du sommeil. <strong>4.</strong> L’atterrissage — au lit, si l’esprit tourne, un scan express : pieds, jambes, ventre, mains, visage, en laissant chaque région se poser ; trois cycles de respiration 4-6 si le tourbillon reprend.",
          "L’hygiène de sommeil complète le rituel par le décor : une chambre fraîche, sombre et calme ; le lit réservé au sommeil — pas aux dossiers ni aux séries ; le téléphone qui charge hors de la chambre, ou à bout de bras si un appel familial l’exige ; une fenêtre de coucher à heure à peu près fixe, week-end compris à un quart d’heure près. Choisissez trois leviers seulement — celui du téléphone, celui de la lumière, celui de la feuille : les trois qui changent le plus de nuits pour le moins d’effort.",
          "Un développeur freelance de 34 ans, suivi en novembre dernier, ne manquait pas de sommeil : il manquait de fin. Des dossiers ouverts jusqu’à minuit dans la tête, des nuits qui prolongeaient la journée. La feuille à soucis à 22 h 15, la lumière à 10 %, le téléphone en charge dans le couloir : trois leviers, un mois. Endormissement passé d’une heure de rotation à vingt minutes ; il décrit des nuits qui réparent au lieu de continuer la journée.",
          "<blockquote>« On n’attrape pas le sommeil : on lui fait de la place. »</blockquote>"
        ),
      },
      {
        t: "01:42 — 01:52",
        title: "Dépannage : enfants, horaires décalés, jours sans",
        objective:
          "À la fin de ce bloc, vous savez maintenir vos rituels malgré les réveils décalés, les nuits hachées et les semaines sans structure.",
        content: P(
          "<strong>Un rituel conçu pour des journées parfaites est un rituel mort.</strong> Trois situations cassent tout — prévoyons-les maintenant. Les horaires décalés : travail posté, nourrisson, astreinte. Dans ce cas, le rituel se raccroche non pas à l’horloge mais à la séquence : <em>après le premier verre d’eau de mon réveil</em>, <em>après la dernière lumière éteinte</em> — <strong>le signal voyage avec vous, quelle que soit l’heure.</strong>",
          "Les jours sans : maladie, deuil, semaine de surcharge. La règle est la version minimale — un verre d’eau et trois cycles 4-6, trente secondes au total. Une série se préserve par son plus petit maillon : jour sans rituel complet mais avec sa version minimale, la chaîne n’est pas cassée. Et la règle de reprise : un jour manqué ne se rattrape jamais ; le lendemain reprend à la version normale, sans dette ni double séance.",
          "Les environnements hostiles ensuite : famille qui déjeune bruyamment, colocations, petits enfants qui réveillent tôt. Deux réponses : le casque à réduction de bruit posé la veille à côté de la tasse, et le rituel déplacé — il ne faut pas un silence parfait pour trois cycles de respiration ; le monde peut faire du bruit pendant que vous respirez. Un rituel robuste absorbe l’imparfait : c’est sa définition, pas son échec.",
          "Une maman en congé parental de 35 ans, réveillée deux fois par nuit par un nourrisson, a accroché son rituel du matin au premier verre d’eau de la deuxième nuit — pas à l’horloge. Version minimale de trente secondes les nuits de tempête, version complète les autres. Six semaines plus tard, la chaîne n’avait pas cassé une seule fois : ni l’astreinte, ni la grippe, ni le week-end écourté n’ont eu le dernier mot.",
          "Nuance : dans le dépannage, la question n’est jamais « comment tout maintenir » mais « que faut-il pour que la série survive ». Souvent : trente secondes et un signal déplacé. <strong>Micro-instruction : écrivez votre version minimale</strong> — un geste, trente secondes, non négociable — et le signal de secours pour vos jours décalés.",
          "<blockquote>« Tenez la séquence, l’horloge suivra. »</blockquote>"
        ),
      },
      {
        t: "01:52 — 02:00",
        title: "Plan 21 jours et clôture",
        objective:
          "À la fin de ce bloc, vous avez écrit votre plan matin-soir, daté, et votre premier matin a une heure.",
        content: P(
          "Votre plan de 21 jours tient en trois semaines. Semaine un : signal du matin et rituel complet une fois par jour ; le soir, un seul levier — la feuille à soucis. Les cases cochées du soir sont « matin fait » et « feuille faite », rien d’autre. Semaine deux : les deux autres leviers d’hygiène entrent — téléphone hors de la chambre, lumière baissée — et la version courte du matin est autorisée trois fois dans la semaine, sans commentaire. Semaine trois : consolidation — même heure, même séquence, puis une relecture de vos lignes d’intention : elles racontent déjà ce qui compte pour vous.",
          "Règles de survie : un jour manqué ne se rattrape pas ; <strong>jamais deux changements le même jour</strong> ; et si après trois semaines le sommeil reste fragmenté ou l’épuisement persiste, ajoutez un avis médical au plan — ces rituels accompagnent le repos, ils ne traitent pas un trouble du sommeil installé.",
          "Clôture. Vous repartez avec trois choses : <strong>un rituel du matin répété en direct, une séquence du soir construite pièce par pièce, un plan daté de 21 jours</strong> avec ses versions courtes. Demain matin, à votre signal : un verre d’eau, cinq cycles 4-6, une ligne d’intention. Le replay reste disponible trente jours — refaites la pratique guidée du matin en autonomie dès cette semaine.",
          "Un technicien de maintenance de 50 ans, avec astreintes mensuelles, a tenu ce plan à la lettre : semaine un, signal du matin et feuille à soucis ; semaine deux, téléphone hors de la chambre ; semaine trois, consolidation à heure quasi fixe. Son bilan à vingt et un jours : « rien d’héroïque, tout de tenu ». Sept nuits sur sept fermées par la feuille, des matins sans course, et un sommeil qu’il n’avait plus vu depuis des années.",
          "Nuance finale : ce plan accompagne le repos, il ne traite pas un trouble du sommeil installé — si les nuits restent fragmentées après trois semaines, ajoutez un avis médical au plan. <strong>Micro-instruction : écrivez vos trois dates de palier</strong> et la case de chaque soir — « matin fait », « feuille faite ». Deux cases, vingt et un jours : le plan le plus court de votre agenda sera peut-être le plus payant.",
          "<blockquote>« Le palier lent est le raccourci. »</blockquote>"
        ),
      },
    ],
    bonus: [
      "Les deux scripts de rituels — matin et soir — imprimables, avec variantes courtes.",
      "La checklist d’hygiène de sommeil : quinze leviers classés par coût d’effort.",
      "Le plan de 21 jours matin-soir prérempli, avec règle de reprise.",
      "Le replay intégral de la pratique guidée du matin, accessible trente jours.",
    ],
    upsellFormation: "formation-3-tout-public",
    upsellNote:
      "La formation F3 Tout public prolonge ce cadrage sur 24 épisodes — attention, émotions, sommeil, relations — ouverte à tous, sans exigence de conviction. Le module sommeil y approfondit l’hygiène du soir, le module attention celui du matin. C’est la suite naturelle pour que deux rituels deviennent une architecture de journée.",
  },

  /* ————————————————— 4. Lâcher-prise : l'art d'accepter (2h, universel) ————————————————— */
  {
    slug: "mc-lacher-prise-art-d-accepter",
    title: "Lâcher-prise : l’art d’accepter",
    tagline:
      "Deux heures pour cesser de lutter contre ce qui résiste : défusion des pensées, acceptation des émotions, action guidée par vos valeurs — la méthode ACT, pas à pas.",
    pillar: "public",
    voie: "universel",
    pairSlug: "mc-tawakkul-lacher-prise",
    audience: "Adultes de toute culture et conviction, sans prérequis religieux",
    duration: 2,
    price: 39,
    method: "ACT : acceptation, défusion, contact avec le moment présent, valeurs",
    promise:
      "Deux heures pour apprendre à lâcher ce qui ne se commande pas et agir sur ce qui se commande : défusion des pensées, acceptation des émotions, boussole des valeurs. Vous repartez avec une pratique guidée que vous savez rejouer seul et un plan de remises graduées sur 21 jours. Sobre, concret, sans slogans.",
    outcomes: [
      "distinguer lâcher-prise, résignation et abandon, sans culpabiliser ;",
      "appliquer la défusion en trois gestes aux pensées qui tournent en boucle ;",
      "accueillir une émotion difficile dans le corps sans la combattre ni la nourrir ;",
      "nommer vos trois valeurs cardinales et en tirer une action concrète datée ;",
      "dérouler un plan de remises graduées sur 21 jours avec sa règle de reprise.",
    ],
    forWho:
      "Pour adultes de toute culture et de toute conviction, sans prérequis religieux, qui luttent depuis trop longtemps contre ce qui ne se commande pas : situations closes, émotions tenaces, pensées en boucle. Aucun bagage en psychologie n’est demandé. Ce n’est pas pour vous si vous traversez une période de souffrance intense ou persistante — ces outils s’ajoutent alors à un accompagnement professionnel, ils ne s’y substituent pas —, ni si vous attendez une méthode de motivation ou de performance : ici, on apprend à faire de la place, pas à forcer.",
    segments: [
      {
        t: "00:00 — 00:12",
        title: "Ouverture — lâcher-prise n’est pas abandonner",
        objective:
          "À la fin de ce bloc, vous distinguez lâcher-prise, résignation et abandon, et vous avez nommé votre dossier de résistance.",
        content: P(
          "Commençons par ce que lâcher-prise n’est pas. Ce n’est pas se laisser marcher dessus, ni renoncer à agir, ni approuver ce qui blesse. Lâcher-prise, dans cette masterclass, désigne un geste précis : <strong>cesser de dépenser de l’énergie à lutter contre ce qui est déjà là</strong> — une émotion, une pensée, une situation close — pour rendre cette énergie à ce qui dépend de vous. La méthode qui l’enseigne pas à pas s’appelle l’approche ACT : acceptation, défusion, contact avec le moment présent, valeurs guidant l’action.",
          "Le test de départ : qu’est-ce qui résiste en vous, en ce moment ? Une situation qui devrait être autre, une émotion qui refuse de partir, une pensée qui tourne en boucle ? Écrivez-le en une phrase, au présent. Ce dossier sera votre matériel de travail pendant toute la séance et dans la pratique guidée — une fois nommé, le dossier cesse de vous tirer par la manche dans le dos.",
          "Pour situer le geste, un cas. Un cadre logistique de 39 ans, accompagné en février dernier, luttait depuis dix-huit mois contre une réorganisation subie : pétitions intérieures, réunions rejouées, nuits à argumenter. La situation était close ; la lutte, non. Quatre outils plus tard — défusion, présent, acceptation, valeurs —, il notait : « la situation n’a pas bougé, ma semaine si ». L’énergie rendue par la cessation de lutte a financé une reconversion qu’il repoussait depuis des années.",
          "Objection d’ouverture : « lâcher, c’est baisser les bras ». Répondez par la définition : vous ne renoncez à rien — vous récupérez l’énergie gelée dans une bataille terminée. <strong>Micro-instruction : écrivez votre dossier de résistance</strong> en une phrase, au présent — la situation, l’émotion ou la pensée qui refuse de partir. Ce dossier sert de matériel à toute la séance.",
          "Une phrase d’accueil, dite une seule fois. Si vous avez une tradition spirituelle, elle pourra nourrir votre pratique — sinon la méthode tient entièrement par elle-même. Deux heures, quatre outils, une pratique guidée : vous repartez avec des gestes, pas des slogans.",
          "<blockquote>« Ce qui trouble les hommes, ce ne sont pas les choses, mais les jugements qu’ils portent sur ces choses. » (Épictète, Manuel, 5)</blockquote>"
        ),
      },
      {
        t: "00:12 — 00:32",
        title: "La défusion : se décoller des pensées",
        objective:
          "À la fin de ce bloc, vous pratiquez la défusion : regarder vos pensées depuis l’extérieur au lieu de vivre à l’intérieur d’elles.",
        content: P(
          "Observez la différence entre deux phrases. « Je vais échouer » — vous êtes à l’intérieur de la pensée : elle commande, elle colore, elle décide de votre humeur. « Je <em>remarque</em> que j’ai la pensée que je vais échouer » — vous êtes à côté : la pensée existe, elle est là, elle ne gouverne plus. Cette distance s’appelle la défusion : le premier outil de l’approche ACT. <strong>On ne discute pas avec la pensée, on ne la corrige pas — on se décolle d’elle.</strong>",
          "Trois gestes de défusion à tester tout de suite sur votre dossier. Le premier : préfixer — « j’ai la pensée que… », « mon esprit produit que… » ; la phrase reste, l’autorité diminue. Le deuxième : nommer le processus — « ah, la rumination du mardi », « voilà le scénario catastrophe » ; l’étiquette rend la pensée reconnaissable, donc moins neuve, donc moins pressante. Le troisième : la vitesse — dire la phrase d’abord avec gravité, puis en chanton, puis aussi bêtement qu’un jingle publicitaire ; l’exercice semble absurde, il fonctionne : essayez.",
          "Pourquoi cela marche : une pensée n’a pas besoin d’être vraie ou fausse pour se comporter en chef — elle a besoin d’être fusionnée. La défusion ne prétend pas que le contenu devient faux ; parfois il est vrai et triste. <strong>Elle retire seulement la main qui serre le volant.</strong> Vous garderez ces trois gestes pour la pratique guidée de tout à l’heure : le préfixe, l’étiquette, le ton.",
          "La défusion s’éprouve avant de se comprendre. Une chargée de communication de 35 ans, à l’automne dernier, croyait sa phrase « je vais me ridiculiser » parfaitement vraie. Le préfixe d’abord : « j’ai la pensée que je vais me ridiculiser » — la phrase demeurait, l’autorité moins. L’étiquette ensuite : « voilà le scénario du jeudi ». Le chanton final : la phrase en jingle publicitaire. Elle riait ; le verrou était desserré. Trois gestes, deux minutes, un siège vacant.",
          "Nuance : la défusion ne vaut pas désaveu — la pensée peut rester juste et triste ; ce qui change est son autorité. Si une pensée appelle une action réelle, faites l’action et défusionnez la boucle : l’outil n’interdit rien, il désamorce. <strong>Micro-instruction : testez les trois gestes sur votre dossier</strong> — préfixe, étiquette, chanton — et notez sur dix l’intensité avant et après ; le chiffre convainc mieux que l’argument."
        ),
      },
      {
        t: "00:32 — 00:52",
        title: "Pratique guidée : défusion et moment présent",
        objective:
          "À la fin de ce bloc, vous savez mener la pratique des vingt minutes : ancrage présent, défusion du dossier, retour au corps.",
        content: P(
          "Vous pratiquez maintenant, vingt minutes, sur le dossier écrit à l’ouverture. Asseyez-vous, dos droit sans raideur, pieds au sol, yeux mi-clos ; téléphone en mode avion. Le guidage est lent ; les silences sont des étapes, pas des trous à combler.",
          "Le déroulé : <strong>1.</strong> Trois minutes d’ancrage — respiration libre, puis cinq cycles de respiration 4-6, sensation des pieds au sol : le moment présent, ici, cette pièce. <strong>2.</strong> Trois minutes de contact sensoriel — trois sons, deux points de contact du corps avec le siège, un détail visuel les yeux mi-clos ; la réalité est plus large que le dossier. <strong>3.</strong> Six minutes de défusion — faites venir la phrase de votre dossier ; préfixez : « j’ai la pensée que… » ; nommez : « voilà la rumination » ; observez-la comme un nuage qui traverse, sans la poursuivre ni la chasser ; chaque fois qu’elle revient, re-préfixez, sans fatigue : les retours sont l’exercice. <strong>4.</strong> Cinq minutes de retour au corps — laissez le dossier à la fenêtre, revenez au souffle et aux pieds. <strong>5.</strong> Trois minutes de sortie — trois respirations libres, ouvrez les yeux, notez en une ligne : intensité de la résistance avant sur dix, après sur dix.",
          "Ce qui compte n’est pas que la pensée ait disparu — elle revient, c’est son métier — mais qu’elle ait perdu son siège de pilote. Vous savez maintenant mener cette pratique seul ; elle se rejoue à chaque dossier qui s’installe, et dix minutes suffisent dans la vraie vie.",
          "Une nuance : la défusion ne vise pas la pensée zéro — elle vise le siège vide. La phrase peut rester ; c’est le volant qui change de main. <strong>Micro-instruction : notez la différence d’intensité</strong> avant et après la pratique, et la formulation qui a le plus desserré votre dossier."
        ),
      },
      {
        t: "00:52 — 01:02",
        title: "Pause — dix minutes sans effort",
        objective:
          "À la fin de ce bloc, vous avez laissé la pratique se déposer et vous savez reproduire cette coupure après une journée dense.",
        content: P(
          "Levez-vous. Dix minutes de rien : marcher, boire de l’eau, ouvrir une fenêtre, regarder au loin. Pas d’écran, pas d’actualité, pas de dossier — la pratique que vous venez de faire se dépose en marchant, pas en analysant. Si une pensée du dossier revient pendant la pause, laissez-la traverser comme dans l’exercice : un nuage de plus. Reprenez place à votre rythme."
        ),
      },
      {
        t: "01:02 — 01:22",
        title: "L’acceptation : faire de la place",
        objective:
          "À la fin de ce bloc, vous savez accueillir une émotion difficile dans le corps sans la combattre et sans la nourrir.",
        content: P(
          "L’acceptation est le mot le plus mal compris de la méthode. Elle ne dit pas « c’est bien » ni « il ne faut rien changer » : elle dit « je cesse de dépenser mon énergie à empêcher cette émotion d’exister, pour la rendre à l’action ». <strong>La lutte est une pompe : plus on serre contre l’angoisse, la tristesse ou l’irritation, plus elles occupent la place.</strong> <strong>Ce qui résiste persiste ; ce qui est accueilli peut enfin bouger, puis passer.</strong>",
          "Comment l’acceptation se pratique concrètement : dans le corps, pas dans les idées. Une émotion est toujours un ensemble de sensations — poitrine serrée, gorge en boule, ventre noué, chaleur dans le visage. Le geste est double : localiser — où est-ce, exactement, quelle forme, quelle taille ? — puis respirer autour, comme on laisse de la place autour d’un meuble encombrant. Ni repousser, ni nourrir avec des histoires : juste de la place et du temps. Les sensations, traitées ainsi, changent d’intensité bien plus vite qu’on ne l’imagine depuis la position de lutte.",
          "La métaphore de la météo intérieure aide à tenir la ligne : il y a du mauvais temps dans la journée, il y a du mauvais temps dans l’humeur ; aucun des deux n’est une sentence, aucun des deux ne dure parce que vous l’avez combattu. Votre travail n’est pas de faire le soleil — c’est de continuer à marcher sous la pluie, sans la vouloir ni la maudire. C’est exactement ce que vous venez de faire dans la pratique guidée : le corps sait maintenant, la suite est de la répétition.",
          "La scène revient dans chaque séance. Un géomètre de 44 ans, suivi à l’automne dernier, portait un dossier contentieux depuis deux ans : chaque rappel de son avocat déclenchait trois nuits de rotation. Nous n’avons pas discuté du dossier ; nous avons localisé la sensation — une barre sous les côtes — et respiré autour, deux minutes, chaque matin. Le dossier n’a pas changé ; ses nuits, si. L’acceptation n’a rien fait au monde : elle a rendu l’énergie au monde.",
          "Nuance : accueillir n’est ni approuver ni renoncer à agir — vous déposez plainte, refusez ou démissionnez aussi bien, souvent mieux, avec la gorge détendue. L’émotion accueillie ne vote plus à votre place. <strong>Micro-instruction : écrivez où loge l’émotion de votre dossier</strong> — poitrine, gorge, ventre ou visage —, sa forme, sa taille, puis un relevé chaque matin pendant sept jours : trois mots suffisent.",
          "<blockquote>« Une émotion n’est pas un ordre. »</blockquote>"
        ),
      },
      {
        t: "01:22 — 01:42",
        title: "Les valeurs : la boussole remplace le contrôle",
        objective:
          "À la fin de ce bloc, vous avez nommé vos trois valeurs cardinales et tiré de la première une action concrète datée.",
        content: P(
          "L’acceptation laisse un vide : si je ne lutte plus contre, qu’est-ce que je fais de l’énergie rendue ? La réponse de l’approche ACT est les valeurs : ce qui compte pour vous — pas ce qui devrait compter, pas ce que l’on admire chez les autres. Une valeur est une direction — être présent pour les miens, faire un travail juste, prendre soin de mon corps — jamais un résultat : <strong>une direction ne se termine pas, elle s’habite</strong>, comme on marche vers l’horizon sans jamais l’atteindre.",
          "Le contraste est éclairant : le contrôle vise des états — ne plus être anxieux, être sûr de soi, tout maîtriser — et il échoue, parce que <strong>les états ne se commandent pas</strong>. Les valeurs guident des actions — appeler, écrire, marcher, dire non — et elles réussissent, parce que les actions se font toujours, même par mauvais temps intérieur. On peut être anxieux et appeler ; triste et marcher ; fatigué et juste. C’est la libération centrale de la méthode : l’action n’attend plus la météo.",
          "La boussole se voit mieux à l’usage qu’à la théorie. Une professeure de musique de 51 ans, à l’hiver dernier, écrivit trois valeurs en cinq mots chacune — présence, justesse, transmission — puis une action sous la première : jeudi, vingt minutes de jeu avec son fils, sans téléphone. Elle disait vouloir « être plus présente » depuis des années ; la première fois qu’elle l’écrivit en action datée, la chose se fit. Sous la deuxième valeur, elle refusa une tournée épuisante ; sous la troisième, elle protégea son heure de répertoire.",
          "<strong>Atelier express :</strong> écrivez trois valeurs cardinales, en cinq mots chacune au maximum. Sous la première, une action concrète que vous pouvez faire cette semaine — petite, réelle, datable : pas « être meilleur parent », mais « jeudi, vingt minutes de jeu sans téléphone ». Sous la deuxième, une chose à refuser. Sous la troisième, une chose à entretenir. Ces trois cases forment la colonne vertébrale de votre plan de 21 jours.",
          "Nuance : la carte des valeurs n’est pas un test de personnalité, c’est un arbitrage — elle gagne sa preuve quand une demande séduisante perd contre votre première valeur. <strong>Micro-instruction : gardez vos trois valeurs sous les yeux</strong> pendant le plan de 21 jours, puis relisez-les à la fin : la liste qui change en trois semaines n’était pas des valeurs, c’étaient des humeurs ambitieuses.",
          "<blockquote>« Une valeur est une direction : elle se marche, elle ne s’atteint pas. »</blockquote>"
        ),
      },
      {
        t: "01:42 — 01:52",
        title: "Dépannage : les trois objections classiques",
        objective:
          "À la fin de ce bloc, vous avez répondu à vos trois objections les plus fortes contre l’acceptation et vous savez ajuster la méthode.",
        content: P(
          "Trois objections reviennent toujours. « Accepter, c’est se laisser faire » — retournez la phrase : combien d’énergie la lutte consomme-t-elle chez vous, et que produit-elle de plus ? L’acceptation n’interdit aucune action ; elle la libère de la précipitation émotionnelle. On dépose une plainte très bien avec la gorge serrée ; on ne passe pas trois nuits à la préparer en boucle.",
          "« Et si je ne veux justement pas lâcher ce dossier ? » — alors ne le lâchez pas : distinguez l’action de la rumination. L’action a un moment, une forme, une fin ; la rumination tourne sans fin et ne construit rien. Gardez l’action, défusionnez la boucle : c’est exactement la combinaison des deux premiers outils. « Cela marche sur les petites choses, pas sur la vraie vie » — <strong>c’est l’inverse : la vraie vie se traite en gros dossiers, mais elle s’entraîne sur les petits</strong>. Le feu rouge, la file d’attente, le message laissé sans réponse : <strong>chaque micro-acceptation est une répétition qui construit le muscle pour les gros</strong>.",
          "Ajustement final : si l’acceptation d’un dossier vous semble trop haute, abaissez-la — acceptez dix minutes de la sensation, pas la situation entière. On monte toujours par les marches, jamais par la façade.",
          "L’entraînement se voit sur les petits dossiers d’abord. Un cuisinier de 33 ans, suivi en janvier dernier : la file du four, le ticket égaré, le second qui crie — trois micro-acceptations par service, sans discours ni historique. Six semaines plus tard, il abordait le gros dossier — la réorganisation de sa brigade — avec la même gestuelle : localiser la sensation, respirer autour, agir ensuite. La méthode ne change pas avec la taille du dossier ; c’est elle qui rend les gros dossiers traitables.",
          "Nuance finale : si l’acceptation d’un dossier vous semble trop haute, abaissez-la — dix minutes de la sensation, pas la situation entière. <strong>Micro-instruction : écrivez votre plus petit dossier d’entraînement</strong> de la semaine et réservez-lui trois passages — un feu rouge, une file d’attente, un message sans réponse."
        ),
      },
      {
        t: "01:52 — 02:00",
        title: "Plan 21 jours et clôture",
        objective:
          "À la fin de ce bloc, vous avez écrit votre plan de remises graduées et choisi votre premier geste de demain.",
        content: P(
          "Votre plan de 21 jours suit les valeurs écrites tout à l’heure. Semaine un : la pratique guidée de dix minutes, trois fois dans la semaine, sur votre dossier — et l’action concrète sous votre première valeur, datée. Semaine deux : chaque jour, une défusion express quand la boucle revient — préfixe, étiquette, retour au corps — et la chose à refuser sous la deuxième valeur, faite. Semaine trois : la pratique sur un deuxième dossier, plus léger, pour transférer le geste — puis la relecture honnête : où la lutte a-t-elle diminué, où reste-t-elle ?",
          "Règles de survie : un jour manqué ne se rattrape pas ; <strong>le critère de réussite est l’action faite, pas la sensation gagnée</strong> ; et si le dossier touche à une période de souffrance intense ou persistante, joignez un accompagnement professionnel au plan — ces outils s’ajoutent aux soins, ils ne s’y substituent pas.",
          "Clôture. Vous repartez avec quatre gestes : la défusion en trois versions, l’ancrage au présent, l’acceptation dans le corps, la boussole des valeurs. Demain, un seul geste : quand la boucle du dossier revient, <strong>dites « j’ai la pensée que… » et respirez autour de la sensation</strong>. Le replay reste disponible trente jours — rejouez la pratique guidée en autonomie dès cette semaine.",
          "Une aidesoignante de 38 ans, suivie au printemps dernier, déroula ce plan sur un dossier familial : pratique de dix minutes trois fois par semaine, action datée sous sa première valeur — appeler sa sœur jeudi —, défusion express à chaque montée. À trois semaines, elle notait la même boucle « à mi-volume ». Pas de miracle : une intensité qui descend, une action qui avance, un dossier qui ne décide plus de ses nuits.",
          "Nuance : ce plan ne vise pas la disparition du dossier — il vise votre position. Et si le dossier touche à une souffrance intense ou persistante, joignez un accompagnement professionnel au plan : ces outils s’ajoutent aux soins, ils ne s’y substituent pas. <strong>Micro-instruction : écrivez vos trois dates de palier</strong> et la défusion express de dix secondes comme premier geste de demain.",
          "<blockquote>« Le plan contient ses rechutes : c’est pour cela qu’il tient. »</blockquote>"
        ),
      },
    ],
    bonus: [
      "La carte de défusion : huit formulations pour se décoller des pensées.",
      "Le questionnaire des valeurs, à relire chaque semaine pendant le plan.",
      "Le plan de remises graduées sur 21 jours, imprimable, avec cases à cocher.",
      "Le replay intégral de la pratique guidée, accessible trente jours.",
    ],
    upsellFormation: "formation-3-tout-public",
    upsellNote:
      "La formation F3 Tout public prolonge ce travail sur 24 épisodes — attention, émotions, sommeil, relations — ouverte à tous, sans exigence de conviction. Les modules émotions et relations réutilisent défusion et valeurs dans des situations concrètes nouvelles. C’est la suite logique pour entraîner le lâcher-prise sur tous les terrains de votre vie.",
  },

  /* ————————————————— 5. Habitudes : la méthode des 40 jours (3h, universel) ————————————————— */
  {
    slug: "mc-habitudes-40-jours",
    title: "Habitudes : la méthode des 40 jours",
    tagline:
      "Trois heures pour installer une habitude qui survit à la motivation : boucle signal-routine-récompense, empilement, décor aménagé — et trois jalons datés : 10, 21, 40 jours.",
    pillar: "public",
    voie: "universel",
    pairSlug: "mc-habitudes-baraka-40-jours",
    audience: "Adultes de toute culture et conviction, sans prérequis religieux",
    duration: 3,
    price: 59,
    method: "Boucle signal-routine-récompense + empilement + jalons 10/21/40 jours",
    promise:
      "Trois heures pour installer l’habitude de votre choix par un système, pas par la motivation : boucle décodée, empilement verrouillé, décor aménagé. Deux ateliers guidés en direct et trois jalons datés — 10, 21, 40 jours — avec leurs règles de survie. Vous repartez avec votre plan écrit, pas avec des notes.",
    outcomes: [
      "décoder votre boucle d’habitude par écrit : signal, routine de deux minutes, récompense ;",
      "empiler votre routine sur un signal déjà solide et aménager son décor en trois gestes ;",
      "franchir les jalons de 10, 21 et 40 jours avec leurs règles propres à chaque palier ;",
      "reprendre après jours manqués et rechutes par la version minimale, sans dette ;",
      "transférer la méthode à une seconde habitude au jalon 40, sans casser la première.",
    ],
    forWho:
      "Pour adultes de toute culture et de toute conviction, sans prérequis religieux, qui ont commencé des dizaines d’habitudes et n’en ont tenu aucune : la méthode travaille sur le système, pas sur la volonté. Convient aux agendas irréguliers, car le plan contient sa propre version minimale. Ce n’est pas pour vous si vous cherchez à changer dix comportements d’un coup — ici, une seule habitude par cycle de 40 jours —, ni si vous attendez des astuces spectaculaires : le travail est sobre, écrit, vérifiable case par case.",
    segments: [
      {
        t: "00:00 — 00:15",
        title: "Ouverture — la motivation mentit, les systèmes tiennent",
        objective:
          "À la fin de ce bloc, vous connaissez le plan des trois heures et la règle de dosage qui rend la méthode praticable dès ce soir.",
        content: P(
          "Chaque projet d’habitude commence par une explosion de motivation et finit, deux semaines plus tard, par un tapis de course devenu portemanteau. Le problème n’est pas votre caractère : c’est le modèle. <strong>La motivation est une météo — elle varie, elle ment, elle disparaît aux premiers jours de fatigue.</strong> <strong>Ce qui tient, ce sont les systèmes : des boucles réglées, des environnements aménagés, des paliers franchis dans l’ordre.</strong> C’est exactement ce que vous allez construire aujourd’hui, pour l’habitude de votre choix.",
          "Le fil des trois heures : comprendre la boucle d’habitude — signal, routine, récompense —, décoder votre propre boucle dans un premier atelier guidé, puis apprendre l’empilement et le design d’environnement dans un second, et enfin franchir les jalons de 10, 21 et 40 jours avec un plan écrit. Deux pauses rythment la séance ; les ateliers sont des pratiques réelles : vous repartez avec votre système, pas avec des notes.",
          "Un cas d’abord. Une comptable de 47 ans, suivie en mars dernier : trois tentatives de course à pied, trois abandons à la deuxième semaine. Nous n’avons pas parlé de motivation ; nous avons réduit la routine à deux minutes de marche après le déjeuner, posé les chaussures à côté de la porte du bureau, coché une case par soir. Au jour 40, elle marchait vingt minutes sans y penser — et préparait sa deuxième habitude.",
          "Objection : « j’ai déjà essayé les systèmes ». Précisément — le problème n’est pas le concept, c’est le dosage : des systèmes trop grands cassent comme des résolutions. La règle des deux minutes qui suit n’est pas une astuce de confort, c’est une contrainte d’ingénierie : on installe le réflexe avant la charge. <strong>Micro-instruction : écrivez l’habitude unique de vos 40 prochains jours</strong> — une seule, positive, mesurable — et gardez la liste de vos autres bonnes idées pour le jalon 40.",
          "<blockquote>« On ne s’élève pas au niveau de ses envies ; on retombe au niveau de ses systèmes. »</blockquote>",
          "Une règle de dosage à écrire dès maintenant : votre routine ne dépassera pas deux minutes au départ. Pas par paresse — par stratégie : on installe d’abord le réflexe, on ajoute la charge ensuite. Et une phrase d’accueil, dite une fois. Si vous avez une tradition spirituelle, elle pourra nourrir votre pratique — sinon la méthode tient entièrement par elle-même."
        ),
      },
      {
        t: "00:15 — 00:35",
        title: "La boucle d’habitude : signal, routine, récompense",
        objective:
          "À la fin de ce bloc, vous expliquez la boucle signal-routine-récompense et vous savez sur quel maillon elle se règle le mieux.",
        content: P(
          "Toute habitude — bonne ou déloyale — tourne sur la même mécanique : un signal déclenche, une routine s’exécute, une récompense referme et apprend. Vous êtes fatigué le soir (signal), vous ouvrez l’application de flux (routine), un micro-plaisir de distraction referme (récompense) ; demain soir, à fatigue égale, le geste recommence. <strong>Personne n’a décidé, ce soir-là : la boucle a tourné toute seule.</strong> Comprendre cela change la cible : <strong>on ne combat pas une habitude par la volonté, on la re-règle par sa mécanique</strong>.",
          "Trois leviers existent, de force inégale. Le signal est le plus puissant : un signal qui revient chaque jour, à heure proche, au même endroit, fabrique la fenêtre. La routine est le maillon le plus mal réglé : trop longue, trop vague, trop exigeante — d’où la règle des deux minutes, qui rend le début presque ridicule d’aisance. La récompense est le maillon le plus oublié : elle doit être immédiate et réelle, parce que le cerveau n’inscrit que ce qui paie sur le moment ; la satisfaction lointaine ne paie pas.",
          "Une précision sur les mauvaises habitudes : la routine est remplaçable, le signal et la récompense restent souvent les mêmes. Celui qui grignote le soir ne cherche pas des biscottes — il cherche la décompression. Remplacer la routine en gardant le signal et la récompense, voilà la transposition intelligente : même signal, même plaisir, autre geste. Et un mot du décor : ce qui est visible se fait, ce qui est rangé s’oublie — nous y reviendrons largement dans la deuxième moitié de la séance.",
          "Un décodage en direct. Un étudiant de 22 ans, suivi à l’automne dernier, voulait « moins scroller le soir ». La boucle écrite : fatigue du soir (signal), flux vidéo (routine), distraction plaisir (récompense). Nous avons gardé le signal et la récompense, remplacé la routine : la même fatigue, le même plaisir — un carnet de croquis et trois feutres posés sur l’oreiller à la place du téléphone. Vingt nuits plus tard, il dessinait plus qu’il ne défilait, sans s’être forcé une seule fois.",
          "Nuance : le signal le plus régulier n’est pas toujours celui que l’on croit — vérifiez sur les sept derniers jours, pas dans l’idéal. <strong>Micro-instruction : écrivez votre boucle actuelle</strong> — signal, routine, récompense — en trois lignes, même si l’habitude visée est positive : la mécanique se règle mieux lorsqu’on l’a vue tourner.",
          "<blockquote>« Une boucle décodée est déjà à moitié réglée. »</blockquote>"
        ),
      },
      {
        t: "00:35 — 00:55",
        title: "Atelier guidé 1 : décoder votre boucle",
        objective:
          "À la fin de ce bloc, vous avez décodé votre boucle par écrit : signal identifié, routine de deux minutes choisie, récompense réelle.",
        content: P(
          "Premier atelier, vingt minutes, stylo en main. Choisissez maintenant l’habitude que vous installez ces 40 jours : une seule, petite, positive — marcher dix minutes, lire deux pages, écrire trois lignes, étirer le dos. Pas la transformation de votre vie : un maillon. La méthode se transfère ensuite toute seule.",
          "Le déroulé de l’atelier : <strong>1.</strong> Trois minutes — écrivez votre habitude en une phrase mesurable : quoi, combien, où. « Lire deux pages après le déjeuner » vaut mieux que « lire plus ». <strong>2.</strong> Quatre minutes — cherchez le signal : quel événement quotidien, stable, sans décision, précédera la routine ? Un repas, une sonnerie, un lieu que vous traversez, une action déjà automatique. Listez-en trois, gardez le plus régulier. <strong>3.</strong> Quatre minutes — écrivez la routine en version deux minutes maximum : la plus petite unité honorable, celle qui reste possible un jour de fièvre. <strong>4.</strong> Quatre minutes — choisissez la récompense : immédiate, réelle, honnête — la première gorgée de café, la case cochée en gros, une chanson que vous n’écoutez qu’ici. <strong>5.</strong> Cinq minutes — écrivez la phrase complète : <em>après [signal], je fais [routine], puis [récompense]</em>, et datez le premier jour.",
          "Testez la phrase à voix haute : elle doit sonner comme un fait, pas comme une intention. Si le signal est flou (« quand j’aurai un moment »), ce n’est pas un signal — remplacez-le. Si la routine dépasse deux minutes, coupez-la : vous ajouterez la suite au jalon de dix jours, pas avant. C’est le contrat du premier atelier.",
          "Un cas de calibrage. Un correcteur d’imprimerie de 38 ans, au printemps dernier, voulait « lire tous les soirs » : phrase floue, signal flou, routine de trente minutes. Nous avons réécrit : après la vaisselle — signal réel, quotidien —, deux pages assis dans le couloir, la case cochée en gros le soir. Au jour 10, la routine passa à cinq pages sans nouvelle décision. La précision de la phrase fut tout le secret ; la brièveté en fut le moteur. <strong>Micro-instruction : relisez votre phrase complète</strong> et vérifiez les trois conditions du contrat — signal stable, routine de deux minutes, récompense immédiate — avant la pause."
        ),
      },
      {
        t: "00:55 — 01:05",
        title: "Pause — dix minutes hors écran",
        objective:
          "À la fin de ce bloc, vous avez fait une vraie coupure et votre atelier s’est déposé loin de l’écran.",
        content: P(
          "Levez-vous, dix minutes, sans écran : marcher, boire, regarder au loin. Si votre atelier est resté inachevé, n’y revenez pas maintenant — la pause fait partie du travail, et les signaux arrivent souvent en marchant, quand on cesse de les forcer. Observez un détail : combien de fois votre main a cherché le téléphone sans raison. C’est une boucle en direct — signal, routine, récompense — en train de tourner sous vos yeux. Reprenez place à votre rythme."
        ),
      },
      {
        t: "01:05 — 01:25",
        title: "Empilement et design d’environnement",
        objective:
          "À la fin de ce bloc, vous savez empiler une habitude sur une autre et aménager le décor pour que la routine devienne le chemin de moindre effort.",
        content: P(
          "Deux techniques multiplient la solidité d’une boucle. La première est l’empilement d’habitudes : greffer la routine nouvelle sur une habitude déjà solide — après le café, la lecture ; après le brossage de dents, les étirements ; après le coucher des enfants, les trois lignes de journal. L’habitude ancienne sert de signal gratuit : elle est déjà automatique, déjà quotidienne, déjà à heure stable. Votre phrase d’atelier commence par « après » — c’est exactement cela, l’empilement.",
          "La deuxième est le design d’environnement : rendre la routine voulue plus facile que son remplacement. Le livre posé ouvert sur la table du déjeuner gagne contre la bibliothèque fermée ; les chaussures de marche au pied du lit gagnent contre le placard d’entrée ; la feuille et le stylo déjà dépliés gagnent contre le tiroir. À l’inverse, pour une habitude à réduire : ajoutez des frottements — les biscuits dans une armoire haute, les notifications hors de l’écran d’accueil, la console dans un tiroir. Vingt secondes de friction suffisent à casser un automatisme ; vingt secondes d’aisance suffisent à en lancer un.",
          "Les deux techniques se combinent : l’empilement donne le moment, l’environnement donne la facilité. <strong>Une routine qui tombe après un poteau stable, dans un décor préparé la veille, ne demande plus de décision</strong> — et c’est le but : <strong>une habitude qui demande une décision chaque jour n’est pas encore une habitude, c’est un débat quotidien</strong>. Notre deuxième atelier écrit votre décor, pièce par pièce.",
          "Le décor ne négocie pas, c’est son avantage. Une pharmacienne de 41 ans, suivie en novembre dernier, voulait étirer son dos chaque matin : le tapis vivait dans un placard du couloir — trois gestes de préparation. Nous l’avons déroulé à côté du lit, la veille, au coucher. Le matin, elle marchait dessus en allant à la salle de bain ; l’étirement suivait presque tout seul. Six semaines plus tard, le placard ne s’était jamais rouvert pour le tapis.",
          "Objection : « aménager, c’est multiplier les gadgets ». Non : un seul objet bien placé vaut dix applications de bonne volonté — et les frottements ajoutés à une habitude à réduire coûtent moins qu’une semaine de reprises ratées. <strong>Micro-instruction : écrivez vos trois gestes d’aménagement</strong> — quoi poser où, ce soir — et, si vous réduisez une habitude concurrente, la friction unique que vous ajouterez.",
          "<blockquote>« Le décor décide les jours où la volonté dort. »</blockquote>"
        ),
      },
      {
        t: "01:25 — 01:45",
        title: "Atelier guidé 2 : empiler et aménager",
        objective:
          "À la fin de ce bloc, vous avez verrouillé votre empilement et aménagé votre décor par écrit, avec sa vérification du soir.",
        content: P(
          "Deuxième atelier, vingt minutes : vous passez de la boucle au système. Gardez la phrase du premier atelier sous les yeux — <em>après [signal], je fais [routine], puis [récompense]</em>.",
          "Le déroulé : <strong>1.</strong> Cinq minutes — vérifiez l’empilement : le signal choisi est-il déjà une habitude réelle, quotidienne, sans décision ? Sinon, remplacez-le par un poteau plus ancien : repas, hygiène, arrivée au bureau, coucher des enfants. Réécrivez la phrase avec le bon « après ». <strong>2.</strong> Six minutes — listez les frottements à retirer : tout ce qui sépare votre routine du départ — objet à chercher, lumière à allumer, décision à prendre. Écrivez l’aménagement : quoi poser où, ce soir, en trois gestes au maximum. <strong>3.</strong> Cinq minutes — listez les frottements à ajouter, si vos 40 jours incluent de réduire une habitude concurrente : une seule, la plus coûteuse. <strong>4.</strong> Quatre minutes — préparez la vérification du soir : une case, un tableau visible, un critère binaire — fait ou non fait, sans note, sans nuance.",
          "Un mot sur la récompense du soir : la case cochée est une récompense à part entière — visible, immédiate, honnête. Beaucoup de séries tiennent surtout grâce à la chaîne de cases plutôt qu’au plaisir de la routine : c’est un mécanisme légitime, pas de la triche. Posez le tableau là où vous le croiserez nécessairement — réfrigérateur, miroir, bureau — jamais dans un dossier numérique où il n’existera pas.",
          "Un cas de verrouillage. Un directeur d’agence immobilière de 43 ans, à l’hiver dernier : son signal « après le café » se heurtait à un café irrégulier — le poteau bougeait. Nous avons remplacé par « après la première porte du bureau fermée » : quotidien, court, sans décision. Le décor suivit : liste et stylo sur le fauteuil, tableau de cases collé sur la porte du frigo de l’agence. Au jour 21, la case du soir était cochée dix-neuf fois sur vingt et une. <strong>Micro-instruction : confirmez votre poteau</strong> — s’il dépend d’une heure ou d’une humeur, remplacez-le maintenant par un geste certain, et réécrivez la phrase."
        ),
      },
      {
        t: "01:45 — 01:55",
        title: "Pause — dix minutes",
        objective:
          "À la fin de ce bloc, vous avez passé vos décisions d’environnement en revue et la plus simple a une date : ce soir.",
        content: P(
          "Deuxième pause, dix minutes, même protocole : debout, marcher, boire, aucune notification. En marchant, passez une revue mentale des trois gestes d’aménagement que vous avez écrits : où sera le livre, où la feuille, où le tableau. Une seule de ces décisions, exécutée ce soir en trois minutes, vaut mieux qu’un plan parfait reporté à lundi. Reprenez place ; il reste l’ascension — les jalons."
        ),
      },
      {
        t: "01:55 — 02:20",
        title: "Les jalons : 10, 21 et 40 jours",
        objective:
          "À la fin de ce bloc, vous connaissez les trois paliers de votre parcours — montée, trou d’air, consolidation — et les règles propres à chacun.",
        content: P(
          "La méthode des 40 jours découpe l’installation en trois paliers, chacun avec sa météo et ses règles. D’abord une honnêteté : ces chiffres ne sont pas des lois de biologie — ce sont des jalons d’entraînement, des bornes qui servent à savoir où l’on est et quoi faire là où l’on est. C’est précisément leur utilité : <strong>elles remplacent le doute par un protocole</strong>.",
          "Le premier jalon, jour 10 : la montée. Les premiers jours sont faciles — la motivation est là — puis vient le creux de la deuxième semaine, quand la nouveauté s’use et que la routine n’est pas encore automatique. C’est le point de départ de la plupart des abandons. <strong>Règle du jalon : ne rien augmenter avant le jour 10</strong>, même si tout est facile ; et en cas de jours manqués, reprendre au dernier palier tenu, sans dette ni double séance.",
          "Le deuxième jalon, jour 21 : le trou d’air. L’affaire paraît gagnée, la vigilance baisse, et un déplacement, une maladie ou une semaine dense casse la série. C’est normal et prévu : la règle est la version minimale — trente secondes de routine préservent la chaîne quand la version complète est hors d’atteinte. Un jour sans version minimale ne se rattrape jamais ; le lendemain reprend sans procès.",
          "Le troisième jalon, jour 40 : la consolidation. La routine tourne sans décision ; c’est ici seulement qu’on augmente — la lecture passe de deux pages à dix, la marche de dix à vingt minutes — et c’est ici que la méthode se transfère : le même décodage, la même phrase « après… », appliqués à l’habitude suivante, pendant que la première continue de tourner en arrière-plan. Une habitude ne remplace pas l’autre, elle s’ajoute au décor — c’est ainsi que se construit une vie aménagée.",
          "Le creux de la deuxième semaine n’est pas une théorie. Un livreur de 29 ans, suivi en juin dernier, abandonnait toujours au jour 12 ; cette fois, le jalon 10 était écrit dans son agenda avec sa règle — rien n’augmente avant le jour 10. Le creux est passé comme prévu, sans décision à prendre : la borne faisait le travail. Au jour 40, sa marche de dix minutes était devenue vingt, et la deuxième habitude était déjà en préparation.",
          "<blockquote>« Ce n’est pas parce que les choses sont difficiles que nous n’osons pas ; c’est parce que nous n’osons pas qu’elles sont difficiles. » (Sénèque, Lettres à Lucilius, 104)</blockquote>"
        ),
      },
      {
        t: "02:20 — 02:40",
        title: "Dépannage : jours manqués et rechutes",
        objective:
          "À la fin de ce bloc, vous savez traiter jours manqués, séries cassées et environnements hostiles sans abandonner le système.",
        content: P(
          "Le dépannage d’abord, parce qu’il sauve plus de parcours que la théorie. Le jour manqué : règle unique — jamais de rattrapage. Le rattrapage fabrique une dette, la dette fabrique la culpabilité, la culpabilité fabrique l’abandon : <strong>la chaîne la plus solide est celle qui reprend le lendemain sans procès.</strong> Vous cochez « non fait » et vous continuez ; la série compte les faits, pas les drames.",
          "La rechute plus longue — une semaine dehors, un déménagement, une maladie : reprenez à la version minimale, pas à la version complète. Celui qui reprend par la version de deux minutes refait une chaîne en trois jours ; celui qui reprend par la version de trente minutes la refait rarement. <strong>La reprise minimale n’est pas de la mollesse : c’est la technique de relance la plus fiable de la méthode.</strong>",
          "Les environnements hostiles ensuite : déménagement, changement d’horaires, nouveau poste. Le signal a changé, donc la boucle est en panne — normal : elle n’est pas cassée, son poteau a bougé. Refaites l’atelier un en dix minutes avec les nouveaux décors : quel est, dans la nouvelle configuration, l’événement quotidien le plus stable ? Et pour les périodes de charge extrême, prévoyez la version de crise avant la crise — trente secondes, un seul geste, non négociable. Un système qui a une version de survie ne meurt pas en vacances.",
          "La rechute la plus fréquente se traite en trois minutes. Une propriétaire de gîte de 45 ans, à l’été dernier : une semaine d’invités à gérer, zéro routine tenue, la culpabilité en prime. Nous avons repris à la version minimale — trente secondes d’étirements après la première tasse — plutôt qu’à la version complète. Trois jours pour refaire la chaîne, une semaine pour retrouver le palier. Elle avait perdu sept jours ; la méthode ne lui en a pas fait perdre davantage.",
          "Nuance : la rechute n’est pas une preuve d’incompétence, c’est un changement d’environnement — le signal a bougé, la boucle attend. <strong>Micro-instruction : écrivez votre version de crise maintenant</strong>, avant d’en avoir besoin — un geste, trente secondes, non négociable — et le nouveau signal le plus stable de vos semaines chargées."
        ),
      },
      {
        t: "02:40 — 03:00",
        title: "Votre plan 40 jours — questions et clôture",
        objective:
          "À la fin de ce bloc, vous avez écrit votre plan de 40 jours, daté, avec ses jalons et sa règle de transfert à l’habitude suivante.",
        content: P(
          "Écrivons le plan final, une page, trois colonnes. Colonne un : la phrase complète — <em>après [signal], je fais [routine de deux minutes], puis [récompense]</em> — et le décor aménagé, trois gestes au maximum. Colonne deux : les jalons — jour 10, rien n’augmente ; jour 21, la version minimale en cas de trou d’air ; jour 40, augmentation et transfert à l’habitude suivante. Colonne trois : les règles de survie — jamais de rattrapage, case binaire chaque soir, reprise minimale après chute.",
          "Questions rapides. « Plusieurs habitudes à la fois ? » — une seule pour ces 40 jours ; la méthode se transfère au jalon 40, pas avant : deux systèmes naissants se volent leur énergie mutuellement. « Et si ma routine devient vite trop facile ? » — c’est le signe du succès : tenez le palier, l’augmentation arrive au jalon, l’ennui est un carburant honnête. « Faut-il prévoir un jour raté pour être réaliste ? » — prévoyez-le sans l’appeler : le plan qui contient sa version minimale survit au premier imprévu ; celui qui ne la contient pas meurt au premier imprévu.",
          "Clôture. Vous repartez avec un système complet : une boucle décodée, un empilement verrouillé, un décor aménagé, trois jalons datés et une règle de transfert. Ce soir, trois minutes : posez le décor, cochez la première case, laissez le système tourner. Le replay reste disponible trente jours — refaites les deux ateliers en autonomie avant de lancer votre deuxième habitude au jour 40."
        ),
      },
    ],
    bonus: [
      "Le décodeur de boucle : la grille signal-routine-récompense à remplir en dix minutes.",
      "Le tableau des 40 jours imprimable, avec les trois jalons matérialisés.",
      "La bibliothèque de signaux et d’empilements : cinquante couples prêts à l’emploi.",
      "Le replay intégral des deux ateliers guidés, accessible trente jours.",
    ],
    upsellFormation: "formation-3-tout-public",
    upsellNote:
      "La formation F3 Tout public prolonge la méthode sur 24 épisodes — attention, émotions, sommeil, relations — ouverte à tous, sans exigence de conviction. Chaque domaine y devient un terrain d’application des boucles et des empilements appris aujourd’hui. C’est la suite naturelle pour installer, un cycle de 40 jours après l’autre, l’ensemble de votre système.",
  },
];
