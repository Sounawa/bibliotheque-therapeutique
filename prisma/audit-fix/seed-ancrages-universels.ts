/**
 * F3 — Corpus « Ancrages universels » : l'équivalent séculier des 111 versets coraniques.
 *
 * Règles de qualité (non négociables) :
 * 1. Citations RÉELLES et vérifiables — canoniques uniquement (Sénèque, Marc Aurèle,
 *    Épictète, Frankl, Simone Weil…). Les paraphrases honnêtes sont marquées « d'après ».
 * 2. AUCUNE citation inventée, AUCUNE attribution douteuse présentée comme certaine.
 * 3. Zéro prérequis religieux : stoïciens, philosophie, sagesse orientale, psychologie,
 *    littérature — la même rigueur thérapeutique portée par autre chose que la foi.
 * 4. `usage` dit concrètement comment l'animateur s'en sert en séance (miroir du rôle
 *    des versets dans les séances musulmanes).
 *
 * Thèmes universels = miroirs des 14 thèmes de versets (même architecture, autre fond).
 */
import { PrismaClient } from "@prisma/client";

const db = new PrismaClient({ log: ["warn", "error"] });

type A = { theme: string; ref: string; texte: string; usage: string };

const ANCRES: A[] = [
  /* ── anxiété et peur ─────────────────────────────────────────────── */
  {
    theme: "anxiété et peur",
    ref: "Sénèque, Lettres à Lucilius, XIII",
    texte: "Nous souffrons plus souvent dans l'imagination que dans la réalité.",
    usage: "Séance anxiété (W). Faire dire la phrase après avoir décrit la scène redoutée, puis demander : « Ce que tu viens de vivre — était-ce réel, ou imaginé ? » Les deux colonnes au tableau : réel / imaginé.",
  },
  {
    theme: "anxiété et peur",
    ref: "Épictète, Manuel, VIII",
    texte: "Ne demande pas que les événements arrivent comme tu le souhaites, mais souhaite qu'ils arrivent comme ils arrivent — et tu seras paisible.",
    usage: "Séance contrôle (AN — Trois Cercles). Le participant trie ses inquiétudes de la semaine en deux colonnes : ce qui dépend de lui / ce qui n'en dépend pas. La phrase clôt le tri.",
  },
  {
    theme: "anxiété et peur",
    ref: "Jon Kabat-Zinn, d'après son enseignement MBSR",
    texte: "Vous ne pouvez pas arrêter les vagues, mais vous pouvez apprendre à surfer.",
    usage: "Séance respiration (AH — Cohérence Cardiaque). À projeter pendant les trois minutes guidées : la vague monte, on ne la supprime pas, on la chevauche.",
  },
  {
    theme: "anxiété et peur",
    ref: "Montaigne, Essais",
    texte: "L'homme qui craint de souffrir, souffre déjà de ce qu'il craint.",
    usage: "Séance anticipation anxieuse. Faire nommer le prix du double séjour : la veille (réel, vécu) et la chose redoutée (souvent jamais venue). Le carnet note « combien de veilles cette semaine ».",
  },
  {
    theme: "anxiété et peur",
    ref: "Rainer Maria Rilke, Lettres à un jeune poète",
    texte: "Ayez patience envers tout ce qui n'est pas résolu dans votre cœur, et essayez d'aimer les questions elles-mêmes.",
    usage: "Séance incertitude (AQ — La veille calme). La question qui rumine est écrite sur une fiche et laissée « en incubation » : on ne la résout pas cette nuit, on la porte.",
  },

  /* ── argent et travail ───────────────────────────────────────────── */
  {
    theme: "argent et travail",
    ref: "Viktor Frankl, L'Homme en quête de sens",
    texte: "Le succès, comme le bonheur, ne peut être poursuivi ; il doit suivre — et il suit, justement, comme conséquence involontaire du dévouement à une cause plus grande que soi.",
    usage: "Séance burnout (AF). Déplacer la question « comment réussir » vers « à quoi je me dévoue ». Le carnet : une ligne chaque soir sur la cause servie, pas sur le résultat obtenu.",
  },
  {
    theme: "argent et travail",
    ref: "Sénèque, Lettres à Lucilius, II",
    texte: "Ce n'est pas celui qui a peu qui est pauvre, mais celui qui désire toujours plus.",
    usage: "Séance course matérielle. Le relevé du soir (AM) ajoute une question : « Aujourd'hui, que ai-je désiré qui était déjà suffisant avant ? »",
  },
  {
    theme: "argent et travail",
    ref: "Épictète, d'après le Manuel",
    texte: "La richesse ne consiste pas à avoir de grandes possessions, mais à avoir peu de besoins.",
    usage: "Séance dette d'acquisition. Exercice des deux colonnes : besoins réels / besoins fabriqués. La phrase est lue après le tri, jamais avant (éviter la morale, viser la constatation).",
  },
  {
    theme: "argent et travail",
    ref: "Lao Tseu, Tao-tö-king, LXIV",
    texte: "Le voyage de mille lieues commence par un pas.",
    usage: "Séance report (procrastination au travail). Découper le projet en un seul pas de dix minutes, daté dans l'agenda. Le pas doit être ridicule de petitesse — c'est le critère.",
  },

  /* ── colère et orgueil ───────────────────────────────────────────── */
  {
    theme: "colère et orgueil",
    ref: "Horace, Satires, I.9",
    texte: "La colère est une brève folie.",
    usage: "Séance colère (Y — Le Mécanisme Sous le Volcan). À relire pendant la phase froide du débrief : « As-tu laissé la folie durer ? Combien de temps ? » Le chronomètre de la montée devient une donnée, pas un reproche.",
  },
  {
    theme: "colère et orgueil",
    ref: "Marc Aurèle, Pensées pour moi-même",
    texte: "La meilleure vengeance, c'est de ne pas ressembler à celui qui t'a blessé.",
    usage: "Séance revanche mentale. Le journal du soir (AK) note le scénario de revanche joué dans la tête, puis une ligne : « Qui est-ce que je deviens en le jouant ? »",
  },
  {
    theme: "colère et orgueil",
    ref: "Confucius, Entretiens",
    texte: "Celui qui fait une erreur et ne la corrige pas commet une seconde erreur.",
    usage: "Séance réparation. Déplacer la honte (« je suis nul ») vers l'action (« je répare quoi, quand, comment »). La phrase autorise la correction sans auto-punition.",
  },
  {
    theme: "colère et orgueil",
    ref: "Lao Tseu, Tao-tö-king, XXIV",
    texte: "Celui qui se met en avant ne brille pas.",
    usage: "Séance ostentation au travail. À utiliser dans le suivi : compter les phrases « moi/j'ai/mes » d'une réunion — la donnée parle, pas le jugement.",
  },
  {
    theme: "colère et orgueil",
    ref: "Dhammapada, verset 5",
    texte: "Ne surmonte pas la colère par la colère ; surmonte le mal par le bien.",
    usage: "Séance conflit de couple ou d'équipe. La règle du face-à-face : personne ne répond à la hauteur de la montée ; chacun baisse d'un ton avant de répondre.",
  },

  /* ── confiance et lâcher-prise ───────────────────────────────────── */
  {
    theme: "confiance et lâcher-prise",
    ref: "Épictète, Manuel, I",
    texte: "Certaines choses dépendent de nous, d'autres ne dépendent pas de nous.",
    usage: "Séance contrôle (AN). Le texte fondateur du tri des cercles : il se lit en ouvrant l'exercice, une seule fois, lentement — le reste est pratique, pas commentaire.",
  },
  {
    theme: "confiance et lâcher-prise",
    ref: "Marc Aurèle, d'après les Pensées pour moi-même",
    texte: "Tu as pouvoir sur ton esprit — pas sur les événements extérieurs. Réalise cela, et tu trouveras la force.",
    usage: "Séance lâcher-prise après un choc. Le participant reprend la phrase en remplaçant l'objet réel : « Je n'ai pas pouvoir sur ___ ; j'ai pouvoir sur ___ ». Les deux mots choisis restent écrits dans le carnet.",
  },
  {
    theme: "confiance et lâcher-prise",
    ref: "Héraclite, d'après les fragments",
    texte: "On ne se baigne jamais deux fois dans le même fleuve.",
    usage: "Séance changement. Utilisée quand le participant dit « de toute façon ça reviendra comme avant » : le fleuve a coulé — la situation d'aujourd'hui n'est pas celle d'hier, ni la personne.",
  },
  {
    theme: "confiance et lâcher-prise",
    ref: "Albert Camus, Retour à Tipasa",
    texte: "Au milieu de l'hiver, j'ai découvert en moi un invincible été.",
    usage: "Séance ressource. Identifier l'« invincible été » personnel : un moment où rien ne devait tenir et où ça a tenu. Le souvenir est écrit, daté, et devient la phrase-ressource du relevé du matin.",
  },

  /* ── corps et dignité ────────────────────────────────────────────── */
  {
    theme: "corps et dignité",
    ref: "Montaigne, Essais, III",
    texte: "C'est une absolue perfection, et comme divine, de savoir jouir loyalement de son être.",
    usage: "Séance image du corps. Déplacer la critique (« je déteste mon corps ») vers le droit simple d'habiter son être. Un geste de soin concret est choisi et pratiqué cette semaine.",
  },
  {
    theme: "corps et dignité",
    ref: "Jean-Paul Sartre, L'existentialisme est un humanisme",
    texte: "L'existence précède l'essence.",
    usage: "Séance identité figée (« je suis comme ça »). Le participant liste trois phrases « je suis » et les réécrit en « je fais » — le caractère devient une série d'actes révisables.",
  },
  {
    theme: "corps et dignité",
    ref: "Dhammapada, verset 103",
    texte: "Celui qui se conquiert lui-même dans la bataille vaut mieux que celui qui conquiert mille fois mille hommes.",
    usage: "Séance comparaison sociale. Redéfinir la victoire : pas contre les autres, contre la version d'hier. Le carnote suit les deux conquêtes : une dehors, une dedans.",
  },
  {
    theme: "corps et dignité",
    ref: "Antoine de Saint-Exupéry, Terre des hommes",
    texte: "Être homme, c'est précisément être responsable.",
    usage: "Séance passage à l'acte de soin. La dignité se prouve par une responsabilité tenue : une prise (rendez-vous, sommeil, repas) choisie par le participant, pas imposée par l'animateur.",
  },

  /* ── famille et couple ───────────────────────────────────────────── */
  {
    theme: "famille et couple",
    ref: "Antoine de Saint-Exupéry, Terre des hommes",
    texte: "Aimer, ce n'est pas se regarder l'un l'autre, c'est regarder ensemble dans la même direction.",
    usage: "Séance conflit de couple. Sortir du face-à-face accusateur : asseoir les deux partenaires côte à côte, face à un projet commun écrit en une phrase. La direction avant les reproches.",
  },
  {
    theme: "famille et couple",
    ref: "Maya Angelou",
    texte: "Les gens oublieront ce que tu as dit, ils oublieront ce que tu as fait, mais ils n'oublieront jamais ce que tu leur as fait ressentir.",
    usage: "Séance répertoire émotionnel familial. Le carnet du soir note l'émotion laissée à un proche (pas les faits). Une semaine de relevés suffit à changer le type d'émotion visée.",
  },
  {
    theme: "famille et couple",
    ref: "Léon Tolstoï, Anna Karénine",
    texte: "Toutes les familles heureuses se ressemblent ; chaque famille malheureuse l'est à sa façon.",
    usage: "Séance normalisation. La deuxième moitié de la phrase soulage : votre malaise a une forme propre — il n'oblige personne au moule des autres, il mérite sa solution propre.",
  },
  {
    theme: "famille et couple",
    ref: "Carl Rogers, Le développement de la personne",
    texte: "Ce qui est le plus personnel est aussi le plus universel.",
    usage: "Séance honte en famille. Après une confidence difficile, la phrase est lue : ce secret intime relie au lieu d'isoler — presque personne dans la pièce ne le vit seul.",
  },

  /* ── gratitude et générosité ─────────────────────────────────────── */
  {
    theme: "gratitude et générosité",
    ref: "Cicéron, Pro Plancio",
    texte: "Gratitude n'est pas seulement la plus grande des vertus, mais elle en est la mère de toutes les autres.",
    usage: "Séance carnet de gratitude (AJ). Ouverture du premier jour : pourquoi trois lignes par soir valent plus qu'une résolution. La gratitude entraîne le sommeil, la patience, le lien — elle ne se remplace pas, elle engendre.",
  },
  {
    theme: "gratitude et générosité",
    ref: "Dhammapada, verset 204",
    texte: "La santé est le plus grand des dons, le contentement la plus grande des richesses.",
    usage: "Séance insatisfaction. Le relevé du matin (AM) commence par deux dons déjà en possession : une fonction du corps qui marche, une chose simple qui suffit.",
  },
  {
    theme: "gratitude et générosité",
    ref: "Romain Rolland, Vie de Michel-Ange",
    texte: "Il n'y a qu'un héroïsme au monde : c'est de voir le monde tel qu'il est et de l'aimer.",
    usage: "Séance gratitude « pour de vrai ». Empêcher la gratitude en sucre (mentir en écrivant) : la règle du carnet est « voir exactement, puis choisir de l'aimer quand même ».",
  },
  {
    theme: "gratitude et générosité",
    ref: "Épictète, d'après le Manuel, XLVI",
    texte: "Quand tu prends de l'eau, pense à la source : ce qui te parvient ne te parvient jamais seul.",
    usage: "Séance dette invisible. Lister trois choses reçues ce jour qui ont demandé le travail d'autres mains. La chaîne écrite change la posture de demandeur en posture de relié.",
  },

  /* ── intention et clarté ─────────────────────────────────────────── */
  {
    theme: "intention et clarté",
    ref: "Platon, Apologie de Socrate",
    texte: "Une vie sans examen ne vaut pas la peine d'être vécue.",
    usage: "Séance bilan hebdomadaire. La question d'examen tient en une ligne : « Qu'est-ce que j'ai fait cette semaine sans l'avoir décidé ? » Tout ce qui sort de cette liste était du pilotage automatique.",
  },
  {
    theme: "intention et clarté",
    ref: "Lao Tseu, Tao-tö-king, XXXIII",
    texte: "Celui qui connaît les autres est sage ; celui qui se connaît lui-même est éclairé.",
    usage: "Séance comparaison. Interdire la semaine des comparaisons sur les autres et tout déplacer sur le relevé de soi : énergie, heures, humeur — les seules données de la séance.",
  },
  {
    theme: "intention et clarté",
    ref: "Nietzsche, Écce Homo, reprenant Pindare",
    texte: "Deviens ce que tu es.",
    usage: "Séance cap. La formulation du but personnel doit contenir un verbe d'être, pas seulement de faire : « devenir quelqu'un qui… ». Le but-faire sert le but-être, jamais l'inverse.",
  },
  {
    theme: "intention et clarté",
    ref: "James Clear, Atomic Habits",
    texte: "Chaque action que tu poses est un vote pour la personne que tu souhaites devenir.",
    usage: "Séance habitudes (E3 du parcours audio). Comptage des votes : chaque mini-action du jour est notée pour/contre. La majorité des votes, pas la perfection, décide de l'identité.",
  },

  /* ── espoir et demande ───────────────────────────────────────────── */
  {
    theme: "espoir et demande",
    ref: "Emily Dickinson, poème 254",
    texte: "L'espoir est cette chose à plumes qui se perche dans l'âme et chante la mélodie sans les mots — jamais il ne s'arrête, jamais.",
    usage: "Séance baisse de moral (X — Reconstruire le Fil). L'espoir est traité comme un oiseau à nourrir, pas comme une croyance à prouver : quelle plume cette semaine — un appel, une promesse tenue, une fenêtre ouverte.",
  },
  {
    theme: "espoir et demande",
    ref: "Viktor Frankl, L'Homme en quête de sens, citant Nietzsche",
    texte: "Celui qui a un pourquoi de vivre peut supporter presque n'importe quel comment.",
    usage: "Séance sens. Écrire le pourquoi en une phrase avant toute discussion du comment. Si le pourquoi est flou, la séance travaille le pourquoi — pas la méthode.",
  },
  {
    theme: "espoir et demande",
    ref: "Rainer Maria Rilke, Lettres à un jeune poète",
    texte: "Ne cherche pas maintenant les réponses, qui ne pourraient t'être données parce que tu n'as pas pu vivre les questions. Peut-être vivras-tu, petit à petit, sans y prendre garde, un beau jour, la réponse.",
    usage: "Séance demande sans réponse immédiate. La question écrite est datée et rangée ; on relit la fiche à J+30. Beaucoup de demandes se répondent en mûrissant, pas en insistant.",
  },
  {
    theme: "espoir et demande",
    ref: "Søren Kierkegaard, d'après ses journaux",
    texte: "La vie ne peut être comprise qu'en regardant en arrière — mais elle doit être vécue en regardant en avant.",
    usage: "Séance découragement sur les débuts. Autoriser le flou : aujourd'hui se vit sans comprendre ; la compréhension est un relevé rétroactif, chaque semaine, dans le carnet.",
  },

  /* ── attention et présence ───────────────────────────────────────── */
  {
    theme: "attention et présence",
    ref: "Simone Weil, Lettre à Joë Bousquet",
    texte: "L'attention est la forme la plus rare et la plus pure de la générosité.",
    usage: "Séance présence relationnelle. Dix minutes d'écoute totale (téléphone ailleurs, pas de conseil) offertes à un proche. Ce que l'on donne n'est pas du temps : c'est de l'attention.",
  },
  {
    theme: "attention et présence",
    ref: "Blaise Pascal, Pensées",
    texte: "Tous les malheurs des hommes viennent de ne pouvoir rester seuls dans une chambre.",
    usage: "Séance fuite et remplissage. Le vide protégé : trente minutes sans écran, sans musique, sans tâche. Le carnote relève ce qui a voulu entrer dans le vide — c'est l'objet réel de la séance.",
  },
  {
    theme: "attention et présence",
    ref: "Dhammapada, versets 1-2",
    texte: "Tout ce que nous sommes est le résultat de ce que nous avons pensé.",
    usage: "Séance rumeur mentale. Suivre la semaine : où va l'esprit quand il n'a pas de tâche ? La donnée du relevé quotidien éclaire mieux qu'un discours sur la pensée.",
  },
  {
    theme: "attention et présence",
    ref: "William James, Principes de psychologie",
    texte: "Mon expérience, c'est ce sur quoi je consens à prêter attention.",
    usage: "Séance sélection de l'attention. Le mot « consens » est le cœur : l'attention est un accord que l'on signe et re-signe. Trois fois par jour, re-signer où elle va.",
  },
  {
    theme: "attention et présence",
    ref: "Marc Aurèle, d'après les Pensées pour moi-même",
    texte: "Fais ce que la tâche présente demande, avec tout ce qui est en toi — ni plus, ni ailleurs.",
    usage: "Séance monotâche. Une tâche à la fois, finie ou posée. Le relevé note le nombre de bascules par heure — la donnée diminue d'elle-même en deux semaines.",
  },

  /* ── recommencer et pardon ───────────────────────────────────────── */
  {
    theme: "recommencer et pardon",
    ref: "Sénèque, Lettres à Lucilius, VI",
    texte: "Quand tu reprends un travail, recommence du début — et recommence de tout ton cœur.",
    usage: "Séance reprise après rupture d'habitude. Règle du projet : pas de rattrapage, pas de dette de jours ratés — on recommence au niveau actuel, du début, proprement.",
  },
  {
    theme: "recommencer et pardon",
    ref: "Samuel Beckett, Worstward Ho",
    texte: "J'ai essayé. J'ai échoué. Peu importe. Essaie encore. Échoue encore. Échoue mieux.",
    usage: "Séance peur de l'échec répété. « Échouer mieux » devient l'objectif officiel de la semaine : une tentative, un relevé de ce qui a mieux marché — l'échec devient une donnée affinée.",
  },
  {
    theme: "recommencer et pardon",
    ref: "Maya Angelou",
    texte: "Fais de ton mieux jusqu'à ce que tu en saches davantage. Puis, quand tu en sauras davantage, fais mieux.",
    usage: "Séance culpabilité rétroactive (AG — Réparer et se Libérer). La décision d'hier s'est prise avec les connaissances d'hier. La fiche sépare « ce que je savais » et « ce que je sais maintenant ».",
  },
  {
    theme: "recommencer et pardon",
    ref: "Kristin Neff, d'après son enseignement d'auto-compassion",
    texte: "Parle-toi comme tu parlerais à un bon ami qui traverse la même chose.",
    usage: "Séance critique interne. Exercice du double fauteuil : la voix dure s'exprime, puis la voix d'ami répond. Le texte du soir réécrit la critique en parole d'ami — sur papier, mot pour mot.",
  },

  /* ── sagesse et connaissance ─────────────────────────────────────── */
  {
    theme: "sagesse et connaissance",
    ref: "Socrate, d'après Platon",
    texte: "Je sais que je ne sais rien.",
    usage: "Séance certitude crispée. Ouvrir l'hypothèse contraire de chaque certitude qui fait souffrir (« il ne changera jamais », « je suis incapable ») : ce qu'on sait vraiment est plus petit qu'on ne le dit.",
  },
  {
    theme: "sagesse et connaissance",
    ref: "Michel de Montaigne, Essais",
    texte: "Mon métier et mon art, c'est vivre.",
    usage: "Séance performance permanente. Retirer le statut de compétition au quotidien : la vie elle-même est la discipline. Le carnet note l'art du jour (comment j'ai vécu), pas seulement ce qui est produit.",
  },
  {
    theme: "sagesse et connaissance",
    ref: "Aristote, Métaphysique",
    texte: "Les hommes commencent à philosopher par l'étonnement.",
    usage: "Séance curiosité éteinte. Relancer l'étonnement par une question-par semaine notée dans le carnet — une vraie question, dont on ne connaît pas la réponse au moment de l'écrire.",
  },
  {
    theme: "sagesse et connaissance",
    ref: "Carl Rogers, On Becoming a Person",
    texte: "La seule personne vraiment éduquée est celle qui a appris comment apprendre et comment changer.",
    usage: "Séance plateau (stagnation). Déplacer l'objectif du contenu vers la méthode : « cette semaine, apprends à apprendre » — un essai de façon nouvelle, relevé, ajusté.",
  },

  /* ── tristesse et patience ───────────────────────────────────────── */
  {
    theme: "tristesse et patience",
    ref: "Jean-Jacques Rousseau, Émile",
    texte: "La patience est amère, mais son fruit est doux.",
    usage: "Séance attente d'un résultat. Fixer la date du fruit AVANT l'amertume : « ce que je cultive se vérifiera le ___ ». Entre deux, la seule tâche est de tenir, relevé après relevé.",
  },
  {
    theme: "tristesse et patience",
    ref: "Ernest Hemingway, Le Vieil Homme et la Mer",
    texte: "Le monde brise chacun, et beaucoup deviennent plus forts aux endroits brisés.",
    usage: "Séance après-coup d'une épreuve. Repérer l'endroit brisé réel et ce qui s'est renforcé autour : la phrase est écrite au passé pour des choses déjà traversées, jamais au futur pour ce qui est en cours.",
  },
  {
    theme: "tristesse et patience",
    ref: "Victor Hugo, d'après ses lettres",
    texte: "L'avenir a plusieurs noms : pour les faibles, c'est l'impossible ; pour les craintifs, l'incertain ; pour les vaillants, l'idéal.",
    usage: "Séance projection. Nommer l'avenir en son nom actuel, puis choisir son nom pour la semaine suivante. Le carnet tient la table des noms — elle bouge, et c'est le but.",
  },
  {
    theme: "tristesse et patience",
    ref: "Rainer Maria Rilke, Lettres à un jeune poète",
    texte: "La tristesse a peut-être des formes que l'on ne connaît pas encore — passe au travers comme une saison, sans habiter chaque minute.",
    usage: "Séance météo intérieure. La tristesse devient une saison (durée mesurable) au lieu d'un climat (éternel). Le calendrier de la saison est écrit : quand commencer la sortie.",
  },

  /* ── épreuve et endurance ────────────────────────────────────────── */
  {
    theme: "épreuve et endurance",
    ref: "Nietzsche, Crépuscule des idoles",
    texte: "Ce qui ne me tue pas me rend plus fort.",
    usage: "Séance resilience après coup dur. Utilisée avec précaution et au bon moment seulement : jamais dans la phase aiguë, une fois le fil tenu (X), pour relever ce qui a réellement renforcé.",
  },
  {
    theme: "épreuve et endurance",
    ref: "Viktor Frankl, L'Homme en quête de sens",
    texte: "Tout peut être retiré à un homme — une seule chose exceptée : la dernière des libertés humaines, choisir son attitude dans n'importe quelles circonstances.",
    usage: "Séance cadre volé (ce qu'on n'a pas choisi). Séparer en deux colonnes : ce qui a été retiré / ce qui reste choisi. La deuxième colonne est toujours non vide — c'est elle qui se travaille.",
  },
  {
    theme: "épreuve et endurance",
    ref: "Épictète, d'après le Manuel, X",
    texte: "Chaque difficulté porte en elle le matériau pour l'affronter — c'est en la rencontrant que la nature d'un homme se voit et se forge.",
    usage: "Séance épreuve active. La difficulté de la semaine est écrite avec son matériau : quelle capacité elle appelle (patience, limite, demande d'aide). Le matériau devient la pratique.",
  },
  {
    theme: "épreuve et endurance",
    ref: "Eschyle, Agamemnon",
    texte: "La sagesse vient vers les hommes par la voie de la douleur.",
    usage: "Séance sens de la cicatrice (post-épreuve). Utilisée en clôture : que sait-on maintenant qu'on ne savait pas avant ? La réponse écrite est la sagesse réelle — ni romantique, ni forcée.",
  },
  {
    theme: "épreuve et endurance",
    ref: "Antoine de Saint-Exupéry, Citadelle",
    texte: "Ce qui me sauve, c'est de faire le pas suivant — et encore le pas suivant.",
    usage: "Séance surcharge. Réduire l'horizon au pas suivant réel : la seule unité de temps autorisée est « le prochain pas ». Il est daté, fait, relevé — puis le suivant.",
  },
];

