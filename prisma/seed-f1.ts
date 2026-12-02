/**
 * Seed des 24 épisodes manquants de la formation F1 · Méditer le Coran — Musulmans.
 * Rédaction intégrale dans le style du paquet (tadabbur / murāqaba, pratique + journal).
 * Idempotent : upsert par (formationCode, level, num).
 */
import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

const norm = (s: string) =>
  s
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x27;|&#39;|&quot;|&amp;/g, " ")
    .toLowerCase()
    .replace(/['’"]/g, " ")
    .replace(/[^a-zà-öø-ÿ0-9]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const P = (...paras: string[]) => paras.join("<br><br>");

interface Ep {
  num: number;
  title: string;
  html: string;
}

const N1: Ep[] = [
  {
    num: 1,
    title: "01 — Pourquoi votre lecture vous laisse insatisfait",
    html: P(
      "Vous fermez le mushaf et rien n&apos;a bougé. Les yeux ont parcouru, la langue a peut-être articulé, mais le cœur est resté dehors. Ce n&apos;est pas un défaut de foi : c&apos;est un défaut de méthode. On vous a appris à lire le Coran comme on révise un texte — jamais comme on écoute une voix qui parle.",
      "Le Coran se présente lui-même comme « un rappel pour les cœurs » — or un rappel ne touche que ce qui est présent. Tadabbur signifie littéralement s&apos;arrêter : donner à un verset le temps de vous rejoindre là où vous êtes vraiment, aujourd&apos;hui, avec ce qui vous occupe.",
      "<strong>Pratique de la semaine :</strong> à chaque lecture, choisir un seul verset et lui poser trois questions — qu&apos;est-ce que ce verset dit d&apos;Allah ? qu&apos;est-ce qu&apos;il dit de moi ? qu&apos;est-ce qu&apos;il demande de ma journée ? <strong>Journal du soir :</strong> une ligne — le verset retenu et la réponse qui a le plus surpris."
    ),
  },
  {
    num: 2,
    title: "02 — Les fondations — les 5 règles d'or",
    html: P(
      "Toute méditation tient sur cinq règles. Une : petit volume, grand arrêt — un verset habité vaut dix versets parcourus. Deux : avant de lire, une seconde d&apos;intention — « je viens être relu, pas pour lire ». Trois : le corps participe — assis, calme, le mushaf posé, pas lu en marchant entre deux occupations.",
      "Quatre : rien ne s&apos;improvise deux fois — ce que le verset a réveillé se note, sinon la journée l&apos;efface. Cinq : jamais en accusation — le tadabbur n&apos;est pas un tribunal où le verset condamne, c&apos;est une clinique où il soigne ; si la lecture produit de la haine de soi, la méthode est fausse, pas le cœur.",
      "<strong>Pratique de la semaine :</strong> écrire ces cinq règles sur la première page du carnet, et en choisir une seule à respecter parfaitement pendant sept jours. <strong>Journal du soir :</strong> la règle tenue — ou la raison honnête pour laquelle elle a lâché."
    ),
  },
  {
    num: 3,
    title: "03 — Fana — faire taire le bruit de l'ego",
    html: P(
      "Le plus grand obstacle au tadabbur n&apos;est pas le diable : c&apos;est le narrateur intérieur — celui qui commente, planifie, revendique, se défend. Tant qu&apos;il parle, le verset attend. Fana, dans la tradition du tadabbur, n&apos;est pas une dissolution mystique : c&apos;est la discipline de se taire en dedans pour laisser passer une Parole qui n&apos;est pas la vôtre.",
      "La technique est simple et exigeante : avant la lecture, deux minutes de silence réel ; pendant la lecture, chaque fois que le narrateur reprend (« ça me rappelle… », « il faudrait que… »), revenir à la lettre du verset — sans vous gronder, revenir simplement. C&apos;est un muscle, pas un état.",
      "<strong>Pratique de la semaine :</strong> deux minutes de silence avant chaque séance, et compter mentalement les retours au verset — non pour vous noter, mais pour voir le muscle grandir. <strong>Journal du soir :</strong> le nombre de retours, et le moment où le narrateur s&apos;est le plus tu."
    ),
  },
  {
    num: 4,
    title: "04 — Tajalli — quand le verset vous lit",
    html: P(
      "Il arrive un basculement : au lieu de vous qui lisez le verset, c&apos;est le verset qui vous lit. La phrase que vous avez passée cent fois révèle soudain un pli de votre vie exact — une date, une peur, un espoir que personne ne connaît. La tradition appelle cela tajalli : une manifestation qui ne vient pas de votre intelligence mais s&apos;adresse à elle.",
      "Ce moment ne se provoque pas ; il se prépare. Toutes les séances précédentes — le silence, les retours, la note honnête — sont le seuil où il se tient. Et il a une règle de sécurité : un tajalli vrai augmente l&apos;humilité et l&apos;attachement aux devoirs simples ; s&apos;il augmente l&apos;orgueil, ce n&apos;était pas lui.",
      "<strong>Pratique de la semaine :</strong> relire un verset déjà lu cette semaine, en vous demandant une seule chose : « qu&apos;est-ce que TU vois dans ma semaine que je n&apos;ai pas vu ? » <strong>Journal du soir :</strong> noter ce basculement s&apos;il arrive — sans le chercher, sans le forcer, sans le fabriquer."
    ),
  },
  {
    num: 5,
    title: "05 — Munajat — le dialogue intime",
    html: P(
      "Après la lecture vient la réponse — et la réponse a un nom : munājāt, le dialogue confidentiel. Le tadabbur sans munājāt est un billet reçu sans réponse : le lien reste à sens unique. La tradition ne sépare jamais les deux : celui qui médite parle ensuite, dans ses mots, pas dans les mots d&apos;un livre.",
      "La forme est libre mais l&apos;attitude est précise : parler comme à Celui qui connaît déjà — donc sans mise en scène, sans introduction, droit au vrai. « Ce verset m&apos;a montré que je fuis X. Aide-moi à ne plus fuir. » Trois lignes suffisent ; la longueur est souvent une fuite.",
      "<strong>Pratique de la semaine :</strong> après chaque séance de lecture, une munājāt de trois lignes maximum, dite dans la langue où vous pensez, avant de refermer le mushaf. <strong>Journal du soir :</strong> copier la munājāt du jour — ou noter pourquoi vous n&apos;avez pas osé la dire."
    ),
  },
  {
    num: 6,
    title: "06 — La Béance — le silence où Dieu se trouve",
    html: P(
      "Il existe un silence qui n&apos;est pas un vide : c&apos;est une béance — un espace creusé exprès, où la présence peut se poser. La majorité des cœurs n&apos;ont plus d&apos;espace : chaque interstice est rempli — écran, podcast, pensée. Et puis on s&apos;étonne que Dieu ne se fasse pas sentir dans une salle comble.",
      "La béance se crée par un rituel précis : à la fin de la séance, après la munājāt, rester assis sans rien faire — pas de téléphone, pas de planification, pas même de dhikr compté. Soixante secondes où vous êtes simplement là, disponible. C&apos;est l&apos;exercice le plus difficile de tout ce niveau ; il ne produit rien, c&apos;est exactement son rôle.",
      "<strong>Pratique de la semaine :</strong> terminer chaque séance par cette minute de béance, à heure fixe si possible. <strong>Journal du soir :</strong> décrire en une ligne l&apos;état de cette minute — non son contenu, son état : agité, lourd, calme, ouvert."
    ),
  },
  {
    num: 7,
    title: "07 — Programme de 21 jours — immersion guidée",
    html: P(
      "Trois semaines pour installer ce que les six épisodes ont appris. Semaine un — l&apos;arrêt : un verset par jour, les trois questions, la munājāt, la béance ; volume minuscule, fidélité absolue. Semaine deux — l&apos;approfondissement : même rituel, mais sur un seul passage continu (par exemple la fin de la sourate Al-Furqan, versets 63 à 77), un fragment par jour.",
      "Semaine trois — l&apos;intégration : le tadabbur quitte la séance pour suivre la journée ; le verset du matin est rappelé à trois moments précis que vous avez choisis (le trajet, un repas, le coucher). Le jalon de fin : pouvoir dire, sans exagération ni fausse modestie, ce qui a réellement changé dans votre façon d&apos;ouvrir le mushaf.",
      "<strong>Pratique de la semaine :</strong> écrire dès aujourd&apos;hui le plan des 21 jours dans le carnet — versets choisis, créneau fixe, rappels. <strong>Journal du soir :</strong> une case par jour du programme : tenue / adaptée / manquée, avec un mot d&apos;explication."
    ),
  },
  {
    num: 8,
    title: "08 — Pièges, blocages et comment les dépasser",
    html: P(
      "Quatre pièges reviennent chez presque tous. Le piège de l&apos;émotion manquée : « je ne ressens rien » — réponse : la sécheresse fait partie du chemin ; la fidélité sans goût vaut plus que l&apos;enthousiasme qui fuit. Le piège du perfectionnisme : rater deux jours et abandonner — réponse : reprendre à la case d&apos;aujourd&apos;hui, jamais de rattrapage.",
      "Le piège de la performance : collectionner les séances comme des preuves — réponse : relire le journal pour voir les transformations, pas les scores. Le piège du tourment : un verset vous accuse sans fin — réponse : le tadabbur soigne ; si l&apos;accusation devient obsession, on passe aux protocoles du corpus et, si besoin, à un accompagnement ; le Coran guérit, il ne broie pas.",
      "<strong>Pratique de la semaine :</strong> écrire pour chacun des quatre pièges la phrase exacte que vous vous direz quand il se présentera. <strong>Journal du soir :</strong> noter le piège du jour — il sera nommé, donc déjà à moitié désarmé."
    ),
  },
];

const N2: Ep[] = [
  {
    num: 1,
    title: "01 — Al-Fatiha — versets 1 à 3",
    html: P(
      "« Au nom d&apos;Allah, le Tout Miséricordieux, le Très Miséricordieux. Louange à Allah, Seigneur des mondes. Le Tout Miséricordieux, le Très Miséricordieux. » Vous récitez ces trois versets au moins dix-sept fois par jour ; ils sont devenus du mobilier. Ce niveau les rend à leur poids.",
      "Tadabbur sur trois portes : le Nom (Allah — le nom qui n&apos;est dérivé de rien), la Miséricorde doublée (raḥma répétée deux fois avec des intensités différentes — la miséricorde qui enveloppe toute création, celle qui revient spécialement aux croyants), la Louange comme angle juste (ne pas supplier d&apos;abord, remercier d&apos;abord : cela réorganise toute la prière).",
      "<strong>Pratique de la semaine :</strong> une séance par verset — trois séances ; noter pour chaque verset l&apos;image qui le rend réel pour vous, aujourd&apos;hui. <strong>Journal du soir :</strong> la porte travaillée et la phrase qui la rouvre."
    ),
  },
  {
    num: 2,
    title: "02 — Al-Fatiha — versets 4 à 5",
    html: P(
      "« Maître du Jour du Jugement. C&apos;est Toi que nous adorons, et c&apos;est Toi dont nous demandons le secours. » Deux versets qui tiennent toute la religion dans un équilibre : le Jour du Jugement donne l&apos;échelle réelle — carrières, dettes, réputations retrouvent leur taille — et le verset cinq donne la règle d&apos;engagement : adorer puis demander, servir puis supplier, jamais l&apos;inverse.",
      "Tadabbur sur l&apos;ordre des mots : la servitude est citée avant la demande. Beaucoup vivent leur spiritualité comme un guichet de demandes ; le verset répare l&apos;ordre. Et « le secours » (ʿawn) n&apos;est pas la facilité : c&apos;est l&apos;aide pour traverser — vous restez dans la traversée, Il aide dedans.",
      "<strong>Pratique de la semaine :</strong> avant chaque demande faite à Allah cette semaine (même rapide), nommer un acte d&apos;adoration lié — même minuscule. <strong>Journal du soir :</strong> la demande du jour et l&apos;adoration qui l&apos;a précédée."
    ),
  },
  {
    num: 3,
    title: "03 — Al-Fatiha — versets 6 à 7",
    html: P(
      "« Guide-nous dans le droit chemin, le chemin de ceux que Tu as comblés, non de ceux qui ont encouru Ta colère, ni des égarés. » La demande de guidage est répétée dix-sept fois par jour — avez-vous remarqué qu&apos;elle est au passé-futur du don : « guide-nous », chaque récitation redemande le don déjà fait ? La guidance n&apos;est pas acquise une fois pour toutes ; elle se redemande comme le pain du jour.",
      "Tadabbur sur la géographie du verset : un chemin étroit (ṣirāṭ — le chemin évident, praticable), des personnes comblées (pas des théories : des hommes et des femmes concrets dont la vie donne envie), deux déviations nommées — savoir sans pratiquer, pratiquer sans savoir. Chaque époque connaît les deux.",
      "<strong>Pratique de la semaine :</strong> après chaque Fatiha, demander spécifiquement le guidage du jour — « guide-moi dans cette décision d&apos;aujourd&apos;hui » — avec une décision réelle. <strong>Journal du soir :</strong> la décision du jour et le signe de guidage reçu (ou l&apos;absence honnêtement notée)."
    ),
  },
  {
    num: 4,
    title: "04 — Trésors — versets de la peur et de l'anxiété",
    html: P(
      "Trois versets-refuges contre la peur, à méditer en séries : « N&apos;ayez pas peur : Je suis avec vous » (le propos tourné vers les croyants, 20:46 — la présence avant la solution), « Ceux qui disent : notre Seigneur est Allah puis se tiennent droits — les anges descendent sur eux » (41:30 — la stabilité comme promesse), et « Est-ce qu&apos;ils craignent ? » retourné : la peur dirigée vers Allah seule (13:13).",
      "La méthode du tadabbur sur la peur : nommer l&apos;objet réel de la peur, puis lui opposer la promesse exacte du verset — mot pour mot, pas de paraphrase lénifiante. La peur d&apos;un incident, d&apos;une rareté, d&apos;un regard : chaque verset visé précisément. La peur diffuse, elle, se traite par la simple récitation lente du verset 20:46 jusqu&apos;au calme.",
      "<strong>Pratique de la semaine :</strong> pour chaque peur survenue, l&apos;écrire puis lui coller un verset de la série — la correspondance se note dans le carnet. <strong>Journal du soir :</strong> la peur nommée, le verset opposé, l&apos;effet constaté sur une échelle de 1 à 5."
    ),
  },
  {
    num: 5,
    title: "05 — Trésors — versets de la tristesse et du deuil",
    html: P(
      "La tristesse a ses versets : « ne vous attristez pas, Allah est avec nous » (9:40 — dit dans le moment le plus bas du Prophète ﷺ, dans la caverne), « et Nous vous éprouverons par la peur, la faim et la perte » (2:155 — l&apos;épreuve annoncée, donc démasquée), et la réponse d&apos;Yaʿqūb : « je ne me plains qu&apos;à Allah de mon chagrin » (12:86 — le droit de porter le chagrin, et le lieu où le déposer).",
      "Le deuil coranique n&apos;est pas la dépression ni son négatif : il a une durée réglée, des pleurs permis (Yaʿqūb pleure jusqu&apos;à perdre la vue et reste un prophète), et une promesse de réunion. Le tadabbur distingue trois choses que le monde confond : la tristesse qui affaiblit, le chagrin qui s&apos;exprime en restant tourné vers Allah, et le désespoir qui est l&apos;unique interdit.",
      "<strong>Pratique de la semaine :</strong> méditer 12:86 une séance complète ; écrire ce qui, dans votre tristesse actuelle, est plainte vers Allah — et ce qui en est encore rumination vers soi. <strong>Journal du soir :</strong> la différence observée, une ligne."
    ),
  },
  {
    num: 6,
    title: "06 — Trésors — versets de la colère et de la culpabilité",
    html: P(
      "Contre la colère, deux versets-éclairs : « ceux qui répriment leur colère » (3:134 — al-kāẓimīn al-ghayẓ : ceux qui avalent la montée avant l&apos;explosion) et la réponse du Prophète ﷺ : « ne te mets pas en colère, et le Paradis t&apos;appartient ». Contre la culpabilité, le verset qui rouvre tout : « Ne désespérez pas de la miséricorde d&apos;Allah — Il pardonne tout » (39:53), lu avec son contexte : il fut révélé pour un homme qui avait tué cent âmes.",
      "La méditation ici est chirurgicale : la colère doit être avalée au moment de la montée, pas après — le verset décrit un geste physiologique ; la culpabilité, elle, doit être transformée en réparation : le 39:53 n&apos;annule pas le travail de réparation, il l&apos;estime possible.",
      "<strong>Pratique de la semaine :</strong> lors de chaque montée de colère, appliquer le protocole du corpus (pause, wuḍū&apos;, déplacement) puis relire 3:134 le soir. <strong>Journal du soir :</strong> la montée du jour — où elle a été avalée, où elle a déborder, sans jugement : mesure."
    ),
  },
  {
    num: 7,
    title: "07 — Noms divins — outils de transformation",
    html: P(
      "Les Noms ne se récitent pas seulement : ils se font habiter. La règle traditionnelle — à chaque Nom correspond une tranche de vie à transformer. Al-Ḥakīm (le Sage) se médite quand la vie paraît absurde : relire votre semaine en cherchant la sagesse d&apos;un détail qui vous a blessé. Al-Wadūd (le Aimant) se médite quand l&apos;amour-propre a pris toute la place : aimer quelqu&apos;un sans en attendre le retour cette semaine.",
      "Al-Ghafūr (le Pardonneur) se médite quand une faute tourne en boucle : écrire la faute, écrire devant quel Nom vous la déposez, la relire une dernière fois puis la brûler — le geste physique fait partie du tadabbur. Al-Salām (la Paix) se médite le soir : relister ce qui, aujourd&apos;hui, a été donné sans être demandé.",
      "<strong>Pratique de la semaine :</strong> choisir un seul Nom pour sept jours — le votre, celui qui touche votre pli dominant. <strong>Journal du soir :</strong> le Nom choisi et l&apos;instant de la journée où il a changé votre réaction."
    ),
  },
  {
    num: 8,
    title: "08 — La pratique quotidienne avancée",
    html: P(
      "Le niveau 2 se termine par une architecture de journée, pas par des séances isolées. Le cadre : tadabbur du matin (le verset du jour, dix minutes avant Fajr ou après), ancrage de midi (relecture silencieuse du verset en trente secondes, à un moment fixé), munājāt du soir (trois lignes) et béance hebdomadaire (le vendredi, quinze minutes sans rien).",
      "La règle de l&apos;avancée : jamais plus d&apos;un verset à la fois, jamais une séance rattrapée, jamais un jour sans le carnet. Ce qui tient l&apos;année n&apos;est pas l&apos;émotion du départ, c&apos;est cette mécanique humble — et son jalon : relire aujourd&apos;hui le carnet du premier niveau ; la différence de regard entre la première et la dernière page est la vraie mesure du chemin.",
      "<strong>Pratique de la semaine :</strong> installer les quatre temps de la journée dans l&apos;agenda réel — avec des horaires écrits, pas des intentions. <strong>Journal du soir :</strong> les quatre temps cochés ; une ligne sur celui qui a le plus nourri."
    ),
  },
];

const N3: Ep[] = [
  {
    num: 1,
    title: "01 — Le Point Noir — Fana intensif",
    html: P(
      "La maîtrise commence par un exercice que rien ne remplace : le Point Noir. Une séance par semaine, un seul verset, aucun objet de distraction, les yeux mi-clos ou posés sur un point fixe — et la consigne stricte : chaque pensée étrangère est reconnue puis relâchée, sans la suivre, sans la refouler. Trente minutes.",
      "Les premières séances sont bruyantes : le mental, privé de nourriture, produit ses urgences fictives. Vers la quatrième ou cinquième, une qualité nouvelle apparaît — le verset se déploie seul, ses mots s&apos;ouvrent en profondeurs que la réflexion n&apos;a pas fabriqués. C&apos;est là que fana devient réel : vous n&apos;êtes plus l&apos;auteur de la lecture, vous en êtes le lieu.",
      "<strong>Pratique de la semaine :</strong> une séance de Point Noir, même verset, sept jours de suite — la répétition du même verset est le secret. <strong>Journal du soir :</strong> trois mots décrivant l&apos;état de la séance, jamais plus."
    ),
  },
  {
    num: 2,
    title: "02 — Le Dhikr du Cœur",
    html: P(
      "Le dhikr de la langue est connu ; le dhikr du cœur est l&apos;étage suivant : la formule reste sur la langue, mais l&apos;attention est descendue dans la poitrine — tradition constante (la « présence du cœur » que les maîtres du dhikr exigent avant tout comptage). Le support est simple : « lā ilāha illā Allāh », ou le rappel du Nom choisi au niveau 2.",
      "La méthode en trois temps : langue (articuler, compter), esprit (écouter le sens, pas le son), cœur (laisser la formule peser dans la poitrine comme un poids chaleureux). Ne jamais précipiter le troisième temps : il vient quand il vient — souvent à la fin d&apos;une séance longue, rarement au début.",
      "<strong>Pratique de la semaine :</strong> chaque séance commence par cent dhikr de langue, puis descend — si le troisième temps arrive, le laisser durer sans compter. <strong>Journal du soir :</strong> noter si la descente a eu lieu, et ce qui l&apos;a favorisée (silence, heure, fatigue, absence d&apos;écran)."
    ),
  },
  {
    num: 3,
    title: "03 — Noms divins — l'inversion avancée",
    html: P(
      "L&apos;inversion avancée des Noms travaille sur le pli dominant — la réaction automatique que vous connaissez maintenant après deux niveaux. Le mécanisme : identifier le Nom opposé à votre pli (le pressé médite Aṣ-Ṣabr, l&apos;anxieux médite Al-Wakīl, l&apos;amer médite Al-ʿAfūw), puis l&apos;invoquer au moment exact où le pli se déclenche — pas après, pas le soir : au déclenchement.",
      "Cette précision change tout : l&apos;invocation devient une intervention dans le réel, pas une décoration. La règle d&apos;or avancée : un seul pli travaillé à la fois ; le changement mesuré sur le journal, en comptant les déclenchements et les invocations faites à temps. Une progression visible après trois semaines est la norme ; plus vite serait suspect.",
      "<strong>Pratique de la semaine :</strong> écrire le pli choisi, son Nom opposé, et la phrase exacte d&apos;invocation — puis la faire au moment du déclenchement. <strong>Journal du soir :</strong> déclenchements / invocations à temps — deux cases par jour."
    ),
  },
  {
    num: 4,
    title: "04 — Les États Spirituels",
    html: P(
      "Le chemin comporte des états — ahwāl — qui alternent : proximité et sécheresse, lumière et lourdeur, envie de solitude et besoin des gens. La tradition fondatrice (celle des maîtres du tadabbur et du dhikr) donne deux règles : les états ne se provoquent pas, ils se traversent ; et l&apos;état n&apos;est jamais un critère de valeur — l&apos;œuvre l&apos;est, pas la sensation.",
      "Le danger du niveau 3 est précis : chercher les états, comparer les siens, construire une spiritualité d&apos;émotions. La parade est structurelle : à chaque état lumineux, augmenter silencieusement les devoirs simples ; à chaque sécheresse, ne rien diminuer. Le journal devient alors un instrument de lucidité, pas de nostalgie.",
      "<strong>Pratique de la semaine :</strong> relire le journal des trois semaines passées et repérer deux états distincts — nommer leur déclencheur réel (sommeil, jeûne, événement, rien). <strong>Journal du soir :</strong> l&apos;état du jour en un mot, suivi de l&apos;œuvre faite — séparés par une ligne pour ne jamais les confondre."
    ),
  },
  {
    num: 5,
    title: "05 — Qiyām al-Layl",
    html: P(
      "La veille nocturne est l&apos;arme du niveau 3 : « et une partie de la nuit, tiens-toi debout — c&apos;est un surcroît » (17:79). Le surcroît (nāfila) a une loi : il se construit à la dose la plus basse qui tienne — un seul rakaʿt, ou deux, à heure régulière ; mieux vaut deux rakaʿt pendant un an que vingt pendant une semaine.",
      "Le contenu du qiyām suit la tradition : récitation lente à voix basse (vous entendez enfin ce que vous réclamez), une longue station du dos droit, la demande du plus important — pas une liste : la seule affaire qui, si elle se résout, résout dix autres. Le jalon : après trois semaines, noter si le réveil devient spontané ; c&apos;est le signe que le corps a accepté le rendez-vous.",
      "<strong>Pratique de la semaine :</strong> installer deux rakaʿt, même heure, même place, récitation connue — pendant sept nuits, sans exception, y compris courte. <strong>Journal du soir :</strong> nuit tenue / non tenue + la demande du jour faite debout."
    ),
  },
  {
    num: 6,
    title: "06 — Muraqaba — la veille du cœur",
    html: P(
      "Murāqaba signifie littéralement « la veille » : vivre comme sous un regard qui ne s&apos;interrompt pas — ihsān, défini par le hadith de Jibrīl : « adorer Allah comme si tu Le voyais, car si tu ne Le vois pas, Lui te voit ». Ce n&apos;est pas une image à fabriquer : c&apos;est une présence à rappeler, encore et encore, jusqu&apos;à ce qu&apos;elle devienne le fond.",
      "L&apos;exercice : trois rappels par jour, à des moments liés (avant un repas, avant de parler d&apos;un absent, avant un écran) — dix secondes : « Il me voit ». Puis observer ce que la présence change dans le choix suivant : un mot retenu, une bouchée gratitude, une page au lieu d&apos;un défilement. La murāqaba se mesure à ces micro-décisions, pas à la douceur ressentie.",
      "<strong>Pratique de la semaine :</strong> les trois rappels, aux mêmes trois moments chaque jour. <strong>Journal du soir :</strong> la micro-décision la plus marquée par la présence — une seule, précise."
    ),
  },
  {
    num: 7,
    title: "07 — Les 4 phases intégrées",
    html: P(
      "Tout le chemin se résume en quatre phases qui tournent : l&apos;entrée (tadabbur — le verset relu), l&apos;ascèse (le pli travaillé par le Nom), la montée (dhikr du cœur et qiyām), la présence (murāqaba dans la journée). Aucune phase ne se saute ; chacune nourrit la suivante — le verset relu donne la matière, le Nom la met au travail, le dhikr la descend au cœur, la présence la déverse dans la vie.",
      "L&apos;intégration signifie : les quatre dans une même semaine, pas les quatre dans une même heure. Le vendredi porte la béance ; le début de semaine porte l&apos;ascèse ; les nuits portent le qiyām ; les journées portent les rappels. Le jalon de fin : tenir le cycle complet deux semaines — puis l&apos;écrire comme votre règle personnelle, signée dans le carnet.",
      "<strong>Pratique de la semaine :</strong> tracer le cycle des quatre phases dans l&apos;agenda de la semaine — chaque phase a son créneau écrit. <strong>Journal du soir :</strong> la phase du jour notée d&apos;un mot ; samedi : bilan du cycle complet."
    ),
  },
  {
    num: 8,
    title: "08 — Le programme de 40 jours",
    html: P(
      "Quarante jours : la durée traditionnelle de la transformation d&apos;un état. Le programme intègre tout le chemin : semaine un — Point Noir quotidien sur le verset fondateur choisi au niveau 1 ; semaine deux — l&apos;inversion avancée sur le pli principal, à chaque déclenchement ; semaine trois — qiyām et dhikr du cœur à dose tenue ; semaine quatre — murāqaba intégrale, les trois rappels augmentés à cinq.",
      "Les règles du quarantaine : aucune exception « raisonnable » ; une seule évaluation, au jour 40, jamais en chemin ; et en cas de chute, reprendre au jour en cours — le comptage ne recommence pas, la fidélité si. Au jour 40 : relire tout le carnet, de la première page de ce niveau à celle-ci, et écrire la page suivante vous-même — elle s&apos;appellera « ce qui continue ».",
      "<strong>Pratique de la semaine :</strong> écrire le plan des 40 jours — verset fondateur, pli, doses, rappels — et commencer demain matin. <strong>Journal du soir :</strong> le jour N / 40 en haut de la page, la phase du jour, une ligne honnête. Au jour 40 : la page « ce qui continue »."
    ),
  },
];

const LEVELS: { level: string; levelTitle: string; eps: Ep[] }[] = [
  { level: "N1", levelTitle: "Initiation", eps: N1 },
  { level: "N2", levelTitle: "Approfondissement", eps: N2 },
  { level: "N3", levelTitle: "Maîtrise", eps: N3 },
];

async function main() {
  const code = "formation-1-musulman";
  const formation = await db.formation.findUnique({ where: { code } });
  if (!formation) throw new Error(`Formation ${code} introuvable`);

  let count = 0;
  for (const lv of LEVELS) {
    for (const ep of lv.eps) {
      const search = norm(`${ep.title} ${ep.html}`);
      await db.formationEpisode.upsert({
        where: { id: `f1-${lv.level.toLowerCase()}-${String(ep.num).padStart(2, "0")}` },
        update: { title: ep.title, html: ep.html, search, levelTitle: lv.levelTitle },
        create: {
          id: `f1-${lv.level.toLowerCase()}-${String(ep.num).padStart(2, "0")}`,
          formationCode: code,
          level: lv.level,
          levelTitle: lv.levelTitle,
          num: ep.num,
          title: ep.title,
          html: ep.html,
          search,
        },
      });
      count++;
    }
  }

  const total = await db.formationEpisode.count({ where: { formationCode: code } });
  console.log(`F1 : ${count} épisodes écrits — total en base : ${total}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
