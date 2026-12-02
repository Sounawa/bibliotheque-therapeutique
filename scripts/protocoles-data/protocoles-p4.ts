import { ProtocoleDef } from "./types";

/* ─────────────────────────────────────────────────────────────────────
   P-4 — Pratiques universelles AH→AK (adultes, famille "pratique")
   puis Protocoles AD1→AD6 (ados 12-17 ans, famille "clinique").
   Rédigé selon le contrat partagé (types.ts) et calibré sur PROTOCOLE_A.
   ───────────────────────────────────────────────────────────────────── */

export const PROTOCOLES_P4: ProtocoleDef[] = [
  {
    id: "AH",
    nom: "Cohérence Cardiaque — Le Rythme Stable",
    famille: "pratique",
    verset: "",
    duree: "10 min",
    consigne:
      "Cinq minutes, deux fois par jour, à heures repères : la régularité fait tout l'effet — en séance on installe la posture, on guide le rythme 4-6 (ou 5-5 au début), puis on ancre l'habitude quotidienne.",
    objectif:
      "Produire un réflexe de régulation simple : deux fois cinq minutes par jour, le participant retrouve un rythme stable et un outil immédiat pour les pics de tension de la journée.",
    materiel:
      "Pièce calme · chaise stable sans accoudoir · minuteur discret · téléphone du participant pour créer l'alarme quotidienne",
    securite:
      "Pratique à faible risque, mais elle ne remplace aucun traitement : en cas de trouble anxieux installé, de douleur thoracique, de pathologie cardiaque ou respiratoire, avis médical préalable. Si des vertiges ou fourmillements apparaissent, revenir à une respiration naturelle et reprendre plus tard avec un compte plus court. Ne jamais pratiquer en conduisant.",
    publicCible: "universel",
    trancheAge: "Adultes",
    paire: "P",
    deroule: [
      {
        nom: "Installation — posture et cadre",
        duree: "2 min",
        corps:
          "Installez le participant assis, dos droit mais souple, pieds au sol, mains sur les cuisses. Vérifiez trois points avant de commencer : épaules relâchées, mâchoire desserrée, respiration par le nez. « L'objectif n'est pas de se détendre à tout prix, mais de tenir un rythme régulier — comme un métronome. »<br><br>Énoncez le cadre en une phrase : « Cinq minutes maintenant, puis vous referez seul ce matin et ce soir. C'est la régularité qui compte, pas la durée. » Si le participant paraît tendu, ajoutez : « Si le compte 4-6 est trop long au début, on reste à 5-5 : un rythme régulier vaut mieux qu'une performance. »<br><br>Laissez trente secondes de silence pour que la posture s'installe. Ne démarrez pas dans la précipitation : c'est ce cadrage calme, posé sans hâte, qui conditionne toute la séance et la fidélité du participant à la pratique.",
      },
      {
        nom: "Respiration guidée 4-6",
        duree: "6 min",
        corps:
          "Lancez l'exercice en comptant à voix haute les trois premiers cycles, puis laissez le participant compter intérieurement. Guidez d'une voix lente et plate : « J'inspire par le nez sur 4 — deux, trois, quatre. J'expire sur 6 — deux, trois, quatre, cinq, six. L'expiration plus longue que l'inspiration : c'est elle qui apaise. »<br><br>Poursuivez cinq minutes de cycles continus. Si le rythme 4-6 bloque ou crée un essoufflement, basculez sur 5-5 sans en faire un sujet : « On ajuste : inspire 5, expire 5. Il n'y a rien d'autre à réussir. »<br><br>Observez sans interrompre : épaules qui descendent, souffle qui s'allonge, parfois un soupir naturel — le signe que le système bascule. Ne faites PAS : ajouter de la visualisation, commenter chaque cycle, demander « ça va ? » en plein exercice. La stabilité silencieuse du cadre fait le travail ; la régularité de votre voix est l'outil principal de cette phase.",
      },
      {
        nom: "Ancrage de l'usage quotidien",
        duree: "2 min",
        corps:
          "Sortez du rythme en douceur : « On revient au souffle naturel, sans le contrôler. Remarquez ce qui a changé — dans le corps, dans la tête — en un seul mot. » Recueillez le mot sans le commenter ni le corriger.<br><br>Ancrez l'usage quotidien : fixez avec le participant deux créneaux réalistes et récurrents (au réveil et à la fin du déjeuner, ou avant deux moments connus pour être tendus). « Deux fois cinq minutes, à heures repères. Pas plus aujourd'hui : on construit une habitude, pas un exploit. » Faites créer immédiatement une alarme intitulée « 5 min — rythme stable » dans son téléphone.<br><br>Prescrivez le geste d'appoint : à toute montée de tension dans la journée, trois cycles 4-6 sans matériel ni préparation. Précisez enfin que cette pratique accompagne la gestion du stress et ne remplace jamais un avis médical ou psychologique si un trouble est installé.",
      },
    ],
  },
  {
    id: "AI",
    nom: "Méditation Du Point Unique",
    famille: "pratique",
    verset: "",
    duree: "15 min",
    consigne:
      "Quinze minutes : posture stable, fixation douce sur un point unique (flamme, bulle ou point noir), puis retour au quotidien en paliers — la douceur du regard vaut mieux que la concentration forcée.",
    objectif:
      "Apprendre à stabiliser l'attention sur un seul support sans forcer, pour retrouver un esprit moins dispersé et une capacité retrouvée à rester posé sur une tâche unique.",
    materiel:
      "Pièce calme, lumière tamisée · chaise ou coussin · un support de fixation : bougie, bulle lumineuse ou simple point noir sur une feuille posée à un mètre",
    securite:
      "Pratique douce, mais à éviter en cas d'antécédents psychotiques ou dissociatifs sans avis professionnel, ou si la fixation déclenche migraines ou vertiges : passer alors les yeux mi-clos sur un point imaginaire. Ne jamais méditer au volant ni en posture inconfortable prolongée. Ne remplace pas un suivi psychologique en cas de souffrance installée.",
    publicCible: "universel",
    trancheAge: "Adultes",
    paire: "L",
    deroule: [
      {
        nom: "Posture et mise en condition",
        duree: "3 min",
        corps:
          "Installez la pièce : lumière tamisée, support de fixation posé à hauteur des yeux, environ un mètre devant (bougie allumée, bulle lumineuse, ou point noir sur feuille). Faites asseoir dos droit, mains sur les cuisses, pieds au sol.<br><br>Cadrez en une phrase : « On ne cherche pas à vider la tête — impossible et inutile. On pose simplement le regard sur un point, et quand la pensée part, on revient. C'est tout. » Précisez la règle du confort : « Si les yeux piquent ou la nuque tire, on ajuste la posture, sans se faire violence. »<br><br>Montrez l'exemple une fois : pointez vous-même le support sans fixer dur, paupières à demi relâchées. Demandez au participant de reproduire ce regard « doux », celui qu'on a en regardant au loin. Le mot-clé à faire valider à voix haute avant de démarrer : « doux, pas dur ». Puis silence complet.",
      },
      {
        nom: "Fixation douce sur le point unique",
        duree: "9 min",
        corps:
          "Lancez neuf minutes de fixation en trois temps, annoncés d'avance : « Trois minutes les yeux ouverts sur le point ; trois minutes les yeux mi-clos en gardant le point dans la tête ; trois minutes de retour au souffle naturel. »<br><br>Pendant la première partie, guidez très peu : « Si une pensée emporte l'attention, pas de reproche — ramenez simplement le regard. Chaque retour est une répétition réussie, pas un échec. »<br><br>Yeux mi-clos ensuite : le point devient une image intérieure, floue ou claire. « S'il disparaît, ce n'est pas grave : vous êtes déjà dans l'exercice. »<br><br>Observez : agitations des mains, clignements rapides, raidissement du cou — signes de forçage. Intervenez alors d'un mot, pas d'un discours : « Relâche. » Ce que vous ne faites pas : commenter la concentration, faire du bruit, chronométrer à voix haute. Le silence patient est le cœur de la séance.",
      },
      {
        nom: "Retour au quotidien en paliers",
        duree: "3 min",
        corps:
          "Sortez en paliers, jamais d'un bloc. Premier palier : « Rouvrez les yeux en grand, laissez la lumière entrer. » Deuxième palier : « Remuez les doigts, les épaules, écoutez trois sons de la pièce. » Troisième palier : « Dites en une phrase ce que vous remarquez — sans commentaire sur la qualité de la séance. »<br><br>Reliez ensuite à la vie courante : « Cette capacité à revenir au point, vous pouvez la réutiliser devant une tâche : trois secondes de regard doux sur la page, puis on commence. » Fixez un moment concret où le participant l'essaiera dans les 24 heures (une révision, une lecture, un trajet).<br><br>Rappelez la fréquence : quelques minutes par jour suffisent ; la constance prime sur la durée. Précisez enfin que si la pratique réveille une détresse inhabituelle ou persistante, il faut en parler à un professionnel plutôt que forcer la séance suivante.",
      },
    ],
  },
  {
    id: "AJ",
    nom: "Carnet De Gratitude Laïque",
    famille: "pratique",
    verset: "",
    duree: "5 min",
    consigne:
      "Cinq minutes le soir : trois choses précises du jour, pourquoi elles comptent, une phrase écrite — et jamais deux soirs sautés de suite.",
    objectif:
      "Installer un réflexe d'attention au positif, documenté et spécifique — un carnet qui prouve au participant que sa journée contient des choses qui tiennent, même les jours gris.",
    materiel:
      "Un carnet dédié (pas la liste de courses) · un stylo · cinq minutes à heure fixe, idéalement avant l'écran du soir",
    securite:
      "Exercice sans risque ; ne remplace pas un suivi en cas de dépression installée. Si l'écriture réveille une tristesse lourde ou intrusive, on arrête la séance du soir et on oriente vers un professionnel — la gratitude ne s'impose pas par la force, et elle ne doit jamais servir à nier une détresse réelle.",
    publicCible: "universel",
    trancheAge: "Adultes",
    paire: "T",
    deroule: [
      {
        nom: "Ouverture — la journée devant soi",
        duree: "1 min",
        corps:
          "Faites ouvrir le carnet à la date du jour, stylo en main. Cadrez en une phrase : « On ne cherche pas des grandes choses — on cherche des choses vraies et précises. » Interdisez d'emblée les formules vides : la santé, la famille en général, le toit au-dessus de la tête sont valables une fois, pas chaque soir.<br><br>Donnez la règle des trois : trois choses qui se sont passées AUJOURD'HUI, si petites soient-elles — le goût du café, un mot d'un collègue, un rayon de soleil sur le trajet. « Précis, daté, réel : c'est la précision qui fait l'effet, pas la grandeur. »<br><br>Ne laissez pas la personne réfléchir trop longtemps : la première pensée venue est souvent la plus honnête. Les longues hésitations fabriquent des réponses polies, pas des gratitude vraies. Lancez l'écriture dès qu'une première chose est trouvée.",
      },
      {
        nom: "Écriture — trois choses et leur pourquoi",
        duree: "3 min",
        corps:
          "Guidez l'écriture en silence, en trois temps brefs. Première ligne : LA chose, avec un détail. « Pas un bon moment, mais le rire de X quand il a raconté... » Deuxième temps : le pourquoi, une demi-ligne. « Pourquoi ça compte ? Parce que... » — c'est le pourquoi qui transforme la liste en gratitude réelle ; sans lui, l'exercice reste mécanique.<br><br>Troisième temps : refaire le geste deux fois, jusqu'à trois entrées. Laissez le silence travailler ; n'écrivez pas pour la personne, ne suggérez pas de contenu, ne jugez pas ce qui arrive.<br><br>Si un soir n'apporte que trois bribes grises, acceptez-les telles quelles : « Les jours difficiles, écrire trois petites vraies choses vaut plus que les jours faciles. » Ce que vous évitez : transformer l'exercice en course ou en contrôle ; le carnet n'est ni noté ni relu par personne, jamais.",
      },
      {
        nom: "Clôture — une phrase et la règle des deux soirs",
        duree: "1 min",
        corps:
          "Terminez par une phrase écrite en bas de page, formulée à la première personne : une seule, simple, qui résume le soir. « Je garde de ce jour… » ou « Ce qui m'a porté aujourd'hui… ». La personne la lit une fois intérieurement, referme le carnet, sans analyser davantage.<br><br>Posez la règle de constance : « On peut sauter un soir. On ne saute jamais deux soirs de suite. » Si un soir est raté, on reprend le lendemain sans justification ni autocritique : « Le carnet pardonne toujours ; c'est ça sa fonction. »<br><br>Rappelez enfin le cadre : cette pratique entretient l'attention au positif et accompagne le moral au quotidien ; elle ne remplace pas un avis professionnel si la fatigue morale dure depuis plusieurs semaines. Fixez l'heure exacte du prochain rendez-vous d'écriture avant de quitter la séance.",
      },
    ],
  },
  {
    id: "AK",
    nom: "Journal Du Soir — Décharger Le Jour",
    famille: "pratique",
    verset: "",
    duree: "7 min",
    consigne:
      "Sept minutes avant le coucher : décharge libre de ce qui pèse, tri en une question (qu'est-ce qui est à moi, qu'est-ce qui n'est pas à moi ?), puis une intention pour demain — la page prend le poids, la tête vide.",
    objectif:
      "Offrir au participant un rituel de décharge écrit : le jour est posé sur le papier, trié entre ce qui dépend de lui et ce qui n'en dépend pas, et fermé par une intention claire pour le lendemain.",
    materiel:
      "Carnet ou feuilles libres · stylo · lumière douce · un endroit sans écran pendant les sept minutes",
    securite:
      "Exercice d'écriture à faible risque ; ne remplace pas un accompagnement thérapeutique. Si la décharge fait remonter un contenu traumatique ou des idées noires, on arrête l'écriture et on oriente vers un professionnel — la page n'est pas un substitut à la parole aidée.",
    publicCible: "universel",
    trancheAge: "Adultes",
    paire: "N",
    deroule: [
      {
        nom: "Décharge libre — ce qui pèse",
        duree: "3 min",
        corps:
          "Donnez le cadre en une phrase : « Trois minutes pour tout poser sur la page — sans ordre, sans orthographe, sans filtre. Ce qui pèse, ce qui tourne, ce qui n'a pas été dit : tout y va. »<br><br>Lancez le minuteur et laissez écrire sans interruption. Vous n'intervenez pas pendant l'écriture : ni question, ni encouragement, ni lecture par-dessus l'épaule. Si la personne bloque trente secondes, une seule relance possible : « Écrivez ce qui vous traverse, même banal, même désordonné. »<br><br>Cette partie n'a pas d'autre fonction que la décharge : le cerveau, débarrassé de la tâche de retenir, peut lâcher prise au coucher. Précisez-le une fois l'écriture finie : « Ce n'est pas un journal intime à bien écrire ; c'est une benne. Ce qui est posé là peut rester là ce soir. » Personne ne relit jamais ces pages — y compris l'auteur, surtout l'auteur.",
      },
      {
        nom: "Le tri — à moi, pas à moi",
        duree: "3 min",
        corps:
          "Faites relire la page en silence, puis posez LA question du tri : « Pour chaque ligne : qu'est-ce qui est <strong>à moi</strong>, et qu'est-ce qui <strong>n'est pas à moi</strong> ? » À moi = ce qui dépend d'une de mes actions demain (une réponse à donner, une erreur à réparer). Pas à moi = les décisions des autres, les aléas, le passé tel quel.<br><br>Faites marquer chaque ligne : A ou P. Puis, pour les lignes A seulement, une action minimale : un appel, quinze minutes de travail. « Une action par ligne A, la plus petite possible. » Pour les lignes P, le verdict est court : « Pas à moi : je le pose et je le laisse. »<br><br>Ce que vous ne faites pas : minimiser (« ce n'est rien ») ni résoudre à la place. Le tri est le cœur de la séance : il sépare l'action de la rumination.",
      },
      {
        nom: "Une intention pour demain",
        duree: "1 min",
        corps:
          "Terminez par UNE intention pour demain, écrite en bas de page : une action, un format, une heure. « Demain à 9h, j'appelle X » ou « Demain, quinze minutes sur le dossier Y avant midi ». Une seule — trois intentions valent zéro, parce qu'aucune ne sera tenue.<br><br>Faites formuler l'intention à voix haute une fois : ce qui est dit est plus souvent fait. Puis fermez le rituel par une phrase fixe, toujours la même, pour marquer la fin : « La journée est posée. Le reste attend demain. »<br><br>Rappelez la règle d'usage : sept minutes, même heure, même lieu si possible ; si une soirée est chargée, la version courte tient en trois minutes (décharge seule + intention). Et la limite : si l'écriture réveille des idées noires ou une détresse qui ne retombe pas, arrêtez l'exercice et orientez vers un professionnel.",
      },
    ],
  },
  {
    id: "AD1",
    nom: "Ados — Anxiété et Réseaux Sociaux",
    famille: "clinique",
    verset: "13:28",
    duree: "25-30 min",
    consigne:
      "Séance de groupe ou individuelle pour 12-17 ans : comprendre la boucle du scroll, mettre à plat la comparaison sociale, installer le dhikr léger comme vraie pause, négocier des limites d'écran — jamais la confiscation.",
    objectif:
      "Que l'ado reparte avec une carte honnête de sa boucle scroll-comparaison, un outil de pause réel (souffle + dhikr léger), et des limites d'écran qu'il a lui-même négociées — donc tenables.",
    materiel:
      "Salle calme · chaises en cercle · feuilles et stylos · un téléphone éteint posé au centre comme objet de départ · minuteur",
    securite:
      "Confidentialité limitée de l'animateur (secret partagé) : tout ce qui est dit en séance reste dans le groupe, SAUF harcèlement (y compris en ligne), violences ou propos suicidaires — signalement obligatoire auprès de l'adulte référent ou d'un professionnel. L'animateur ne pose aucun diagnostic ; si un ado montre des signaux persistants (isolement, chute brutale de l'humeur, automutilation), orientation vers un adulte référent. Implication des parents si nécessaire, avec l'ado quand c'est possible. Pas de promesse de résultat ; jamais de confiscation ni d'inspection du téléphone.",
    publicCible: "ados",
    trancheAge: "12-17 ans",
    paire: "AD4",
    deroule: [
      {
        nom: "Accueil et cadre — le secret partagé",
        duree: "4 min",
        corps:
          "Disposez les chaises en cercle, téléphone éteint au centre comme objet de départ. Accueil direct, sans niaisage : « Ici on ne fait pas la leçon sur les téléphones. On regarde comment ça nous travaille, et on reprend la main. »<br><br>Posez le cadre de confidentialité explicitement : « Ce qui se dit ici reste ici. Une seule exception, et elle est non négociable : si quelqu'un parle de harcèlement, de violences ou d'idées suicidaires, je suis obligé d'en parler à un adulte référent. C'est ma limite, je vous la dis franchement. » Laissez la phrase respirer ; répondez aux questions sans la diluer.<br><br>Annoncez le plan en trois gestes : cartographier la boucle du scroll, comprendre la comparaison sociale, s'entraîner à une vraie pause. Précisez que personne n'est obligé de donner un chiffre d'écran ni de montrer son téléphone : « On regarde des mécaniques, pas des flicages. »",
      },
      {
        nom: "Cartographier la boucle du scroll",
        duree: "6 min",
        corps:
          "Partez d'une question ouverte : « Décrivez la dernière fois où vous avez ouvert une appli 'juste deux minutes' et vous en êtes sorti une heure après. Qu'est-ce qui s'est passé entre les deux ? » Laissez trois minutes d'échange libre, en notant les réponses sur une feuille visible : notification → ouverture → vidéo suivante → « encore une » → honte du temps perdu → fatigue.<br><br>Nommez ensuite la mécanique : « C'est une boucle, pas un défaut de caractère. L'appli est conçue pour ça : chaque scroll donne une micro-récompense, le cerveau veut la suivante. Vous n'êtes pas faibles — vous êtes visés par des équipes d'ingénieurs. »<br><br>Faites écrire individuellement, en une ligne : « Mon moment de bascule dans la boucle, c'est … » (la nuit, les devoirs ennuyeux, la solitude). Personne n'a à lire à voix haute : chacun garde sa ligne, elle resservira en phase finale.",
      },
      {
        nom: "Comparaison sociale — le miroir faussé",
        duree: "6 min",
        corps:
          "Enchaînez : « Qui a déjà eu l'impression que tout le monde vit mieux que vous, après un scroll ? » La main qui monte fait le travail. Structurez le constat : « Vous comparez votre vrai quotidien — devoirs, chambre, dimanches ennuyeux — au meilleur deux minutes de vies filtrées. C'est un match truqué : personne ne poste son mardi soir. »<br><br>Exercice par deux, 4 minutes : chacun remplit deux colonnes — « ce que je vois des autres » / « ce que je ne vois pas » (les disputes, le travail caché, les jours gris). Mettez en commun deux ou trois exemples, sans forcer la parole des plus discrets.<br><br>Concluez sobrement : « L'objectif n'est pas d'arrêter de comparer — c'est humain. C'est de repérer quand la comparaison tourne mal : quand elle mesure votre arrière-scène contre leur devant-de-scène. » Si un ado laisse apparaître un mal-être lourd, notez-le et revenez vers lui à l'écart.",
      },
      {
        nom: "La vraie pause — souffle et dhikr léger",
        duree: "6 min",
        corps:
          "Basculez vers l'entraînement : « On ne va pas juste critiquer les applis. On va apprendre la pause que le scroll imite mal. » Faites asseoir, pieds au sol, épaules basses.<br><br>D'abord le souffle : inspiration 4, expiration 6, trois cycles guidés à voix haute. Puis introduisez le dhikr léger, sans jargon : « Dans son sens, le verset 13:28 dit que c'est dans le rappel de Dieu que les cœurs trouvent l'apaisement. On va l'essayer comme pause réelle. » Proposez une formule courte à répéter intérieurement sur l'expiration — une formule que chacun connaît déjà, ou « Dieu apaise » — pendant trois minutes, à son rythme, sans obligation d'afficher quoi que ce soit ni de lever la main.<br><br>Débriefez en une question : « Différence entre cette pause et le scroll ? » Faites formuler : l'une laisse reposé, l'autre laisse vidé. Concluez : « Le dhikr coûte zéro batterie et ne vous compare à personne. »",
      },
      {
        nom: "Limites négociées et pont vers la semaine",
        duree: "5 min",
        corps:
          "Reprenez la ligne de bascule de la phase 2 : « Votre levier est là : avant le moment de bascule, pas après la honte. » Travail individuel, 3 minutes : chacun rédige UNE limite précise et testable cette semaine, pas une résolution vague. Exemples si blocage : « à 21h30 le téléphone dort hors de ma chambre », « pas de scroll pendant les devoirs, 25 minutes de travail d'abord ».<br><br>Règle absolue : « On négocie avec soi-même, on ne se confisque pas. Une limite que TU choisis vaut dix que quelqu'un t'impose. » En groupe : deux minutes d'échange, chacun lit ou garde sa limite.<br><br>Clôture : « Cette semaine, un seul essai suffit. Si ça casse, on ajuste, on ne se juge pas. » Rappel final : si l'anxiété liée aux écrans persiste, on en parle avec un adulte référent — un signe à prendre au sérieux, pas une honte.",
      },
    ],
  },
  {
    id: "AD2",
    nom: "Ados — Stress Scolaire et Examens",
    famille: "clinique",
    verset: "65:2-3",
    duree: "25-30 min",
    consigne:
      "Séance pour 12-17 ans : rituel de révision en plages 25/5, tawakkul expliqué simplement (je fais ma part, je remets le résultat), respiration avant la copie — direct, concret, sans sermon.",
    objectif:
      "Que l'ado reparte avec un rituel de révision testable dès ce soir, une lecture apaisée du couple effort-confiance (faire sa part, puis lâcher le résultat), et un réflexe de souffle avant chaque épreuve.",
    materiel:
      "Salle calme · feuilles et stylos · minuteur visible (vrai minuteur ou téléphone posé) · tableau pour écrire le plan 25/5",
    securite:
      "Confidentialité limitée de l'animateur (secret partagé) : ce qui se dit ici reste ici, SAUF harcèlement, violences ou propos suicidaires — signalement obligatoire auprès de l'adulte référent ou d'un professionnel. Pas de diagnostic par l'animateur : paniques répétées, insomnies installées ou symptômes physiques intenses = orientation professionnelle. Implication des parents si nécessaire, avec l'ado quand c'est possible. Jamais de promesse de notes ou de réussite ; la séance outille, elle ne garantit rien et ne remplace pas le travail ni un suivi.",
    publicCible: "ados",
    trancheAge: "12-17 ans",
    paire: "AD5",
    deroule: [
      {
        nom: "Accueil et cadre",
        duree: "4 min",
        corps:
          "Accueil sans détour : « Le stress d'examens, on ne va pas essayer de le supprimer — il sert à quelque chose. On va le rendre utilisable. » Posez le cadre de confidentialité : « Ce qui se dit ici reste ici. Une seule exception : harcèlement, violences ou idées suicidaires — là, je dois en parler à un adulte référent. C'est non négociable, et c'est pour vous protéger. »<br><br>Question d'ouverture, une seule : « Dans votre corps, le stress avant un contrôle, c'est quoi ? » (ventre noué, tête vide, mains moites, sommeil court). Notez les réponses au tableau : des mécanismes normaux, pas des défaillances.<br><br>Annoncez le plan en trois gestes : un rituel de révision 25/5, une façon simple de séparer « ma part » et « le résultat », une respiration d'avant-copie. Précisez : « Aucune note demandée, aucun carnet lu, rien à montrer sauf ce que vous choisissez. »",
      },
      {
        nom: "Le rituel de révision — plages 25/5",
        duree: "6 min",
        corps:
          "Écrivez au tableau le principe : 25 minutes de travail concentré, 5 minutes de vraie pause, trois ou quatre plages puis pause longue. « Le cerveau retient par plages. Réviser trois heures d'affilée, c'est croire qu'un réservoir se remplit en versant tout d'un coup. »<br><br>Règles de la plage : téléphone hors de portée (pas juste retourné), UNE matière par plage, un objectif écrit avant de commencer (« finir les 5 questions du chapitre 3 »). Pause = se lever, boire, regarder loin — PAS ouvrir un feed : « La pause scroll ne recharge pas, elle échange votre fatigue contre la sienne. »<br><br>Exercice : chacun rédige son planning de ce soir — deux à trois plages maximum, objectifs écrits. En groupe, faites vérifier par un voisin : « C'est faisable ce soir, vraiment ? » Réduisez avec eux tout planning héroïque : « Mieux vaut deux plages faites que cinq rêvées. »",
      },
      {
        nom: "Tawakkul léger — ma part, le résultat",
        duree: "6 min",
        corps:
          "Posez la notion : « Dans notre tradition, il y a le tawakkul : je fais ma part sérieusement, puis je remets le résultat. Le verset 65:2-3 porte ce sens — à qui accomplit sa part, une issue s'ouvre et une provision arrive d'où il ne l'attendait pas. » Enchaînez : « La panique vient d'une erreur de rangement : on porte le RÉSULTAT, alors qu'il n'est pas dans nos mains. »<br><br>Exercice écrit, 4 minutes, deux colonnes : « Ma part » (réviser, dormir, poser une question au prof) / « Pas ma part » (le sujet qui tombe, la correction, la note, les autres). Mettez en commun quelques « pas ma part » : c'est là que la peur s'installe.<br><br>Faites répéter intérieurement : « Je fais ma part, le reste n'est pas à moi. » Pour les autres, proposez la même logique laïque : séparer ce qui dépend de soi de ce qui n'en dépend pas.",
      },
      {
        nom: "Respiration avant la copie",
        duree: "6 min",
        corps:
          "Entraînement concret, debout ou assis : « Avant chaque épreuve, deux minutes de ça. Ni matériel ni méditation requise. » Inspiration par le nez sur 4 temps, expiration sur 6 temps, six cycles guidés à voix haute, puis silencieux.<br><br>Associez un geste de déclenchement : mains posées à plat sur la table, deux pieds au sol, une phrase intérieure : « Je fais ma part, une question à la fois. » Faites répéter l'enchaînement complet — souffle puis phrase — deux fois, jusqu'à ce qu'il devienne automatique le jour du stress réel.<br><br>Ajoutez la règle de la première minute de l'épreuve : lire TOUT le sujet, commencer par la question la plus sûre. « La panique veut que vous commenciez par la plus dure, pour valider votre peur. Faites l'inverse : gagnez d'abord, le cerveau suit la confiance. » Débriefez : « Qu'est-ce qui change quand l'expiration est plus longue ? »",
      },
      {
        nom: "Pont vers la semaine",
        duree: "4 min",
        corps:
          "Chacun repart avec trois choses écrites, pas plus : son planning 25/5 de ce soir (déjà fait), sa phrase d'avant-copie, et UNE question de révision à poser à un prof ou un camarade cette semaine — demander de l'aide fait partie de « ma part ».<br><br>Fermez sans grand discours : « Vous n'allez pas devenir sereins en une semaine. L'objectif, c'est que la panique ne décide plus à votre place. Si ça casse un jour — copie ratée, blanc total — c'est une donnée, pas un verdict. On ajuste le rituel, on ne se juge pas. »<br><br>Rappel du cadre, une phrase : si le stress devient des crises répétées, un sommeil cassé ou un refus d'aller en cours, on en parle à l'adulte référent — ce n'est pas de la faiblesse. C'est exactement la logique du jour : demander de l'aide est une action, pas un aveu d'échec.",
      },
    ],
  },
  {
    id: "AD3",
    nom: "Ados — Colère et Impulsivité",
    famille: "clinique",
    verset: "3:134",
    duree: "25-30 min",
    consigne:
      "Séance pour 12-17 ans : identifier ses déclencheurs personnels, s'entraîner à la pause « je retiens, puis je reprends » (concept du verset 3:134, sans citation), et remplacer l'explosion par une munajat écrite de cinq lignes.",
    objectif:
      "Que l'ado reparte avec sa carte de déclencheurs, une technique de pause testée en séance, et un canal écrit (munajat de 5 lignes) qui évacue la charge sans faire de dégâts autour de lui.",
    materiel:
      "Salle calme · feuilles et stylos · tableau pour la carte des déclencheurs · minuteur",
    securite:
      "Confidentialité limitée de l'animateur (secret partagé) : ce qui se dit ici reste ici, SAUF harcèlement, violences ou propos suicidaires — signalement obligatoire auprès de l'adulte référent ou d'un professionnel. Pas de diagnostic par l'animateur ; accès de colère avec passages à l'acte violents répétés, automutilation ou détresse persistante = orientation professionnelle indispensable. Implication des parents si nécessaire, avec l'ado quand c'est possible. Aucune promesse de changement ; l'animateur outille, il ne thérapeute pas.",
    publicCible: "ados",
    trancheAge: "12-17 ans",
    paire: "AD6",
    deroule: [
      {
        nom: "Accueil et cadre — la colère n'est pas une honte",
        duree: "4 min",
        corps:
          "Accueil franc : « Ici, personne ne va vous dire que la colère c'est mal. La colère est une énergie normale. Le problème, c'est ce qu'on en fait quand elle prend le volant. » Posez le cadre de confidentialité : « Ce qui se dit ici reste ici. Une exception non négociable : harcèlement, violences, idées suicidaires — je dois alors en parler à un adulte référent. Je vous le dis maintenant pour que vous sachiez où est ma limite. »<br><br>Question d'ouverture courte : « Dernière fois où vous avez explosé : qu'est-ce qui a déclenché ? » Deux ou trois réponses suffisent, sans analyse à chaud, sans rire des réponses — le ton reste droit et sans jugement.<br><br>Annoncez le plan : cartographier ses déclencheurs, apprendre la pause, donner un canal à la charge. Précisez que personne n'est forcé de raconter un incident précis : on travaille sur des mécaniques, pas sur des dossiers personnels.",
      },
      {
        nom: "Cartographier le point de non-retour",
        duree: "6 min",
        corps:
          "Dessinez au tableau une montée en trois étages : étage 1 — les signaux discrets (mains chaudes, mâchoire, voix qui monte, jambes qui s'agitent) ; étage 2 — les pensées qui caricaturent (« il l'a fait exprès », « plus personne me respecte ») ; étage 3 — l'explosion ou l'implosion.<br><br>Travail individuel, 4 minutes : chacun remplit SA carte. « Quels sont vos signaux d'étage 1 ? Quelles sont vos phrases d'étage 2 ? » Personne ne lit à voix haute, sauf volontaire. En groupe, nourrissez les feuilles vides d'exemples génériques : la moquerie devant les autres, l'injustice vue de près.<br><br>Point clé à faire formuler : « Entre l'étage 1 et l'étage 3, il y a une fenêtre de quelques secondes. Après l'étage 3, on ne réfléchit plus — le corps a pris les commandes. » Faites écrire en gros : « MA FENÊTRE = … secondes ». C'est cette fenêtre que la suite va armer.",
      },
      {
        nom: "La pause — je retiens, puis je reprends",
        duree: "7 min",
        corps:
          "Introduisez le concept par le sens : « Le verset 3:134 parle des gens qui, quand la colère monte, la RETIENNENT — ils ne la déversent pas sur les autres — et qui ensuite pardonnent. Retenir n'est pas étouffer pour toujours : c'est ne pas déverser maintenant, puis traiter la charge autrement. »<br><br>Entraînez la pause en trois gestes, en conditions simulées : un mot de frein (« attends », prononcé ou seulement pensé), une inspiration longue avec expiration encore plus longue, un point d'appui physique (pieds au sol, paume sur la cuisse). Faites répéter l'enchaînement trois fois, dont une avec le déclencheur verbal anodin que vous lancez (« c'est nul ce que tu as fait ») pour tester la fenêtre.<br><br>Débriefez : « Ça n'efface pas la colère — ça vous rend la fenêtre. » Ce que vous évitez : promettre le calme, tourner l'exercice en spectacle, pousser quelqu'un à rejouer un vrai conflit de sa vie.",
      },
      {
        nom: "Munajat écrite — 5 lignes au lieu de l'explosion",
        duree: "6 min",
        corps:
          "Présentez l'outil : « Quand la pause est faite et que la charge est encore là, on ne la déverse pas sur quelqu'un : on la déverse sur le papier. Cinq lignes, pas plus. » Cadrage : « C'est une munajat écrite — une adresse directe, entre vous et Dieu, sans témoin, sans belle langue : ce qui brûle, la plainte, la demande. » Pour ceux qui ne se sentent pas concernés par cette adresse : même lettre sans destinataire religieux, l'essentiel étant le canal écrit.<br><br>Exercice, 4 minutes : chacun écrit ses cinq lignes sur un incident récent. Règle : pas de noms complets, pas d'insultes — « on décharge la charge, pas la vindicte ». Personne ne lit, personne ne montre. Clôture par un geste : replier la feuille, la dater, la garder ou la jeter — le choix appartient à chacun.<br><br>Concluez sec : « Cinq lignes coûtent toujours moins cher qu'une exclusion. »",
      },
      {
        nom: "Pont vers la semaine",
        duree: "3 min",
        corps:
          "Chacun reparte avec deux choses : sa carte de déclencheurs (gardée sur soi ou photographiée) et la technique de pause récitée une dernière fois — mot de frein, souffle long, point d'appui. Fixez un essai concret : « Cette semaine, une seule situation où vous testez la fenêtre. Un seul. Si ça casse, on ajuste, on ne se juge pas. »<br><br>Dernière consigne : la munajat écrite peut devenir un réflexe — cinq lignes chaque fois que la charge monte, avant toute réponse. « C'est un entraînement : plus vous écrivez tôt, moins vous explosez tard. »<br><br>Rappelez la limite du cadre : si la colère déborde en violences répétées, à la maison ou au collège, ou si derrière elle il y a une tristesse qui ne redescend pas, on en parle à un adulte référent. Demander ça, c'est exactement la pause apprise aujourd'hui — appliquée à votre vie entière.",
      },
    ],
  },
  {
    id: "AD4",
    nom: "Ados — Défaire la Boucle du Scroll",
    famille: "clinique",
    verset: "",
    duree: "25-30 min",
    consigne:
      "Séance pour 12-17 ans : audit d'écran honnête (sans flicage), substitutions concrètes aux temps de scroll, plan de nuit sans téléphone — chargé hors de la chambre. On négocie, on ne confisque pas.",
    objectif:
      "Que l'ado reparte avec des chiffres honnêtes sur son usage, deux substitutions réalistes qu'il a lui-même choisies, et un plan de nuit testable dès ce soir.",
    materiel:
      "Salle calme · feuilles et stylos · tableau · l'ado garde son téléphone éteint sur lui s'il le souhaite (audit sur papier, pas d'inspection)",
    securite:
      "Confidentialité limitée de l'animateur (secret partagé) : ce qui se dit ici reste ici, SAUF harcèlement (y compris en ligne), violences ou propos suicidaires — signalement obligatoire auprès de l'adulte référent ou d'un professionnel. Pas de diagnostic par l'animateur ; pas de confiscation ni d'inspection de téléphone, jamais. Implication des parents si nécessaire, avec l'ado quand c'est possible — l'objectif reste l'autonomie, pas le contrôle. Si l'isolement ou la détresse derrière l'usage des écrans paraissent installés, orientation vers un professionnel.",
    publicCible: "ados",
    trancheAge: "12-17 ans",
    paire: "AD1",
    deroule: [
      {
        nom: "Accueil et cadre — pas un flicage",
        duree: "4 min",
        corps:
          "Accueil direct : « On ne va pas vous faire la morale sur les écrans. Vous savez déjà tout ce qu'on peut en dire. On va faire quelque chose de plus rare : regarder honnêtement vos chiffres et reprendre des choix. » Posez le cadre de confidentialité : « Ce qui se dit ici reste ici. Une exception non négociable : harcèlement — y compris en ligne —, violences, propos suicidaires : là je dois en parler à un adulte référent. »<br><br>Précisez les deux interdits de la séance, qui protègent tout le monde : « Personne ne confisque un téléphone, personne n'est forcé de montrer son écran. On travaille sur du papier. »<br><br>Question d'ouverture : « Dans une journée normale, le premier moment où vous prenez le téléphone, c'est quand ? » Réponses brèves, sans jugement, notées au tableau pour montrer la variété des habitudes du groupe.",
      },
      {
        nom: "Audit d'écran honnête",
        duree: "7 min",
        corps:
          "Exercice central, par écrit. D'abord l'estimation : « Combien de temps par jour, en honnêteté totale ? » Puis la vérification : ceux qui le veulent ouvrent le temps d'écran de leur téléphone (ce n'est pas obligatoire), notent leur chiffre réel, le comparent à leur estimation. « L'écart entre les deux, c'est le point de départ — pas pour culpabiliser, pour savoir où on joue. »<br><br>Ensuite la carte des usages, 4 minutes : trois colonnes — « utile » (devoirs, messages aux potes, musique), « plaisir choisi » (une série, un jeu, un truc que j'aurais choisi même sans notification), « pilote automatique » (scroll sans décision, vérification répétée sans raison). Faites encadrer en couleur la colonne « pilote automatique » : c'est elle qu'on attaque, pas le téléphone entier.<br><br>Formulez la conclusion avec eux : « On ne détruit pas le téléphone. On reprend la colonne où vous n'avez plus choisi. »",
      },
      {
        nom: "Substitutions concrètes",
        duree: "6 min",
        corps:
          "Retournez la carte : chaque plage « pilote automatique » devient une plage à remplacer. « La règle d'or : on ne remplace jamais un réflexe par du vide — un truc précis, déjà à portée de main, qui dure à peu près le même temps. »<br><br>Travail individuel, 4 minutes : choisir DEUX substitutions maximum — pas dix, dix ne tiennent pas la semaine. Exemples à proposer si blocage : casque et playlist à la place du scroll du matin ; étirements à la place de la vérification nocturne ; un livre ou la console posés là où le téléphone traîne. « Ce qui compte : le substitut doit être plus facile à atteindre que le téléphone. Sinon le téléphone gagne toujours. »<br><br>En groupe : échange rapide, chacun emprunte des idées. Corrigez les substitutions irréalistes (« méditer une heure ») : visez petit et quotidien — « on choisit deux trucs qu'on fera vraiment, même pas motivé ».",
      },
      {
        nom: "Plan de nuit — le téléphone hors chambre",
        duree: "6 min",
        corps:
          "Annoncez le morceau concret : « Le scroll de nuit coûte le plus cher : il mange le sommeil, et un cerveau à moitié reposé craque plus vite le lendemain. Le plan : le téléphone charge HORS de la chambre. »<br><br>Travaillez les objections, sans les balayer : « l'alarme » — un réveil à 8 euros règle ça ; « on m'écrit la nuit » — un message de 1h attendra ; « mes parents vont mal le prendre » — justement, on en fait un accord écrit. Faites rédiger la phrase pour les parents : « Pour dormir mieux, je charge mon téléphone hors de ma chambre ; il me faut votre accord et un réveil. »<br><br>Station de nuit à choisir : couloir, cuisine, salon. Premier soir : préparer la station AVANT le coucher, poser le téléphone dedans, fermer la porte. « Une nuit sur sept, vous lâcherez. On compte les réussites. »",
      },
      {
        nom: "Clôture — l'essai de 24 heures",
        duree: "3 min",
        corps:
          "Chacun reparte avec sa feuille : chiffre réel, colonnes encadrées, deux substitutions, phrase d'accord pour les parents, station de nuit choisie. « Vous avez tout ce qu'il faut pour un essai de 24 heures. Pas une semaine de résolution : une journée, dès demain. »<br><br>Fermez sans sermon : « Le scroll n'est pas votre ennemi — l'automatique, si. Chaque fois que vous choisissez au lieu de suivre, vous reprenez un morceau de la manette. » Fixez la reprise en séance pour ajuster : ce qui a tenu, ce qui a cassé, ce qu'on renégocie.<br><br>Rappel du cadre, une phrase : si derrière l'usage des écrans il y a de l'isolement, du harcèlement en ligne ou un mal-être qui dure, on en parle à l'adulte référent — c'est exactement ce que fait une vraie pause, tournée vers quelqu'un au lieu d'un écran.",
      },
    ],
  },
  {
    id: "AD5",
    nom: "Ados — Examens Sans Panique",
    famille: "clinique",
    verset: "",
    duree: "25-30 min",
    consigne:
      "Séance pour 12-17 ans : respiration 4-6 avant chaque épreuve, plan de révision réaliste, dé-catastrophisation (le pire scénario mis à l'échelle) — direct, outillé, sans discours moral.",
    objectif:
      "Que l'ado reparte avec un outil de souffle automatisé avant les épreuves, un plan de révision qu'il croit tenable, et la capacité de mettre le pire scénario à sa taille réelle.",
    materiel:
      "Salle calme · chaises · feuilles et stylos · tableau · minuteur",
    securite:
      "Confidentialité limitée de l'animateur (secret partagé) : ce qui se dit ici reste ici, SAUF harcèlement, violences ou propos suicidaires — signalement obligatoire auprès de l'adulte référent ou d'un professionnel. Pas de diagnostic par l'animateur ; crises de panique répétées, vomissements avant chaque contrôle ou refus scolaire = orientation professionnelle. Implication des parents si nécessaire, avec l'ado quand c'est possible. Jamais de promesse de notes ; la séance outille la gestion du stress, elle ne remplace ni le travail ni un suivi si besoin.",
    publicCible: "ados",
    trancheAge: "12-17 ans",
    paire: "AD2",
    deroule: [
      {
        nom: "Accueil et cadre",
        duree: "4 min",
        corps:
          "Accueil sans détour : « La panique d'examen, ce n'est pas un défaut de caractère. C'est un système d'alarme calibré trop fort. On va juste le recalibrer. » Posez le cadre de confidentialité : « Ce qui se dit ici reste ici. Une exception non négociable : harcèlement, violences, propos suicidaires — là je dois en parler à un adulte référent. Je vous le dis maintenant pour que vous sachiez où est ma limite. »<br><br>Question d'ouverture : « Le pire moment du stress, c'est quand ? La veille, la nuit d'avant, devant la copie, en pleine épreuve ? » Réponses rapides, notées au tableau : elles serviront de repères pour placer les outils de la séance.<br><br>Annoncez le plan en trois gestes : mettre le pire scénario à l'échelle, apprendre la respiration 4-6, construire un plan de révision réaliste. Précisez : « Rien à montrer, aucune note à donner, aucun carnet lu. »",
      },
      {
        nom: "Le pire scénario mis à l'échelle",
        duree: "6 min",
        corps:
          "Exercice de dé-catastrophisation, par écrit. « Prenez le scénario qui vous hante la nuit — la note désastreuse, le rattrapage, le regard des autres — et écrivez-le en deux lignes, sans fard. » Puis la mise à l'échelle, question par question : « Qu'est-ce qui se passe APRÈS, concrètement ? Des gens qui l'ont eu et qui vont bien aujourd'hui ? Qu'est-ce que ça change à qui vous êtes ? »<br><br>Le but n'est pas de dire « ce n'est rien » : « Le pire scénario existe, mais il pèse moins que votre peur le présente. La panique joue un film avec zoom avant permanent. On remet la caméra à la bonne distance. »<br><br>Faites formuler par chacun une phrase de recadrage personnelle : « Si ça se passe mal, alors je … » (rattrapage, réorientation, aide d'un prof — du concret, pas du confort vague). Cette phrase sera notée et resservira à la phase suivante.",
      },
      {
        nom: "Respiration 4-6 — l'outil d'avant-épreuve",
        duree: "6 min",
        corps:
          "Entraînement pratique, assis ou debout : inspiration par le nez sur 4 temps, expiration sur 6 temps. Guidez six cycles à voix haute, puis laissez compter intérieurement. « L'expiration plus longue que l'inspiration, c'est le frein du système d'alarme. Deux minutes avant chaque épreuve, c'est suffisant. »<br><br>Ancrez le déclencheur : mains à plat sur la table, pieds au sol, trois cycles, puis la phrase intérieure choisie en phase 2 (« Si ça se passe mal, alors je… ») ou plus courte : « Une question à la fois. » Faites répéter l'enchaînement complet — geste, souffle, phrase — deux fois, jusqu'à ce qu'il coule seul.<br><br>Placez-le sur les moments notés au tableau en phase 1 : la veille au soir, la salle d'examen, la première minute devant la copie. « Vous n'avez pas besoin d'être calme pour commencer — vous avez besoin de deux minutes de frein. » Débriefez : qu'est-ce qui change après six cycles ?",
      },
      {
        nom: "Plan de révision réaliste",
        duree: "7 min",
        corps:
          "Construisez le plan avec eux, pas pour eux : « Un plan que vous ne croyez pas est un plan mort. On vise ce que vous ferez VRAIMENT. » Reprenez la logique des plages : 25 minutes de travail, 5 de vraie pause, 2 à 3 plages par soir maximum. Chacun remplit son planning réel de la semaine, matières prioritaires d'abord — avec les trous honnêtes : sport, trajets, moments où l'on sait qu'on ne travaillera pas.<br><br>Test de réalisme, par deux en groupe : « Ton binôme lit ton planning et pose UNE question : 'C'est faisable, franchement ?' » Réduisez tout planning héroïque sans pitié : « Mieux vaut trois plages tenues que huit rêvées. Les plans irréalistes finissent toujours en auto-accusation. »<br><br>Règle du démarrage : la première plage commence par la matière la plus difficile — le cerveau reposé du matin prend les durs.",
      },
      {
        nom: "Clôture et pont",
        duree: "3 min",
        corps:
          "Chacun reparte avec trois écrits : sa phrase de recadrage, son planning de la semaine, l'heure de sa prochaine plage de révision. « Pas besoin de plus. La panique adore les plans infinis ; vous, vous avez un plan de cette semaine, et une phrase pour le jour où ça déborde. »<br><br>Fermez sans grand discours : « Vous ne deviendrez pas insensibles aux examens. L'objectif est plus modeste et plus réel : que la panique ne décide plus à votre place devant la copie. » Fixez une reprise courte pour ajuster : ce qui a tenu du planning, ce qui a cassé, ce qu'on renégocie — sans juge, sans note.<br><br>Rappel du cadre, une phrase : si le stress devient crises répétées, sommeil cassé ou refus d'aller en cours, on en parle à l'adulte référent — demander de l'aide fait partie des outils de cette séance, pas des faiblesses.",
      },
    ],
  },
  {
    id: "AD6",
    nom: "Ados — Le Volcan et le Frein",
    famille: "clinique",
    verset: "",
    duree: "25-30 min",
    consigne:
      "Séance pour 12-17 ans : cartographier son volcan (déclencheurs et signaux), apprendre deux techniques de frein (compte 10 + pied au sol), tenir un carnet de décharges — ton droit, zéro sermon.",
    objectif:
      "Que l'ado reparte avec la carte de son volcan, deux freins testés en séance, et un carnet de décharges qui donne un canal à la charge avant qu'elle ne déborde sur les autres.",
    materiel:
      "Salle calme · feuilles et stylos · tableau · un carnet par participant (ou feuilles à relier) · minuteur",
    securite:
      "Confidentialité limitée de l'animateur (secret partagé) : ce qui se dit ici reste ici, SAUF harcèlement, violences ou propos suicidaires — signalement obligatoire auprès de l'adulte référent ou d'un professionnel. Pas de diagnostic par l'animateur ; passages à l'acte violents répétés, automutilation ou détresse persistante = orientation professionnelle indispensable. Implication des parents si nécessaire, avec l'ado quand c'est possible. Aucune promesse de changement ; l'animateur outille, il ne thérapeute pas.",
    publicCible: "ados",
    trancheAge: "12-17 ans",
    paire: "AD3",
    deroule: [
      {
        nom: "Accueil et cadre",
        duree: "4 min",
        corps:
          "Accueil direct : « On ne va pas vous dire que la colère c'est mal. On va regarder comment VOTRE volcan fonctionne — et vous donner des freins. » Posez le cadre de confidentialité : « Ce qui se dit ici reste ici. Une exception non négociable : harcèlement, violences, propos suicidaires — là je dois en parler à un adulte référent. Je vous le dis franchement pour que vous sachiez où est ma limite. »<br><br>Question d'ouverture : « Qu'est-ce qui fait érupter votre volcan le plus souvent ? » — laissez le mot faire son effet. Deux ou trois réponses brèves au tableau, sans analyse, sans rire des réponses.<br><br>Annoncez le plan : cartographier le volcan, apprendre deux freins, ouvrir un carnet de décharges. Précisez que personne n'est obligé de raconter un incident précis — on travaille sur des mécaniques, pas des dossiers, et personne ne montrera rien à personne.",
      },
      {
        nom: "Cartographie du volcan",
        duree: "7 min",
        corps:
          "Dessinez au tableau le volcan en trois étages : étage 1 — les signaux discrets (mains chaudes, mâchoire serrée, voix qui monte, jambe qui tape) ; étage 2 — les pensées qui enflamment (« il l'a fait exprès », « tout le monde se fiche de moi ») ; étage 3 — l'éruption : mots, gestes, ou le contraire — le silence bouillant.<br><br>Travail individuel, 5 minutes : chacun remplit SA carte — ses déclencheurs (quelles situations, quelles personnes), ses signaux d'étage 1, ses phrases d'étage 2. Personne ne lit sa carte, sauf volontaire. En groupe, nourrissez les feuilles vides d'exemples génériques : la moquerie devant les autres, l'injustice vue de près.<br><br>Point clé à faire formuler : « Entre l'étage 1 et l'éruption, il y a une fenêtre de quelques secondes. Après, le corps a pris les commandes. » Faites écrire en gros : « MA FENÊTRE = … secondes. »",
      },
      {
        nom: "Les deux freins",
        duree: "6 min",
        corps:
          "Entraînez deux freins, en conditions réelles simulées. Frein 1 — le compte : « Quand vous sentez l'étage 1, comptez dix en descendant, chaque chiffre sur une expiration. » Frein 2 — le pied au sol : « Appuyez fort vos deux pieds dans le sol, sentez le contact, poussez comme si vous vouliez faire des racines. »<br><br>Faites tester l'enchaînement trois fois : signal → compte dix en expirant → pieds au sol → puis seulement la réponse. Pour la troisième, lancez un déclencheur verbal anodin (« c'est nul ce que tu as fait ») pour tester la fenêtre en quasi réel.<br><br>Débriefez : « Ces freins n'effacent pas la colère — ils vous rendent la fenêtre, et dans la fenêtre, vous choisissez. » Ce que vous évitez : tourner l'exercice en rigolade permanente, pousser quelqu'un à rejouer un vrai conflit, ou promettre un calme que personne ne tient du premier coup.",
      },
      {
        nom: "Le carnet de décharges",
        duree: "6 min",
        corps:
          "Présentez l'outil : « La charge qui monte doit aller quelque part : sur quelqu'un, ou sur le papier. Le carnet, c'est la deuxième option. » Cadrage : « Pas un journal à bien écrire — une benne. Ce qui brûle, en vrac : la phrase qu'on n'osera pas dire, la plainte, l'injustice du jour. Pas de noms complets, pas d'insultes : on décharge la charge, pas la vindicte. »<br><br>Exercice, 4 minutes : chacun écrit sa première décharge sur un incident récent, cinq lignes maximum. Personne ne lit, personne ne commente ; chaque écrit se ferme par un geste — replier la feuille, la dater, la relier.<br><br>Règle d'usage : « Une décharge chaque fois que l'étage 2 s'allume, AVANT de répondre. Plus vous écrivez tôt, moins vous éclatez tard. » Et la limite : « Ce carnet est à vous — sauf si son contenu parle d'un danger : là, on en parle à un adulte référent. »",
      },
      {
        nom: "Clôture et pont",
        duree: "3 min",
        corps:
          "Chacun reparte avec deux objets : sa carte du volcan (gardée sur soi ou photographiée) et son carnet de décharges avec la première page déjà écrite. Répétez une dernière fois l'enchaînement des freins : compte dix en expirant, pieds au sol, puis seulement la réponse.<br><br>Fixez l'essai de la semaine : « Une seule situation où vous testez la fenêtre. Un seul essai suffit. Si ça casse — si le volcan éclate quand même — on ajuste au prochain rendez-vous, on ne se juge pas. »<br><br>Dernière phrase, sans moralité : « Le volcan ne s'éteint pas. Il devient gérable : moins d'éruptions, plus de fenêtres, et un endroit où poser ce qui brûle. » Rappel du cadre : si la colère déborde en violences répétées ou cache une tristesse qui ne redescend pas, on en parle à l'adulte référent — c'est exactement l'esprit du frein, appliqué à la vie entière.",
      },
    ],
  },
];