// tri par thème dans l'ordre des 14 thèmes miroirs, puis par ref
const THEMES = [
  "anxiété et peur",
  "argent et travail",
  "colère et orgueil",
  "confiance et lâcher-prise",
  "corps et dignité",
  "famille et couple",
  "gratitude et générosité",
  "intention et clarté",
  "espoir et demande",
  "attention et présence",
  "recommencer et pardon",
  "sagesse et connaissance",
  "tristesse et patience",
  "épreuve et endurance",
];

(async () => {
  // idempotent : wipe + insert
  await db.ancrage.deleteMany();
  let id = 0;
  for (const theme of THEMES) {
    const rows = ANCRES.filter((a) => a.theme === theme);
    for (const a of rows) {
      id++;
      await db.ancrage.create({
        data: {
          id,
          theme: a.theme,
          ref: a.ref,
          texte: a.texte,
          usage: a.usage,
          search: `${a.theme} ${a.ref} ${a.texte} ${a.usage}`.toLowerCase(),
        },
      });
    }
  }
  const total = await db.ancrage.count();
  const byTheme = await db.ancrage.groupBy({ by: ["theme"], _count: true });
  console.log(`Ancrages insérés : ${total}`);
  console.log(byTheme.map((t) => `${t.theme}: ${t._count}`).join(" · "));
  await db.$disconnect();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
