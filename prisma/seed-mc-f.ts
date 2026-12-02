/**
 * Seed des masterclasses — VOIE UNIVERSELLE, thèmes émotionnels (lot F).
 * Cinq intensifs de 2h, pendants séculiers des masterclass musulmanes existantes :
 * mêmes thèmes, aucun prérequis religieux — fondation scientifique (régulation émotionnelle,
 * TCC, ACT, écriture expressive, respiration), métaphores de nature, langage universel.
 * Contrat de types : seed-mc-types.ts — slugs, titres, prix et durées figés.
 */
import type { MCSeed } from "./seed-mc-types";

const P = (...paras: string[]) => paras.join("<br><br>");

export const DATA: MCSeed[] = [
  /* ————————————————— 1. Tristesse — retrouver la lumière ————————————————— */
  {
    slug: "mc-tristesse-retrouver-la-lumiere",
    title: "Tristesse : retrouver la lumière",
    tagline:
      "Deux heures pour comprendre le cercle du retrait, réactiver l’envie par petites actions et reconquérir votre matin — méthode séculière, aucun prérequis.",
    pillar: "public",
    voie: "universel",
    pairSlug: "mc-tristesse-aube-apres-nuit",
    audience: "Adultes de toute culture et conviction, sans prérequis religieux",
    duration: 2,
    price: 39,
    method: "Activation comportementale + rythme de lumière + écriture expressive",
    promise:
      "Un travail complet sur la tristesse et la perte d’élan : comprendre le cercle du retrait, réactiver l’envie par de petites actions, utiliser la lumière comme un outil et l’écriture comme un déchargeur. Vous repartez avec une pratique guidée que vous savez mener seul et un plan de vingt et un jours. Sobre, concret, sans promesse médicale.",
    outcomes: [
      "Distinguer la tristesse réactionnelle, la déprime installée et les signaux qui exigent un suivi médical.",
      "Expliquer le cercle du retrait et le principe de l’activation comportementale en vos mots.",
      "Mener seul la remise en route guidée en vingt minutes : respiration, ancrage, choix d’actions, écriture.",
      "Régler votre rythme de lumière — matin exposé, soir tamisé — pour soutenir l’humeur et le sommeil.",
      "Installer un plan de 21 jours avec micro-actions quotidiennes, écriture expressive et critère de suite.",
    ],
    forWho:
      "Adultes qui vivent une tristesse durable, un repli progressif ou une perte d’élan, et qui veulent une méthode séculière, précise et utilisable sans croyance particulière. Aucun bagage nécessaire : les techniques sont expliquées puis guidées pas à pas. Ce n’est pas pour vous si vous cherchez une séance de motivations générales, ou si vous traversez un état dépressif avancé : idées noires, anhédonie installée depuis plus de trois semaines, quotidien qui ne se tient plus — dans ce cas, un suivi médical ou psychothérapeutique vient d’abord ; cette masterclass l’accompagne, elle ne le remplace pas.",
    segments: [
      {
        t: "00:00 — 00:15",
        title: "Ouverture — votre tristesse a une logique",
        objective:
          "À la fin de ce bloc, vous avez nommé votre tristesse par écrit et vous connaissez le cadre de travail et ses limites.",
        content: P(
          "Bienvenue. Cette masterclass ne promet pas de faire disparaître votre tristesse : elle vous apprend à la traverser avec une méthode claire, issue des recherches en psychologie, sans prérequis culturel ni religieux. Deux heures de travail réel : comprendre la mécanique de votre repli, pratiquer une remise en route guidée, repartir avec un plan de vingt et un jours. La lumière dont il sera question n’est pas une métaphore : c’est un outil du protocole, que vous apprendrez à doser. <strong>La tristesse n’est pas une panne : c’est un signal.</strong>",
          "Commençons par la bibliothèque du problème. La tristesse est un ralentissement imposé quand quelque chose a été perdu, blessé ou absent : le corps baisse le ton, l’envie se retire, le monde devient plat. Ce repli a une logique — économiser l’énergie, protéger la plaie — mais il a un coût : plus on se retire, plus la tristesse s’installe. La physiologie confirme le cercle : moins d’activité, moins de stimuli valorisants — et l’humeur suit. C’est ce mécanisme que nous allons démonter, pas à pas : ce n’est pas un défaut de caractère, c’est un circuit qui se règle. <strong>Le repli protège au début, il enferme ensuite.</strong>",
          "Prenons un cas réel. Un infirmier de 41 ans, en session de groupe l’hiver dernier, décrivait des soirées entières immobile devant une série qu’il ne regardait plus vraiment. Le déclic n’a pas été une motivation soudaine, mais la lecture du cercle : la série anesthésiait la soirée au lieu de la reposer, et chaque soir vide confirmait au corps que la vie tournait au ralenti. Deux semaines d’actions minuscules — dix minutes de marche, un appel à un ancien collègue — et ses soirées retrouvaient une forme. <strong>La méthode change ce que la journée contient.</strong>",
          "Une limite posée dès l’ouverture : cette séance accompagne la tristesse ordinaire et la déprime passagère ; elle ne remplace jamais un suivi médical ou psychothérapeutique. Si vous avez des idées noires, si rien ne vous fait plus plaisir depuis plus de trois semaines, si le quotidien ne se tient plus — commencez par un médecin ou un psychothérapeute, et revenez ensuite : la méthode sera d’autant plus utile. Si vous avez une tradition spirituelle, elle pourra nourrir votre pratique — sinon la méthode tient entièrement par elle-même. Objection honnête : « je n’aime pas écrire » — écrivez tout de même : cette phrase devient votre indicateur de séance. <strong>Micro-instruction : écrivez en une phrase ce que votre tristesse vous fait éviter depuis quelques semaines</strong> — gardez ce papier : votre matériel de travail."
        ),
      },
      {
        t: "00:15 — 00:35",
        title: "Le cercle du retrait : pourquoi la tristesse s’installe",
        objective:
          "À la fin de ce bloc, vous expliquez le cercle du retrait et le principe de l’activation comportementale.",
        content: P(
          "La tristesse suit un circuit remarquablement constant. Un événement — une perte, une déception, une fatigue qui dure — déclenche le ralentissement. Le corps baisse le ton, l’envie se retire, les activités tombent une à une. Ce repli a une logique, mais il a un coût : chaque activité abandonnée laisse un vide, et le vide nourrit la tristesse. C’est le cercle du retrait : moins vous faites, moins vous avez d’énergie ; moins vous avez d’énergie, moins vous faites. Et ce cercle n’attend pas un effondrement pour démarrer : il commence par des retraits minuscules — la sortie reportée, l’appel laissé en attente — que personne ne remarque, pas même vous. <strong>Chaque activité abandonnée nourrit le cercle.</strong>",
          "Les recherches en psychologie ont un nom pour la porte de sortie : l’activation comportementale. Son principe est contre-intuitif : on n’attend pas l’envie pour agir, on agit un peu pour que l’envie revienne. Chez l’être humain, la motivation suit l’action plus souvent qu’elle ne la précède. Pas de marathon : des actions minuscules, choisies pour leur valeur, dosées pour être tenables même un jour lourd. Un message envoyé, un plat cuisiné, dix minutes dehors — chaque acte renvoyé au système un contre-signalement : la vie n’est pas fermée. <strong>L’action minuscule d’abord, l’envie ensuite.</strong> Ce contre-intuitif est le cœur de la méthode : ceux qui attendent de se sentir mieux pour sortir restent dedans ; ceux qui sortent un peu, même sans envie, sentent mieux plus tôt.",
          "Deux distinctions pour travailler juste. D’abord, la tristesse réactionnelle — après une perte réelle, elle a une fonction et une durée propres — diffère de la déprime installée, qui ne répond plus à rien depuis des semaines ; la seconde mérite un avis professionnel, sans attendre. Ensuite, le repos n’est pas l’évitement : dormir, marcher, cuisiner restaurent ; fuir, reporter, s’isoler appauvrissent. Une aide-soignante de 52 ans, en session d’octobre, confondait les deux : elle « se reposait » quatre heures par soir devant son téléphone et se sentait de plus en plus plate. Le test simple — est-ce que cela restaure ou appauvrit ? — a trié sa liste : la sieste restait, le défilement partait ; trois semaines plus tard, elle notait « les soirées ont une fin ». <strong>Le repos restaure ; l’évitement appauvrit.</strong> <strong>Micro-instruction : écrivez ce que vous avez arrêté de faire depuis quelques semaines</strong> — c’est votre première liste d’actions candidates, nous la trierons en pratique guidée."
        ),
      },
      {
        t: "00:35 — 00:55",
        title: "Le rythme de lumière : matin, soir, écrans",
        objective:
          "À la fin de ce bloc, vous savez régler votre rythme de lumière du matin et du soir.",
        content: P(
          "Deuxième pilier du protocole : la lumière. Pas une croyance, une physiologie. L’humeur, l’énergie et le sommeil sont pilotés par une horloge interne qui se règle chaque jour sur le contraste entre la lumière du matin et l’obscurité du soir. Quand ce contraste s’efface — journées passées à l’intérieur, écrans jusqu’au coucher, réveils dans la pénombre — l’horloge dérive, et avec elle l’humeur : fatigue matinale, coup de creux de l’après-midi, esprit qui tourne la nuit. C’est le même mécanisme chez tout le monde : rien à croire ici, seulement à mesurer. <strong>Sans contraste de lumière, l’horloge dérive — et l’humeur avec elle.</strong>",
          "Le réglage tient en deux gestes. Le matin : dix à vingt minutes de lumière naturelle, dehors ou près d’une fenêtre, dans la première heure qui suit le réveil — le café pris au balcon, une marche courte, une simple station face à la vitre. La lumière du matin avance l’horloge et met du carburant dans la journée. Le soir : la lumière baisse, les écrans se tamisent ou se coupent environ une heure avant le coucher. L’obscurité du soir est la moitié du protocole, pas son détail. <strong>La lumière du matin est une dose, pas une intention.</strong> Comme toute dose, elle se programme : fixée à un moment qui existe déjà — le café, le départ, la gare — elle tient même les jours où la motivation manque.",
          "Ce rythme se combine à l’activation : beaucoup d’actions minuscules se déroulent justement dehors, à la lumière du matin — la marche, le marché, la station devant la fenêtre. Vous ne rajoutez pas une corde : vous choisissez des actions déjà utiles et vous les éclairez. Une chargée de projet de 35 ans, en session de février, testait la dose pendant trois semaines : bus pris dix minutes plus tôt chaque matin, écrans tamisés à partir de vingt-deux heures. Son relevé parlait pour elle — réveils moins lourds dès la deuxième semaine, creux de l’après-midi plus court. Comme une plante qu’on déplace vers la fenêtre, l’humain se redresse quand la lumière retrouve sa place. Objection honnête : « je travaille toute la journée sous néons » — la dose ne demande pas une randonnée : dix minutes près d’une vitre, à heure constante, se mesurent déjà dans vos soirées. <strong>Micro-instruction : écrivez votre configuration actuelle — lumière du matin, oui ou non ; écrans le soir, jusqu’à quand</strong> — deux lignes suffisent, elles feront le contraste avec les trois semaines qui viennent."
        ),
      },
      {
        t: "00:55 — 01:15",
        title: "Pratique guidée : la remise en route",
        objective:
          "À la fin de ce bloc, vous avez pratiqué la remise en route complète et vous savez la mener seul.",
        content: P(
          "Vous pratiquez maintenant, vingt minutes, sur votre situation réelle. Installez-vous assis, pieds au sol, dos droit sans raideur, téléphone hors de la pièce. Le déroulé : <strong>1.</strong> Deux minutes de respiration — inspirez sur quatre temps, expirez sur six ; l’expiration longue est le frein naturel du système d’alerte. <br> <strong>2.</strong> Ancrage sensoriel 5-4-3-2-1, environ trois minutes : cinq choses que vous voyez, quatre que vous sentez au contact, trois sons, deux odeurs, une respiration complète — chaque sens vous ramène dans la pièce réelle, là où la tristesse n’a pas le monopole du décor. <br> <strong>3.</strong> Cinq minutes d’écriture expressive, sans relire ni corriger : ce que la tristesse vous fait éviter, ce qu’elle vous dit, ce que vous avez arrêté d’aimer. Écrivez comme on parle, sans plan.",
          "<strong>4.</strong> Puis triez : dans votre liste, choisissez trois micro-actions de la semaine — une de plaisir ou de douceur (ce que vous aimiez), une d’accomplissement (ce qui donne le sentiment d’avancer), une de lien (un message, un appel, une présence). Chacune doit être si petite qu’elle reste possible un jour lourd : quinze minutes maximum, notée dans l’agenda, pas dans l’intention. <br> <strong>5.</strong> Terminez par trois cycles de respiration et une note de deux lignes : état avant, état après, sur dix — pas pour juger, pour mesurer.",
          "Le critère de réussite n’est pas le sourire à la sortie : c’est d’avoir trois actions datées et une écriture faite. L’activation, comme tout entraînement, se juge aux répétitions — la pratique d’aujourd’hui est la répétition numéro un, celle qui rend les suivantes possibles. <strong>Trois actions datées valent mieux qu’une bonne intention.</strong> Si un souvenir lourd monte pendant l’écriture, notez-le et continuez : la séance est un entraînement, pas un tribunal. Et si l’émotion déborde — gorge serrée, yeux brûlants — posez le stylo, trois cycles de respiration, reprenez ou arrêtez : vous commandez l’intensité, la méthode s’adapte à vous."
        ),
      },
      {
        t: "01:15 — 01:25",
        title: "Intégration — obstacles et réglages",
        objective:
          "À la fin de ce bloc, vous savez traiter les trois obstacles classiques de l’activation et régler vos micro-actions.",
        content: P(
          "Trois obstacles reviennent dans presque toutes les semaines d’activation. Premier : « je n’ai pas envie ». C’est prévu par la méthode — l’activation part justement du principe que l’envie manque ; on agit à petite dose, l’envie suit parfois, jamais toujours, et un jour sans envie mais avec l’action faite compte comme réussi. Deuxième : « j’ai fait et je n’ai rien ressenti ». Possible et banal : les effets se cumulent sur la semaine, pas sur la séance — c’est la moyenne qui parle, pas l’instant. Troisième : « je me sens coupable de ne pas aller mieux ». La culpabilité d’être triste ajoute une couche à la tristesse ; elle se traite comme une rumeur fausse, pas comme un verdict. <strong>Un jour sans envie mais avec l’action faite compte comme réussi.</strong>",
          "Les réglages pratiques : si une action échoue deux fois, elle est trop grande — coupez-la en deux. Si les journées s’enchaînent sans lumière du matin, greffez la dose sur un existant : le café, la sortie de la gare, la descente des poubelles. Si l’écriture devient rumination — mêmes phrases en boucle, plus lourde à chaque fois — limitez-la à dix minutes chronométrées et terminez toujours par une ligne d’action. Un conducteur de bus de 47 ans, en session de novembre, appliquait ces trois réglages en une semaine : son action « reprendre le vélo » échouait depuis dix jours ; coupée en « sortir le vélo du garage », elle passait dès le lendemain. La méthode préfère les victoires petites et datées aux projets grands et remis. <strong>Une action qui échoue deux fois est trop grande : coupez-la en deux.</strong>",
          "Et la règle d’or du protocole : un jour manqué ne se rattrape pas, il se repasse. Le lendemain reprend sans dette ni punition — c’est cette souplesse qui rend le plan tenable trois semaines. Objection honnête : « des micro-actions, c’est ridicule face à ce que je traverse » — c’est le contraire : la tristesse réduit la capacité disponible ; viser petit n’est pas se sous-estimer, c’est travailler avec le corps réel du jour. <strong>La régularité petite bat l’intensité remise à plus tard.</strong> <strong>Micro-instruction : écrivez les deux obstacles qui vous concernent le plus, avec le réglage qui y répond</strong> — deux lignes, à relire chaque fin de semaine."
        ),
      },
      {
        t: "01:25 — 01:35",
        title: "Pause — lumière et mouvement",
        objective:
          "À la fin de ce bloc, vous avez bougé, vu la lumière et vous savez réutiliser cette pause un jour lourd.",
        content: P(
          "Dix minutes, sans écran. Levez-vous, ouvrez une fenêtre ou sortez si possible : la pause fait partie du protocole, elle teste la lumière du matin en conditions réelles. Marchez quelques minutes au rythme naturel, buvez de l’eau, laissez la respiration revenir seule. Au retour, une seule ligne : où était votre attention — dehors, ou déjà dans la suite du programme. C’est la version debout de votre pratique, réutilisable n’importe quel jour lourd."
        ),
      },
      {
        t: "01:35 — 01:50",
        title: "Votre plan 21 jours — reconquérir le matin",
        objective:
          "À la fin de ce bloc, vous repartez avec un plan de vingt et un jours écrit, daté, avec un critère de suite.",
        content: P(
          "Trois semaines, une progression. Semaine un — le socle : lumière du matin chaque jour, dix minutes minimum ; une micro-action quotidienne, la plus petite des trois ; deux lignes le soir — action faite ou non, état sur dix. Objectif : la régularité, pas le résultat. La case cochée est le seul critère de réussite. Pas la sensation du soir, pas la qualité de l’action : la répétition construit le circuit, et le circuit produit les effets. <strong>La case cochée est votre seul critère, jamais la sensation du soir.</strong>",
          "Semaine deux — l’élargissement : les trois micro-actions tournent — plaisir, accomplissement, lien ; l’écriture expressive entre deux et trois fois dans la semaine, dix minutes chronométrées ; la lumière du matin devient non négociable, même le week-end. Semaine trois — l’installation : vous gardez ce qui a le plus aidé — relevé dans vos colonnes, pas dans vos impressions —, une action par jour à heure à peu près fixe, et la règle de relance : jour manqué, jour repassé, jamais rattrapé. Le jalon final : relire les vingt et un jours et écrire trois lignes honnêtes — ce qui a remonté l’humeur, ce qui n’a rien fait, ce que vous gardez.",
          "Un exemple de tenue réelle : une retraitée de 58 ans, en session de janvier, cochait sa dose de lumière sur la sortie des poules et sa micro-action sur le café du voisin — deux semaines avec quatre jours manqués, repris sans dette ; à la troisième, elle notait « je recommence à faire des projets ». Objection honnête : « trois semaines, c’est court face à des mois de repli » — c’est le temps qu’il faut pour que la répétition devienne un socle ; la suite se construit dessus, pas dans l’urgence. Et le critère de suite, posé sans détour : si après trois semaines la tristesse reste massive, si le plaisir ne revient sur rien, si les idées se font sombres — la décision suivante n’est pas un plan plus dur, c’est un rendez-vous médical ou psychothérapeutique. La méthode et le suivi professionnel ne s’opposent pas : ils se renforcent, dans cet ordre ou l’autre. <strong>Micro-instruction : écrivez votre créneau de lumière du matin et la première micro-action de demain</strong> — heure, lieu, action ; trois mots suffisent, datés ce soir."
        ),
      },
      {
        t: "01:50 — 02:00",
        title: "Questions et clôture",
        objective:
          "À la fin de ce bloc, vous avez des réponses actionnables et vous savez exactement où commencer demain.",
        content: P(
          "Trois questions reviennent toujours. « Combien de temps avant que ça aille mieux ? » — personne ne promet une date ; les travaux sur l’activation montrent des effets qui s’installent en semaines, pas en séances ; votre carnet donnera votre propre courbe, plus fiable que n’importe quelle promesse. « Et si je n’arrive à rien, même aux micro-actions ? » — alors la première action est encore plus petite : ouvrir la fenêtre, sortir une minute ; et si même cela ne passe pas plusieurs jours de suite, c’est un signal à montrer à un professionnel, pas un échec personnel. « Puis-je combiner avec une pratique spirituelle ou une thérapie en cours ? » — oui : la méthode est compatible avec les deux, elle occupe le terrain du comportement, pas celui de la conviction ni du soin.",
          "Clôture. Vous repartez avec trois choses : un cercle de retrait nommé par écrit, une pratique de vingt minutes que vous savez mener seul, un plan daté de vingt et un jours avec sa lumière du matin. La tristesse ne se chasse pas : elle se traverse, et elle s’affaiblit à mesure que la vie reprend ses couleurs — par petites actions, à la lumière du matin. Demain : la fenêtre, dix minutes, une micro-action. Le replay reste disponible trente jours pour refaire la pratique guidée en autonomie."
        ),
      },
    ],
    bonus: [
      "Le PDF « Cercle du retrait et plan 21 jours » : cartographie, colonnes de suivi, règles de relance.",
      "L’audio guidé de la remise en route (20 minutes), pour refaire la séance en autonomie.",
      "La fiche « Rythme de lumière » : réglages matin/soir, pièges d’écran, greffes sur habitudes existantes.",
      "Le replay intégral accessible 30 jours, avec les timecodes de chaque bloc.",
    ],
    upsellFormation: "formation-3-tout-public",
    upsellNote:
      "Pour prolonger ce travail semaine après semaine, la formation F3 « Tout public » déploie la même méthode séculière sur 24 épisodes : attention, émotions, sommeil, relations. L’activation comportementale et l’écriture expressive vues aujourd’hui y sont reprises et approfondies. Ouverte à toutes les convictions, comme cette masterclass.",
  },

  /* ————————————————— 2. Colère — apaiser le feu ————————————————— */
  {
    slug: "mc-colere-apaiser-le-feu",
    title: "Colère : apaiser le feu",
    tagline:
      "Deux heures pour connaître vos signaux de montée, désamorcer le pic par la physiologie et préparer la conversation qui répare — sans injonction au calme.",
    pillar: "public",
    voie: "universel",
    pairSlug: "mc-colere-miroir-relationnel",
    audience: "Adultes de toute culture et conviction, sans prérequis religieux",
    duration: 2,
    price: 39,
    method: "Défusion cognitive + respiration physiologique + communication non violente",
    promise:
      "Un travail complet sur la colère : repérer vos signaux précurseurs, désamorcer le pic par la physiologie, défuser les pensées d’injustice et préparer la conversation qui répare. Vous repartez avec un protocole en quatre étapes utilisable en moins de dix minutes et un plan de vingt et un jours. Sobre, concret, sans promesse d’être « calmé » à vie.",
    outcomes: [
      "Reconnaître vos signaux précurseurs de colère avant le point de non-retour.",
      "Utiliser la respiration physiologique pour abaisser l’activation en quelques cycles.",
      "Prendre de la distance par défusion cognitive face aux pensées d’injustice.",
      "Formuler une demande claire avec les quatre temps de la communication non violente.",
      "Installer un plan de 21 jours avec détection quotidienne, protocole de descente et bilan hebdomadaire.",
    ],
    forWho:
      "Adultes dont la colère coûte cher — relations, travail, estime — et qui veulent des outils précis plutôt que des injonctions au calme. Aucun bagage nécessaire : le protocole est expliqué puis guidé pas à pas. Ce n’est pas pour vous si vous cherchez à apprendre à « gagner vos conflits » : l’objectif est de traverser la montée sans dégâts, pas de remporter des disputes. Ce n’est pas non plus pour vous si votre colère s’accompagne de gestes violents ou d’une détresse installée — un accompagnement professionnel spécialisé vient d’abord ; la méthode s’y ajoute, elle ne le remplace pas.",
    segments: [
      {
        t: "00:00 — 00:15",
        title: "Ouverture — anatomie d’une montée",
        objective:
          "À la fin de ce bloc, vous avez cartographié deux montées réelles et vous connaissez les trois étages du protocole.",
        content: P(
          "Bienvenue. Cette masterclass ne vous apprend pas à ne plus jamais vous fâcher : la colère est une émotion utile, elle signale une injustice, une limite franchie, un besoin non respecté. Ce qu’elle vous apprend, c’est à traverser la montée sans la laisser conduire — parce qu’une colère qui explose coûte cher, et une colère réprimée aussi. Deux heures de travail réel, sans prérequis : comprendre votre mécanique, pratiquer un protocole complet, repartir avec un plan de vingt et un jours. Si vous avez une tradition spirituelle, elle pourra nourrir votre pratique — sinon la méthode tient entièrement par elle-même. <strong>La colère signale une atteinte : elle ne doit pas conduire.</strong>",
          "Premier geste, tout de suite : rappelez-vous les deux dernières montées de colère qui vous ont coûté quelque chose — une parole lancée, un silence cassé, une nuit blanche à ressasser. Plus la scène est précise — jour, lieu, phrase exacte — plus le travail sera net : une mémoire floue produit un entraînement flou. On ne travaille pas « la colère » en général, on travaille des scènes datées ; c’est la première règle de la séance.",
          "Le mécanisme est le même pour tous. Une situation est interprétée comme une atteinte ; le corps mobilise en quelques secondes — chaleur, mâchoire serrée, cœur qui tape, envie de couper la parole ; la pensée se rétrécit sur l’injustice ; l’acte part avant la réflexion. Ce rétrécissement n’est pas un manque d’éducation : sous activation forte, la réflexion est réellement réduite — de la physiologie, pas de la morale. La méthode agit sur les trois étages : le corps d’abord, la pensée ensuite, la conversation enfin. Nous commençons par le corps : le plus rapide et le plus entraînable. <strong>On ne débat pas avec un corps en alerte : on le redescend d’abord.</strong>",
          "Un chargé de clientèle de 27 ans, en session de février, arrivait avec « je deviens quelqu’un d’autre au bureau » ; sa carte de deux scènes montrait la même signature — chaleur du cou, ton qui monte, phrase « toujours » — trois marqueurs avant toute explosion. C’est cette lisibilité qui change la position : ce qui semblait être un caractère devient un mécanisme avec des étapes, et un mécanisme se travaille. Objection honnête : « si je me contrôle, j’exploserai ailleurs » — le protocole ne comprime pas la colère : il la redescend, puis la convertit en conversation. <strong>Micro-instruction : écrivez vos deux scènes datées — déclencheur, réaction du corps, ce que vous avez fait</strong> — votre terrain d’entraînement pour toute la séance."
        ),
      },
      {
        t: "00:15 — 00:35",
        title: "La fenêtre de réponse : avant le point de non-retour",
        objective:
          "À la fin de ce bloc, vous connaissez vos signaux précurseurs et vous savez utiliser la respiration comme coupe-circuit.",
        content: P(
          "Entre le déclencheur et l’explosion, il existe une fenêtre — courte, réelle, entraînable. Tout le protocole tient dans cette fenêtre. Pour la voir, il faut connaître vos signaux précurseurs : chaleur au visage, mains qui se ferment, ton qui monte, envie d’interrompre, phrase qui commence par « toujours » ou « jamais ». Chacun a sa signature ; la vôtre se lit dans votre carte de l’ouverture. Repérez-la maintenant et nommez-la : c’est votre coupe-circuit. Le corps parle avant que la bouche ne parte : apprendre à lire ce langage, c’est gagner les secondes qui changent tout. <strong>Les signaux précèdent toujours l’explosion : votre travail commence là.</strong>",
          "Premier outil, physiologique : la respiration. Quand l’expiration dure plus longtemps que l’inspiration — quatre temps inspirés, six temps expirés — un signal de baisse remonte au système d’alarme : la menace se désamorce. Six cycles suffisent pour faire descendre nettement l’activation, et ils tiennent dans n’importe quelle salle de réunion. Ce geste s’entraîne hors crise — on répète l’exercice avant l’incendie ; une technique jamais répétée au calme ne se déclenche pas au pic. <strong>L’expiration longue est le frein du système d’alerte.</strong> Le frein est gratuit, invisible, disponible partout : personne dans la réunion ne voit vos six cycles — ils se pratiquent les yeux ouverts, entre deux phrases.",
          "Deuxième outil, temporel : la pause légitime. Demander dix minutes — « je reprends ce point après une pause » — n’est pas une fuite : c’est la décision qui protège la suite de la conversation. La règle du protocole : au-delà des premiers signaux, aucune réponse difficile ne part dans le pic. Une promesse faite à soi-même, froid — « je réponds à midi, pas au moment où ça monte » — vaut mieux que dix intentions de rester calme. Un technicien de maintenance de 34 ans, en session de mai, en a fait sa règle du jeudi : ses réunions de planning finissaient en accroches ; avec la phrase de pause préparée, trois réunions sur quatre se tenaient entières, la quatrième se reprenait à midi sans dégâts. Objection honnête : « demander une pause, c’est montrer que je craque » — c’est l’inverse qui se voit : celui qui pose une limite nette passe pour celui qui maîtrise. <strong>Une pause demandée à temps est une décision, pas un aveu.</strong> <strong>Micro-instruction : écrivez votre phrase de pause mot pour mot</strong> — elle devra être prête avant la prochaine montée, pas pendant."
        ),
      },
      {
        t: "00:35 — 00:55",
        title: "Défusion : vous avez la colère, elle ne vous a pas",
        objective:
          "À la fin de ce bloc, vous savez défuser les pensées de colère et distinguer l’injustice réelle de l’histoire construite.",
        content: P(
          "La colère se nourrit de pensées, et ces pensées méritent un traitement particulier : on ne les discute pas frontalement, on s’en défuse. La défusion cognitive repose sur une découverte simple : la phrase « il n’a pas le droit » prononcée sous tension n’est pas une vérité, c’est une phrase qui traverse — un événement mental, pas un ordre. Le travail consiste à la voir comme elle est : une production de l’esprit sous pression, pas un commandement à exécuter. Vous avez la colère ; elle ne vous a pas. <strong>Une pensée sous tension est un événement mental, pas un ordre.</strong>",
          "L’entraînement tient en trois gestes. Nommer : « il y a la pensée qu’il ne respecte pas mon travail » — au lieu de « il ne respecte pas mon travail ». Espacer : la phrase revient ? Elle est répétée une fois, puis retour à la respiration, sans débat intérieur. Tester : « cette pensée m’aide-t-elle à obtenir ce dont j’ai besoin, ou seulement à relancer le feu ? » — une pensée peut être juste et inutile en même temps. Ces trois gestes ne demandent ni de croire ni d’accepter quoi que ce soit : ils demandent de la distance — et la distance s’entraîne comme un muscle, à chaque montée un peu moins envahissante. <strong>Nommer, espacer, tester : la distance s’entraîne.</strong>",
          "Distinguez enfin l’injustice réelle de l’histoire construite. L’injustice réelle — une date déplacée sans prévenir, une limite franchie — appelle une conversation claire, que nous préparerons au prochain bloc. L’histoire construite — « il le fait exprès », « tout le monde me méprise » — appelle le même protocole, mais la conversation n’est plus le sujet. Une cheffe d’équipe de 44 ans, en session de mars, a mesuré la différence sur ses dix dernières montées : quatre relevaient d’un fait daté, six d’une lecture du regard des autres ; traiter les six par la défusion a réduit son volume de conflits de moitié, sans taire une seule injustice réelle. Objection : « et si la pensée est vraie ? » — alors elle survivra à la défusion, et elle deviendra le sujet d’une conversation solide au lieu d’un cri. <strong>Micro-instruction : écrivez la pensée dominante de votre dernière montée — « il y a la pensée que… »</strong> — c’est elle que nous traverserons en pratique guidée."
        ),
      },
      {
        t: "00:55 — 01:15",
        title: "Pratique guidée : traverser la montée",
        objective:
          "À la fin de ce bloc, vous avez traversé votre scène en imagination et vous avez une conversation prête en quatre temps.",
        content: P(
          "Vous pratiquez maintenant, vingt minutes, sur votre scène réelle — la plus coûteuse des deux notées à l’ouverture. Assis, pieds au sol, téléphone hors de la pièce. Le déroulé : <strong>1.</strong> Deux minutes de respiration quatre-six, jusqu’à la baisse nette du volume corporel. <br> <strong>2.</strong> Revenez dans la scène en imagination, juste avant le pic ; repérez votre signal précurseur — la signature repérée tout à l’heure. <br> <strong>3.</strong> Ancrage sensoriel 5-4-3-2-1 : cinq choses vues, quatre contacts sentis, trois sons, deux odeurs, une respiration complète — retour dans la pièce réelle, où la conversation n’a pas encore tourné.",
          "<strong>4.</strong> Défusion : nommez la pensée dominante — « il y a la pensée que… » — jusqu’à ce qu’elle sonne comme une phrase et plus comme un verdict. <br> <strong>5.</strong> Préparez la conversation en quatre temps : le fait sans adjectif (« la date a été déplacée sans qu’on m’en parle »), l’effet ressenti — nommé, sans accusation —, le besoin derrière (respect, prévisibilité, reconnaissance), la demande concrète et vérifiable (« à l’avenir, préviens-moi avant de changer une date »). Une demande qui ne dit pas ce qu’elle veut n’est pas une demande : c’est un reproche déguisé. <br> <strong>6.</strong> Trois cycles de respiration, puis une note de deux lignes : votre phrase de pause, et la première phrase que vous direz réellement.",
          "Le critère de réussite n’est pas de ne plus ressentir la colère dans la scène : c’est d’avoir traversé la montée avec un protocole complet et une conversation prête. C’est ce geste-là, répété, qui change les semaines suivantes. <strong>Une scène traversée en imagination entraîne la scène réelle.</strong> Si la colère monte trop fort pendant l’exercice, revenez à l’étape un — la respiration — et raccourcissez : une séance interrompue à temps est une séance réussie, le corps apprend surtout que vous savez arrêter. Et notez après coup l’intensité maximale atteinte, sur dix : ce chiffre, repris chaque semaine, sera votre mesure de progrès la plus honnête."
        ),
      },
      {
        t: "01:15 — 01:25",
        title: "Intégration — ce que la colère dit de vous",
        objective:
          "À la fin de ce bloc, vous savez lire ce que chaque montée protège et régler les cas courants.",
        content: P(
          "Une colère récurrente dit toujours quelque chose de sérieux : une limite franchie depuis longtemps, un besoin répété sans réponse, une fatigue qui abaisse le seuil de tolérance. Le protocole ne se réduit pas à désamorcer : il sert aussi à lire. Après chaque montée traversée, une question s’ajoute au carnet : « quelle limite ou quel besoin cette colère protégeait-elle ? » La réponse oriente la conversation suivante — et parfois la décision : dire non, déléguer, redéfinir un cadre. <strong>La colère protège quelque chose : apprenez à lire quoi.</strong> Sans cette lecture, le protocole reste une soupape ; avec elle, il devient une boussole.",
          "Trois réglages courants. Si les montées deviennent quotidiennes mais baissent d’intensité après chaque protocole, le problème est environnemental — cherchez la source, pas seulement la soupape. Si la colère se retourne contre vous après coup en auto-reproches, reprenez le carnet du soir avec une seule ligne factuelle, sans procès. Si une montée a déjà explosé, le protocole s’applique aussi après : respiration, défusion, puis réparation en un geste concret — une phrase de reprise vaut mieux qu’une semaine de silence. Une infirmière de bloc de 38 ans, en session de juin, a retrouvé dans son carnet la même limite notée dix fois — des demandes de changement d’horaire tombées sans réponse ; la conversation préparée en quatre temps a fait ce que dix descentes ne pouvaient pas faire : régler la source. <strong>Régler la source fait plus que dix descentes.</strong>",
          "Une limite honnête : si la colère dégrade durablement vos relations ou votre travail, ou si elle s’accompagne de gestes qui font peur, ce travail s’ajoute à un accompagnement professionnel — il ne le remplace pas. Rien dans cette séance ne sert à excuser une parole blessée : la réparation fait partie de la méthode, pas à côté. Objection fréquente : « je ne veux pas analyser, je veux juste que ça cesse » — le protocole fait les deux : la descente d’abord, la lecture ensuite ; la seconde rend la première de moins en moins nécessaire. <strong>La descente d’abord, la lecture ensuite : les deux se nourrissent.</strong> <strong>Micro-instruction : écrivez, pour votre montée la plus récente, la limite ou le besoin qu’elle protégeait</strong> — une ligne, sans jugement ni procès."
        ),
      },
      {
        t: "01:25 — 01:35",
        title: "Pause — descente du feu",
        objective:
          "À la fin de ce bloc, vous êtes redescendu du pic et vous savez réutiliser cette micro-descente avant toute conversation difficile.",
        content: P(
          "Dix minutes sans écran. Levez-vous, marchez — l’activation du corps part par le mouvement, pas par la pensée. Détachez la mâchoire, faites tourner les épaules, buvez de l’eau. Trois cycles de respiration quatre-six au bord de la fenêtre, sans objectif. Au retour, une ligne : où le feu s’est posé dans votre corps pendant la marche. Cette micro-descente est réutilisable avant toute conversation difficile."
        ),
      },
      {
        t: "01:35 — 01:50",
        title: "Votre plan 21 jours — désamorcer avant d’exploser",
        objective:
          "À la fin de ce bloc, vous repartez avec un plan de vingt et un jours daté : détection, protocole complet, lecture.",
        content: P(
          "Trois semaines, une progression. Semaine un — la détection : chaque soir, trois lignes sur les montées du jour — déclencheur, signal précurseur, protocole appliqué ou non —, et deux entraînements quotidiens de respiration quatre-six, hors crise, deux minutes. Objectif : connaître votre signature mieux qu’elle ne vous surprend. <strong>Repérer la montée tôt, c’est déjà la moitié du travail.</strong> Une signature connue n’a plus la force de surprise — et sans surprise, il reste une fenêtre ouverte.",
          "Semaine deux — le protocole complet : chaque montée notable traverse les quatre étapes — respiration, ancrage, défusion, demande en quatre temps — en simulation d’abord, en réel dès que possible ; la pause légitime devient systématique au-delà des premiers signaux. Semaine trois — la lecture : à chaque montée traversée, la question du carnet — « quelle limite, quel besoin ? » — et, une fois dans la semaine, une conversation préparée en quatre temps, tenue réellement, même modeste. Le jalon final : relire les vingt et un jours et écrire trois lignes honnêtes — ce qui a fait baisser l’intensité, ce qui n’a rien fait, ce que vous gardez.",
          "Un exemple de tenue : un responsable logistique de 41 ans, en session d’avril, détectait sa signature — mâchoire, puis ton — dès la semaine un ; en semaine deux, ses six montées ont toutes été traversées en simulation ; en semaine trois, deux conversations réelles ont réglé la source. Il ne s’est pas « calmé » : il est devenu difficile à surprendre. Objection honnête : « et si je replonge au bout de deux jours ? » — c’est prévu : un plan n’est pas une ligne descendante mais un entraînement, les retours font partie de la courbe. Et le critère de suite, sans détour : si après trois semaines les montées restent explosives ou si les dégâts s’accumulent, ajoutez un accompagnement professionnel au protocole. La méthode et le suivi ne s’opposent jamais ; ils se renforcent — dans cet ordre ou l’autre. <strong>Micro-instruction : écrivez vos deux créneaux de respiration hors crise et la date de votre première conversation</strong> — deux mots dans l’agenda réel, dès ce soir."
        ),
      },
      {
        t: "01:50 — 02:00",
        title: "Questions et clôture",
        objective:
          "À la fin de ce bloc, vous avez des réponses actionnables et vous savez où commencer dès demain.",
        content: P(
          "Trois questions reviennent toujours. « Et si l’autre ne joue pas le jeu ? » — le protocole ne dépend pas de la réponse de l’autre : la demande en quatre temps est faite pour tenir debout même face à un refus ; ce que l’autre en fait relève de son territoire. « La colère ne sert-elle pas à quelque chose ? » — si : elle signale et elle protège ; c’est précisément pourquoi on la lit au lieu de la taire ou de la lâcher. « Et si je replonge au bout de deux jours ? » — c’est prévu : un plan n’est pas une ligne descendante, c’est un entraînement ; les jours de retour font partie de la courbe, ils ne l’annulent pas.",
          "Clôture. Vous repartez avec trois choses : votre signature de montée, nommée par écrit ; un protocole complet de quatre étapes que vous savez mener en moins de dix minutes ; un plan daté de vingt et un jours avec sa règle de pause. La colère ne se chasse pas : elle se traverse — et, bien traversée, elle cesse de coûter cher. Demain : deux minutes de respiration hors crise, et le carnet du soir. Le replay reste disponible trente jours pour refaire la pratique guidée en autonomie."
        ),
      },
    ],
    bonus: [
      "Le PDF « Protocole en 4 étapes » : signaux précurseurs, respiration, défusion, demande en quatre temps.",
      "L’audio guidé « Traverser la montée » (20 minutes), à réécouter avant les conversations difficiles.",
      "Le carnet de détection 21 jours, prêt à imprimer ou à recopier.",
      "Le replay intégral accessible 30 jours, avec les timecodes de chaque bloc.",
    ],
    upsellFormation: "formation-3-tout-public",
    upsellNote:
      "La formation F3 « Tout public » prolonge ce travail sur 24 épisodes : la défusion et la communication non violente y sont entraînées dans d’autres contextes — stress, sommeil, relations. Le même cadre séculier, la même exigence de pratique, ouvertes à toutes les convictions.",
  },

  /* ————————————————— 3. Culpabilité — auto-compassion ————————————————— */
  {
    slug: "mc-culpabilite-auto-compassion",
    title: "Culpabilité : apprendre l’auto-compassion",
    tagline:
      "Deux heures pour trier l’alarme utile de l’écrasement, entraîner une voix d’allié et dire ce qui tourne en boucle — fermeté bienveillante, zéro complaisance.",
    pillar: "public",
    voie: "universel",
    pairSlug: "mc-culpabilite-tawba-trois-actes",
    audience: "Adultes de toute culture et conviction, sans prérequis religieux",
    duration: 2,
    price: 39,
    method: "Auto-compassion structurée + restructuration de l’autocritique + lettre non envoyée",
    promise:
      "Un travail complet sur la culpabilité : distinguer l’alarme utile de l’écrasement, entraîner la voix d’allié, restructurer l’autocritique et dire complètement ce qui tourne en boucle par la lettre non envoyée. Vous repartez avec une pratique guidée que vous savez mener seul et un plan de vingt et un jours. Sobre, concret, sans complaisance ni flagellation.",
    outcomes: [
      "Différencier la culpabilité utile, qui répare, et l’autocritique toxique, qui écrase.",
      "Appliquer les trois composantes de l’auto-compassion sur une situation réelle.",
      "Restructurer une phrase d’autocritique en énoncé juste et actionnable.",
      "Écrire une lettre de compassion qui n’attend aucune réponse.",
      "Installer un plan de 21 jours avec rituel d’auto-compassion quotidien et jalons de suivi.",
    ],
    forWho:
      "Adultes qui ruminent des fautes réelles ou supposées, dont la voix intérieure est plus dure que celle qu’ils emploieraient avec un proche. Aucun bagage nécessaire. Ce n’est pas pour vous si vous cherchez une méthode pour culpabiliser les autres plus efficacement, ou si la culpabilité s’inscrit dans un état dépressif durable avec idées noires — un suivi médical ou psychothérapeutique vient alors d’abord ; ce travail peut l’accompagner, il ne le remplace pas.",
    segments: [
      {
        t: "00:00 — 00:15",
        title: "Ouverture — la voix qui vous juge",
        objective:
          "À la fin de ce bloc, vous avez écrit votre phrase de juge mot pour mot et vous connaissez le cadre et ses limites.",
        content: P(
          "Bienvenue. Cette masterclass ne promet pas de vous débarrasser de toute culpabilité : la culpabilité utile existe — elle signale un tort, elle pousse à réparer. Ce qu’elle vous apprend : distinguer cette alarme légitime de l’autocritique qui écrase, et remplacer le juge intérieur par une voix d’allié. Deux heures de travail réel, sans prérequis culturel ni religieux : comprendre votre mécanisme, pratiquer l’auto-compassion en direct, repartir avec un plan de vingt et un jours. <strong>La culpabilité utile répare ; l’écrasement rumine.</strong> Nous ne cherchons pas à vous absoudre : un esprit accablé ne répare rien.",
          "Premier geste, tout de suite. Rappelez-vous la scène récente sur laquelle votre voix intérieure est la plus dure — une faute réelle, une décision regrettée, un « je n’aurais pas dû ». Écrivez la phrase exacte qu’elle vous répète, mot pour mot : « tu aurais dû… », « tu es le genre de personne qui… ». Ce papier est votre matériel de travail ; nous le traiterons, phrase par phrase, sans l’effacer ni le plaider.",
          "Pourquoi la voix d’allié marche-t-elle ? La recherche sur l’autocritique est claire : se flageller mobilise les circuits de la menace — on se défend, on fuit, on rumine ; se parler en allié mobilise l’apaisement — on peut enfin regarder les faits et agir. Un comptable de 39 ans, en session de septembre, répétait « tu as ruiné leur confiance » après une erreur de reporting ; sa phrase restructurée tenait en deux lignes : « j’ai fait une erreur datée, je l’ai signalée, je propose la correction demain » — même faute, même responsabilité, un plan au lieu d’un procès. <strong>La voix d’allié ne retire pas la responsabilité : elle la rend exécutable.</strong>",
          "Sur le cadre : l’auto-compassion n’est pas de l’indulgence molle — les personnes qui se traitent avec fermeté bienveillante réparent davantage et ruminent moins. Et une limite honnête : si la culpabilité s’accompagne d’une humeur effondrée depuis des semaines ou d’idées noires, ce travail s’ajoute à un suivi professionnel, il ne le remplace pas. Si vous avez une tradition spirituelle, elle pourra nourrir votre pratique — sinon la méthode tient entièrement par elle-même. Objection fréquente : « me parler gentiment, c’est me déresponsabiliser » — c’est l’inverse : la peur paralyse, la voix stable permet d’agir. <strong>La dureté paralyse, la clarté répare.</strong> <strong>Micro-instruction : écrivez votre phrase de juge mot pour mot, en la datant</strong> — votre matériel de travail ; nous la traiterons sans l’effacer ni la plaider."
        ),
      },
      {
        t: "00:15 — 00:35",
        title: "Deux culpabilités : l’alarme et l’écrasement",
        objective:
          "À la fin de ce bloc, vous savez trier chaque culpabilité avec le test en trois questions : alarme ou écrasement.",
        content: P(
          "Il existe deux régimes de culpabilité, et les confondre coûte cher. La première est une alarme : elle suit un tort réel, nommable, réparable. Elle dit : « tu as blessé, tu as manqué, tu peux réparer » — et elle se dissout quand la réparation est faite. La seconde est un écrasement : elle ne parle pas d’un acte mais d’une identité — « je suis quelqu’un de mauvais » — et elle ne propose rien d’autre que la punition. La première répare ; la seconde rumine. <strong>L’alarme parle d’un acte ; l’écrasement parle d’une identité.</strong> Cette différence de grammaire est le test le plus rapide : une culpabilité qui nomme un fait peut finir, une culpabilité qui condamne une personne ne finit jamais.",
          "Le test de tri tient en trois questions, à poser à chaque culpabilité. <strong>1.</strong> Y a-t-il un fait précis derrière — une action, une date, une personne réelle ? Si la réponse est floue (« je suis nul en général »), c’est de l’écrasement. <strong>2.</strong> Peut-elle être réparée, même partiellement — une excuse, un geste, un changement de conduite ? Si oui, l’alarme est utile : on agit. <strong>3.</strong> La rumination améliore-t-elle quoi que ce soit ? Si non, elle n’est pas de la responsabilité : c’est de la punition sans procès.",
          "Les recherches sur l’autocritique sont claires : la rumination renforce le circuit qu’elle prétend corriger — on répète la faute jusqu’à en faire un personnage. La restructuration, outil central de la suite, ne consiste pas à se dire « tout va bien » : elle consiste à reformuler juste — ni plus noir que le réel, ni plus doux que la vérité. Une professeure de 45 ans, en session de novembre, ruminait une remarque maladroite faite à une collègue six mois plus tôt ; le test de tri l’a classée en trois secondes : fait daté — oui, réparable — une conversation encore possible, rumination utile — non ; l’alarme a rendu son verdict, la semaine a changé de couleur. Appliquez le test de tri à votre phrase de l’ouverture : alarme ou écrasement ? Objection honnête : « et si je me crois coupable à tort ? » — le test répond : un fait flou, une réparation impossible et une rumination stérile désignent l’écrasement, quelle que soit l’intensité du sentiment. <strong>Micro-instruction : écrivez le verdict du test en une ligne — alarme ou écrasement, et pourquoi</strong> — il nous servira au prochain bloc."
        ),
      },
      {
        t: "00:35 — 00:55",
        title: "L’auto-compassion : trois gestes entraînés",
        objective:
          "À la fin de ce bloc, vous connaissez les trois composantes de l’auto-compassion et vous avez entraîné la formule de l’allié.",
        content: P(
          "L’auto-compassion s’entraîne comme un geste technique, en trois composantes bien définies. Première : la clarté — voir ce qui se passe sans amplifier ni fuir : « il y a de la honte, il y a de la culpabilité, et c’est lourd en ce moment ». Nommer sans dramatiser, c’est déjà desserrer. Deuxième : l’humanité commune — reconnaître que la faute, l’imperfection, la décision regrettée ne vous excluent pas de l’espèce humaine : elles sont le lot partagé de toute vie ; l’isolement de la honte se nourrit précisément de l’idée inverse. <strong>Nommer sans dramatiser, c’est déjà desserrer.</strong>",
          "Troisième : la bienveillance active — se parler comme on parlerait à un proche dans la même situation, et poser un geste qui le prouve : une main sur la poitrine, une phrase d’allié, une pause réelle. Ce n’est pas de l’auto-apaisement décoratif : le geste physique et la voix douce activent des circuits d’apaisement bien documentés par la recherche — le corps apprend la sécurité avant que la pensée y consent. C’est l’ordre qui compte : d’abord le corps, ensuite la voix, enfin les faits — à l’envers, ce sont des paroles en l’air ; à l’endroit, c’est un appui. <strong>D’abord le corps, ensuite la voix, enfin les faits.</strong>",
          "Ce triptyque se condense en une phrase, la formule de l’allié : « C’est difficile en ce moment — c’est humain — et que puis-je faire pour m’aider maintenant ? » Trois segments : constat, humanité, action. Elle se répète partout : avant un message difficile, après une faute, au réveil d’une nuit de rumination. Un cadre de 51 ans, en session de février, l’a fixée en post-it sur son écran ; sept semaines plus tard, il rapportait une nuance décisive : « la phrase ne m’excuse pas, elle me remet en état de travailler ». Entraînez-la maintenant trois fois, à voix intérieure, sur la phrase écrite à l’ouverture — pas pour y croire encore, pour la connaître. Objection honnête : « cela me semble artificiel » — tout entraînement paraît artificiel avant de paraître réflexe ; la dureté intérieure aussi s’est apprise, elle, et personne ne s’en est plaint. C’est elle qui ouvrira la pratique guidée. <strong>Micro-instruction : écrivez la formule de l’allié adaptée à vos mots</strong> — constat, humanité, action, dans cet ordre, en une ligne."
        ),
      },
      {
        t: "00:55 — 01:15",
        title: "Pratique guidée : du juge à l’allié",
        objective:
          "À la fin de ce bloc, vous avez pratiqué la séquence complète du juge à l’allié et restructuré votre phrase par écrit.",
        content: P(
          "Vous pratiquez maintenant, vingt minutes, sur la scène de l’ouverture. Assis, pieds au sol, une main libre, téléphone hors de la pièce. Le déroulé : <strong>1.</strong> Deux minutes de respiration quatre-six, l’expiration longue pour abaisser le niveau d’alerte. <br> <strong>2.</strong> Rappelez la scène en imagination, sans la rejouer à l’infini : deux ou trois détails, puis stop. Nommez ce qui monte — honte, culpabilité, agacement — sans amplification. <br> <strong>3.</strong> Posez une main sur la poitrine ou le ventre, chaleur consciente, dix secondes : c’est le geste de l’allié, répété jusqu’à devenir réflexe.",
          "<strong>4.</strong> La formule de l’allié, trois fois, en la remplaçant par vos mots si besoin : « C’est difficile en ce moment — c’est humain — et que puis-je faire pour m’aider maintenant ? » <br> <strong>5.</strong> Restructurez votre phrase de juge par écrit : la pensée originale mot pour mot ; les faits réels qui la soutiennent ; les faits qu’elle ignore ; puis l’énoncé juste — ni absous, ni condamné. Calibre d’exemple : « J’ai manqué de lucidité ce jour-là, comme il m’arrive parfois ; je peux m’excuser auprès de la personne concernée et changer la conduite à partir d’aujourd’hui. » <br> <strong>6.</strong> Trois cycles de respiration, et une note de deux lignes : intensité de la culpabilité avant et après, sur dix.",
          "Le critère n’est pas de ne plus sentir la faute : c’est d’avoir une voix d’allié entraînée et un énoncé juste sur papier. La culpabilité utile gardera son rôle — l’écrasement, lui, perd son poste. <strong>Un énoncé juste se défend devant un témoin honnête.</strong> Si la honte monte plus vite que la séance, raccourcissez : l’étape trois, le geste, peut suffire aujourd’hui ; la restructuration attendra demain — une pratique interrompue à temps est une pratique réussie. Et si l’énoncé juste sonne encore faux à la relecture, c’est normal : la voix d’allié est en cours d’installation, elle se fiera aux faits écrits avant de se fier au ressenti."
        ),
      },
      {
        t: "01:15 — 01:25",
        title: "Intégration — la lettre non envoyée",
        objective:
          "À la fin de ce bloc, vous savez écrire la lettre non envoyée et savoir couper si l’émotion déborde.",
        content: P(
          "Dernier outil, le plus éprouvant et le plus libérateur : la lettre non envoyée. Elle s’écrit à soi-même, ou à la personne concernée — elle ne partira jamais. Sa fonction n’est pas de convaincre : c’est de dire complètement ce que la rumination répète en boucle, jusqu’à ce qu’il n’y ait plus rien à répéter. Le papier tient ce que l’esprit ne peut pas porter indéfiniment. <strong>Ce qui est dit complètement cesse de tourner en boucle.</strong> La rumination vit du non-dit : elle répète parce que rien n’a été dit entier.",
          "Le format : une page maximum. Les faits tels que vous les voyez ; ce que vous ressentez, nommé sans détour ; ce que vous auriez voulu faire autrement, précisément ; ce que vous faites maintenant — la réparation réelle ou symbolique ; et une phrase d’allié en clôture. Écrivez-la cette semaine, en une seule fois si possible, sans la relire le même jour. Beaucoup constatent qu’après une lettre complète, la boucle perd son carburant : la phrase de juge revient, mais plus creuse. Une mère de famille de 36 ans, en session de mars, y a consacré quarante minutes après des années de ruminations sur une dispute familiale ; son bilan en deux lignes : « j’ai tout dit, rien n’a changé dehors, et pourtant la boucle s’est tue » — la lettre ne répare pas l’autre, elle clôt le procès intérieur.",
          "Si la lettre ouvre des émotions très fortes — pleurs abondants, détresse qui déborde — coupez, respirez, revenez un autre jour. Et si la détresse dure plusieurs jours, ce signal mérite un accompagnement professionnel, comme tout signal massif et durable : la lettre travaille, elle ne soigne pas seule. Objection honnête : « écrire des choses dures, n’est-ce pas raviver ? » — c’est l’inverse qu’on observe : la douleur nommée et contenue se dépose ; la douleur refoulée revient sans rendez-vous. <strong>La douleur programmée pèse moins que la douleur surprise.</strong> <strong>Micro-instruction : écrivez les cinq rubriques de votre lettre — faits, ressenti, regrets, réparation, allié</strong> — cinq titres suffisent ce soir ; l’écriture complète vient dans la semaine."
        ),
      },
      {
        t: "01:25 — 01:35",
        title: "Pause — la bienveillance en mouvement",
        objective:
          "À la fin de ce bloc, vous avez ancré le geste de l’allié dans le corps et vous savez le réutiliser debout.",
        content: P(
          "Dix minutes sans écran. Levez-vous, étirez-vous, marchez quelques minutes ; la main sur la poitrine dix secondes, deux ou trois fois — le geste de l’allié, en version debout. Buvez de l’eau, laissez les émotions de la pratique se déposer sans les commenter. Au retour, une ligne : ce qui a le plus desserré — la respiration, le geste, ou l’énoncé juste."
        ),
      },
      {
        t: "01:35 — 01:50",
        title: "Votre plan 21 jours — changer la voix intérieure",
        objective:
          "À la fin de ce bloc, vous repartez avec un plan de vingt et un jours : détection, traitement, installation.",
        content: P(
          "Trois semaines, une progression. Semaine un — la détection : chaque fois que la voix de juge monte, la noter mot pour mot dans le carnet, puis lui appliquer le test de tri — alarme ou écrasement ; deux entraînements quotidiens de la formule de l’allié, matin et soir, une minute. Objectif : entendre la voix plus tôt qu’elle ne vous emporte. <strong>Entendre la voix plus tôt, c’est lui retirer la surprise.</strong> Une phrase notée à son début est un matériau ; la même phrase à son paroxysme est un verdict.",
          "Semaine deux — le traitement : la restructuration par écrit deux fois dans la semaine ; la lettre non envoyée une fois, en une séance ; la réparation identifiée à l’alarme utile posée en un geste concret, si elle existe. Semaine trois — l’installation : la formule de l’allié devient le réflexe de sortie de rumination ; une action par jour qui nourrit la vision d’un soi capable — petite, datée, cochée ; et la règle de relance : jour manqué, jour repassé, jamais rattrapé. Le jalon final : relire le carnet et écrire trois lignes honnêtes — ce qui a baissé l’intensité, ce qui n’a rien fait, ce que vous gardez.",
          "Un exemple de tenue : un père de famille de 42 ans, en session de mai, tenait sa détection sur les notes de son téléphone : dix-sept phrases de juge notées en semaine un, neuf en semaine deux, quatre en semaine trois — la courbe n’a pas été droite, elle a été réelle. Objection honnête : « trois semaines pour une voix de trente ans ? » — on ne supprime pas une voix si ancienne ; on lui retire la première et la dernière parole, et c’est déjà une autre vie. Et le critère de suite : si l’autocritique reste massive, si la honte envahit plusieurs domaines de vie, ou si l’humeur s’effondre — ajoutez un accompagnement professionnel. La méthode et le suivi se renforcent mutuellement ; ils ne s’opposent jamais. <strong>Micro-instruction : écrivez les deux heures d’entraînement de la formule et la date de votre lettre</strong> — trois mots dans l’agenda, dès ce soir."
        ),
      },
      {
        t: "01:50 — 02:00",
        title: "Questions et clôture",
        objective:
          "À la fin de ce bloc, vous avez des réponses à vos questions et vous savez où commencer dès demain matin.",
        content: P(
          "Trois questions reviennent toujours. « N’est-ce pas se complaire dans l’excuse ? » — l’auto-compassion ne supprime pas la responsabilité : elle la rend possible ; un écrasé ne répare pas, un allié oui. « Et si la faute est grave ? » — le protocole s’applique d’autant plus : clarté sur le fait, réparation réelle, et la dignité de ne pas se punir indéfiniment au-delà de ce qui est réparable. « Combien de temps pour changer une voix aussi ancienne ? » — les recherches montrent que l’autocritique s’atténue avec l’entraînement en semaines, pas en séances ; votre carnet tiendra la courbe.",
          "Clôture. Vous repartez avec trois choses : votre phrase de juge, écrite et restructurée en énoncé juste ; la formule de l’allié, entraînée en séance et prête pour la semaine ; un plan daté de vingt et un jours avec sa lettre non envoyée à venir. La culpabilité utile gardera son poste d’alarme ; l’écrasement, lui, perd son autorité à mesure que la voix d’allié s’installe. Demain : une minute matin, une minute soir. Le replay reste disponible trente jours pour refaire la pratique guidée en autonomie."
        ),
      },
    ],
    bonus: [
      "Le PDF « Test de tri et formule de l’allié » : les trois questions, la séquence complète.",
      "Le modèle de lettre non envoyée, avec les cinq rubriques et la consigne de clôture.",
      "L’audio guidé « Du juge à l’allié » (20 minutes), pour refaire la séance en autonomie.",
      "Le replay intégral accessible 30 jours, avec les timecodes de chaque bloc.",
    ],
    upsellFormation: "formation-3-tout-public",
    upsellNote:
      "La formation F3 « Tout public » reprend l’auto-compassion et la restructuration sur 24 épisodes guidés, avec d’autres terrains d’application : émotions, sommeil, relations. Le même cadre séculier, ouvert à toutes les convictions et à leur absence.",
  },

  /* ————————————————— 4. Deuil — traverser la perte ————————————————— */
  {
    slug: "mc-deuil-traverser-la-perte",
    title: "Deuil : traverser la perte",
    tagline:
      "Deux heures pour comprendre votre oscillation, donner un contenant à la vague et continuer le lien — sans calendrier imposé ni « tourner la page ».",
    pillar: "public",
    voie: "universel",
    pairSlug: "mc-deuil-mer-de-l-ame",
    audience: "Adultes de toute culture et conviction, sans prérequis religieux",
    duration: 2,
    price: 39,
    method: "Modèle dual du deuil + ritualisation + écriture du lien continu",
    promise:
      "Un travail complet sur le deuil : comprendre votre oscillation naturelle entre chagrin et restauration, donner un contenant à la vague par le rituel, et continuer le lien au lieu de le taire. Vous repartez avec un rituel que vous savez mener seul et un plan de vingt et un jours qui prépare les dates sensibles. Sobre, concret, sans calendrier imposé.",
    outcomes: [
      "Expliquer le modèle dual du deuil : les vagues de chagrin et les pauses de restauration.",
      "Cartographier vos deux journées types et ce qui déclenche chaque orientation.",
      "Mener seul un rituel court et reproductible pour accueillir la vague sans être emporté.",
      "Écrire au lien continu — lettre, phrases, liste — ce qui reste et ce qui se dépose.",
      "Installer un plan de 21 jours avec jalons de mémoire et préparation des dates sensibles.",
    ],
    forWho:
      "Adultes qui traversent un deuil — personne, relation, projet de vie, santé — et qui veulent des appuis concrets sans injonction au « tourner la page ». Aucun bagage nécessaire. Ce n’est pas pour vous si vous attendez un calendrier de guérison : le deuil n’en obéit pas. Ce n’est pas non plus le bon moment si des idées noires sont présentes, si vous ne mangez ou ne dormez plus depuis des semaines, ou si le quotidien ne se tient plus — prenez d’abord un rendez-vous médical ou psychothérapeutique ; cette séance l’accompagne, elle ne le remplace jamais.",
    segments: [
      {
        t: "00:00 — 00:15",
        title: "Ouverture — votre deuil, vos vagues",
        objective:
          "À la fin de ce bloc, vous avez nommé votre deuil par écrit et vous connaissez le cadre et ses limites.",
        content: P(
          "Bienvenue. Cette masterclass ne promet ni d’aller vite, ni d’« aller mieux » selon un calendrier qui ne vous appartient pas. Le deuil n’est pas un problème à résoudre : c’est un processus à traverser, et la recherche en psychologie du deuil le décrit de mieux en mieux — ses vagues, ses pauses, ses rebonds. Ce que cette séance vous donne : une carte du terrain, des outils pour accueillir les vagues sans être emporté, et un plan des vingt et un prochains jours. Aucun prérequis culturel ni religieux ; si vous avez une tradition spirituelle, elle pourra nourrir votre pratique — sinon la méthode tient entièrement par elle-même. <strong>Le deuil ne se résout pas : il se traverse, avec des appuis.</strong>",
          "Premier geste, tout de suite : écrivez en une phrase ce que vous traversez — la perte nommée, et ce que les dernières semaines ont fait de vos journées. Ne cherchez pas le mot juste : cherchez le mot vrai. Ce papier restera le vôtre ; il servira de point de départ au travail écrit de la séance.",
          "Une limite posée avec le plus grand sérieux, dès l’ouverture : cette séance accompagne le deuil ordinaire ; elle ne remplace jamais un suivi médical ou psychothérapeutique. Si des idées noires sont présentes, si vous ne mangez plus ou ne dormez plus depuis des semaines, si le quotidien ne se tient plus — prenez rendez-vous maintenant, pas après la masterclass ; la méthode viendra en appui, jamais à la place.",
          "Pourquoi des outils sur un terrain que rien ne contrôle ? Parce que les vagues se traversent mieux quand on sait nager un peu. Un veuf de 66 ans, en session de novembre, résumait son apport en une phrase : « je ne contrôle pas les vagues, je sais maintenant qu’elles finissent » — cette certitude-là est ce qui empêche de se noyer dans la suivante. Objection honnête : « rien ne remplacera cette personne » — exact, et rien dans cette séance ne le prétend : les outils n’effacent pas la perte, ils rendent les journées tenables pendant qu’elle se traverse. <strong>Les vagues finissent : c’est la première certitude que la méthode installe.</strong> <strong>Micro-instruction : relisez votre phrase du début et ajoutez une ligne — votre apprentissage pour trois semaines</strong> — deux lignes au total, elles ouvrent la cartographie du prochain bloc."
        ),
      },
      {
        t: "00:15 — 00:35",
        title: "Le modèle dual : vagues et pauses",
        objective:
          "À la fin de ce bloc, vous expliquez le modèle dual du deuil et vous avez cartographié vos deux journées types.",
        content: P(
          "Les travaux sur le deuil ont rendu service à des millions de personnes en décrivant un mécanisme simple : l’esprit oscille. D’un côté, l’orientation perte — les moments où le chagrin affleure : souvenirs, objets, dates, absence. De l’autre, l’orientation restauration — les moments où la vie reprend : démarches, travail, repas, un fou rire inattendu qui surprend et parfois culpabilise. L’oscillation entre les deux n’est ni une inconstance ni une trahison : c’est la manière normale dont un être humain traverse une perte. <strong>L’oscillation n’est pas une trahison : c’est la voie normale.</strong> La recherche nomme ces deux courants — perte et restauration — et les deux protègent, chacune à sa manière.",
          "Ce modèle change deux choses. D’abord, il retire la culpabilité des pauses : rire un après-midi, ne pas penser à la personne pendant une heure, se concentrer sur un dossier — ce n’est pas oublier ; c’est la moitié saine du processus. Ensuite, il retire la honte des vagues : un effondrement dans un couloir, six mois après, ne signale pas une régression — les vagues ne respectent pas les calendriers ; elles s’espacent et s’adoucissent avec le temps, sans disparaître jamais tout à fait. Comme la marée, elles ne se commandent pas : on apprend à reconnaître leurs horaires. <strong>Rire pendant un deuil n’est pas oublier : c’est la moitié saine.</strong> Cette autorisation desserre ce que la volonté seule n’atteint pas.",
          "Votre travail de cartographie : sur la semaine écoulée, notez deux journées types — une journée à dominante perte, une à dominante restauration. Pour chacune : ce qui a déclenché l’orientation — un objet, une chanson, une tâche, une personne —, et ce qui a aidé ou aggravé. Une femme de 49 ans, en session d’octobre, a découvert dans sa carte un régulateur inattendu : préparer le dîner basculait sa journée en restauration ; deux semaines plus tard, ce repas devenu rituel de lien comptait parmi ses appuis les plus fiables. Cette carte n’est pas décorative : le plan de vingt et un jours se construira dessus, pour respecter vos deux régimes au lieu de les combattre. Objection honnête : « cataloguer le chagrin, n’est-ce pas le rendre technique ? » — c’est le rendre navigable : le mécanisme décrit ne réduit pas la douleur, il lui retire sa dimension de piège. Le deuil se traverse mieux quand on cesse de lutter contre sa propre oscillation. <strong>Micro-instruction : écrivez vos deux journées types et leurs déclencheurs</strong> — deux colonnes, perte et restauration ; nous construirons le plan dessus."
        ),
      },
      {
        t: "00:35 — 00:55",
        title: "Ritualiser : donner un contenant à la douleur",
        objective:
          "À la fin de ce bloc, vous savez construire un rituel de contenant : durée, lieu, geste, fin.",
        content: P(
          "La douleur du deuil déborde quand elle n’a pas de contenant — elle surgit n’importe où, n’importe quand, et la vie se met à craindre ses propres couloirs. La réponse la mieux établie, toutes cultures confondues, est la ritualisation : un geste court, reproductible, choisi par vous, qui donne à la vague une heure, un lieu, une forme. Toutes les cultures ont inventé ce contenant ; la même architecture fonctionne en version entièrement séculière, et c’est celle-ci que nous construisons. <strong>La vague contenue dans une heure cesse d’occuper toutes les heures.</strong>",
          "Un rituel de deuil tient en quatre éléments : une durée fixe — dix à vingt minutes ; un lieu stable — une chaise près de la fenêtre, une table avec la photo ou l’objet ; un geste simple — allumer une bougie, tenir l’objet, disposer une fleur ; et une fin claire — souffler la bougie, ranger l’objet, dire une phrase de sortie. La fin est aussi importante que le début : le rituel contient la vague, il ne l’ouvre pas sans fond. En dehors de l’heure de rituel, la vague qui surgit ailleurs est accueillie brièvement — respiration, une main sur le cœur, quelques mots intérieurs — puis reportée au rendez-vous du lendemain. <strong>La fin du rituel protège autant que son début.</strong> Ce report n’est pas une interdiction de ressentir : c’est une prise de rendez-vous avec soi — la vague sera reçue, à l’heure dite.",
          "Ce report n’est pas un refoulement : c’est une programmation. La psychologie du deuil montre que les douleurs programmées pèsent moins que les douleurs surprises — non parce qu’elles sont moindres, mais parce qu’elles ont un contenant. Un homme de 57 ans, en session de janvier, a instauré son rituel à dix-neuf heures, quinze minutes, la montre de son père en main ; au bout de deux semaines, les assauts de chagrin du bureau s’étaient raréfiés — le corps avait appris que la vague avait rendez-vous. Choisissez maintenant votre heure, votre lieu, votre geste : le rituel complet se pratique en guidé au prochain bloc. Objection honnête : « un rendez-vous avec la douleur, n’est-ce pas se faire du mal à heure fixe ? » — la différence se mesure au soir : une vague accueillie se dépose ; une vague refoulée revient multiplier les embuscades. <strong>Micro-instruction : écrivez les quatre éléments de votre rituel — durée, lieu, geste, fin</strong> — une ligne chacun ; ce sont les quatre piliers du bloc suivant."
        ),
      },
      {
        t: "00:55 — 01:15",
        title: "Pratique guidée : accueillir la vague",
        objective:
          "À la fin de ce bloc, vous avez pratiqué le premier rituel complet et vous savez le mener seul.",
        content: P(
          "Vous pratiquez maintenant, vingt minutes, le premier rituel complet, guidé. Assis, pieds au sol, l’objet ou la photo devant vous si vous l’avez à portée — sinon, son image suffit. Le déroulé : <strong>1.</strong> Deux minutes de respiration quatre-six, l’expiration longue pour poser le corps. <br> <strong>2.</strong> Ancrage sensoriel 5-4-3-2-1 : cinq choses vues, quatre contacts sentis, trois sons, deux odeurs, une respiration complète — retour dans la pièce réelle, où vous n’êtes pas seul. <br> <strong>3.</strong> Regardez l’objet ou l’image une minute, sans contrainte : ce qui monte peut monter ; ce qui ne monte pas ne se force pas.",
          "<strong>4.</strong> Laissez la vague faire son passage — chaleur, gorge, larmes possibles — en respirant lentement, sans accélérer ni fuir ; si le niveau devient trop haut, ouvrez les yeux, posez les pieds au sol, reprenez la respiration : vous commandez l’intensité. <br> <strong>5.</strong> L’écriture du lien continu, cinq minutes, sans relire : « ce que je veux encore dire à cette personne, ou à cette vie d’avant ; ce qu’elle m’a laissé qui continue en moi ; ce que je garde, ce que je pose ». La forme est libre : lettre, liste, phrase inachevée. <br> <strong>6.</strong> Clôture du rituel : trois cycles de respiration, la bougie soufflée ou l’objet rangé, la phrase de sortie choisie — par exemple : « pour aujourd’hui, je dépose ici ».",
          "Une note de deux lignes : intensité avant et après, sur dix ; et une observation — ce qui a aidé, ce qui a été trop. Ce premier rituel est le modèle : il se répète, ajusté, dans le plan des vingt et un jours. <strong>Vous commandez l’intensité : c’est la règle qui protège tout le reste.</strong> Si rien ne monte pendant le rituel, il compte quand même — la présence suffit, la vague n’est pas exigée. Et si les larmes viennent, elles ont leur place : le rituel leur donne une heure et une fin. Aucune note n’est bonne ou mauvaise : chaque rituel mené jusqu’à sa fin est une répétition utile."
        ),
      },
      {
        t: "01:15 — 01:25",
        title: "Intégration — continuer le lien",
        objective:
          "À la fin de ce bloc, vous savez entretenir le lien continu et demander le soutien de votre entourage.",
        content: P(
          "Une découverte centrale de la psychologie contemporaine du deuil : le lien ne se coupe pas, il se transforme. Continuer de parler de la personne, de porter ce qu’elle a transmis, d’écrire une ligne au fil des jours — tout cela n’entretient pas la douleur : il organise l’absence. Les deuils les plus lourds sont souvent ceux où l’entourage impose le silence — ne plus prononcer le nom, tout ranger immédiatement. À l’inverse, parler, montrer, raconter reconstruit un monde où l’absence a une place et pas un interdit. <strong>Le lien ne se coupe pas : il se transforme.</strong> Cette bascule conceptuelle a un effet pratique immédiat : elle transforme des gestes « interdits » en gestes d’entretien.",
          "Concrètement, trois gestes de lien continu : une phrase dite à voix haute ou par écrit dans le rituel quotidien ; un objet « pont » qui reste visible — pas un mausolée, une présence choisie ; et une conversation tenue chaque semaine avec quelqu’un qui accepte d’entendre le prénom. Si votre entourage fuit le sujet, dites-lui ce dont vous avez besoin : « je n’attends pas de réponse, j’attends qu’on m’écoute ». Une sœur de 61 ans, en session de février, a ajouté à son rituel la lecture d’une recette de sa mère chaque jeudi ; elle rapporte deux effets mesurables : les jeudis sont devenus soutenables, et les autres jours ne craignent plus les souvenirs — le lien a une adresse, l’absence a une place.",
          "Et la règle de souplesse qui protège : certains jours, le rituel ne se fait pas — c’est l’oscillation ; il reprend le lendemain sans dette. Le lien continu ne se mesure pas à la constance du geste, mais à sa durée sur des mois. Une nuance honnête : continuer le lien n’exclut pas les jours où tout repose — ranger l’objet une semaine, sauter le rituel —, l’oscillation respecte aussi le lien. Objection fréquente : « ne pas tourner la page, n’est-ce pas rester bloqué ? » — tourner la page n’est pas une consigne, c’est un effet : il arrive quand le lien a trouvé sa forme, jamais parce qu’on l’a ordonné. <strong>L’absence a besoin d’une place, pas d’un interdit.</strong> <strong>Micro-instruction : écrivez vos trois gestes de lien continu — phrase, objet pont, personne</strong> — trois lignes précises, avec un prénom pour la troisième."
        ),
      },
      {
        t: "01:25 — 01:35",
        title: "Pause — respirer au bord",
        objective:
          "À la fin de ce bloc, vous avez laissé la vague se déposer et vous connaissez la version courte du contenant.",
        content: P(
          "Dix minutes sans écran. Levez-vous, marchez lentement, si possible près d’une fenêtre ou dehors — la lumière du jour fait partie de l’appui. Buvez de l’eau. Laissez ce qui s’est ouvert se déposer sans le commenter. Au retour, une ligne seulement : ce que le corps a fait pendant la marche. Vous venez de pratiquer la version courte du contenant : la vague a une heure, elle a une fin."
        ),
      },
      {
        t: "01:35 — 01:50",
        title: "Votre plan 21 jours — oscillation et jalons",
        objective:
          "À la fin de ce bloc, vous repartez avec un plan de vingt et un jours qui respecte l’oscillation et prépare les dates sensibles.",
        content: P(
          "Trois semaines, une progression sobre. Semaine un — le contenant : le rituel complet chaque jour, à heure fixe, dix à vingt minutes, avec l’écriture du lien deux fois dans la semaine ; le soir, deux lignes — orientation du jour (perte, restauration, mixte) et une chose qui a aidé. Objectif : que la douleur ait un rendez-vous, pas des embuscades. <strong>Que la douleur ait un rendez-vous, pas des embuscades.</strong> C’est le principe du contenant appliqué à la durée : trois semaines pour installer l’adresse, pas pour soigner la perte.",
          "Semaine deux — les deux régimes : une action de restauration quotidienne, petite et réelle — une démarche, un repas préparé, une sortie courte — parce que la moitié saine du deuil se cultive aussi ; le rituel continue, et la conversation de lien une fois dans la semaine avec une personne de confiance. Semaine trois — les jalons : si une date approche — anniversaire, fête, date de la perte — préparez à l’avance le rituel de ce jour-là, avec sa fin claire ; relisez les pages écrites et écrivez trois lignes honnêtes — ce qui a tenu, ce qui a été trop, ce que vous gardez. La règle de relance reste la même : jour manqué, jour repassé, jamais rattrapé.",
          "Un exemple de tenue : une veuve de 72 ans, en session de décembre, a préparé dix jours à l’avance le rituel du premier anniversaire — heure, lieu, fin — et noté le lendemain : « la date est passée, la vague est venue, elle est repartie » ; sans ce contenant, elle disait redouter une semaine entière de noyade. Objection honnête : « préparer les dates sensibles, n’est-ce pas y penser trop tôt ? » — c’est exactement le principe du contenant appliqué aux pires jours : la vague annoncée frappe moins fort que la vague surprise. Et le critère de suite, écrit noir sur blanc : si les vagues restent quotidiennes et massives après trois semaines, si le sommeil, l’appétit ou les idées se dégradent — la prochaine décision est un rendez-vous médical ou psychothérapeutique, pris sans attendre. La méthode accompagne le deuil ; elle ne remplace jamais un suivi, et les deux se renforcent l’un l’autre. <strong>Micro-instruction : écrivez l’heure et le lieu de votre rituel, et la première date sensible</strong> — deux lignes, datées ce soir."
        ),
      },
      {
        t: "01:50 — 02:00",
        title: "Questions et clôture",
        objective:
          "À la fin de ce bloc, vous avez des réponses honnêtes et vous savez où commencer dès demain.",
        content: P(
          "Trois questions reviennent toujours. « Combien de temps dure un deuil ? » — personne ne détient le calendrier ; les recherches décrivent des vagues qui s’espacent sur des mois, pas des semaines ; votre carnet, pas un chiffre, dira votre courbe. « Est-ce normal de rire ? » — oui : la pause de restauration est la moitié saine du processus, et la culpabilité qui l’accompagne se traite par la carte des deux régimes. « Et si je n’arrive pas à écrire ? » — alors parlez au lieu d’écrire, dans le rituel, à voix basse ; la forme importe moins que le contenant.",
          "Clôture. Vous repartez avec trois choses : la carte de vos deux régimes, écrite ; un rituel complet que vous savez mener seul — respiration, vague contenue, écriture du lien, fin claire ; un plan daté de vingt et un jours qui respecte l’oscillation et prépare les dates sensibles. Le deuil ne se traverse pas en luttant contre lui : il se traverse en lui donnant une heure, une place, et des témoins — dont vous êtes désormais le premier. Demain : le rituel, à votre heure. Le replay reste disponible trente jours pour refaire la pratique guidée en autonomie."
        ),
      },
    ],
    bonus: [
      "Le PDF « Rituel de contenant » : durée, lieu, geste, fin — plus les variantes courtes.",
      "L’audio guidé « Accueillir la vague » (20 minutes), pour refaire le rituel en autonomie.",
      "Le carnet d’oscillation 21 jours : orientation du jour, ce qui a aidé, jalons des dates sensibles.",
      "Le replay intégral accessible 30 jours, avec les timecodes de chaque bloc.",
    ],
    upsellFormation: "formation-3-tout-public",
    upsellNote:
      "La formation F3 « Tout public » prolonge ce travail sur 24 épisodes : l’écriture, la respiration et l’ancrage y sont redéployés sur d’autres thèmes — émotions, sommeil, attention. Un cadre séculier qui accueille toutes les convictions, ou leur absence.",
  },

  /* ————————————————— 5. Estime de soi — une base solide ————————————————— */
  {
    slug: "mc-estime-de-soi-solide",
    title: "Estime de soi : une base solide",
    tagline:
      "Deux heures pour examiner vos sentences intérieures, documenter vos preuves et agir selon vos valeurs — une estime fondée sur des faits, pas sur la motivation.",
    pillar: "public",
    voie: "universel",
    pairSlug: "mc-estime-miroir-interieur",
    audience: "Adultes de toute culture et conviction, sans prérequis religieux",
    duration: 2,
    price: 39,
    method: "Restructuration de l’autocritique + lignes de vie + comportements alignés aux valeurs",
    promise:
      "Un travail complet sur l’estime de soi : examiner vos sentences intérieures, les restructurer en énoncés justes, documenter votre ligne de vie et agir selon vos valeurs avant de vous sentir prêt. Vous repartez avec un dossier de preuves datées et un plan de vingt et un jours d’actes cochables. Sobre, concret, sans affirmations à répéter dans le vide.",
    outcomes: [
      "Repérer vos scénarios d’autocritique et leurs déclencheurs récurrents.",
      "Restructurer une pensée d’auto-dévalorisation en énoncé vérifiable.",
      "Construire votre ligne de vie : preuves datées de compétence et de valeur.",
      "Clarifier vos valeurs profondes et choisir des comportements qui les incarnent.",
      "Installer un plan de 21 jours d’estime fondée sur les actes, avec jalons de suivi.",
    ],
    forWho:
      "Adultes dont l’estime dépend du dernier résultat ou du regard d’autrui, et qui veulent une base vérifiable plutôt qu’un discours motivant. Aucun bagage nécessaire. Ce n’est pas pour vous si vous cherchez des affirmations positives à répéter : ici, on examine des phrases au lieu de les répéter. Ce n’est pas non plus pour vous si la dévalorisation s’accompagne d’une humeur effondrée depuis plus de trois semaines ou d’idées noires — un accompagnement professionnel vient d’abord ; la méthode s’y ajoute utilement, elle ne le remplace pas.",
    segments: [
      {
        t: "00:00 — 00:15",
        title: "Ouverture — la sentence intérieure",
        objective:
          "À la fin de ce bloc, vous avez écrit votre sentence intérieure mot pour mot et vous connaissez l’architecture de la séance.",
        content: P(
          "Bienvenue. Cette masterclass ne repose pas sur la motivation ni sur l’affirmation devant le miroir. Elle repose sur une architecture : une estime de soi solide se construit sur des preuves datées, des valeurs claires et des actes qui y répondent — pas sur un discours encourageant qu’on s’adresse en attendant d’y croire. Deux heures de travail réel, sans prérequis culturel ni religieux : repérer vos sentences intérieures, les restructurer, construire votre ligne de vie, repartir avec un plan de vingt et un jours. <strong>Une estime solide se documente : preuves, valeurs, actes.</strong>",
          "Premier geste, tout de suite : écrivez la phrase qui monte le plus souvent quand vous échouez ou que vous êtes observé — « je ne suis pas à la hauteur », « si on me connaît vraiment, c’est fini ». Mot pour mot, pas la version polie. Cette sentence est votre matériel de travail : elle a une histoire, des déclencheurs et, surtout, des failles logiques que nous allons examiner ensemble.",
          "Un cadrage honnête avant de commencer : une estime fragile qui s’accompagne d’une humeur effondrée depuis des semaines, d’isolement ou d’idées noires mérite d’abord un accompagnement professionnel — ce travail s’ajoute au soin, il ne le remplace pas. Et une précision de méthode : nous ne chercherons pas à vous convaincre que vous êtes formidable ; nous chercherons à rendre vos évaluations justes — ni plus dures que le réel, ni plus molles. La justice de l’évaluation, voilà le socle. <strong>Ni plus dures que le réel, ni plus molles : la justice de l’évaluation.</strong> Pourquoi cette rigueur ? Parce que l’encouragement sans preuve s’évapore au premier échec, tandis qu’un dossier de faits résiste à l’humeur.",
          "Un développeur de 30 ans, en session de mars, arrivait persuadé d’être un imposteur après deux années d’emplois enchaînés ; sa ligne de vie, construite en séance, comptait neuf preuves datées — la sentence n’a pas disparu ce jour-là, mais elle a cessé d’être la seule voix. Objection honnête : « et si je n’ai pas de preuves ? » — tout le monde en a : elles sont enfouies sous la sentence, et la séance existe pour les déterrer ; huit preuves minimum sortiront de la pratique guidée. Si vous avez une tradition spirituelle, elle pourra nourrir votre pratique — sinon la méthode tient entièrement par elle-même. <strong>Micro-instruction : écrivez votre sentence intérieure mot pour mot, sans la version polie</strong> — c’est votre matériel de travail pour toute la séance."
        ),
      },
      {
        t: "00:15 — 00:35",
        title: "Estime conditionnelle, estime fondée",
        objective:
          "À la fin de ce bloc, vous distinguez l’estime conditionnelle de l’estime fondée et vous avez cartographié vos déclencheurs.",
        content: P(
          "Il existe deux architectures de l’estime de soi. La première est conditionnelle : votre valeur dépend du dernier résultat — la note, le retour client, le regard de l’autre. Elle monte haut quand tout réussit et s’effondre au premier échec ; elle oblige à prouver sans fin, et chaque preuve ne vaut que jusqu’à la suivante. Beaucoup de personnes compétentes vivent dans cette montagne russe : brillantes un jour, indignes le lendemain, selon la météo du jugement. <strong>L’estime conditionnelle court après des preuves qui périment.</strong> Chaque succès acheté à ce prix contracte une dette : la preuve suivante est déjà exigée avant que celle-ci ait été goûtée.",
          "La seconde est fondée : la valeur de base ne se joue plus à chaque épreuve, parce qu’elle repose sur trois piliers vérifiables — vos preuves (ce que vous avez réellement traversé, produit, réparé), vos valeurs (ce qui compte pour vous, indépendamment des applaudissements), et vos actes (ce que vous faites aujourd’hui qui y répond). Une estime fondée n’est pas arrogante : elle évalue mieux — elle sait dire « j’ai échoué ici » sans conclure « je ne suis rien ». <strong>« J’ai échoué ici » peut se dire sans conclure « je ne suis rien ».</strong> C’est la compétence centrale de la séance : séparer l’événement de l’identité, comme on sépare une facture d’une solvabilité.",
          "Les recherches en psychologie montrent que l’autocritique brute n’améliore pas la performance : elle la dégrade, par l’évitement et l’épuisement ; l’évaluation juste et l’action alignée, elles, la soutiennent. Une commerciale de 28 ans, en session de mai, vivait l’estime conditionnelle à l’extrême : chaque refus client la rabaissait au rang de « nulle en vente » ; trois semaines de dossier de preuves plus tard, un refus restait un refus — daté, analysable, suivant. Votre travail de cartographie : listez vos trois déclencheurs de sentence — les situations qui la réveillent presque toujours : une critique, une comparaison, un vide de résultats. Nous apprendrons à les reconnaître tôt : c’est la première compétence du plan de vingt et un jours. Objection honnête : « et si mes échecs sont réels et répétés ? » — ils entreront dans le dossier comme les autres faits : un échec daté se corrige, une identité d’échec se subit. <strong>Micro-instruction : écrivez vos trois déclencheurs de sentence, les situations les plus fidèles</strong> — trois lignes précises ; nous les reconnaîtrons tôt dans le plan."
        ),
      },
      {
        t: "00:35 — 00:55",
        title: "Restructurer : du verdict aux preuves",
        objective:
          "À la fin de ce bloc, vous savez appliquer les trois étapes de la restructuration à votre sentence.",
        content: P(
          "La sentence intérieure se présente comme un verdict, mais elle fonctionne comme un raisonnement — et un raisonnement peut être examiné. La restructuration, outil central des thérapies cognitives, ne consiste pas à se répéter qu’on est bien : elle consiste à passer la phrase au tribunal des faits, en trois étapes que vous appliquerez à votre sentence de l’ouverture. <strong>La sentence est un raisonnement : un raisonnement s’examine.</strong> Un verdict prononcé à chaud n’a pas besoin d’être exécuté — il a besoin d’être entendu, puis convoqué.",
          "Étape un — la pensée, écrite mot pour mot, avec le degré d’accord sur dix. Étape deux — l’examen : quels faits réels soutiennent cette phrase ? quels faits, tout aussi réels, la contredisent ou la relativisent ? quelle serait la même phrase dite à un proche dans la même situation — et pourquoi la version serait-elle différente ? Étape trois — l’énoncé juste : ni absolution automatique, ni condamnation perpétuelle ; une formulation que vous pouvez soutenir devant un témoin honnête. « Je ne suis pas à la hauteur » devient par exemple : « j’ai des zones réelles à renforcer, documentées par mes réussites et mes échecs, et je travaille dessus de manière précise ».",
          "Deux pièges à nommer. La généralisation — « toujours », « jamais », « tout le monde » — se traite en réclamant la date et le cas précis : un verdict sans dossier ne passe pas. La comparaison — mes coulisses contre la façade des autres — se traite en réclamant les coulisses réelles : elles existent chez tout le monde. Un contrôleur de gestion de 36 ans, en session de novembre, a appliqué les trois étapes à « je rate toutes les présentations » : trois présentations datées seulement — deux réussies, une difficile — et l’énoncé juste s’est écrit presque seul. Entraînez maintenant les trois étapes sur votre sentence : pensée, preuves, énoncé juste — par écrit, cinq minutes. Objection honnête : « et si les faits soutiennent la sentence ? » — alors l’énoncé juste le dira, avec la nuance qui sauve : une zone réelle à renforcer n’est pas une identité, et elle se travaille par des actes précis — c’est le pont du prochain bloc. <strong>Micro-instruction : écrivez votre énoncé juste — ni absous, ni condamné, soutenable devant un témoin honnête</strong> — il servira de référence à la pratique guidée."
        ),
      },
      {
        t: "00:55 — 01:15",
        title: "Pratique guidée : la ligne de vie",
        objective:
          "À la fin de ce bloc, vous avez construit votre ligne de vie et vous savez la prolonger seul.",
        content: P(
          "Vous pratiquez maintenant, vingt minutes, le cœur de la méthode. Assis, pieds au sol, téléphone hors de la pièce, papier en quantité. Le déroulé : <strong>1.</strong> Deux minutes de respiration quatre-six pour poser le corps. <br> <strong>2.</strong> Ancrage sensoriel 5-4-3-2-1, trois minutes : cinq choses vues, quatre contacts sentis, trois sons, deux odeurs, une respiration complète — présent dans la pièce, hors du tribunal intérieur. <br> <strong>3.</strong> La ligne de vie, huit minutes par écrit : remontez votre histoire et notez au moins huit preuves datées — des épreuves traversées, des choses construites ou réparées, des compétences exercées, des aides apportées. La règle : chaque preuve tient en une ligne et comporte un fait vérifiable — « 2021, j’ai tenu six mois d’un poste difficile », pas « j’étais fort ».",
          "<strong>4.</strong> Les valeurs, quatre minutes : écrivez les trois valeurs qui comptent le plus pour vous — honnêteté, soin des proches, transmission, courage, précision… — puis, pour chacune, une situation récente où vous l’avez incarnée. La valeur sans acte reste un slogan ; l’acte la fait exister. <br> <strong>5.</strong> Le pont, trois minutes : relisez votre énoncé juste de tout à l’heure, et écrivez un comportement de la semaine qui le prouve en acte — pas en sentiment : une conversation à tenir, une demande à poser, une limite à dire. <br> <strong>6.</strong> Clôture : trois cycles de respiration, puis une note de deux lignes — degré d’accord à la sentence d’origine, avant et après, sur dix.",
          "Le critère n’est pas de vous sentir mieux à la sortie : c’est d’avoir huit preuves, trois valeurs incarnées et un acte daté — c’est sur ce dossier que l’estime se rebâtira. <strong>Huit preuves datées pèsent plus qu’un discours encourageant.</strong> Si la relecture déclenche la minimisation — « ça ne compte pas » — notez-la : c’est la sentence en direct, elle entrera dans le dossier. Si l’acte de la semaine paraît trop grand, coupez-le : la confiance se construit sur des actes menés à terme — petit et fini vaut mieux que grand et entamé."
        ),
      },
      {
        t: "01:15 — 01:25",
        title: "Intégration — agir avant de se sentir prêt",
        objective:
          "À la fin de ce bloc, vous savez pourquoi l’acte précède la confiance et comment régler les cas courants.",
        content: P(
          "Le contre-intuitif central de cette méthode : l’estime ne précède pas l’action, elle la suit. Attendre de se sentir capable pour agir renverse l’ordre réel des choses — la confiance est un résidu d’expériences, pas un préalable. C’est pourquoi le plan des vingt et un jours est fait d’actes petits et réels : chaque acte aligné avec vos valeurs dépose une preuve, chaque preuve affaiblit la sentence. Vous n’avez pas besoin de vous croire brillant pour envoyer le message, poser la question, dire le non — vous avez besoin de le faire, puis de le noter. <strong>L’acte précède la confiance : la confiance est un résidu d’actes.</strong> L’ordre inverse — attendre le sentiment pour agir — est le piège le mieux entretenu de l’estime fragile.",
          "Trois réglages pour la route. Si la sentence revient plus vite que les preuves, ralentissez et relisez la ligne de vie à voix haute — le dossier existe, la mémoire sélective non. Si l’acte de la semaine échoue réellement, appliquez la restructuration : un échec daté n’est pas un verdict d’identité ; notez ce que l’échec enseigne et l’acte suivant, plus petit. Si la comparaison aux autres déclenche la sentence, cherchez les coulisses réelles — une conversation honnête avec quelqu’un qui a l’air de réussir suffit souvent à les rappeler : elles existent chez tout le monde. Un journaliste de 33 ans, en session de juin, vivait la comparaison sur les réseaux ; sa règle de relance fut simple : avant chaque relance de preuve, une question écrite — « de quelle coulisse je me compare à quelle façade ? » — la sentence a perdu la moitié de son volume en trois semaines.",
          "Une limite, une fois encore : ce travail construit une estime fondée sur des actes ; il ne remplace pas un accompagnement psychothérapeutique quand la souffrance est installée et profonde. Objection honnête : « agir sans se sentir prêt, n’est-ce pas se forcer ? » — se forcer, c’est agir contre ses valeurs ; agir selon ses valeurs malgré le trac, c’est la méthode : la nuance se lit dans le carnet, pas dans la sensation. <strong>Agir selon ses valeurs n’est pas se forcer : c’est la méthode.</strong> <strong>Micro-instruction : écrivez l’acte de la semaine qui prouve l’énoncé juste — conversation, demande, limite</strong> — daté, petit, tenable ; c’est lui que le plan cocherait."
        ),
      },
      {
        t: "01:25 — 01:35",
        title: "Pause — se porter témoin",
        objective:
          "À la fin de ce bloc, vous savez relire votre dossier en témoin plutôt qu’en juge.",
        content: P(
          "Dix minutes sans écran. Levez-vous, marchez, buvez de l’eau ; relisez une seule fois votre ligne de vie, lentement, comme un témoin extérieur — pas comme un juge. Trois cycles de respiration quatre-six près de la fenêtre. Au retour, une ligne : quelle preuve vous a le plus surpris en la relisant. Cette lecture-témoin deviendra un rituel hebdomadaire du plan."
        ),
      },
      {
        t: "01:35 — 01:50",
        title: "Votre plan 21 jours — la preuve par les actes",
        objective:
          "À la fin de ce bloc, vous repartez avec un plan de vingt et un jours fondé sur les actes cochables.",
        content: P(
          "Trois semaines, une progression. Semaine un — le dossier : chaque soir, deux lignes — un acte du jour aligné à une valeur, ou la sentence entendue et notée ; la ligne de vie relue deux fois dans la semaine et prolongée d’au moins deux preuves nouvelles. Objectif : réveiller la sentence plus tôt qu’elle ne s’installe, et grossir le dossier. <strong>Le dossier grossit nuit après nuit, et la sentence perd son monopole.</strong> La sentence ne se démonte pas en une soirée : elle perd son poste à mesure que les preuves s’empilent.",
          "Semaine deux — les actes : un comportement aligné chaque jour, petit, daté, coché — une demande posée, une limite tenue, une aide donnée ; la restructuration complète appliquée par écrit à la sentence, deux fois dans la semaine ; la comparaison systématiquement recherchée dans les coulisses. Semaine trois — l’installation : vous choisissez le rituel quotidien qui vous a le plus aidé — la relance de preuve, l’acte du soir, la restructuration — et vous le fixez à heure constante ; la règle de relance tient toujours : jour manqué, jour repassé, jamais rattrapé. Le jalon final : relire les vingt et un jours et écrire trois lignes honnêtes — ce qui a affaibli la sentence, ce qui n’a rien fait, ce que vous gardez.",
          "Un exemple de tenue : une enseignante de 40 ans, en session d’octobre, cochait chaque soir un acte minuscule — dire son désaccord en réunion, rendre un travail sans le refaire une troisième fois ; le jalon de la semaine trois a relevé un changement de ton dans sa sentence : de « je ne suis pas à la hauteur » à « je suis en train de construire » — même sensibilité, autre architecture. Objection honnête : « cocher des cases, n’est-ce pas mécanique ? » — c’est ce qui la rend fiable : les mécaniques ne dépendent pas de l’humeur, et l’estime que l’on bâtit doit survivre aux jours sans humeur. Et le critère de suite : si la sentence reste massive malgré le dossier, ou si l’humeur s’effondre avec elle, ajoutez un accompagnement professionnel. La méthode construit ; le soin répare ; les deux se renforcent — dans cet ordre ou l’autre. <strong>Micro-instruction : écrivez votre acte de demain — petit, daté, aligné à une valeur — et l’heure du bilan du soir</strong> — deux mots dans l’agenda, dès maintenant."
        ),
      },
      {
        t: "01:50 — 02:00",
        title: "Questions et clôture",
        objective:
          "À la fin de ce bloc, vous avez des réponses à vos questions et vous savez où commencer dès demain.",
        content: P(
          "Trois questions reviennent toujours. « Et si mes preuves ne comptent pas, si je les minimise ? » — c’est précisément le mécanisme à traiter : la minimisation se combat en rendant chaque preuve datée et vérifiable, donc difficile à révoquer. « Dois-je attendre de me sentir prêt pour l’acte de la semaine ? » — non : l’acte précède le sentiment, c’est l’ordre de la méthode. « Et si quelqu’un me trouve prétentieux ? » — une estime fondée n’est pas une surenchère : elle se voit dans la stabilité, pas dans le bruit.",
          "Clôture. Vous repartez avec trois choses : votre sentence de départ, restructurée en énoncé juste ; une ligne de vie de huit preuves minimum et trois valeurs incarnées ; un plan daté de vingt et un jours, fait d’actes petits et cochables. L’estime solide ne se décrète pas un matin : elle se documente — preuve après preuve, acte après acte — jusqu’à ce que la sentence intérieure perde son monopole du micro. Demain : un acte, une ligne. Le replay reste disponible trente jours pour refaire la pratique guidée en autonomie."
        ),
      },
    ],
    bonus: [
      "Le PDF « Restructuration en 3 étapes » avec un exemple complété de bout en bout.",
      "Le modèle « Ligne de vie » : rubriques de preuves datées et de valeurs incarnées.",
      "L’audio guidé « La ligne de vie » (20 minutes), pour refaire la séance en autonomie.",
      "Le replay intégral accessible 30 jours, avec les timecodes de chaque bloc.",
    ],
    upsellFormation: "formation-3-tout-public",
    upsellNote:
      "La formation F3 « Tout public » déploie la restructuration et l’alignement aux valeurs sur 24 épisodes : émotions, attention, sommeil, relations. La même logique de preuves et d’actes cochables, semaine après semaine, ouverte à toutes les convictions.",
  },
];
