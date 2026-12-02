/**
 * Seed des masterclasses — Lot J : VOIE UNIVERSELLE (2 nouveaux thèmes : pardon, écrans).
 * De toute culture et conviction, sans prérequis religieux : fondation scientifique,
 * langage séculier — les repères spirituels restent en option, jamais imposés.
 * Paires jumelles de la voie musulmane : mc-pardon-liberation-du-coeur, mc-ecrans-presence-numerique.
 * Contrat de types : seed-mc-types.ts — aucune modification de slug, prix ou durée.
 */
import type { MCSeed } from "./seed-mc-types";

const P = (...paras: string[]) => paras.join("<br><br>");

export const DATA: MCSeed[] = [
  /* ————————————————— 1. Pardon — voie universelle ————————————————— */
  {
    slug: "mc-pardon-se-liberer",
    title: "Pardon : se libérer du ressentiment",
    tagline:
      "Deux heures pour déposer le ressentiment avec une méthode séculière : le modèle REACH, la lettre non envoyée et une frontière nette entre pardon, réconciliation et vengeance.",
    pillar: "public",
    voie: "universel",
    pairSlug: "mc-pardon-liberation-du-coeur",
    audience: "Adultes de toute culture et conviction, sans prérequis religieux",
    duration: 2,
    price: 39,
    method: "Modèle REACH séculier + lettres non envoyées + distinction pardon et réconciliation",
    promise:
      "Un travail complet sur le ressentiment : ce qu’il coûte à votre attention, à votre corps et à vos relations, puis le chemin structuré du modèle REACH, du rappel de la blessure au maintien du pardon. Vous repartez avec une lettre non envoyée qui porte tout le travail, une distinction nette entre pardon, réconciliation et renoncement à la vengeance, et un plan de vingt et un jours. Le cadre de sécurité est posé d’emblée : traumatisme, violences ou abus relèvent d’abord d’un professionnel — et pardonner ne signifie jamais rétablir le contact ni excuser.",
    outcomes: [
      "Décrire ce que le ressentiment coûte à votre attention, à votre corps et à vos relations.",
      "Distinguer sans ambiguïté le pardon, la réconciliation et le renoncement à la vengeance.",
      "Dérouler seul les cinq étapes du modèle REACH, du rappel de la blessure au maintien du pardon.",
      "Rédiger la lettre non envoyée en trois passes et en gérer la destination sans jamais la poster.",
      "Tenir un plan de 21 jours de maintien du pardon, avec la règle des rechutes et le critère de suite.",
    ],
    forWho:
      "Cette masterclass s’adresse à toute personne qui porte une blessure relationnelle — trahison, injustice, parole qui ne passe pas — et veut apprendre à s’en libérer, croyante ou non : aucune conviction n’est demandée, la méthode tient seule. Elle convient aussi à ceux qui confondent pardonner et faire comme si de rien n’était. Elle n’est pas pour vous si la blessure relève d’un traumatisme, de violences ou d’abus : dans ce cas, un accompagnement par un professionnel passe d’abord — le pardon ne s’y travaille qu’ensuite, jamais à la place du soin. Et pardonner ne signifie jamais rétablir le contact ni excuser : si vous attendez une séance de culpabilisation douce ou de réconciliation forcée, passez votre chemin ; ici, on travaille avec précision.",
    segments: [
      {
        t: "00:00 — 00:15",
        title: "Ouverture — le poids que vous portez",
        objective:
          "À la fin de ce bloc, vous connaissez le cadre de la séance, ses limites de sécurité, et vous avez nommé votre blessure par écrit.",
        content: P(
          "Cette masterclass ne vous demande pas de pardonner parce qu’il le faudrait. Elle vous propose un travail structuré pour déposer un poids qui coûte cher : le ressentiment. Deux heures de méthode, avec une pratique d’écriture complète et un plan de vingt et un jours — la promesse est mesurée : ni catharsis spectaculaire, ni obligation de réconcilier ; un poids qui s’allège par étapes. La méthode est séculière de bout en bout. <em>Si vous avez une tradition spirituelle, elle pourra nourrir votre pratique — sinon la méthode tient entièrement par elle-même.</em> <strong>Le ressentiment est un mécanisme : un mécanisme se démonte avec des outils.</strong>",
          "Deux cadres sont posés avant tout travail, et ils ne se négocient pas. Premier cadre : si la blessure relève d’un traumatisme, de violences ou d’abus, un accompagnement par un professionnel passe d’abord — le pardon ne se travaille qu’ensuite, s’il se travaille un jour, jamais à la place du soin. Deuxième cadre : pardonner ne signifie jamais rétablir le contact ni excuser. On peut libérer son propre cœur et garder les portes fermées ; la réconciliation est une décision séparée, que nous distinguerons précisément dans un moment dédié de la séance.",
          "Premier geste, maintenant : écrivez en une phrase la blessure que vous portez — non la totalité de l’histoire, juste la phrase qui la résume : « quand telle personne a fait ceci, j’ai ressenti cela ». Gardez la même formulation toute la séance : c’est votre matériel de travail. Une phrase suffit : la précision du début détermine la profondeur de tout le reste. Ce que l’on tourne dans sa tête reste flou ; ce que l’on écrit sur le papier devient manipulable. <strong>Ce qui tourne dans la tête ne se dépose pas ; ce qui s’écrit sur le papier, oui.</strong> Et manipulable est exactement ce dont vous avez besoin pour commencer. Le reste de la séance travaille sur cette phrase, et elle seule."
        ),
      },
      {
        t: "00:15 — 00:35",
        title: "Le coût du ressentiment : ce qu’il fait à votre attention",
        objective:
          "À la fin de ce bloc, vous expliquez la mécanique du ressentiment et identifiez ce qu’il vous coûte concrètement.",
        content: P(
          "Le ressentiment est une colère qui a trouvé un logement. Au départ, c’était une protection saine : votre mémoire a gardé la trace d’une injustice pour ne plus vous laisser tomber dans le même piège. Le problème est le régime d’hébergement : la blessure, à force d’être rouverte chaque jour, passe du statut de souvenir au statut de colocataire. Elle assiste à vos repas, commente vos décisions, s’invite dans les conversations où le nom de l’autre tombe.",
          "La rumination suit un circuit précis : un déclencheur — un nom, une date, une chanson —, puis la scène rejouée avec ses répliques exactes, puis la charge émotionnelle qui monte comme à la première occurrence, puis la recherche de scénarios de justice — ce que je lui dirais, ce que je devrais faire. Chaque passage renforce le circuit : votre esprit s’entraîne à la blessure comme à un sport. Pourquoi le circuit se renforce-t-il ? Parce que chaque répétition facilite le chemin : la dixième traversée coûte moins d’effort que la première — exactement l’inverse de ce dont vous avez besoin. Ce n’est ni de la faiblesse ni de la méchanceté ; c’est un réflexe qui croit protéger et qui épuise. <blockquote>« Le ressentiment est une dette que l’on continue de payer après avoir cessé de recevoir. »</blockquote> <strong>Une dette payée en attention, en sommeil, en présence — le prélèvement est discret, mais permanent.</strong>",
          "Le coût se mesure sur trois lignes. L’attention : une part de vos ressources est affectée en permanence à un dossier jamais clos. Le corps : tension de fond, sommeil fragmenté après les scènes rejouées. Les relations : les personnes qui ne vous ont rien fait reçoivent l’humeur de la personne qui vous a fait mal. Notez honnêtement vos trois coûts en une ligne chacun — c’est votre facture, et c’est aussi votre motivation : on ne dépose pas un poids par devoir, on le dépose quand on a compté ce qu’il pèse. <strong>La facture écrite est la motivation : on ne dépose pas par devoir, on dépose après avoir compté.</strong>"
        ),
      },
      {
        t: "00:35 — 00:55",
        title: "Trois notions à ne plus confondre",
        objective:
          "À la fin de ce bloc, vous distinguez avec précision le pardon, la réconciliation et le renoncement à la vengeance.",
        content: P(
          "Beaucoup de débats sur le pardon s’éteignent dès qu’on sépare trois notions que le langage courant fusionne. <strong>Le pardon</strong> est un travail intérieur : je décide de ne plus exiger que l’autre me restitue ce qu’il m’a pris — le respect, la confiance, le temps perdu. C’est une décision qui se joue en vous seul, et que l’autre n’a pas à approuver, encore moins à mériter. <strong>La réconciliation</strong> est une affaire de deux : elle exige de l’autre une reconnaissance honnête de ce qui s’est passé, et des conditions de confiance reconstruites. Elle peut être partielle, tardive ou jamais — et le pardon reste complet. <strong>Le renoncement à la vengeance</strong> est une affaire de justice : je renonce à régler cela moi-même, ce qui n’interdit pas de poursuivre ce qui est légitime — une réparation, une plainte, une limite ferme.",
          "Cette distinction change tout sur le terrain. Pardonner n’implique pas de revoir, ni de reprendre, ni d’excuser : le souvenir de l’injustice peut rester exact, et le pardon se porte quand même. Refuser la réconciliation n’est pas du ressentiment : devant quelqu’un qui nie les faits ou recommence, fermer la porte est un acte de lucidité, pas de haine. La frontière n’annule rien : elle protège le travail intérieur des faits extérieurs. Et exiger la justice par les voies légitimes n’est pas se venger : la vengeance règle en privé ce que la justice règle en plein jour. <strong>La lucidité n’est pas de la haine : fermer une porte est un acte, pas un ressenti.</strong> <blockquote>« On peut libérer son cœur et garder les portes fermées : le pardon se règle en dedans, la réconciliation en dehors. »</blockquote> <strong>Une seule décision ne peut faire trois travaux : séparez-les, et tout devient praticable.</strong>",
          "<em>Micro-instruction :</em> reprenez votre phrase de blessure et répondez en trois lignes : que serait le pardon ici ? que serait la réconciliation ? que serait le renoncement ? Vous découvrez souvent que vous demandiez à une seule décision de faire trois travaux différents — c’est cette confusion qui rend tout impossible."
        ),
      },
      {
        t: "00:55 — 01:10",
        title: "Le modèle REACH : les cinq étapes",
        objective:
          "À la fin de ce bloc, vous connaissez les cinq étapes du modèle REACH et le rôle de chacune dans la libération.",
        content: P(
          "Le modèle REACH est un protocole structuré du pardon issu de la psychologie contemporaine, et parfaitement séculier. Son intérêt est de transformer une intention floue — « pardonner » — en une suite d’étapes praticables, dont chacune a une fonction précise. Vous l’apprenez maintenant, puis vous le mettez en œuvre par écrit dans la pratique suivante.",
          "<strong>R comme rappeler.</strong> Rouvrez le dossier une seule fois, volontairement, et regardez les faits plutôt que la douleur : qui, quoi, quand, ce que vous avez ressenti. Pas la totalité de chaque nuit passée à rejouer — une ouverture délibérée, comme un examen d’une plaie pour la soigner, pas pour la rouvrir. <strong>E comme empathie.</strong> Il ne s’agit pas d’excuser : l’excuse efface, l’empathie situe. Vous cherchez les conditions qui ont produit l’acte — stress, ignorance, histoire de l’autre, peur — non pour le disculper, mais pour sortir de l’image d’un monstre gratuit : une personne défaillante se laisse plus facilement derrière soi qu’un démon. <strong>Sortir l’autre du rang de démon n’est pas l’excuser : c’est se faciliter la marche.</strong> <strong>A comme altruisme.</strong> Le pardon est un don, pas une dette réclamée. Rappelez-vous une fois où quelqu’un vous a accordé une clémence que vous n’aviez pas méritée ; donnez ici, à votre tour, librement.",
          "<strong>C comme engagement.</strong> Le pardon flottant s’évapore : écrivez-le, dites-le à une personne de confiance ou à vous-même dans une phrase datée — l’engagement fixe la décision. <strong>H comme tenir.</strong> Les souvenirs reviendront ; ce sont des échos, pas des annulations. À chaque retour, vous ne recommencez pas à zéro : vous re-parcourez rapidement les étapes, et le réflexe s’atténue à chaque tour. Une exigence honnête : ces étapes se déroulent dans l’ordre, sans brûler celle qui gêne. La plupart des pardons ratés sont des pardons sautés — on a sauté l’empathie ou l’engagement, et le ressentiment a repris sa place. Pourquoi chaque étape porte-t-elle la suivante ? Parce que le rappel sans empathie rouvre la blessure sans la soigner, l’empathie sans engagement reste un sentiment flottant, l’engagement sans maintien s’évapore au premier écho : la chaîne est le protocole. <strong>Un pardon sauté est un pardon qui reprend sa place.</strong> La pratique suivante vous fait tout dérouler, par écrit."
        ),
      },
      {
        t: "01:10 — 01:25",
        title: "Pratique guidée : la lettre non envoyée",
        objective:
          "À la fin de ce bloc, vous savez rédiger la lettre non envoyée en trois passes et l’utiliser sans la poster.",
        content: P(
          "Quinze minutes d’écriture, sur votre phrase de blessure. Une lettre non envoyée est le lieu où le modèle REACH devient réel : elle n’est destinée à personne, elle ne sera jamais postée, elle n’a aucune fonction de communication. Son seul destinataire est votre propre libération. Trois passes d’écriture, chacune avec une consigne unique. <strong>Trois passes, trois places : la victime, l’autre, la libération — jamais en même temps.</strong> Pourquoi l’écriture plutôt que la conversation intérieure ? Parce que la page impose un ordre — tout dire, changer de place, libérer — que la rumination n’a jamais eu.",
          "<strong>Première passe — tout dire.</strong> Cinq minutes, sans relire ni corriger : ce que vous avez vécu, ce que cela vous a coûté, ce que vous n’avez jamais dit. L’écriture brute décharge la charge ; tant que rien n’est écrit, tout tourne. <strong>Deuxième passe — changer de place.</strong> Cinq minutes, depuis la place de l’autre : écrivez ce que vous imaginez de ses pressions, ses aveuglements, sa version de l’histoire. Vous n’avez pas à la trouver juste ; vous cherchez à la reconstituer. Si l’empathie bloque, écrivez la difficulté elle-même : « je n’arrive pas à me mettre à sa place » est déjà une passe d’empathie honnête. <strong>Troisième passe — la libération.</strong> Trois minutes : une phrase de don, datée, sobre — « je choisis aujourd’hui de ne plus exiger de toi ce que je ne recevrai pas ; je libère ma part de ce poids ». Relisez les deux premières passes si besoin, puis écrivez la vôtre en une ou deux phrases.",
          "Puis trois destinations possibles, à vous de choisir : garder la lettre dans une enveloppe fermée et la relire dans quelques semaines, comme on relit un lieu d’où l’on est parti ; la déchirer ou la brûler en conscience, comme un acte de dépôt ; la ranger dans un dossier privé. Aucune ne sera envoyée — jamais. Le don se fait à vous-même. <strong>Une lettre non envoyée ne ferme rien au dehors : elle ouvre au dedans.</strong>"
        ),
      },
      {
        t: "01:25 — 01:35",
        title: "Pause — dix minutes sans écran, sans effort",
        objective:
          "À la fin de ce bloc, vous avez redescendu la charge de l’écriture et vous savez réutiliser cette micro-pause un jour de montée de ressentiment.",
        content: P(
          "La pause fait partie de l’enseignement : un travail sur le pardon fatigue, et l’écriture des dernières minutes a soulevé de vraies charges. Dix minutes, sans écran, sans actualité, sans conversation de travail. Le but n’est pas de se vider parfaitement, mais de prouver à votre système qu’une baisse de régime volontaire est sûre.",
          "Le déroulé : <strong>1.</strong> Levez-vous et marchez, dans la pièce ou sur le palier, au rythme naturel. <br> <strong>2.</strong> Buvez un verre d’eau lentement, attention sur le geste. <br> <strong>3.</strong> Près d’une fenêtre si possible, trois cycles de respiration — inspirez sur quatre temps, expirez sur six. <br> <strong>4.</strong> Une seule vérification : si une scène de rumination revient pendant la marche, notez-la mentalement, puis revenez à la marche. Les retours sont des répétitions d’entraînement, pas des échecs.",
          "Cette micro-pause se réutilise telle quelle : c’est la version debout du dépôt, deux à trois minutes, pour les jours où une conversation, un nom ou une date réveille la charge. Marcher, respirer, revenir — le corps sait faire ; on lui apprend juste à le faire à temps."
        ),
      },
      {
        t: "01:35 — 01:50",
        title: "Tenir dans le temps : obstacles et plan de 21 jours",
        objective:
          "À la fin de ce bloc, vous savez traiter les trois blocages classiques du pardon et vous disposez d’un plan de trois semaines daté.",
        content: P(
          "Trois blocages reviennent dans presque toutes les séances. Le premier : « je ne ressens rien de différent ». Le pardon se mesure au comportement — moins de scènes rejouées, moins de charge quand le nom tombe — pas à une émotion de triomphe ou de chaleur ; attendez plutôt la disparition discrète que l’arrivée spectaculaire. Le deuxième : « le ressentiment revient chaque semaine ». Prévu et normal : c’est l’étape du maintien ; chaque écho se traverse en re-parcourant rapidement les étapes, et chaque traversée raccourcit la suivante. C’est la physiologie d’un réflexe en extinction : chaque traversée sans accusation réentraîne un chemin plus court. <strong>Prévu, normal, traitable : le retour du ressentiment fait partie du plan.</strong> Le troisième : « on me dit que pardonner me rendra faible ». Réponse claire : le ressentiment vous fait obéir à quelqu’un qui n’est plus là ; le pardon vous rend propriétaire de votre attention — c’est l’option la plus forte, pas la plus douce. <strong>Le pardon rend propriétaire de sa propre attention.</strong> <blockquote>« Chaque écho traversé raccourcit le suivant : le pardon s’apprend comme on apprend un chemin. »</blockquote>",
          "Cas particulier important : quand on ne peut pas éviter la personne — famille, travail. Le pardon se fait de toute façon, et les limites de toute façon : contact fonctionnel, poli, minimal ; pas de scènes privées de justice ; réconciliation véritable réévaluée séparément, selon ce que l’autre montre sur la durée. Les deux dossiers restent distincts, et vous avez le droit de les traiter à des rythmes différents.",
          "Votre plan de vingt et un jours, écrit et daté. Semaine un : relisez la lettre une fois, au calme, et notez chaque écho de rumination sans le juger. Semaine deux : à chaque écho, re-parcourez les cinq étapes en version rapide — deux minutes depuis votre phrase de blessure. Semaine trois : tenez la mesure — fréquence des échos, intensité sur dix, ce qui a aidé — puis trois lignes de bilan honnête. Critère de suite posé franchement : si la charge reste massive après trois semaines, ou si le dossier touche au traumatisme, un accompagnement professionnel prend le relais — c’est une continuation du travail, jamais un aveu d’échec."
        ),
      },
      {
        t: "01:50 — 02:00",
        title: "Questions-réponses et clôture",
        objective:
          "À la fin de ce bloc, vous avez des réponses actionnables à vos questions les plus urgentes et vous savez exactement où commencer demain.",
        content: P(
          "Trois questions reviennent toujours. « Faut-il annoncer son pardon à l’autre ? » — non, et souvent mieux vaut s’abstenir : annoncer peut rouvrir le dossier, placer l’autre en position de juge, ou servir une reprise de contact sans sécurité ; votre libération n’a pas besoin de témoin chez lui. « Puis-je pardonner alors que la réparation n’a jamais eu lieu ? » — oui : le pardon ne certifie pas que la justice est faite, il retire à l’injustice son pouvoir sur votre vie intérieure ; la réparation reste un dossier distinct, qui suit ses propres voies. « Et si je ne sens rien en écrivant ? » — l’engourdissement est une réaction comme une autre : faites les passes quand même ; la lettre travaille même quand le cœur semble muet.",
          "Clôture. Vous repartez avec trois choses : une distinction claire entre pardon, réconciliation et renoncement à la vengeance ; une lettre non envoyée qui contient tout le travail des cinq étapes ; un plan daté de vingt et un jours pour tenir la libération. Le ressentiment s’est installé en vous en silence ; il se retire de la même manière — une traversée d’écho à la fois. Demain, une seule action : relire votre phrase de blessure, puis votre troisième passe. Le replay reste disponible trente jours : refaites la lettre en autonomie dès la première semaine, c’est elle qui porte le modèle."
        ),
      },
    ],
    bonus: [
      "Le PDF des trois notions : pardon, réconciliation, renoncement à la vengeance, avec les critères de décision et les cas limites.",
      "Le modèle de lettre non envoyée pas à pas : les trois passes d’écriture, les consignes et les règles d’usage.",
      "La feuille de route 21 jours pour tenir le pardon : relances, tableau des échos et critère de suite.",
      "Le replay intégral accessible 30 jours, avec les timecodes de chaque bloc.",
    ],
    upsellFormation: "formation-3-tout-public",
    upsellNote:
      "Pour prolonger ce travail semaine après semaine, la formation F3 déploie la même démarche séculière sur 24 épisodes — attention, émotions, sommeil, relations — ouverte à tous, sans exigence de foi. Elle reprend notamment les outils d’apaisement émotionnel qui soutiennent un pardon durable. Le pas suivant est simple : une leçon par semaine, au rythme de votre plan de vingt et un jours.",
  },

  /* ————————————————— 2. Écrans — voie universelle ————————————————— */
  {
    slug: "mc-ecrans-sans-esclavage",
    title: "Écrans : reprendre son attention",
    tagline:
      "Deux heures pour reprendre le volant de votre attention : comprendre la capture, redessiner votre environnement numérique et tenir une détox graduée qui ne casse pas.",
    pillar: "public",
    voie: "universel",
    pairSlug: "mc-ecrans-presence-numerique",
    audience: "Adultes de toute culture et conviction, sans prérequis religieux",
    duration: 2,
    price: 39,
    method: "Gestion de l'attention + design d'environnement + détox numérique graduée",
    promise:
      "Un travail complet sur votre attention : comprendre les trois leviers de la capture, mesurer votre point de départ en trois chiffres, puis redessiner votre environnement numérique au lieu de vous battre à coups de volonté. Vous repartez avec des réglages appliqués en direct, une détox graduée de sept jours écrite et datée, deux zones sans écran permanentes et un plan de vingt et un jours. Sobre et concret, sans diabolisation des outils : on ne rend pas les écrans ennemis, on rend leur volant à leur propriétaire.",
    outcomes: [
      "Mesurer votre point de départ avec trois chiffres d’attention relevés dans les réglages de votre appareil.",
      "Expliquer les trois leviers de la capture et pourquoi la volonté seule perd ce match.",
      "Appliquer les réglages de friction : notifications, écran d’accueil, sorties d’urgence, éloignement physique.",
      "Conduire une détox graduée de 7 jours avec substitutions nommées et règle de rechute écrite.",
      "Installer deux zones sans écran permanentes et un plan de 21 jours de consolidation.",
    ],
    forWho:
      "Cette masterclass s’adresse à toute personne qui sent son attention émiettée — déverrouillages compulsifs, soirées avalées, travail en sous-régime — et veut une méthode séculière applicable sans discipline héroïque : croyant ou non, aucune conviction n’est requise. Elle convient aussi aux foyers qui veulent des règles d’écrans négociées plutôt qu’imposées. Ce n’est pas pour vous si l’usage des écrans masque une souffrance installée — anxiété, solitude, tristesse de fond — qui demande d’abord un accompagnement professionnel, ou si vous cherchez une diabolisation spectaculaire des outils : ici, pas d’ennemi désigné, seulement des mécanismes à démonter et un volant à reprendre.",
    segments: [
      {
        t: "00:00 — 00:15",
        title: "Ouverture — qui pilote votre attention ?",
        objective:
          "À la fin de ce bloc, vous avez relevé vos premières données et vous connaissez le plan de travail de la séance.",
        content: P(
          "Un test immédiat, sans discours : ouvrez le dernier usage de votre téléphone et regardez l’heure. Puis remontez de deux heures : combien de fois l’écran s’est-il rallumé ? Vous venez de faire ce que cette masterclass appelle prendre une donnée. Ici, pas de culpabilisation des écrans ni de nostalgie du papier : les outils numériques sont utiles, et le sujet n’est pas l’outil — c’est le volant. Qui pilote votre attention : vous, ou un agencement d’interfaces travaillé pour la capter ? Pourquoi commencer par une donnée plutôt qu’un discours ? Parce que la culpabilité ne mesure rien et l’impression déforme tout : trois chiffres relevés dans vos réglages diront ce que dix conversations sur la « dépendance aux écrans » n’ont jamais dit. <strong>Pas de culpabilisation : des chiffres, puis des réglages.</strong>",
          "Deux heures de travail structuré : comprendre la mécanique de la capture, mesurer votre point de départ avec trois chiffres simples, redessiner votre environnement numérique, puis installer une détox graduée de sept jours et deux zones sans écran permanentes. L’ordre compte : comprendre avant de mesurer, mesurer avant de régler — sinon les réglages tombent à côté du problème réel. La méthode est séculière de bout en bout. <em>Si vous avez une tradition spirituelle, elle pourra nourrir votre pratique — sinon la méthode tient entièrement par elle-même.</em>",
          "Un cadre honnête dès l’ouverture : cette séance ne remplace pas un accompagnement professionnel si l’usage des écrans masque une souffrance plus profonde — une anxiété traitée par la distraction, une solitude, une tristesse de fond. Nous vous donnerons les moyens de le repérer. Et une promesse mesurée : vous ne ressortez pas « guéri des écrans » ; vous repartez avec un volant dans vos mains, des réglages concrets et un plan daté. Premier geste : notez maintenant, sans installer quoi que ce soit, l’heure moyenne où vous éteignez le téléphone le soir. Ce chiffre reviendra. <strong>L’heure où le téléphone s’éteint le soir est le premier réglage de votre attention.</strong>"
        ),
      },
      {
        t: "00:15 — 00:35",
        title: "La mécanique de la capture : trois leviers",
        objective:
          "À la fin de ce bloc, vous expliquez les trois mécanismes qui capturent votre attention et pourquoi la volonté seule échoue.",
        content: P(
          "Commençons par ce que la volonté ne peut pas gagner : un match inégal. D’un côté, votre attention — remarquable, mais limitée et fatigable. De l’autre, des équipes entières qui travaillent à la retenir, avec des systèmes conçus pour cela. Ce n’est pas une conspiration : c’est un modèle économique — plus vous restez, plus la valeur se crée. Comprendre les trois leviers de la capture, c’est cesser de se battre à mains nues. <blockquote>« La volonté perd chaque soir contre un terrain dessiné le matin : changez le terrain. »</blockquote> Ce principe porte toute la séance : la capture est une affaire de design, donc de contre-design.",
          "<strong>Premier levier : la récompense variable.</strong> Vous ne savez jamais si la prochaine notification, la prochaine publication, la prochaine vidéo vaudra quelque chose — et l’imprévu est exactement ce qui accroche le plus fort la mémoire et le désir. Le tiroir à surprises se rouvre sans fin ; la prévisibilité, elle, lasse. <strong>Deuxième levier : la friction asymétrique.</strong> Entrer coûte un geste — un déverrouillage, un défilement infini, une lecture automatique ; sortir demande une décision. Sur cette pente, tout glisse vers l’écran. <strong>Troisième levier : l’érosion des seuils.</strong> Chaque minute disponible — la file d’attente, l’ascenseur, la première minute du matin — devient un moment de remplissage, jusqu’à ce que l’ennui cesse d’être un état tolérable. Pourquoi l’imprévu accroche-t-il si fort ? Parce que le cerveau valorise l’incertitude de récompense plus que la récompense elle-même : c’est le même mécanisme qui rend les machines à sous efficaces — appliqué ici à votre fil d’actualité. <strong>L’imprévu accroche plus fort que la récompense : c’est la règle du tiroir à surprises.</strong>",
          "La conséquence stratégique est capitale : contre ces trois leviers, la volonté répète une bataille qu’elle perd chaque soir, à la même heure, pour les mêmes raisons. La solution ne consiste pas à vouloir plus fort, mais à changer le terrain — réintroduire de la friction à l’entrée, rendre les alternatives plus faciles que l’écran, réapprendre le vide. C’est exactement le programme des blocs suivants : d’abord mesurer, puis redessiner. Notons-le clairement : vous ne lutterez pas contre votre attention ; vous mettrez des conditions autour d’elle."
        ),
      },
      {
        t: "00:35 — 00:55",
        title: "Votre audit d’attention : les trois mesures",
        objective:
          "À la fin de ce bloc, vous avez relevé vos trois mesures d’attention et choisi la fenêtre d’attaque de vos sept jours.",
        content: P(
          "On ne récupère pas ce qu’on ne voit pas. Votre téléphone embarque déjà tout le nécessaire : les réglages de temps d’écran donnent la durée quotidienne moyenne, le détail par application et le nombre de déverrouillages. Trois mesures, relevées maintenant, notées chacune sur une ligne. <strong>Mesure un : la durée moyenne quotidienne</strong> — le chiffre global, sans le juger : c’est un point de départ, pas une note. <strong>Mesure deux : le nombre de déverrouillages par jour</strong> — il dit la fragmentation : un usage long et utile ne se pilote pas comme cinquante regards de trente secondes. <strong>Mesure trois : la fenêtre lourde</strong> — l’application et le créneau qui concentrent le plus ; souvent le soir, souvent à la même heure.",
          "L’interprétation suit une règle simple : aucune de ces mesures n’est morale. Un usage professionnel lourd n’est pas un vice ; une fragmentation légère mais permanente peut coûter plus qu’une soirée entière. Cinquante regards de trente secondes interrompent vingt fois un travail profond : c’est la fragmentation qui coûte, pas le volume. Ce qui compte, c’est le rapport entre ce que ces heures vous rendent et ce qu’elles vous coûtent — sommeil, travail avancé, présence aux proches, ennui créatif. Posez la question par écrit : « qu’est-ce que ces heures d’écran me donnent, et qu’est-ce qu’elles me prennent ? » Deux lignes suffisent. <strong>Aucune mesure n’est morale : les chiffres décrivent, ils ne condamnent pas.</strong>",
          "Puis la décision stratégique : vous n’attaquerez pas tout — on ne change pas une vie d’écran d’un seul bloc. Vous choisissez une seule fenêtre d’attaque pour les sept prochains jours : le créneau le plus lourd et le plus récupérable. Souvent : la dernière heure du soir, la première du matin, ou les temps d’attente qui s’assemblent en heures. Écrivez la fenêtre choisie, avec son horaire précis. Ce choix unique transforme la détox en opération localisée — et c’est ce qui la rend tenable. Une fenêtre récupérée par jour suffit : c’est presque une heure par semaine qui revient à votre nom."
        ),
      },
      {
        t: "00:55 — 01:10",
        title: "Design d’environnement : la friction à votre service",
        objective:
          "À la fin de ce bloc, vous connaissez les réglages de friction qui protègent votre attention sans dépendre de votre volonté.",
        content: P(
          "Le principe directeur de tout ce bloc tient en une phrase : là où la volonté échoue, l’environnement gagne. Vous n’allez pas « vous discipliner » ; vous allez déplacer les coûts — ajouter de la friction à l’entrée de l’écran, retirer de la friction aux alternatives. Voici les réglages, du plus rentable au plus fin. <strong>Un : les notifications remises à plat.</strong> Seuls les êtres humains ont le droit de vous interrompre : messages de personnes réelles, appels. Tout ce qui est machine — réseaux, publicités, recommandations — perd son droit d’alerte. Ce réglage unique supprime la majorité des déverrouillages spontanés.",
          "<strong>Deux : l’écran d’accueil remis à zéro.</strong> Une seule page d’applications ; les outils utiles restent, tout ce qui défile quitte la première page — le geste d’accéder au flux devient délibéré. <strong>Trois : les sorties d’urgence des fenêtres lourdes.</strong> Session déconnectée sur navigateur, application déplacée dans un dossier lointain ou retirée du téléphone pendant l’expérience : la récompense variable reste accessible, mais elle ne se trouve plus au premier geste. <strong>Quatre : la friction visuelle.</strong> Couleurs désaturées, pas de vignettes animées : l’écran redevient une surface d’information, pas un buffet. <strong>Cinq : le téléphone hors de la chambre et hors de vue au travail.</strong> Sa présence visible, même éteint, vole de l’attention — l’éloignement physique est le réglage le plus puissant et le plus gratuit.",
          "Testez maintenant, en direct : ouvrez vos réglages de notifications et retirez le droit d’alerte à tout ce qui n’est pas humain — deux minutes, la mesure la plus rentable de la séance. Une précision honnête : ces réglages ne font pas disparaître l’envie ; ils la rendent coûteuse. Et c’est précisément le but : entre l’impulsion et le geste, quelques secondes de friction suffisent pour que la décision redevienne la vôtre. <blockquote>« Entre l’impulsion et le geste, quelques secondes de friction rendent la décision à son propriétaire. »</blockquote> Vous ne combattez plus l’interface ; vous l’avez redessinée à votre image — celle d’une personne qui a d’autres projets que de défiler."
        ),
      },
      {
        t: "01:10 — 01:25",
        title: "Pratique guidée : votre détox graduée de 7 jours",
        objective:
          "À la fin de ce bloc, vous avez écrit votre détox graduée de sept jours, avec substitutions et règle de rechute.",
        content: P(
          "La détox graduée ne ressemble pas à un jeûne : elle ressemble à une désescalade en trois paliers, écrite maintenant sur votre feuille, datée. Pas d’arrêt brutal — l’arrêt total est le meilleur moyen de tout reprendre au huitième jour. Vous travaillez sur la fenêtre d’attaque choisie au bloc précédent.",
          "<strong>Jours un et deux — la friction.</strong> Appliquez les réglages du bloc précédent sur votre fenêtre lourde : notifications à plat, sorties d’urgence des fenêtres lourdes, téléphone hors de vue au créneau choisi. Notez chaque soir le nombre de déverrouillages : la comparaison avec votre audit dira déjà quelque chose. <strong>Jours trois et quatre — la substitution.</strong> Le créneau choisi n’est pas vidé : il est occupé. Choisissez un remplaçant nommé, prêt à l’avance — la marche, un livre posé là où le téléphone se trouvait, un appel à voix, une tâche de dix minutes toujours en attente. On ne supprime pas un rituel sans le remplacer. <strong>Jours cinq à sept — la demi-journée.</strong> Une demi-journée complète sans écran personnel, dimanche ou jour de repos : la zone sans écran en grand format, avec un plan simple pour les proches et les urgences réelles — un numéro vocal suffit.",
          "Et la règle de rechute, écrite avant qu’elle arrive : un écart n’annule rien. Pas de rattrapage, pas de punition — le lendemain, on reprend au palier courant, sans dette. La détox graduée n’est pas un test de caractère : c’est un entraînement dont les ratés font partie du plan. Pourquoi trois paliers plutôt qu’un arrêt total ? Parce que l’arrêt total met le corps à l’épreuve sans lui donner de plan : le huitième jour, le terrain n’a pas changé et l’ancien réflexe reprend ; les paliers, eux, changent le terrain en marchant. <strong>Une désescalade tenue vaut mieux qu’un jeûne héroïque repris au huitième jour.</strong> À la fin des sept jours, une seule ligne de bilan : qu’est-ce que la fenêtre récupérée m’a rendu ?"
        ),
      },
      {
        t: "01:25 — 01:35",
        title: "Pause — dix minutes sans écran, sans effort",
        objective:
          "À la fin de ce bloc, vous avez vécu l’expérience clé de la séance : dix minutes sans écran, avec l’envie qui monte et redescend.",
        content: P(
          "Dans une masterclass sur les écrans, la pause est l’expérience elle-même. Dix minutes sans écran, debout, loin du téléphone posé — le laisser sur la table, écran vers le sol. Le but n’est pas la performance : c’est l’observation directe de votre propre mécanique de capture, en conditions réelles.",
          "Le déroulé : <strong>1.</strong> Marchez dans la pièce ou sur le palier, au rythme naturel. <br> <strong>2.</strong> Un verre d’eau, lentement, attention sur le geste. <br> <strong>3.</strong> Près d’une fenêtre si possible, trois cycles de respiration — inspirez sur quatre temps, expirez sur six. <br> <strong>4.</strong> L’observation clé : chaque fois que l’envie de vérifier surgit, notez-la mentalement — l’impulsion, son intensité, ce qui l’a déclenchée. Vous verrez sans doute la vague monter puis retomber sans jamais être servie : c’est la démonstration la plus convaincante qui existe, et personne ne peut vous la faire vivre à votre place.",
          "Cette micro-pause se réutilise telle quelle dans vos zones sans écran : deux à trois minutes debout, marcher, respirer, laisser la vague passer. Vous venez d’apprendre par le corps ce que les blocs suivants installeront par écrit."
        ),
      },
      {
        t: "01:35 — 01:50",
        title: "Zones sans écran et plan de 21 jours",
        objective:
          "À la fin de ce bloc, vous avez défini vos deux zones sans écran permanentes et votre plan de trois semaines daté.",
        content: P(
          "Deux zones sans écran suffisent à transformer une journée, parce qu’elles tiennent les deux extrémités du jour. <strong>La table des repas :</strong> les écrans de tous sortent à l’heure des repas ; un panier près de la porte fait le travail de mémoire. Ce que vous achetez avec cette règle est précis : des conversations qui commencent par autre chose que « attends, je finis un truc ». <strong>La chambre :</strong> le téléphone dort ailleurs — chargeur dans une autre pièce, réveil classique à sa place, livre ou papier et stylo. La première heure et la dernière heure du jour vous reviennent, et le sommeil suit presque toujours. <strong>Deux zones tiennent les deux extrémités du jour : c’est là que tout se joue.</strong>",
          "Les obstacles prévisibles se traitent avant qu’ils arrivent. « Mon travail exige tout » — le travail exige des outils, pas des notifications : séparez les contextes, gardez les alertes humaines seulement, et définissez l’heure où le poste se ferme. « Ma famille n’est pas d’accord » — n’imposez pas : montrez, expliquez la règle à voix haute, commencez par un repas sur deux ; les règles qui durent se négocient et ne se décrètent pas. « Je m’ennuie » — l’ennui n’est pas une panne : c’est la porte où se remettent en marche les idées, les souvenirs et l’envie ; les dix minutes de la pause vous en ont déjà donné l’échantillon.",
          "Votre plan de vingt et un jours, écrit et daté. Semaine un : frictions et mesure quotidienne — déverrouillages notés chaque soir. Semaine deux : les deux zones s’installent, et la demi-journée sans écran se tient. Semaine trois : consolidation — la fenêtre d’attaque passe à deux créneaux, la mesure hebdomadaire remplace la quotidienne, puis trois lignes de bilan honnête : ce qui a tenu, ce qui est retombé, ce que vous gardez. Critère de suite posé clairement : si l’usage des écrans masque une anxiété ou une tristesse de fond — échapper au vide plutôt qu’habiter la vie — un accompagnement professionnel traitera la racine, et ces réglages resteront à son service."
        ),
      },
      {
        t: "01:50 — 02:00",
        title: "Questions-réponses et clôture",
        objective:
          "À la fin de ce bloc, vous avez des réponses actionnables à vos questions les plus urgentes et vous savez exactement où commencer ce soir.",
        content: P(
          "Trois questions reviennent toujours. « Et si mon métier se passe entièrement sur écran ? » — la séance ne vous demande pas moins d’écran : elle demande des écrans choisis ; l’outil de travail reste, les fenêtres de capture partent, et l’heure de fermeture du poste devient votre rituel d’entrée dans la soirée. « Puis-je garder les réseaux sociaux ? » — oui : la question n’est pas l’interdiction mais le siège — qui ouvre la session, quand, depuis quel appareil ; un accès délibéré et borné vaut mieux qu’un accès permanent et subi. « Et si je craque un soir ? » — prévu : la règle de rechute ne s’arrête jamais — pas de dette, pas de punition, le lendemain reprend au palier courant ; un plan qui exige la perfection se casse à la première soirée difficile.",
          "Clôture. Vous repartez avec trois choses : trois mesures d’attention notées, un réglage de friction appliqué en direct, une détox graduée de sept jours écrite et datée ; plus deux zones sans écran et un plan de vingt et un jours pour que tout cela ne s’effrite pas. L’attention est la monnaie de votre vie — vous venez de récupérer le droit de la dépenser vous-même. Ce soir, une seule action : poser le chargeur hors de la chambre. Le replay reste disponible trente jours : refaites l’audit dans trois semaines, les chiffres parleront mieux que les impressions."
        ),
      },
    ],
    bonus: [
      "Le PDF audit d’attention : les trois mesures à relever, la grille de lecture et le choix de la fenêtre d’attaque.",
      "La checklist de design d’environnement : les réglages de friction classés du plus rentable au plus fin.",
      "Le plan détox graduée 7 jours imprimable, avec les substitutions proposées et la règle de rechute.",
      "Le replay intégral accessible 30 jours, avec les timecodes de chaque bloc.",
    ],
    upsellFormation: "formation-3-tout-public",
    upsellNote:
      "Pour aller plus loin, la formation F3 prolonge cette démarche sur 24 épisodes — attention, émotions, sommeil, relations — ouverte à tous, sans exigence de foi. Elle installe pas à pas l’hygiène d’attention entamée ce soir, avec les mêmes outils et le même ton séculier. Le pas suivant est simple : une leçon par semaine, pendant que vos zones sans écran tiennent.",
  },
];
