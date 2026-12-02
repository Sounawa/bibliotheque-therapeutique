/**
 * Seed des masterclasses — pilier « coeur », partie 2 (6 masterclasses).
 * Rédaction dans le ton de la bibliothèque : sobriété, mécanisme + exemple + micro-travail,
 * pratiques guidées numérotées, hadiths notoires uniquement, garde-fous médicaux explicites.
 * Fichier de données uniquement : export const DATA, aucun effet de bord.
 */
import type { MCSeed } from "./seed-mc-types";

const P = (...paras: string[]) => paras.join("<br><br>");

export const DATA: MCSeed[] = [
  {
    slug: "mc-burnout-rallumer-la-flamme",
    title: "Burn-out : rallumer la flamme",
    tagline: "Deux heures pour comprendre d’où la flamme s’est enfuie, rallumer en direct et repartir avec un plan de 21 jours — soin médical d’abord, méthode ensuite.",
    pillar: "coeur",
    voie: "musulman",
    audience: "Actifs épuisés, bénévoles surmenés, aidants",
    duration: 2,
    price: 49,
    method: "Protocole J — Rallumer la Flamme (2:286, 16:97)",
    promise: "Deux heures pour comprendre d’où la flamme s’est enfuie et repartir avec un protocole praticable. Vous obtenez un plan de 21 jours qui réduit avant de réinstaller, et des garde-fous clairs : la méthode accompagne le soin, elle ne le remplace jamais.",
    outcomes: [
      "distinguer l’épuisement du corps, du cœur et du sens, et noter vos trois jauges",
      "expliquer pourquoi le verset 2:286 interdit de dépasser le cadre posé par Allah",
      "pratiquer le rallumage guidé de 18 minutes en autonomie",
      "nommer votre fuite dominante parmi les trois, avec la charge à lâcher cette semaine",
      "appliquer les garde-fous — signaux : médecin d’abord, arrêt de travail prescrit respecté",
    ],
    forWho: "Pour actifs épuisés, bénévoles surmenés et aidants qui continuent de tenir alors que les jauges se vident. Aucun niveau de connaissance requis. Ce n’est pas pour vous si vous traversez une crise aiguë sans accompagnement — consultez d’abord un médecin ou un psychologue, et venez ensuite ; ni si vous cherchez un substitut spirituel à un traitement prescrit.",
    segments: [
      {
        t: "00:00 — 00:12",
        title: "Ouverture — ce que le burn-out est, et n’est pas",
        objective: "À la fin de ce bloc, vous distinguez l’énergie du corps, du cœur et du sens, et vous notez vos trois jauges sans arrondir.",
        content: P(
          "Vous connaissez cet état : le réveil qui pèse, la liste qui s’allonge, la prière faite par habitude dans un corps qui ne suit plus. On appelle cela burn-out — un épuisement par surchauffe prolongée. Ce n’est ni une faiblesse de foi ni un manque de gratitude : c’est un mécanisme précis, et il a une méthode de réparation. <strong>La flamme ne revient pas par volonté : elle revient par architecture.</strong>",
          "Trois énergies vivent en vous et ne s’épuisent pas au même rythme : l’énergie du corps — sommeil, tensions, digestion ; l’énergie du cœur — ce qui vous donne envie de ce que vous faites ; l’énergie du sens — la raison pour laquelle cela vaut la peine. Le burn-out commence là où personne ne regarde : vous continuez d’agir, donc tout semble marcher, pendant que les trois jauges se vident en silence. La physiologie explique la suite : en alerte prolongée, le corps sépare l’attention de la sensation — vous pouvez tenir une réunion et ne plus sentir vos propres pieds. Ce n’est pas de la résilience : c’est une coupure, et la coupure se paie en double après quelques semaines. <strong>L’épuisement avance en silence parce que l’action continue.</strong>",
          "Un professeur de quarante-deux ans que j’ai suivi en octobre écrivait huit sur dix pour le corps, huit pour le sens, trois pour le cœur. Les trois jauges ont rendu visible ce que les journées cachaient : il compensait un cœur vidé par plus d’activité encore, comme si la flamme devait être réclamée à la force des bras. Sa première semaine du plan n’a rien ajouté : elle a retiré — la permanence volontaire, la dixième tâche, le courriel de vingt-deux heures. Ce que la méthode change : l’ordre — on réduit d’abord, on rallume ensuite.",
          "Une objection honnête d’abord : « si je m’écoute, je m’arrête tout » — non ; écouter n’est pas céder à chaque fatigue, c’est cesser de leur mentir. La méthode distingue la fatigue qui répare et celle qui signale : les trois jauges notées honnêtement font la différence. Et le cadre, posé dès l’ouverture : si vous traversez une crise aiguë, cette séance s’ajoute à un suivi médical ou psychologique — elle ne le remplace pas. <em>Micro-instruction : écrivez trois chiffres de un à dix — corps, cœur, sens — tels qu’ils sont cette semaine, sans arrondir vers le haut.</em> Ces trois chiffres sont votre point de départ ; vous les re-noterez à la fin de la séance."
        ),
      },
      {
        t: "00:12 — 00:32",
        title: "Le cadre du verset — Allah limite la charge",
        objective: "À la fin de ce bloc, vous pouvez expliquer pourquoi s’épuiser à outrance dépasse le cadre posé par le verset 2:286.",
        content: P(
          "Le verset fondateur de ce protocole est connu de tous et appliqué par presque personne : <blockquote>« Allah n’impose à une âme que selon sa capacité. » (2:286)</blockquote> Lisez-le dans le sens contraire : si Allah a posé une limite, c’est que la limite existe. S’épuiser à outrance n’est donc pas un excès de zèle honoré — c’est un débordement du cadre posé par le Créateur de l’âme elle-même. Celui qui dit « tout dépend de moi » ment deux fois : à sa nature, et à Celui qui pourvoit. <strong>La charge qui dépasse la capacité n’est plus de la fidélité — c’est de l’usure.</strong>",
          "Pourquoi ce cadre protège-t-il ? Parce que la capacité n’est pas une opinion, c’est une donnée physiologique : cortisol, sommeil profond, récupération cardiaque — tout se dérègle dans la même séquence quand vous dépassez. La logique spirituelle suit la logique du corps : le serviteur qui méprise sa limite finit par mépriser les moyens posés dans la création — le sommeil, le repos, le droit du corps. Le Prophète ﷺ l’a formulé avec une clarté que rien n’améliore : <blockquote>Selon le sens du hadith rapporté par al-Bukhārī : « Ton corps a un droit sur toi. »</blockquote> <strong>Le corps a un droit, et ce droit se paie avant les autres factures.</strong>",
          "L’aidant qui ne délègue pas une seule corvée, le bénévole qui a dit oui à quatre associations en même temps, l’actif qui répond aux messages à vingt-trois heures : chacun croit tenir un rôle, chacun dépasse en réalité le cadre. Une aidante de cinquante-huit ans, que j’ai accompagnée au printemps, portait sa mère dépendante seule depuis deux ans ; sa phrase était « personne ne le fera comme moi ». Nous avons traduit la phrase en données : quatre-vingts heures de présence hebdomadaire, zéro relève. Le verset a fourni l’autorisation que la culpabilité refusait : la délégation n’a pas réduit son amour, elle a remis sa capacité dans le cadre qui la garde debout.",
          "Une nuance pour finir : respecter la limite ne veut pas dire fuir toute difficulté — la capacité grandit avec l’entraînement ; le cadre d’aujourd’hui n’est pas celui de l’an prochain, mais il se mesure honnêtement. <em>Micro-instruction : écrivez trois charges qui dépassent votre capacité réelle actuelle — pas votre capacité idéale, celle d’aujourd’hui — puis, à côté de chacune, ce qu’un cadre humain imposerait : un jour sans, une main aidante, un refus clair.</em> C’est cette liste qui nourrira la pratique guidée et la première semaine du plan."
        ),
      },
      {
        t: "00:32 — 00:50",
        title: "Les trois fuites — et où la vie bonne se cache",
        objective: "À la fin de ce bloc, vous identifiez votre fuite dominante et voyez où la vie bonne du verset 16:97 se loge réellement.",
        content: P(
          "L’épuisé ne s’arrête jamais par lui-même : il fuit dans une des trois directions. La première est l’hyper-activité : remplir chaque trou de journée pour ne pas entendre le vide — le couloir devient une course, la pause devient une liste. La deuxième est l’hyper-dévouement : tout porter pour les autres jusqu’à s’oublier, puis garder rancune de n’avoir pas été reconnu. La troisième est l’hyper-contrôle : prévoir chaque scénario, relire chaque message, porter chaque issue. Les trois ont le même moteur et le même effet : la flamme ne reçoit plus d’air. <strong>Les trois fuites partagent un moteur : la peur d’être inutile.</strong>",
          "<blockquote>« Quiconque agit en bien, homme ou femme, avec foi — Nous le ferons vivre une vie bonne. » (16:97)</blockquote> La vie bonne promise ne dépend pas du volume d’action mais de sa qualité : peu d’actes, justes, habités par la foi. Le verset ne valorise pas celui qui fait tout ; il valorise celui qui agit bien avec foi. La cognition confirme le mécanisme : l’attention épuisée ne produit plus de choix, elle produit des réflexes — et les réflexes choisissent toujours la fuite. Réduire n’est donc pas une trahison : c’est souvent la première obéissance, la décision qui rouvre la conscience avant les autres. <strong>Réduire n’est pas une trahison : c’est souvent la première obéissance.</strong>",
          "Une bénévole de soixante-cinq ans, à la retraite, que j’ai suivie en février, tenait la cantine, l’accueil de la mosquée et les devoirs de trois petits-enfants ; sa fuite était l’hyper-dévouement, et sa fatigue se lisait dans son ton — elle parlait des siens comme d’un service rendu à crédit. Nous avons nommé sa charge réelle : six après-midi par semaine. Le plan ne lui a pas demandé d’aimer moins : il lui a demandé de tenir deux après-midi et d’écrire ce qu’elle fait de la récupération. Ce que la méthode change : la fuite nommée cesse d’être un caractère ; elle devient une décision avec une date.",
          "Une objection honnête : « je ne peux rien lâcher, tout dépend de moi » — vérifiez en écrivant ; la moitié des charges qu’on croit irremplaçables tiennent à un appel téléphonique non passé. Et une nuance : identifier sa fuite n’est pas un jugement, c’est un diagnostic ; les trois vivent en chacun, une domine selon la saison. <em>Micro-instruction : écrivez laquelle des trois fuites est la vôtre — une seule — avec un exemple précis de cette semaine, et la charge concrète qu’elle coûte.</em> Vous ne combattez pas les trois : vous désamorcez la vôtre, et c’est déjà beaucoup."
        ),
      },
      {
        t: "00:50 — 01:10",
        title: "Pratique guidée — le rallumage (18 minutes)",
        objective: "À la fin de ce bloc, vous avez pratiqué le rallumage du protocole J en direct et pouvez le reproduire seul.",
        content: P(
          "Nous pratiquons ensemble maintenant, en direct. Installez-vous assis, dos libre, pieds au sol, téléphone en mode avion. La séance dure dix-huit minutes ; gardez le carnet à portée de main. <strong>On ne cherche pas un état : on exécute une séquence.</strong>",
          "Le déroulé complet : <strong>1.</strong> Poser le corps (2 min) — les mains sur les cuisses, épaules tombées ; deux respirations longues, l’expiration plus longue que l’inspiration : l’expiration longue est le frein naturel du système d’alerte. <br> <strong>2.</strong> Taire le narrateur (3 min) — écoutez les bruits autour de vous sans les suivre ; chaque fois qu’une pensée de tâche arrive, nommez-la « tâche » et revenez au bruit. <br> <strong>3.</strong> Rallumer (8 min) — récitez lentement, trois fois, le verset 2:286, puis le verset 16:97 ; entre chaque passage, une respiration complète. La première fois, entendez la limite ; la deuxième, laissez-la décharger vos épaules ; la troisième, adressez-la à Allah comme un constat, pas comme une plainte. <br> <strong>4.</strong> Noter la flamme (5 min) — re-notez vos trois jauges ; notez la charge de la semaine que vous choisissez de lâcher ou d’alléger — une seule, concrète, datée.",
          "Le critère de réussite n’est pas l’intensité ressentie mais la précision : <strong>un retrait nommé vaut dix résolutions floues.</strong> Si rien ne bouge dans les jauges, notez-le tel quel — la séance n’est pas un spectacle, c’est une intervention. Et si la pratique fait monter une tristesse au lieu de la baisser, raccourcissez le passage de récitation et notez ce qui a précisément durci : c’est une donnée, pas une défaite.",
          "Une règle de reprise : si vous interrompez la séance, notez-la « adaptée » à l’étape quatre — l’interrompu documenté compte comme une séance tenue, l’interrompu nié se transforme en culpabilité. <em>Micro-instruction : à la fin de la séance, recopiez sur votre feuille la charge choisie et la date de son retrait ou de son allègement.</em> C’est elle qui ouvre la semaine 1 du plan."
        ),
      },
      {
        t: "01:10 — 01:20",
        title: "Pause — dix minutes sans écran",
        objective: "À la fin de ce bloc, vous avez laissé la pratique déposer sans la ronger ni reprendre le flux.",
        content: "Dix minutes. La règle est unique : pas d’écran. Le téléphone reste posé, l’ordinateur fermé, les messages attendront dix minutes — ils attendent déjà depuis des heures. Vous pouvez vous lever, marcher dans la pièce, boire de l’eau, ouvrir la fenêtre, regarder dehors.<br><br>Ce que vous cherchez pendant la pause n’est pas la distraction mais le dépôt : laissez la pratique déposer dans le corps, comme on laisse une pâte se reposer. Un exercice tient mieux quand on ne le ronge pas tout de suite. Si une envie de vérifier vos messages monte, observez-la : c’est exactement le réflexe que la semaine va apprendre à déplacer. <strong>Consigne au retour :</strong> être capable de nommer la charge que vous avez choisie d’alléger — si le nom s’est déjà effacé, elle était trop vague, et c’est une donnée précieuse pour la suite de la séance.",
      },
      {
        t: "01:20 — 01:35",
        title: "Garde-fous — le médecin d’abord, la méthode ensuite",
        objective: "À la fin de ce bloc, vous connaissez les limites de la méthode : signaux d’alerte, arrêt prescrit, place du soin médical.",
        content: P(
          "Un cadre avant de continuer, parce que le sérieux d’une méthode se mesure à ses limites. Cette masterclass est un travail spirituel et pédagogique : elle ne remplace pas un suivi médical, ni un accompagnement psychologique. Le burn-out est aussi une réalité du corps — hormones, sommeil, système nerveux — et cette réalité se confie d’abord à un médecin. Un plan de 21 jours posé sur un corps à plat ne produira pas une flamme : il produira la douzième chose que vous aurez ratée cette saison. <strong>Le sérieux d’une méthode se mesure à ses limites.</strong>",
          "Le principe est simple : si un arrêt de travail vous a été prescrit, il est une prescription à respecter, pas un conseil à contourner ; se relever trop tôt est la façon la plus commune de rallonger l’épreuve. Et si l’un de ces signaux est présent — sommeil cassé depuis des semaines, tremblements, crises de larmes incontrôlables, idées noires — la règle est la suivante. La sunna elle-même ferme le débat : <blockquote>Selon le sens du hadith rapporté par al-Bukhārī : « Allah n’a fait descendre aucune maladie sans faire descendre son remède. »</blockquote> Chercher le soin fait partie du rappel, jamais de sa trahison. <strong>Médecin d’abord, méthode ensuite : l’ordre n’est pas négociable.</strong>",
          "Une cadre de trente-cinq ans que j’ai suivie en janvier avait repris le travail avant la fin de son arrêt, « pour tenir son équipe » ; trois semaines plus tard, elle recommençait à zéro — arrêt rallongé, confiance entamée, équipe à restructurer encore. La deuxième fois, elle a tenu la prescription entière, pris le rallumage comme séance quotidienne courte, et revenu dans une force qu’elle ne connaissait plus. Ce que la méthode change : l’ordre des priorités — le soin n’est pas le concurrent du spirituel, il en est la première marche.",
          "Une nuance honnête pour finir : beaucoup constatent que le rallumage spirituel redevient possible quand le traitement médical a repris le terrain — c’est un signe de santé, pas un échec de foi. Ce n’est pas pour vous si vous cherchez un substitut spirituel à un traitement prescrit : la méthode accompagne, elle ne supplée pas. <em>Micro-instruction : écrivez vos signaux d’alerte personnels — les trois symptômes qui vous annoncent le plus tôt que la jauge descend — et l’action d’entrée associée à chacun : appel au médecin, journée sans, refus clair.</em> Les signaux connus d’avance se traitent tôt ; les signaux niés se traitent tard."
        ),
      },
      {
        t: "01:35 — 01:50",
        title: "Plan 21 jours — rallumer sans rebrûler",
        objective: "À la fin de ce bloc, vous repartez avec un plan de 21 jours écrit : réduire, réinstaller, renommer.",
        content: P(
          "Trois semaines pour rallumer sans rebrûler, avec un ordre voulu. <strong>Semaine 1 — réduire :</strong> chaque jour, lâcher ou alléger une seule charge — la liste de ce soir en donne trois — et le rallumage guidé, quinze minutes, trois jours cette semaine, à heure fixe. <strong>On réduit avant de réinstaller : c’est l’ordre, pas un détail.</strong>",
          "<strong>Semaine 2 — réinstaller :</strong> le rallumage passe à cinq jours ; chaque jour, une action de la vie bonne du verset 16:97 — petite, à votre portée réelle, et faite avec foi. La mesure du progrès est simple : la constance, pas l’intensité. <blockquote>Selon le sens du hadith rapporté par al-Bukhārī et Muslim : « Les actes les plus aimés d’Allah sont les plus constants, fussent-ils peu. »</blockquote> Cinq minutes chaque jour battent une heure chaque quinzaine : le corps apprend par répétition, et le cœur suit le même chemin. Un infirmier de quarante-neuf ans que j’ai suivi en mars, aux horaires tournants, a pris son rallumage après la première prière du jour — quelle que soit son équipe — et le retrait de charge le soir avant de rentrer : deux poteaux existants, aucune nouvelle case dans l’agenda. <strong>Une habitude se fixe sur un poteau existant, jamais dans le vide.</strong>",
          "<strong>Semaine 3 — renommer :</strong> reprendre une charge de service, mais dans le cadre humain écrit en semaine 1 — avec délégation, limite, ou refus clair ; le refus dit par un cœur rallumé pèse plus que le oui dit par un corps éteint. Jalon final : re-noter les trois jauges et comparer avec le point de départ — sans s’inventer un progrès, sans se refuser non plus ce qui a réellement bougé. La colonne qui compte est la courbe : moins souvent, moins fort, plus vite redressé.",
          "Les règles anti-abandon, écrites dès ce soir : un jour manqué n’est pas rattrapé, il est suivi du jour présent ; la case « adaptée » compte comme tenue ; et le tableau de suivi reste simple — date, charge lâchée, rallumage fait (oui/adapté/non), une ligne. La sobriété du suivi est ce qui le rend vivable. Et le critère de suite, posé franchement : si les jauges restent à plat après trois semaines — surtout le corps et le sommeil — le rendez-vous médical précède la deuxième série du plan. <em>Micro-instruction : écrivez dès maintenant vos trois poteaux d’ancrage — le moment exact de chaque rallumage de la semaine et l’endroit où le carnet reposera.</em> Un rendez-vous sans heure n’est pas un rendez-vous."
        ),
      },
      {
        t: "01:50 — 02:00",
        title: "Questions et clôture",
        objective: "À la fin de ce bloc, vous avez entendu les trois questions les plus fréquentes et savez où reprendre la méthode.",
        content: "Trois questions reviennent chaque fois — vous les connaissez peut-être déjà. <strong>« Je n’ai pas le temps de me reposer, comment rallumer ? »</strong> — le rallumage ne demande pas des journées : dix-huit minutes, trois fois par semaine, et une charge lâchée ; c’est précisément ce petit temps qui révèle que le calendrier n’était pas tenu par la nécessité mais par la peur.<br><br><strong>« Et si je culpabilise de dire non ? »</strong> — la culpabilité d’un cadre respecté s’use vite ; celle d’un cadre débordé s’installe et coûte des années. Le verset 2:286 est votre autorisation écrite. <strong>« Le burn-out peut-il être une épreuve spirituelle ? »</strong> — toute épreuve est un passage, pas une punition automatique ; la réponse qui honore l’épreuve est double : chercher le soin, et chercher le sens — jamais l’un au détriment de l’autre.<br><br>Pour le repli : la formation indiquée prend le relais pour installer durablement ; le replay reste disponible trente jours — revoyez la pratique guidée seule, autant de fois que nécessaire. Merci pour votre présence ce soir : rendez-vous dans le plan, et prenez soin de la flamme.",
      },
    ],
    bonus: [
      "PDF du protocole J en version pas-à-pas (4 pages)",
      "Audio guidé du rallumage, 18 minutes, à réutiliser tel quel",
      "Tableau de suivi 21 jours (PDF imprimable)",
      "Replay disponible 30 jours",
    ],
    upsellFormation: "formation-2-musulman-professionnel",
    upsellNote: "La Formation 2 prolonge ce travail sur 24 épisodes pour installer la sobriété d’action dans votre vie de travail.",
  },
  {
    slug: "mc-dhikr-du-coeur-methode",
    title: "Le Dhikr du cœur : méthode complète",
    tagline: "De la langue au cœur : deux séances guidées, les corridors de la journée et un plan de 40 jours — la méthode complète du dhikr intérieur.",
    pillar: "coeur",
    voie: "musulman",
    audience: "Adultes musulmans pratiquants",
    duration: 3,
    price: 59,
    method: "Protocoles L + P — Fana, l’assise centrale · Dhikr du cœur (55:26-27)",
    promise: "Deux séances guidées en direct, une méthode en trois corps, un plan de 40 jours. Le dhikr cesse d’être une formule comptée et devient un fil qui court sous la journée.",
    outcomes: [
      "expliquer les trois corps du dhikr et repérer où le vôtre s’arrête",
      "pratiquer l’assise centrale de fana, vingt minutes, en autonomie",
      "désamorcer votre erreur dominante — comptage, spectacle ou dhikr-alibi",
      "installer trois corridors de rappel dans votre journée réelle",
      "construire la séance complète de 25 minutes et tenir le plan de 40 jours",
    ],
    forWho: "Pour adultes musulmans pratiquants qui récitent depuis des années sans que le cœur suive, comme pour ceux qui reprennent. Ce n’est pas pour vous si vous cherchez des techniques ésotériques hors du cadre coranique et sunnite — ce soir reste sobre, écrit, et praticable par tous.",
    segments: [
      {
        t: "00:00 — 00:12",
        title: "Ouverture — tout s’anéantit, tout demeure",
        objective: "À la fin de ce bloc, vous avez mesuré votre fréquence de rappel actuelle et compris la grille du soir.",
        content: P(
          "Le dhikr le plus répandu se fait avec la langue. Celui que nous travaillons ce soir se passe d’abord ailleurs : dans le cœur, qui garde la Présence entre deux actes, deux phrases, deux salles. La différence n’est pas de dévotion mais de méthode — et elle se construit. Trois heures, deux séances guidées, un plan de 40 jours : la séance ne produit pas un état rare : elle installe une habileté. <strong>Le dhikr du cœur se construit comme une habileté, pas comme un don.</strong>",
          "<blockquote>« Tout ce qui est sur elle s’anéantit. Et demeure la Face de ton Seigneur, Dignité et Générosité. » (55:26-27)</blockquote> Ce verset donne la grille du soir : le monde passe, le rappel demeure. Le dhikr du cœur est l’art de faire passer le monde sans le nier — vos tâches existent, vos écrans existent, mais un fil tient : le Nom, déposé au fond, qui court sous la journée comme un courant sous la glace. Et le Coran décrit ceux qui savent tenir ce fil dans toutes les postures de l’existence : <blockquote>« Qui se rappellent Allah debout, assis et couchés sur leurs côtés, et méditent sur la création des cieux et de la terre. » (3:191)</blockquote> <strong>Debout, assis, couchés : la journée entière est couverte.</strong>",
          "Le test d’ouverture vous donnera votre chiffre, mais voici ce qu’il devient : un ingénieur de trente-huit ans que j’ai accompagné en mars notait deux rappels par jour, tous deux lors des prières. Quatre semaines de corridors plus tard — nous y viendrons — il comptait une douzaine de retours quotidiens, dont plusieurs sans la langue : au volant, en réunion, dans la cuisine. Aucun miracle : une méthode, trois lieux d’ancrage, et un comptage honnête. Ce que la méthode change : la fréquence de rappel cesse d’être un trait de caractère — c’est une donnée qui se construit.",
          "Une nuance honnête d’abord : le chiffre ne mesure pas votre valeur devant Allah, il mesure une habileté en cours d’installation ; ne transformez pas le compteur en tribunal. Et le cadre du soir : ce travail est sobre, écrit, coranique — rien d’ésotérique, rien de hors cadre. <em>Micro-instruction : notez honnêtement, depuis votre réveil ce matin, combien de fois votre cœur a prononcé le Nom — sans la langue, sans le chapelet, sans l’obligation.</em> C’est votre fréquence de rappel actuelle, et c’est elle, pas votre talent, que les trois heures vont modifier."
        ),
      },
      {
        t: "00:12 — 00:32",
        title: "La méthode — les trois corps du dhikr",
        objective: "À la fin de ce bloc, vous savez où votre dhikr s’arrête — langue, cœur ou membres — et ce qui fait le passage.",
        content: P(
          "La tradition distingue trois corps du dhikr, et beaucoup s’arrêtent au premier. Le dhikr de langue : la formule prononcée, qui éveille et cadence — c’est le démarreur, jamais le moteur. Le dhikr du cœur : la présence qui retient le Nom après que la langue s’est tue. Le dhikr des membres : le corps qui obéit ensuite — la main qui ne saisit plus le douteux, la langue qui n’injurie plus. Un dhikr qui reste en langue peut descendre ; un dhikr qui ne descend jamais devient un réflexe acoustique. <strong>La langue éveille, le cœur retient, les membres obéissent : trois corps, un seul fil.</strong>",
          "La clé du passage s’appelle fana — l’assise centrale de ce soir : faire taire le narrateur intérieur, celui qui commente, planifie, se défend. Tant qu’il parle, le dhikr reste en surface ; quand il se tait, le Nom a de la place. La physiologie explique pourquoi l’assise marche : le narrateur vit dans le futur et le passé, la voix basse posée sur une expiration lente occupe le présent — deux régimes d’attention qui ne peuvent pas tourner à plein régime en même temps. Ce n’est pas une dissolution mystique : c’est une discipline — simple, exigeante, et à la portée de tout cœur qui s’entraîne. <strong>Fana n’est pas un état rare : c’est une discipline entraînable.</strong>",
          "Une étudiante en troisième cycle que j’ai suivie en janvier récitait son chapelet quotidien dans le tramway et constatait « rien ne descend » : les mots passaient, l’attention restait dans le mémoire à rendre. Nous avons changé deux variables — l’heure, avant l’aube, et le lieu de l’attention, derrière le sternum plutôt que la bouche. Trois semaines plus tard, elle écrivait : « la formule continue quand je m’arrête ». Le passage langue-cœur ne se fabrique pas ; il se prépare.",
          "Une objection honnête : « je n’ai pas le calme pour pratiquer » — justement ; l’assise ne réclame pas le calme préalable, elle le produit, dix minutes suffisent, agitées comprises. Et une garde : ce soir ne remplace pas l’obligation — la prière reste la prière, le dhikr l’accompagne, jamais il ne la supplée. <em>Micro-instruction : faites une minute de dhikr de langue maintenant, en posant l’attention derrière le sternum ; à la fin, notez où était réellement votre attention — sur les mots, sur le bruit de la pièce, ou un instant sous les mots.</em> Ce relevé brut est votre première mesure. La langue éveille ; le cœur retient ; ce soir on apprend à retenir."
        ),
      },
      {
        t: "00:32 — 00:52",
        title: "Les trois erreurs qui vident le dhikr",
        objective: "À la fin de ce bloc, vous avez nommé votre erreur dominante — comptage mécanique, spectacle intérieur ou dhikr-alibi.",
        content: P(
          "Trois erreurs vident le dhikr plus sûrement que l’oubli. La première : le comptage mécanique — le chapelet qui file pendant que l’esprit est à la course de demain ; cent tours accomplis, zéro présence déposée. La deuxième : le spectacle intérieur — se regarder faire, applaudir sa propre sérénité, chercher la sensation ; le dhikr devient une scène et le cœur un spectateur. La troisième, la plus sournoise : le dhikr-alibi — celui qui remplace au lieu de nourrir. <strong>Le dhikr nourrit l’obligation, il ne la supplée pas.</strong>",
          "Le dhikr n’excuse pas la prière ratée, ne compense pas le droit des gens, ne répare pas une dette qu’on refuse de reconnaître. Celui qui fait mille fois la formule mais ment dans son commerce n’a pas un dhikr faible : il a un dhikr mal branché. Le mécanisme est simple : la répétition sans présence endort la vigilance qu’elle était censée réveiller — le cœur apprend à confondre le geste et l’intention. La sunna donne au contraire des formules vivantes, courtes, adressées : <blockquote>Selon le sens du hadith rapporté par Muslim : les quatre expressions — subḥāna Llāh, wa-l-ḥamdu li-Llāh, wa-lā ilāha illā Llāh, wa-Llāhu akbar — dites cent fois par jour voient les fautes pardonnées, fussent-elles nombreuses comme l’écume de la mer.</blockquote> <strong>Cent fois petites et vraies valent mieux que mille fois grandes et absentes.</strong>",
          "Un commerçant de cinquante ans, à Casablanca, que j’ai suivi en novembre, avait la première erreur : le chapelet au comptoir pendant que la caisse dansait. Nous avons déplacé le comptage — il l’a laissé au magasin et repris une assise de dix minutes avant l’ouverture. Son chiffre d’affaires n’a pas changé la première semaine ; son ton avec les clients, si. Ce que la méthode change : l’erreur nommée reçoit une parade précise — comptage déplacé, spectacle noté dans le carnet, alibi réintégré dans l’obligation qu’il prétendait remplacer.",
          "Une nuance honnête : ces erreurs ne sont pas des fautes graves à confesser, ce sont des défauts de réglage à corriger — tout cœur en a connu les trois, et elles reviennent avec les saisons chargées. On ne corrige pas les trois à la fois : on corrige la sienne, nommée. <em>Micro-instruction : écrivez laquelle des trois erreurs est la vôtre — une seule — avec le dernier moment précis où elle a joué cette semaine.</em> Le reste du soir vous donne l’outil qui la désarme : l’assise, puis les corridors de la journée, puis le plan."
        ),
      },
      {
        t: "00:52 — 01:12",
        title: "Pratique guidée — l’assise centrale (20 minutes)",
        objective: "À la fin de ce bloc, vous avez pratiqué l’assise de fana en direct et pouvez la refaire seul.",
        content: P(
          "Première séance guidée : vingt minutes pour installer l’assise. Assis, dos libre, pieds posés, mains sur les cuisses. Ne cherchez pas un état : cherchez une place — celle où le Nom peut se poser. Le guidage est lent ; les silences font partie de la séance, ne les comblez pas. <strong>On ne cherche pas un état : on prépare une place.</strong>",
          "Le déroulé : <strong>1.</strong> Caler le corps (3 min) — les yeux mi-clos ou posés devant vous ; deux respirations longues, l’expiration plus longue que l’inspiration ; vérifiez la nuque : elle porte souvent la journée entière. <br> <strong>2.</strong> Écouter sans suivre (5 min) — laissez les bruits de la pièce arriver ; chaque pensée qui passe est nommée d’un mot — « tâche », « souvenir », « inquiétude » — puis rendue au bord de la route. <br> <strong>3.</strong> Venir au Nom (8 min) — reprenez la formule que vous connaissez le mieux, lentement : une syllabe par expiration environ ; l’attention posée derrière le sternum ; quand le narrateur reprend, pas de reproche — revenir. <br> <strong>4.</strong> Relever (4 min) — silence ; notez : combien de retours, où l’attention s’est le mieux posée, ce qui a gêné.",
          "Le compte des retours n’est pas une note : <strong>c’est la preuve que le muscle existe.</strong> Celui qui revient cent fois s’entraîne mieux que celui qui croit être resté. Si la sécheresse domine — rien ne descend, tout sèche — notez-le tel quel : la sécheresse écrite fait partie de l’entraînement, et elle précède souvent le passage.",
          "Une règle de reprise : si vous interrompez la séance, notez-le « adaptée » à l’étape quatre — l’interrompu documenté compte, l’interrompu nié se transforme en culpabilité. <em>Micro-instruction : à la fin, recopiez sur votre feuille le nombre de retours et le moment où l’attention s’est le mieux posée.</em> C’est le point de départ de la deuxième séance."
        ),
      },
      {
        t: "01:12 — 01:22",
        title: "Pause — dix minutes de béance",
        objective: "À la fin de ce bloc, vous avez offert à la pratique un espace creusé, sans flux ni consultation.",
        content: "Dix minutes, et pas d’écran — cette pause est déjà de la pratique. Vous pouvez marcher dans la pièce, boire de l’eau, regarder par la fenêtre. Ce que vous ne faites pas : consulter, répondre, commenter. Baissez le son des appareils s’il y en a ; la pièce elle-même peut devenir un exercice — ses bruits, sa lumière, son air. La béance n’est pas un vide ennuyeux : c’est une salle tenue ouverte exprès, sans patient attendu.<br><br>La tradition appelle ce temps une béance : un espace creusé exprès, où rien n’est produit. La première séance a déplacé quelque chose de petit ; si vous le rongez tout de suite, il n’a pas le temps de se poser. <strong>Consigne :</strong> au retour, dire en une phrase ce qui est resté de la séance — un mot suffit. Si rien ne reste, dites-le tel quel : la sécheresse fait partie du chemin, et ce soir ne la nie pas, il la traverse.",
      },
      {
        t: "01:22 — 01:47",
        title: "Les corridors — le dhikr dans la journée",
        objective: "À la fin de ce bloc, vous avez choisi trois corridors précis où brancher le rappel, avec leurs déclencheurs.",
        content: P(
          "Le dhikr du cœur se perd dans la journée — et c’est dans la journée qu’il se regagne. La méthode des corridors : trois moments précis, déjà existants, où vous branchez le rappel. Pas de nouveaux créneaux : des créneaux détournés. Le Coran appelle à une invocation abondante : <blockquote>« Ô vous qui croyez, invoquez Allah d’une invocation abondante. » (33:41-42)</blockquote> La dispersion est l’ennemie du fil. <strong>L’abondance se construit sur des lieux fixes, jamais sur le hasard.</strong>",
          "Pourquoi les corridors marchent-ils ? Parce qu’une habitude ne se décide pas, elle se greffe : la mémoire d’exécution attache le nouveau geste à un signal déjà fiable — le réveil, le seuil, le creux. Les corridors qui marchent le mieux : au réveil, avant même d’avoir tourné vers le téléphone ; aux seuils — la porte du travail, la voiture, la cuisine — un passage de dhikr avant d’entrer ; et les creux — la file d’attente, le feu rouge, la bouilloire — que la journée contient déjà et que vous remplissez aujourd’hui de tension. La règle du retour : chaque fois que la ghafala — l’oubli — se remarque, un retour au Nom, sans auto-reproche. <strong>L’oubli remarqué est déjà du rappel.</strong>",
          "Une cadre de trente-deux ans que j’ai suivie en avril installait ses corridors sur trois portes réelles : la porte de la chambre le matin, la porte du bureau à midi, la porte de la cuisine le soir. Son relevé de la deuxième semaine : onze retours par jour en moyenne, contre trois au départ. Rien n’a été ajouté à son agenda — trois portes détournées. Ce que la méthode change : le rappel cesse de dépendre de l’inspiration du moment ; il vit sur des signaux qui existaient déjà, et les signaux, eux, ne prennent pas de congé.",
          "Une objection honnête : « je vais oublier mes corridors » — oui, les premiers jours ; c’est pour cela qu’ils s’écrivent, avec leur déclencheur précis, et que le relevé du dimanche les compte. La fatigue passe, les portes restent. <em>Micro-instruction : écrivez vos trois corridors du lendemain — un au lever, un aux seuils, un dans les creux — avec le déclencheur exact de chacun et la formule courte qui les parcoura.</em> Trois corridors tenus valent mieux que dix résolutions floues."
        ),
      },
      {
        t: "01:47 — 02:12",
        title: "Pratique guidée — la séance complète (25 minutes)",
        objective: "À la fin de ce bloc, vous avez traversé la séance complète que vous réutiliserez chaque jour du plan de 40 jours.",
        content: P(
          "Deuxième séance, plus longue : vingt-cinq minutes pour assembler la séance complète. Même posture, même place si possible ; le carnet à côté. Cette séance est le gabarit des 40 jours : c’est elle que vous répéterez, réduite à dix minutes dans les semaines chargées — jamais sautée. <strong>La séance complète est le gabarit : elle se réduit, elle ne se saute pas.</strong>",
          "Le déroulé : <strong>1.</strong> Caler (3 min) — respiration longue, nuque lâchée, intention en une phrase : « je viens laisser le Nom entrer ». <br> <strong>2.</strong> Assise (7 min) — écoute des bruits, nommage des pensées, retour au silence intérieur. <br> <strong>3.</strong> Dhikr lent (10 min) — la formule de votre choix, une syllabe par expiration, l’attention derrière le sternum ; au bout de quelques minutes, laissez la formule continuer en dedans, sans les lèvres — c’est le passage du dhikr de langue au dhikr du cœur ; ne le forcez pas, notez s’il arrive. <br> <strong>4.</strong> Munājāt (3 min) — trois lignes dites dans votre langue : ce que le dhikr a déplacé, ce que vous demandez. <br> <strong>5.</strong> Béance et relevé (2 min) — une minute sans rien ; puis noter : la formule retenue, le passage langue-cœur (arrivé ou non), une phrase.",
          "Ce passage sans les lèvres est le cœur du sujet : il ne se fabrique pas, il se prépare. Certaines soirées il viendra, d’autres non — les deux cas s’écrivent au carnet, parce que les deux cas entraînent.",
          "Une nuance honnête : la séance n’est pas un test de valeur spirituelle — c’est un entretien ; les soirs plats comptent autant que les soirs d’ouverture, et parfois davantage. <em>Micro-instruction : à la fin, notez la formule retenue pour le plan, l’heure de votre séance quotidienne et le lieu fixe où elle se tiendra.</em> Un rendez-vous sans adresse n’est pas un rendez-vous ; c’est une intention, et les intentions seules s’évaporent."
        ),
      },
      {
        t: "02:12 — 02:22",
        title: "Pause — revenir au corps avant la fin",
        objective: "À la fin de ce bloc, vous avez rendu son espace au corps et préparé la page du plan.",
        content: "Dix minutes pour revenir au corps avant de finir : marcher, boire, détendre les épaules et la mâchoire. La séance de vingt-cinq minutes a demandé une tenue intérieure ; le corps la rend mieux si on lui rend d’abord son espace. Le corps a ses propres relevés : relevez mentalement la tension restante dans la nuque et la mâchoire — elles racontent la séance aussi honnêtement que le carnet.<br><br>Profitez de la pause pour préparer la suite : le carnet ouvert, la page du plan devant vous. Ce qui reste à construire ce soir n’est plus de la compréhension mais de l’installation — quarante jours, quatre semaines, une montée graduée. <strong>Consigne :</strong> au retour, avoir en tête la formule choisie et la séance du soir fixée — heure et lieu. Un rendez-vous qui n’a pas d’heure n’est pas un rendez-vous ; c’est une intention, et les intentions seules s’évaporent.",
      },
      {
        t: "02:22 — 02:45",
        title: "Installer — le plan 40 jours du dhikr",
        objective: "À la fin de ce bloc, votre plan de 40 jours est écrit : quatre semaines graduées, jalons et règles anti-abandon.",
        content: P(
          "Quarante jours, quatre semaines, une logique : d’abord ancrer, ensuite approfondir, enfin laisser courir. <strong>Semaine 1 — ancrer :</strong> les trois corridors chaque jour, et la séance complète dix minutes, trois fois ; l’objectif n’est pas la durée. Les poteaux font tout le travail : même chaise, même heure, même formule — la mémoire d’exécution bâtit le reste. <strong>La constance du lieu et de l’heure vaut plus que la longueur de la séance.</strong>",
          "<strong>Semaine 2 — approfondir :</strong> la séance passe à quatre fois, dix minutes ; les corridors gagnent un quatrième point d’ancrage choisi dans les creux. <strong>Semaine 3 — étendre :</strong> le dhikr quitte la séance pour suivre le mouvement — en marchant, en cuisine, en transport ; la séance assise continue, mais le fil s’étend. La sunna donne à ce fil un poids que rien ne pèse : <blockquote>Selon le sens du hadith rapporté par al-Bukhārī et Muslim : « Deux paroles légères sur la langue, lourdes sur la balance, chères au Miséricordieux : subḥāna Llāhi wa-bi-ḥamdih, subḥāna Llāhi l-ʿaẓīm. »</blockquote> <strong>Légères sur la langue : c’est exactement la définition d’un corridor tenable.</strong> La légèreté du geste fait la lourdeur de la balance.",
          "<strong>Semaine 4 — jalonner :</strong> refaire le test d’ouverture — la fréquence de rappel de la journée — et comparer, sans s’inventer ni se refuser le progrès. Le jalon honnête : pouvoir décrire en trois phrases ce que la journée contient maintenant de rappel qu’elle ne contenait pas. Un retraité de soixante-trois ans que j’ai suivi en juin est passé de deux à quatorze retours quotidiens en quatre semaines ; sa phrase de jalon disait mieux que tout chiffre : « je ne rentre plus chez moi par la porte du doute ». Ce que la méthode change : <strong>le jalon se lit dans la journée réelle, pas dans la séance.</strong>",
          "Les règles anti-abandon : jamais de rattrapage — un jour manqué, on reprend le jour présent ; la case « adaptée » compte ; le relevé du dimanche fait le tour du tableau en cinq lignes. Si le comptage vous stresse, supprimez le compteur, gardez l’heure : le but est le fil, pas la statistique. <em>Micro-instruction : écrivez votre plan de 40 jours en quatre lignes — une par semaine, chacune avec son moment exact et son lieu.</em> Un plan qui tient sur une page se tient ; un plan qui déborde s’abandonne."
        ),
      },
      {
        t: "02:45 — 03:00",
        title: "Questions et clôture",
        objective: "À la fin de ce bloc, vos dernières questions pratiques sont traitées et la séance du soir est fixée.",
        content: "<strong>« À voix haute ou basse ? »</strong> — la voix haute réveille quand le corps s’endort ; la voix basse descend plus facilement vers le cœur ; alternez selon l’état réel, et ne faites pas de la règle un débat. <strong>« Je m’endors pendant la séance. »</strong> — dormez d’abord, pratiquez ensuite : la séance d’un corps reposé vaut mieux que la séance d’un corps à plat ; l’heure du soir se décale, elle ne se force pas.<br><br><strong>« Puis-je faire autre chose en même temps ? »</strong> — les corridors oui, la séance non : dix minutes de présence exclusive entraînent mieux qu’une heure diluée. <strong>« Quelle formule choisir ? »</strong> — celle que votre cœur connaît déjà ; la simplicité gagne, l’exotisme des mots n’a jamais tenu un cœur debout.<br><br>Clôture : votre plan de 40 jours est écrit, vos corridors sont choisis, votre séance a une heure. La formation indiquée prolonge ce travail sur 24 épisodes — le replay reste disponible trente jours. Reprenez le test de fréquence dans une semaine : c’est lui qui dira la vérité, pas l’enthousiasme du soir.",
      },
    ],
    bonus: [
      "PDF de la méthode en pas-à-pas (assise, séance complète, corridors)",
      "Audio guidé de la séance complète, 25 minutes",
      "Tableau de suivi 40 jours (PDF imprimable)",
      "Replay disponible 30 jours",
    ],
    upsellFormation: "formation-1-musulman",
    upsellNote: "La Formation 1 prolonge cette méthode sur 24 épisodes guidés, du mushaf au journal du soir.",
  },
  {
    slug: "mc-qiyam-batir-ses-nuits",
    title: "Qiyām al-Layl : bâtir ses nuits",
    tagline: "Du coucher avancé à la prosternation longue : une méthode en trois segments et un plan de 21 jours pour que la nuit devienne un rendez-vous.",
    pillar: "coeur",
    voie: "musulman",
    audience: "Adultes musulmans pratiquants",
    duration: 2,
    price: 39,
    method: "Protocole Q — Qiyām à trois segments",
    promise: "Deux heures pour passer de « bientôt » à « jeudi, 4h15 ». Vous repartez avec votre version minimale — celle que vous ne ratez jamais — et un plan de 21 jours qui bâtit sans se casser.",
    outcomes: [
      "expliquer pourquoi la nuit soigne le cœur fatigué du jour",
      "découper le qiyām en trois segments et écrire votre version minimale",
      "pratiquer un qiyām miniature de 15 minutes en autonomie",
      "nommer votre obstacle principal avec sa parade minimale",
      "tenir le plan de 21 jours avec son tableau de suivi",
    ],
    forWho: "Pour adultes musulmans pratiquants — jamais levés la nuit comme pour les réguliers du qiyām ; la méthode prend chacun où il est. Ce n’est pas pour vous si vous cherchez des récits extraordinaires sur les vertus de la nuit sans méthode praticable : ce soir, tout se teste et s’écrit.",
    segments: [
      {
        t: "00:00 — 00:12",
        title: "Ouverture — le surcroît qui change le jour",
        objective: "À la fin de ce bloc, vous avez posé un constat honnête de votre rapport aux nuits et compris le but du soir.",
        content: P(
          "Il existe une heure où personne ne vous demande rien : pas le métier, pas les enfants, pas les écrans qui appellent. Le qiyām al-layl est l’art d’utiliser cette heure — même raccourcie à quinze minutes — pour se tenir devant Allah quand le monde dort. Ce n’est pas une prière de plus : c’est la prière qui requalifie toutes les autres, parce qu’elle se fait sans témoin, donc sans spectateur. <strong>Ce qui se fait sans témoin ne se fait pas pour le témoin.</strong>",
          "<blockquote>« Et une partie de la nuit, tiens-toi debout : c’est un surcroît qui t’est demandé. » (17:79)</blockquote> Le verset dit le mot décisif : surcroît. Ce qui s’ajoute, ce qui n’est pas compté au titre de l’obligation. Tout ce que nous traitons ce soir est un supplément, jamais une dette ; et ce supplément change la dette elle-même, parce qu’il change celui qui s’en acquitte. La logique est celle du corps comme du cœur : la nuit prépare le jour — le visage de celui qui a veillé devant son Seigneur se reconnaît le lendemain, avant tout discours. <strong>Le surcroît de la nuit change le jour, pas seulement la nuit.</strong>",
          "Une mère de quatre enfants que j’ai accompagnée en janvier ne disposait d’aucune nuit entière ; son qiyām était une version de dix minutes, deux nuits par semaine, après le dernier réveil du petit. Six semaines plus tard, elle écrivait : « c’est la seule heure de la semaine où je ne suis demandée par personne ». Ce que la méthode change : le qiyām cesse d’attendre des conditions idéales — il prend la fenêtre qui existe, aussi étroite soit-elle, et la rend habitable.",
          "Une nuance honnête d’abord : ce soir ne promet pas des nuits d’exception — nous construisons une pratique régulière et petite, pas un récit héroïque ; les récits extraordinaires ne se construisent pas, ils se répètent en dehors de toute méthode. Et le constat d’ingénieur se fait sans honte : le plan se construit sur ce qui est, pas sur ce qui devrait être. <em>Micro-instruction : écrivez en une phrase votre rapport réel aux nuits — jamais, parfois, régulièrement, et pourquoi.</em> Pas d’étalage, pas de culpabilité : un relevé honnête. Le parcours du soir : comprendre pourquoi la nuit soigne, apprendre la méthode en trois segments, la pratiquer en direct, repartir avec 21 jours de construction."
        ),
      },
      {
        t: "00:12 — 00:30",
        title: "Pourquoi la nuit soigne",
        objective: "À la fin de ce bloc, vous pouvez expliquer le mécanisme du qiyām : la solitude dignifiée et la décharge nocturne.",
        content: P(
          "La nuit est le seul moment où vos rôles sont suspendus. Le jour, vous êtes un poste de travail, une adresse à rappeler, un parent mobilisé ; à trois heures, vous n’êtes plus qu’une créature face à son Créateur — personne pour applaudir, personne pour juger. C’est une solitude dignifiée, et les cœurs fatigués du jour la réclament sans le savoir. Le rang de cette prière n’est pas un détail de fiqh : il dit sa fonction. <blockquote>Selon le sens du hadith rapporté par Muslim : « La meilleure prière après celle qui est obligatoire est la prière de la nuit. »</blockquote> Le surcroît a un rang, et le rang a une raison : c’est l’heure où la présence est possible sans résistance du monde. <strong>La nuit est l’heure où la présence est possible sans résistance.</strong>",
          "Et l’heure a un rendez-vous : <blockquote>Selon le sens du hadith rapporté par al-Bukhārī et Muslim : « Notre Seigneur descend au ciel le plus bas dans le dernier tiers de la nuit et dit : qui M’invoque, que Je l’exauce ; qui Me demande, que Je donne ; qui demande Mon pardon, que Je pardonne. »</blockquote> Pourquoi si tard ? Parce que c’est l’heure où la demande est nue — sans public, sans élaboration, le cœur réduit à ce qu’il porte vraiment. Le verset décrit ensuite le mouvement de corps avant l’état d’âme : <blockquote>« Leurs côtés s’écartent des lits, ils invoquent leur Seigneur avec crainte et espoir. » (32:16)</blockquote> Le côté quitte le lit : la rumination du soir — écran, remâchage de la journée — est remplacée par un autre mouvement. <strong>Ce qui ronge à vingt-trois heures peut être déposé devant Celui qui l’entendit avant d’être nommé.</strong>",
          "Ce que cela fait à un corps réel : une infirmière de nuit que j’ai suivie en mai réservait son qiyām aux nuits off, avant l’aube. Sa note du mois : le sommeil diurne s’est approfondi, non raccourci — la décharge nocturne a vidé la rumination qui le portait. Le qiyām se termine par une décharge, pas par une performance.",
          "Une objection honnête : « je suis déjà en dette de sommeil » — alors la méthode commence par le coucher, pas par le réveil ; nous y viendrons dans le protocole. La nuit ne soigne que si elle ne brûle pas. <em>Micro-instruction : écrivez ce que vous faites aujourd’hui entre vingt-trois heures et une heure — honnêtement, en trois lignes.</em> Ce créneau est déjà occupé ; le qiyām ne demande pas du temps neuf, il propose un nouvel occupant."
        ),
      },
      {
        t: "00:30 — 00:48",
        title: "La méthode — le qiyām à trois segments",
        objective: "À la fin de ce bloc, vous connaissez les trois segments du protocole Q et avez écrit votre version minimale.",
        content: P(
          "Le protocole Q découpe la nuit en trois segments, parce que le qiyām qui échoue est presque toujours un qiyām improvisé. <strong>Segment 1 — la préparation :</strong> tout commence avant la nuit — dormir tôt un jour choisi, laisser l’eau et les ablutions prêtes, poser l’intention au coucher ; la nuit se gagne au coucher du soleil, pas à minuit. <strong>Segment 2 — debout :</strong> la récitation debout, courte et lente — deux ou trois versets que vous connaissez et qui vous touchent ; la longueur n’est pas la mesure, la présence l’est. <strong>Segment 3 — au sol :</strong> la prosternation finale, longue, avec la demande nommée — pas une liste générique : le nom précis de ce que vous portez. <strong>La nuit se gagne au coucher, se tient debout, se termine au sol.</strong>",
          "Pourquoi trois segments plutôt qu’une nuit libre ? Parce que la décision nocturne — au réveil, à moitié endormi — est la plus faible décision de votre journée ; la préparation la déplace au coucher, où votre volonté est entière. La récitation courte vient ensuite : le cœur retient trois versets habités, pas dix versets survolés. Et la prosternation longue clôt la séance par ce qu’elle doit être — une décharge, non une performance : c’est là que la demande nommée se dépose. Les trois segments ont une règle commune : commencer par la plus petite version praticable. Deux versets, une prosternation, cinq minutes au total : c’est un qiyām complet. <strong>Celui qui commence grand abandonne tôt ; celui qui commence petit construit un an.</strong>",
          "Un chargé de projet de trente-trois ans que j’ai suivi en février préparait son qiyām comme un examen : quarante minutes de récitation un soir, silence deux semaines. Nous avons verrouillé le plancher : mardi et jeudi, trois versets de la sourate qu’il apprenait, une prosternation d’une minute avec une seule demande — le nom du dossier qui tournait. Trois mois plus tard, le plancher tenait sans effort, et la hauteur montait seule les soirs de forces. Ce que la méthode change : la nuit devient un calendrier stable, pas une performance aléatoire.",
          "Une nuance honnête : les trois segments ne sont pas une contrainte de plus — ils sont le garde-fou qui empêche le qiyām de se transformer en épreuve de bravoure. <em>Micro-instruction : écrivez votre version minimale — le jour de semaine le plus praticable, l’heure, les deux ou trois versets connus, la demande nommée.</em> La méthode ne cherche pas votre capacité idéale : elle cherche le plancher que vous ne ratez jamais."
        ),
      },
      {
        t: "00:48 — 01:08",
        title: "Pratique guidée — un qiyām miniature (15 minutes)",
        objective: "À la fin de ce bloc, vous avez fait une qiyām miniature en direct — debout ou assis — et repéré son heure dans votre nuit.",
        content: P(
          "Nous faisons ensemble, maintenant, un qiyām miniature de quinze minutes — debout si votre corps suit, assis s’il ne suit pas ; les deux versions valent. C’est le gabarit que vous reproduirez dans votre nuit : même séquence, même sobriété. Aucun niveau requis ; le mushaf peut rester posé devant vous, et la demande nommée peut être la première phrase honnête qui monte. <strong>La version miniature est un qiyām complet, pas un entraînement réduit.</strong>",
          "Le déroulé : <strong>1.</strong> Préparation (2 min) — une intention dite en dedans : « je me lève pour Celui qui ne dort jamais » ; trois respirations lentes, les épaules relâchées. <br> <strong>2.</strong> Récitation debout (6 min) — trois versets que vous connaissez — par exemple 2:285-286 — récités lentement, en posant l’attention sur le sens d’un seul : celui qui parle de votre semaine. <br> <strong>3.</strong> Prosternation (5 min) — si vous êtes debout, sujud réel ; si vous êtes assis, inclinez la tête et posez les paumes jointes devant vous. Dans la prosternation, une seule demande, nommée : le sujet exact de cette saison de votre vie. <br> <strong>4.</strong> Relevé (2 min) — noter : les versets retenus, la demande nommée, l’heure à laquelle cette version pourrait vivre dans votre nuit.",
          "Le critère de réussite n’est pas l’émotion ressentie : c’est la séquence tenue de bout en bout. Les larmes viennent quand elles viennent ; la constance se note chaque fois. <strong>Ce soir on ancre le plancher ; la hauteur montera ensuite, jamais avant.</strong>",
          "Une règle de reprise : si vous interrompez la séance, notez-la « adaptée » à l’étape quatre — l’interrompu documenté compte, l’interrompu nié se transforme en dette. <em>Micro-instruction : recopiez sur votre feuille la date choisie pour votre première nuit réelle, l’heure et la version — debout ou assise.</em> Ce que vous venez de faire tient en cinq minutes réelles de nuit. C’est le plancher ; tout ce qui se rajoutera ensuite se posera dessus, jamais avant."
        ),
      },
      {
        t: "01:08 — 01:18",
        title: "Pause — dix minutes dans la demi-lumière",
        objective: "À la fin de ce bloc, votre corps a goûté l’ambiance nocturne et votre première nuit a une date.",
        content: "Dix minutes dans la demi-lumière : si vous le pouvez, baissez les lumières de la pièce ou éteignez le haut de la lampe. Le but n’est pas la mise en scène : c’est de laisser le corps goûter l’ambiance nocturne qu’il retrouvera dans quelques jours, pour que la première vraie nuit ne soit pas une découverte.<br><br>Pas d’écran pendant la pause — pas de « vérification rapide », qui coûte toujours plus que dix minutes. Vous pouvez marcher lentement, boire de l’eau, préparer la page du plan dans le carnet. Une idée traversera peut-être la pause — une charge, un souci : notez-la d’un mot et laissez-la de côté ; elle aura sa place dans la prosternation, pas ici. <strong>Consigne au retour :</strong> savoir nommer le jour de votre première nuit — pas « bientôt », un jour précis. La méthode n’avance jamais sur du vague.",
      },
      {
        t: "01:18 — 01:33",
        title: "Les obstacles réels — ce qu’Allah n’exige pas",
        objective: "À la fin de ce bloc, votre obstacle principal est nommé et sa parade minimale est écrite.",
        content: P(
          "Les obstacles sont réels, et il faut les nommer sans idéologie. Le corps qui ne suit pas : le Prophète ﷺ a dit à celui qui jeûnait chaque jour et priait chaque nuit, selon le sens du hadith rapporté par al-Bukhārī : « Ton corps a un droit sur toi » — le sommeil n’est pas une trahison, c’est un droit. Les enfants qui se réveillent, les horaires tournants, la fatigue accumulée : la tradition n’a jamais fait du qiyām un concours de privation. <strong>Le sommeil est un droit, pas une trahison.</strong>",
          "La règle d’honnêteté du protocole : commencer par la nuit la plus facile. La deuxième moitié du mois, la nuit du vendredi, la fin de la nuit avant l’aube — choisissez celle qui existe dans votre semaine, pas celle qui brille dans les récits. Et si une nuit est manquée, elle est manquée : pas de dette, pas de rattrapage à crédit. Le mécanisme est celui de toute habitude tenue : le réveil réussi s’appuie sur la préparation de la veille, et le réveil raté s’enfonce dans la honte — d’où la règle du jour présent, sans compte. <strong>La constance douce bat l’intensité qui s’écroule.</strong>",
          "Un père de famille de quarante ans, en horaires décalés, que j’ai suivi en mars, avait abandonné trois fois le qiyām « complet » du milieu de nuit. Le plancher retenu : la dernière heure avant l’aube, une nuit par semaine, version assise quand la colonne refusait. Huit semaines plus tard : deux nuits, dont une tenue presque toujours. Ce que la méthode change : l’obstacle nommé reçoit une parade minimale écrite — coucher avancé, version assise, réveil à la dernière heure — et cesse de servir d’excuse générale.",
          "Une nuance honnête : il existe des saisons où la nuit ne sera pas possible — nouveau-né, maladie, service de garde ; la méthode dort avec vous et reprend après. Ce n’est pas pour vous si vous cherchez le récit extraordinaire : ce soir, tout se teste et s’écrit. <em>Micro-instruction : écrivez votre obstacle principal en une ligne, puis la parade minimale en une ligne — coucher avancé, version assise, ou réveil à la dernière heure de nuit.</em> L’obstacle nommé est déjà à moitié géré ; l’obstacle nié ne se gère pas."
        ),
      },
      {
        t: "01:33 — 01:48",
        title: "Plan 21 jours — bâtir sans se casser",
        objective: "À la fin de ce bloc, votre plan de 21 jours est tracé : deux nuits, trois nuits, votre rythme — avec son tableau.",
        content: P(
          "Trois semaines pour bâtir une nuit qui ne se casse pas. <strong>Semaine 1 — deux nuits légères :</strong> votre version minimale, deux nuits de la semaine choisies ; coucher avancé ces soirs-là ; rien d’autre ne change. Le coucher fait partie du qiyām : la nuit se gagne à vingt-deux heures, elle se tient à quatre. <strong>Le coucher avancé est la moitié invisible du qiyām.</strong>",
          "<strong>Semaine 2 — trois nuits et le sujud long :</strong> la version minimale trois nuits, avec la prosternation prolongée d’une à deux minutes ; le tableau de suivi s’ouvre — jour, qiyām fait (oui/adapté/non), la demande nommée. La tradition a déjà tracé ce rythme de fin de nuit : <blockquote>« Ils dormaient peu de la nuit et, aux dernières heures, imploraient le pardon. » (51:17-18)</blockquote> Aux dernières heures : la fenêtre étroite suffit — le pardon demandé n’y perd rien de son poids. Une aidante de cinquante-quatre ans que j’ai suivie en octobre tenait ses deux nuits sur ce créneau : dix minutes avant l’aube, la demande nommée pour son fils ; elle n’a jamais veillé une nuit entière, et son tableau n’a jamais été vide. <strong>La fenêtre étroite suffit : le pardon n’y perd rien.</strong>",
          "<strong>Semaine 3 — votre rythme :</strong> la nuit à votre échelle — la récitation grandit d’un verset par semaine si vous le voulez, mais le plancher reste le plancher : deux nuits minimum, quel que soit le mois. Jalon final : relire le tableau et vérifier une seule chose — la nuit est-elle devenue un rendez-vous ? Si oui, la constance prendra le relais ; si non, le plancher était trop haut, et on l’abaisse sans honte. Le jalon honnête se lit dans la constance, pas dans les hauteurs atteintes.",
          "Les règles anti-abandon : jamais de rattrapage ; la case « adaptée » compte ; et le coucher avancé compte dans le tableau — le noter, sinon la nuit ne tiendra pas. Et le critère de suite : si le réveil reste impossible après trois semaines préparées, déplacez la séance à la veillée avant le sommeil pendant une saison, et reprenez la nuit ensuite — la méthode s’ajuste au corps réel, jamais l’inverse. <em>Micro-instruction : écrivez vos trois semaines en trois lignes — les nuits choisies, l’heure de coucher avancé, la demande nommée.</em> Un plan qui tient sur trois lignes se tient ; un plan héroïque s’abandonne au douzième jour."
        ),
      },
      {
        t: "01:48 — 02:00",
        title: "Questions et clôture",
        objective: "À la fin de ce bloc, vos questions pratiques sont traitées et votre première nuit est datée.",
        content: "<strong>« Faut-il dormir puis se lever, ou prier avant de dormir ? »</strong> — les deux existent dans la sunna ; ce protocole privilégie dormir puis se lever, parce que le corps reposé rend la présence possible — mais si votre vie ne le permet pas, une récitation avant le sommeil vaut mieux que rien. <strong>« Je ne connais pas de Coran par cœur. »</strong> — trois versets suffisent, appris lentement ; le mushaf posé devant vous est aussi une voie honorable.<br><br><strong>« Et si je rate une semaine entière ? »</strong> — on reprend au jour présent, jamais au compte manquant ; le tableau ne juge pas, il mesure. La nuit vous attend de toute façon : elle ne part pas en vacances, elle revient chaque jour.<br><br>Clôture : votre jour de première nuit est écrit, votre version minimale est définie. La formation indiquée prolonge ce travail sur 24 épisodes ; le replay reste disponible trente jours — la pratique guidée s’y regarde seule, autant de fois que votre nuit le demande.",
      },
    ],
    bonus: [
      "PDF du protocole Q en pas-à-pas (trois segments, versions debout et assise)",
      "Audio guidé du qiyām miniature, 15 minutes",
      "Tableau de suivi 21 jours (PDF imprimable)",
      "Replay disponible 30 jours",
    ],
    upsellFormation: "formation-1-musulman",
    upsellNote: "La Formation 1 prolonge ce travail sur 24 épisodes guidés, du mushaf au journal du soir.",
  },
  {
    slug: "mc-tawakkul-lacher-prise",
    title: "Tawakkul : l’art du lâcher-prise",
    tagline: "La main attache, le cœur confie : deux heures pour désarmer l’hypercontrôle et installer des remises graduées sur 21 jours.",
    pillar: "coeur",
    voie: "musulman",
    audience: "Adultes musulmans pratiquants",
    duration: 2,
    price: 39,
    method: "Protocole U — Tawakkul, recentralisation (65:2-3)",
    promise: "Deux heures pour déplacer le poids : comprendre d’où vient l’anxiété de contrôle, pratiquer la recentralisation en direct, installer des remises graduées sur 21 jours. La méthode reste sobre, écrite, et praticable dans les pires semaines.",
    outcomes: [
      "distinguer tawakkul, fatalisme et hypercontrôle, et nommer votre excès",
      "expliquer le mécanisme des versets 65:2-3 et 11:6",
      "pratiquer la recentralisation de 18 minutes en autonomie",
      "faire passer une décision réelle par la grille à trois cases",
      "tenir le plan de 21 jours de remises graduées",
    ],
    forWho: "Pour adultes musulmans pratiquants qui portent des dossiers qui ruminent — travail, famille, avenir. Ce n’est pas pour vous si vous attendez une garantie de résultat ou une pensée magique : le tawakkul fait agir la main, il ne supprime ni l’effort ni l’attente.",
    segments: [
      {
        t: "00:00 — 00:12",
        title: "Ouverture — attache ton chameau",
        objective: "À la fin de ce bloc, vous avez nommé le dossier sur lequel la séance entière va travailler.",
        content: P(
          "Le tawakkul est le mot le plus maltraité du vocabulaire spirituel : on en a fait une excuse pour ne rien faire, ou un slogan pour déguiser le stress. Le Prophète ﷺ a répondu aux deux excès en une phrase : <blockquote>« Attache ton chameau et place ta confiance en Allah » — selon le sens du hadith rapporté par at-Tirmidhī.</blockquote> Les deux moitiés de la phrase sont indissociables. La main attache — elle agit, vérifie, prépare ; le cœur confie — il ne rumine pas l’issue. Celui qui n’attache pas n’a pas de foi, il a de l’insouciance ; celui qui vérifie chaque heure si le nœud tient n’a pas de foi non plus, il a de l’anxiété déguisée en prudence. <strong>La main attache, le cœur confie : les deux moitiés sont indissociables.</strong>",
          "Pourquoi les deux moitiés ne peuvent pas se séparer ? Parce qu’elles répondent à deux fonctions différentes. Le moyen dépend de vous — préparation, compétence, ponctualité ; l’issue dépend d’Allah — résultat, reconnaissance, timing. Le désordre commence quand chaque moitié prend le travail de l’autre : la main qui prétend gérer l’issue devient l’hypercontrôle ; le cœur qui prétend gérer le moyen devient le fatalisme. La répartition n’est pas un sentiment, c’est une juridiction — écrite, datée, relu comme un contrat. <strong>La main gère le moyen ; le cœur gère l’issue.</strong>",
          "Un vendeur de vingt-neuf ans que j’ai suivi en décembre relisait ses devis cinq fois avant l’envoi, puis les re-relisait le soir — la main avait pris le poste du cœur. Sa séance a commencé par écrire la juridiction : l’envoi propre et daté dépend de lui ; la signature du client dépend d’Allah. Ce que la méthode change : la vérification cesse d’être un rituel d’angoisse et redevient un acte professionnel — une fois, propre, envoyé.",
          "Une nuance honnête d’abord : le tawakkul n’est pas un état qu’on décide au coucher, c’est un entraînement par écritures et remises répétées ; ce soir n’en est que la première séance. Et le cadre du travail : on ne parle pas du tawakkul en général — chaque bloc suivra votre dossier précis, du mécanisme à la grille de décision. <em>Micro-instruction : écrivez une situation actuelle où vous contrôlez trop — les listes refaites, les scénarios rejoués, les messages relus. Une seule situation, nommée.</em> C’est elle qui servira de banc d’essai pendant toute la séance."
        ),
      },
      {
        t: "00:12 — 00:32",
        title: "Le mécanisme — la provision vient d’une seule Main",
        objective: "À la fin de ce bloc, vous pouvez expliquer la chaîne du verset 65:2-3 et séparer ce qui dépend de vous de ce qui dépend d’Allah.",
        content: P(
          "Pourquoi l’âme s’épuise-t-elle à contrôler ? Parce qu’elle croit — dans la pratique réelle, pas dans la théorie — que tout dépend d’elle. La provision, l’issue, le résultat : le verset déplace le poids d’un coup. <blockquote>« Quiconque craint Allah, Il lui donne une issue, et Il pourvoit pour lui d’où il ne compte pas. » (65:2-3)</blockquote> Regardez l’ordre des causes dans le verset : la crainte d’Allah d’abord — la taqwā, le fait de ne pas franchir les limites — puis l’issue, puis la provision venue d’un endroit non prévu. La recentralisation, c’est exactement cela : remettre la provision dans la seule Main qui la tient, tout en laissant vos mains travailler. <strong>L’issue est promise ; la provision vient d’où l’on n’attend pas.</strong>",
          "Le verset ne dit pas « reste assis » ; il dit « pourvoit d’où il ne compte pas » — l’inattendu a besoin d’un cœur disponible pour l’accueillir, et l’hypercontrôle rend le cœur indisponible : occupé à surveiller les portes qu’il connaît, il ne voit pas celle qui s’ouvre ailleurs. Et le verset 11:6 ferme la boucle : <blockquote>« Il n’y a nulle créature sur terre dont la provision ne dépend d’Allah. » (11:6)</blockquote> Nulle créature : ni votre collègue, ni le marché, ni le calendrier n’ont la dernière main. <strong>Ce n’est pas un dogme à réciter, c’est une répartition à écrire.</strong> Et la physiologie le confirme : la rumination de contrôle maintient le système d’alerte en service jour et nuit.",
          "Une ingénieure de trente-six ans que j’ai suivie en avril cherchait un poste depuis huit mois ; elle avait verrouillé trois canaux de candidature et refusait tout le reste — « sinon je dilue mes efforts ». La grille l’a fait écrire la deuxième colonne : les canaux dépendaient d’elle, le poste dépendait d’Allah. Elle a ouvert le quatrième canal qu’un ancien collègue lui proposait depuis février ; c’est par lui que la signature est venue, en juillet, d’où elle ne comptait pas. Ce que la méthode change : la main fait son travail propre, et le cœur cesse de garder les portes.",
          "Une objection honnête : « si tout dépend d’Allah, pourquoi s’efforcer ? » — parce que le verset promet l’issue à la crainte d’Allah, pas à l’assise ; la provision s’attache à une main qui agit proprement. <em>Micro-instruction : sur votre dossier nommé à l’ouverture, séparez en deux colonnes — ce qui dépend de mes actes, ce qui dépend d’Allah. Ne remplissez pas la deuxième trop vite : c’est la colonne que l’hypercontrôle a toujours refusé d’admettre.</em>"
        ),
      },
      {
        t: "00:32 — 00:49",
        title: "Les deux excès — fatalisme et hypercontrôle",
        objective: "À la fin de ce bloc, vous avez nommé votre excès dominant avec un exemple concret de la semaine.",
        content: P(
          "Deux excès mènent au même épuisement. Le premier : le fatalisme — « tout est écrit, je ne fais rien » ; la main ne travaille plus, la prière devient une excuse pour l’inaction, et la vie s’immobilise en attendant l’issue. Le deuxième : l’hypercontrôle — chaque variable anticipée, chaque scénario joué trois fois, chaque issue imaginée pour la re-craindre. <strong>L’un tue l’action, l’autre tue le cœur : les deux tuent le sommeil.</strong>",
          "Le juste milieu tient dans la répartition : la main fait ce qui dépend d’elle — préparée, propre, à l’heure — et le cœur confie ce qui ne dépend pas d’elle. <strong>Ce n’est pas un partage d’humeur, c’est un partage de juridiction.</strong> Et l’état du cœur n’est pas le vôtre à fabriquer : il se construit par l’opinion que vous portez sur Celui qui tient l’issue. Le hadith qudsî l’écrit sans détour : <blockquote>Selon le sens du hadith rapporté par al-Bukhārī : « Je suis auprès de l’opinion qu’a de Moi Mon serviteur, et Je suis avec lui quand Il se souvient de Moi. »</blockquote> L’hypercontrôle porte une opinion méfiante et la vit ; le tawakkul porte une opinion fidèle et la vit — les deux sont des entraînements, jamais des traits de naissance.",
          "L’artisan qui a aiguisé son outil et s’endort sans rejouer l’affaire de demain fait plus de tawakkul que le veilleur qui rumine jusqu’à l’aube — mais attention : le fataliste dort aussi. Ce qui distingue les deux sommeils, c’est la main propre. Un chef d’entreprise de cinquante-deux ans que j’ai suivi en septembre faisait l’un et l’autre en alternance : tout lâcher en hiver, tout serrer au printemps. La grille des deux colonnes lui a donné son pareil : les décisions d’action restent à la main, les résultats d’affaires passent au cœur — écrit, daté, relu chaque dimanche. Ce que la méthode change : l’alternance cesse d’être un climat ; elle devient une juridiction.",
          "Une nuance honnête : reconnaître son excès n’est pas une confession publique — c’est un réglage privé ; chacun a le sien, et il change selon les dossiers. On ne combat pas les deux à la fois. <em>Micro-instruction : écrivez votre excès dominant — fatalisme ou hypercontrôle — avec un exemple concret des sept derniers jours, précis et daté.</em> Le protocole U travaille sur ce nom précis ; l’excès non nommé se réinstalle par défaut."
        ),
      },
      {
        t: "00:49 — 01:09",
        title: "Pratique guidée — la recentralisation (18 minutes)",
        objective: "À la fin de ce bloc, vous avez pratiqué la recentralisation du protocole U sur votre dossier et pouvez la refaire seul.",
        content: P(
          "Nous pratiquons maintenant la recentralisation du protocole U — dix-huit minutes, assis, dos libre, téléphone en mode avion. La pratique se fait sur le dossier nommé à l’ouverture ; gardez le carnet à portée. <strong>On n’exécute pas une émotion : on exécute une séquence.</strong>",
          "Le déroulé : <strong>1.</strong> Caler le corps (3 min) — respiration guidée : quatre temps d’inspiration, six d’expiration, dix cycles ; les épaules tombent à chaque expiration : l’expiration longue est le frein naturel du système d’alerte. <br> <strong>2.</strong> Nommer la charge (3 min) — dites en dedans le sujet, en une phrase, sans détail : « je porte le résultat de… ». <br> <strong>3.</strong> Poser (6 min) — à chaque expiration, imaginez une partie du dossier quittant vos épaules et étant déposée ; l’image n’est pas de la magie : elle apprend au corps ce que le verset apprend au cœur. Puis récitez lentement, trois fois, le verset 65:2-3. <br> <strong>4.</strong> Demander et noter (6 min) — une demande nommée : l’issue exacte que vous cherchez, pas une formule générique ; puis dans le carnet, la ligne du jour — le dossier, l’acte de la main prévu cette semaine, la remise faite.",
          "Si la charge remonte pendant la séance — elle remontera — c’est le signe normal : nommez-la, rendez-la, reprenez la respiration. On ne chasse pas la rumination, on la rééduque par la répétition. Le critère de la séance n’est pas le vide intérieur : c’est la remise écrite et l’acte de la main daté — un dossier sans acte de main <strong>n’a pas été recentralisé : il a été évité.</strong>",
          "Une règle de reprise : si vous interrompez la séance, notez-la « adaptée » — l’interrompu documenté compte, l’interrompu nié se transforme en dette. <em>Micro-instruction : recopiez sur votre feuille la ligne du jour — dossier, acte de la main daté, remise faite.</em>"
        ),
      },
      {
        t: "01:09 — 01:19",
        title: "Pause — dix minutes sans résoudre",
        objective: "À la fin de ce bloc, vous avez résisté au réflexe de trancher et laissé la remise se poser.",
        content: "Dix minutes, sans écran, et sans résoudre. Le réflexe sera fort : « puisque j’ai posé le dossier, profitons-en pour trancher ». Non. La pause n’est pas un bureau ; c’est un couloir. Vous marchez, vous buvez, vous regardez dehors.<br><br>Ce que la recentralisation a déplacé a besoin de silence pour se poser — comme un vase qu’on ne remue pas. Le temps de pause est aussi une démonstration : le monde n’a pas brûlé pendant dix minutes sans vous — c’est une donnée à garder pour la nuit qui rumine. <strong>Consigne au retour :</strong> connaître l’acte de la main que vous avez choisi — une action, cette semaine, qui dépend de vous et que vous ferez proprement. Si le cœur veut encore contrôler, notez-le sans vous gronder : la séance d’aujourd’hui n’est pas le dernier mot, c’est le premier entraînement.",
      },
      {
        t: "01:19 — 01:34",
        title: "Agir puis remettre — la grille de décision",
        objective: "À la fin de ce bloc, votre dossier a passé la grille à trois cases et vous connaissez le rôle de l’istikhāra.",
        content: P(
          "Le tawakkul se vérifie dans les décisions — là où l’hypercontrôle brasse des semaines. La grille du protocole U a trois cases : ce qui dépend de moi — je l’agis, propre et daté ; ce qui ne dépend pas de moi — je le remets, nommé ; ce qui dépend d’Allah — je le demande. Trois cases, pas deux : beaucoup oublient la troisième, et la remise se transforme en indifférence. <strong>Agir, remettre, demander : trois cases, pas deux.</strong>",
          "L’istikhāra est la thérapie de la décision : la prière de consultation qui associe la demande d’orientation à un choix déjà préparé. La sunna la place au centre des affaires, pas en marge : <blockquote>Selon le sens du hadith rapporté par al-Bukhārī : le Prophète ﷺ enseignait l’istikhāra à ses Compagnons pour toutes leurs affaires, comme il leur enseignait une sourate du Coran.</blockquote> Elle ne remplace pas l’information ni le conseil : elle les couronne. On décide après avoir pesé, consulté, prié — puis on remet l’issue sans la re-posséder. Le changement de travail, l’engagement familial, le déménagement : la même grille, la même humilité de la troisième case. <strong>L’istikhāra couronne l’information, elle ne la remplace pas.</strong>",
          "Une fonctionnaire de quarante-quatre ans que j’ai suivie en juin brassait une mutation depuis un an : quarante documents, trois avis, zéro décision. La grille lui a écrit les trois cases en une soirée — l’avis du supérieur dépendait d’elle : une demande propre et datée ; l’accord final dépendait d’Allah : une demande nommée ; la remise se faisait chaque soir. L’istikhāra a couronné la demande un vendredi ; la réponse est arrivée en trois semaines. Ce que la méthode change : le brassage cesse d’être un statut — il devient un processus daté.",
          "Une nuance honnête : l’istikhāra ne promet pas un signe spectaculaire ; elle promet une orientation dans la clarté qui suit la décision préparée — et parfois, le signe est une porte qui se referme, ce qui est aussi une réponse. Ne demandez pas à la prière de faire le travail de l’analyse. <em>Micro-instruction : reprenez votre dossier et faites-le passer par la grille, à l’écrit — les trois cases remplies, chacune datée.</em> Si la troisième est vide, c’est le symptôme : l’issue a été reprise par la main. La semaine 3 du plan la refera."
        ),
      },
      {
        t: "01:34 — 01:49",
        title: "Plan 21 jours — des remises graduées",
        objective: "À la fin de ce bloc, votre plan de 21 jours est écrit : une remise par jour, la remise au mauvais moment, la grande remise.",
        content: P(
          "Trois semaines pour que la remise devienne un réflexe, par gradation — jamais en bloc. <strong>Semaine 1 — une remise par jour :</strong> chaque soir, nommer à l’écrit un sujet remis ce jour-là — petit de préférence, comme un muscle s’entraîne sur des charges légères. <strong>La remise s’entraîne sur les petits dossiers avant les grands.</strong>",
          "<strong>Semaine 2 — la remise au mauvais moment :</strong> appliquer la recentralisation au moment où la rumination frappe — le réveil de trois heures, le couloir avant l’entretien ; deux minutes : nommer, poser, réciter. <strong>Le mauvais moment est l’entraînement réel : les séances au calme préparent, les remises nocturnes prouvent.</strong> <strong>Semaine 3 — la grande remise :</strong> votre dossier de fond, celui nommé à l’ouverture, passe par la grille complète — agir, remettre, demander — puis la recentralisation quotidienne sur lui pendant sept jours. Un agent immobilier de trente-sept ans que j’ai suivi en mai a tenu cette semaine sur un dossier de vente gelé depuis six mois : l’acte de la main était une seule relance propre, la remise chaque soir — et la signature est venue d’où il ne comptait pas, par un canal qu’il avait abandonné.",
          "Jalon final : relire le tableau et vérifier le sommeil et la mâchoire — les deux secrétaires les plus honnêtes du tawakkul. La remise qui ne descend pas dans le corps est encore une parole ; le sommeil qui revient et la mâchoire qui lâche sont les témoins que le cœur a suivi. Ce que la méthode change : <strong>le tawakkul devient une courbe lisible, semaine après semaine.</strong>",
          "Les règles anti-abandon : un jour manqué n’est pas rattrapé ; la case « adaptée » compte ; le tableau tient sur cinq colonnes — date, sujet remis, acte de la main, séance faite, une ligne. Le suivi simple se tient ; le suivi parfait s’abandonne. Et le critère de suite : si le réveil de trois heures persiste au-delà des trois semaines, ajoutez un accompagnement professionnel — la rumination chronique se traite, et le demander fait partie du protocole. <em>Micro-instruction : écrivez vos trois semaines en trois lignes — l’heure de la remise du soir, le moment de la remise nocturne, la date de la grande remise.</em> Un plan qui tient sur trois lignes se tient."
        ),
      },
      {
        t: "01:49 — 02:00",
        title: "Questions et clôture",
        objective: "À la fin de ce bloc, vos questions d’application sont traitées et votre acte de main est daté.",
        content: "<strong>« Tawakkul et assurance — compatible ? »</strong> — tout à fait : se prémunir selon les règles est une main qui attache ; le cœur, lui, ne se repose pas sur le papier mais sur Celui qui a autorisé la précaution. <strong>« Comment savoir si je remets vraiment ? »</strong> — test de la nuit : si le sujet rouvre à trois heures, la remise était verbale ; recommencez, plus souvent, plus petit.<br><br><strong>« Et si l’issue tarde ? »</strong> — le verset promet une issue à la crainte d’Allah, pas un délai à notre montre ; la provision « d’où il ne compte pas » vient souvent après la date prévue — c’est même sa signature. La main continue d’agir proprement : l’attente du tawakkul est active, jamais vide.<br><br>Clôture : votre dossier est réparti en trois cases, votre acte de main est daté, votre plan de 21 jours est tracé. La formation indiquée prolonge ce travail sur 24 épisodes ; le replay reste disponible trente jours. Puisse votre nuit de ce soir être la première nuit de remise — attachée, confiée, et bien dormie.",
      },
    ],
    bonus: [
      "PDF du protocole U en pas-à-pas (grille à trois cases incluse)",
      "Audio guidé de la recentralisation, 18 minutes",
      "Tableau de suivi 21 jours (PDF imprimable)",
      "Replay disponible 30 jours",
    ],
    upsellFormation: "formation-1-musulman",
    upsellNote: "La Formation 1 prolonge ce travail sur 24 épisodes guidés, du mushaf au journal du soir.",
  },
  {
    slug: "mc-habitudes-baraka-40-jours",
    title: "Habitudes baraka : le système des 40 jours",
    tagline: "Tawba, istighfār, shukr : deux ateliers d’écriture et un tableau de 40 jours pour installer trois habitudes qui tiennent quand la motivation lâche.",
    pillar: "coeur",
    voie: "musulman",
    audience: "Adultes musulmans pratiquants",
    duration: 3,
    price: 59,
    method: "Protocoles R + S + T — Tawba, Istighfār, Shukr",
    promise: "Trois heures, deux ateliers d’écriture, un tableau de 40 jours déjà commencé. Vous ne repartez pas avec une motivation : vous repartez avec un système qui tient quand la motivation lâche.",
    outcomes: [
      "expliquer le triptyque tawba-istighfār-shukr et son ordre",
      "écrire votre feuille de départ : à quitter, à entretenir, à remercier",
      "installer trois creux d’istighfār dans votre journée réelle",
      "construire la séance du shukr de 25 minutes et la réduire à dix",
      "tenir le plan de 40 jours avec ses règles anti-abandon",
    ],
    forWho: "Pour adultes musulmans pratiquants, de la première tentative à la dixième relance. Ce n’est pas pour vous si vous cherchez une liste de recettes à consommer sans feuille ni suivi : le système demande d’écrire, de dater, et de reprendre le jour présent quand un jour lâche.",
    segments: [
      {
        t: "00:00 — 00:12",
        title: "Ouverture — pourquoi quarante jours",
        objective: "À la fin de ce bloc, vous avez rappelé la raison honnête de votre dernière habitude abandonnée — le plan sera construit contre elle.",
        content: P(
          "Pourquoi quarante jours, et pas « dès demain » ? Parce que la tradition connaît le temps de la transformation : les quarante nuits passées par Moïse sur la montagne (2:51), et la sagesse des maîtres du dhikr qui demandaient à leurs disciples quarante jours d’exercice avant de juger un changement. Une habitude spirituelle ne s’installe ni par motivation ni par coup de cœur : elle s’installe par système. La motivation est le carburant de la première semaine ; le système est celui des trente-neuf autres. <strong>La motivation lance la première semaine ; le système porte les trente-neuf autres.</strong>",
          "Ce soir n’installe pas une motivation : il installe un système. Le triptyque des protocoles — tawba, istighfār, shukr — est le moteur ; le tableau de 40 jours est le châssis ; la séance du soir est le carburant. Le mécanisme est celui de toute habitude tenue : la boucle tourne sans vous, portée par ses trois pièces. La psychologie de l’habitude l’a redécouvert, la tradition l’a toujours pratiqué : le croyant qui tient quarante jours ne compte pas sur son humeur, il compte sur ses poteaux. <strong>Une boucle tenue : déclencheur fixe, geste court, mesure honnête.</strong>",
          "Un exemple d’emblée : un jeune diplômé de vingt-six ans que j’ai suivi en septembre avait entamé et abandonné quatre « programmes spirituels » en dix-huit mois — chacun ambitieux, chacun mort avant le quinzième jour. La raison honnête, une fois écrite : « trop grand, trop seul, trop vite jugé ». Ce soir, le système est construit contre cette phrase, point par point : petit par conception, adossé à la séance du soir, mesuré par un tableau qui ne juge pas. Ce que la méthode change : le retour aux habitudes cesse d’être un moral variable — il devient une architecture.",
          "Une nuance honnête d’abord : quarante jours ne promettent pas le miracle au quarantième — ils promettent un corps et un cœur qui ne dépendent plus de la motivation ; la baraka vient ensuite sur ce qui est entretenu. Et le cadre des trois heures : deux ateliers d’écriture, un tableau commencé — rien de théorique. <em>Micro-instruction : rappelez la dernière habitude spirituelle abandonnée et notez la raison honnête — trop grande, trop floue, trop seule, ou trop vite jugée.</em> Cette raison est précieuse : le plan de ce soir est construit contre elle, point par point."
        ),
      },
      {
        t: "00:12 — 00:32",
        title: "Le triptyque — tawba, istighfār, shukr",
        objective: "À la fin de ce bloc, vous avez choisi votre lettre de départ — T, I ou S — et compris pourquoi l’ordre compte.",
        content: P(
          "Trois gestes, un ordre. La tawba : repartir — elle s’occupe du passé, en une décision nommée, pas en un sermon intérieur. L’istighfār : entretenir — il s’occupe du quotidien, il essuie la poussière accumulée entre deux grandes journées. Le shukr : installer — il s’occupe de l’avenir, il rend visible ce qui est déjà reçu pour que le don ne s’arrête pas. Le Coran place ces trois gestes dans une seule phrase d’amour : <blockquote>« Allah aime ceux qui se repentent et Il aime ceux qui se purifient. » (2:222)</blockquote> Aime : les trois gestes ne sont pas des formalités de rattrapage — ce sont les postures que le Seigneur aime à voir revenir. <strong>Tawba pour le passé, istighfār pour le quotidien, shukr pour l’avenir.</strong>",
          "L’ordre compte : tawba d’abord, parce qu’on ne répare pas une maison en marchant sur ses décombres. Le Coran donne à ce premier pas sa porte : <blockquote>« Ô Mes serviteurs qui avez commis des excès contre vous-mêmes, ne désespérez pas de la grâce d’Allah : Il pardonne tous les péchés. » (39:53)</blockquote> Istighfār ensuite, parce que l’entretien quotidien protège mieux que les grandes reprises périodiques. Shukr enfin, parce que la gratitude n’est pas une récompense méritée : c’est la posture qui maintient la porte ouverte. Beaucoup commencent par le shukr avec un cœur chargé de ce qui n’a jamais été remis — et la gratitude sonne creux. <strong>On ne remercie pas bien sur un terrain non déblayé.</strong>",
          "Une professeure de quarante-cinq ans que j’ai suivie en novembre portait un regret professionnel depuis quatre ans ; elle avait essayé « la gratitude quotidienne » trois fois, et chaque liste s’arrêtait au cinquième jour — creuse. Nous avons commencé par la lettre T : la décision datée, écrite, avec ce qu’elle faisait à la place. Deux semaines plus tard, sa liste de grâces tenait sans effort : le terrain était déblayé. Ce que la méthode change : l’ordre du triptyque est un diagnostic — chacun ne commence pas au même endroit, et c’est voulu.",
          "Une nuance honnête : la lettre choisie aujourd’hui n’est pas définitive — le cycle de quarante jours la confirme ou la corrige ; ce qui est interdit, c’est de tout commencer en même temps. <em>Micro-instruction : écrivez où vous en êtes dans le triptyque — une lettre : T, I ou S — avec la raison honnête en une ligne.</em> La lettre choisie décidera de la première semaine de votre plan : chacun ne commence pas au même endroit, et c’est voulu."
        ),
      },
      {
        t: "00:32 — 00:52",
        title: "La baraka — ce qui est entretenu croît",
        objective: "À la fin de ce bloc, vous pouvez expliquer la baraka comme un entretien, et non comme un salaire.",
        content: P(
          "Le mot baraka est galvaudé ; son mécanisme est précis. Deux versets le décrivent : <blockquote>« Demandez pardon à votre Seigneur : Il est Très Forgivateur. Il enverra sur vous une pluie abondante, et Il augmentera vos richesses et vos enfants. » (11:52)</blockquote> <blockquote>« Si vous êtes reconnaissants, Je vous donnerai davantage. » (14:7)</blockquote> Le lien n’est pas un salaire — on ne paie pas Allah ; c’est un entretien : ce qui est entretenu croît, ce qui est laissé s’éteint. Une relation entretenue par le pardon garde sa porte ouverte ; un regard tenu par la gratitude voit ce qui arrive déjà. <strong>Ce qui est entretenu croît ; ce qui est laissé s’éteint.</strong>",
          "Le mécanisme est visible à l’échelle humaine : le pardon retiré produit un nœud desserré, la gratitude tenue produit un regard qui remarque — et celui qui remarque agit sur ce qu’il voit. Celui qui dit « rien ne marche pour moi » et qui ne remercie rien, ne remarque rien — son affaire ne s’éteint pas par punition, elle s’éteint par manque d’entretien. La baraka n’est pas un bonus magique ajouté de l’extérieur : <strong>c’est le surplus de vie qui circule dans ce qui est tenu propre</strong> — les biens, les heures, les liens.",
          "L’exemple concret : la journée qui se débloque après un istighfār sincère n’est pas un miracle spectaculaire — c’est le nœud qui lâche, le mot qui sort mieux, le créneau qui se libère. Une couturière indépendante de trente-neuf ans que j’ai suivie en janvier notait chaque soir le chiffre du jour et trois lignes d’istighfār ; au bout de trois semaines, elle ne pouvait pas prouver une cause — mais son carnet montrait les commandes revenues et les litiges tombés dans la même période. Ce que la méthode change : la baraka se remarque a posteriori, dans le tableau, pas dans le ciel — et le tableau la rend visible au lieu de la perdre dans le ressenti.",
          "Une nuance honnête : ne transformez pas les versets en contrats — la pluie et le surplus viennent au moment, à la mesure et par la voie que Allah choisit ; l’entretien est de votre côté, le surplus du Sien. <em>Micro-instruction : rappelez un bien déjà reçu cette semaine — petit, précis, daté : il servira dans l’atelier du shukr.</em> Le bien non remarqué est le premier à s’éteindre ; c’est lui que le système apprend à tenir vivant."
        ),
      },
      {
        t: "00:52 — 01:12",
        title: "Atelier — votre feuille de départ (20 minutes)",
        objective: "À la fin de ce bloc, votre feuille de départ est écrite : trois colonnes, une tawba datée, un bien détaillé.",
        content: P(
          "Premier atelier, vingt minutes d’écriture — le stylo travaille, la bouche se tait. C’est la feuille qui décidera du plan : prenez votre temps, et n’écrivez rien que vous n’êtes pas prêt à assumer. L’écriture fait la moitié du travail : ce qui tourne en tête tourne sans fin ; ce qui passe par la main prend une forme, une date, une taille. <strong>Ce qui tourne en tête tourne sans fin ; ce qui passe par la main prend une taille.</strong>",
          "Le déroulé : <strong>1.</strong> Inventaire (8 min) — trois colonnes : à quitter (ce qui pèse sur la conscience et se sait), à entretenir (ce qui tient déjà et doit tenir davantage), à remercier (les biens déjà reçus, petits et précis). Trois lignes par colonne, pas plus : la feuille doit rester lisible dans 40 jours. <br> <strong>2.</strong> La tawba nommée (7 min) — dans la colonne « à quitter », choisir une seule chose ; l’écrire comme une décision datée : « je quitte X à partir d’aujourd’hui, et je fais Y à la place » — la tawba qui réussit remplace, elle ne supprime pas dans le vide. <br> <strong>3.</strong> Le point de départ du shukr (5 min) — reprendre le bien rappelé à l’ouverture et le détailler en trois phrases : quoi, à qui vous n’avez jamais pensé en le recevant, ce qu’il change concrètement.",
          "Si la tawba nommée vous fait hésiter — trop grande à écrire, ou trop honteuse — écrivez seulement sa lettre ou son prénom intérieur : la feuille est un dossier privé, elle ne sera lue par personne. Le cœur peut se mettre au travail sur un symbole ; il finira par nommer. <strong>La tawba qui réussit remplace, elle ne supprime pas dans le vide.</strong>",
          "Une nuance honnête : la feuille n’est pas un contrat avec vous-même — c’est un relevé ; elle se relit, se corrige, se reprend. <em>Micro-instruction : datez la feuille en haut à droite et signez-la.</em>"
        ),
      },
      {
        t: "01:12 — 01:22",
        title: "Pause — dix minutes au calme",
        objective: "À la fin de ce bloc, les tiroirs ouverts par l’atelier ont respiré et votre lettre du triptyque est claire.",
        content: "Dix minutes au calme — pas d’écran, pas de consultation. L’atelier a ouvert des tiroirs que l’on garde normalement fermés ; la pause leur laisse le temps de respirer avant qu’on ne les ferme proprement.<br><br>Étirez les doigts de la main qui a écrit : vingt minutes de stylo travaillent plus qu’on ne croit. Si une émotion monte — la tawba écrite la fait souvent monter — respirez trois fois lentement et ne la jugez pas : elle a le droit d’être là, et elle sera travaillée dans le plan.<br><br>Vous pouvez marcher, boire, regarder par la fenêtre. Si un souvenir remonte pendant la pause — la pause le remonte souvent — notez-le d’un mot sur la feuille, dans la colonne qui lui correspond, et ne le travaillez pas maintenant. <strong>Consigne au retour :</strong> savoir dire votre lettre du triptyque — T, I ou S — et la chose unique que la feuille porte. Une feuille qui porte tout ne porte rien ; nous avons choisi une seule chose, et c’est elle qui avance.",
      },
      {
        t: "01:22 — 01:45",
        title: "Istighfār au quotidien — les creux de la journée",
        objective: "À la fin de ce bloc, vos trois creux d’istighfār sont nommés avec leur déclencheur précis.",
        content: P(
          "L’istighfār qui tient n’est pas une séance : c’est un habitant des creux. Le feu rouge, la file du magasin, la bouilloire qui monte, l’ascenseur : la journée est pleine de creux que nous remplissons aujourd’hui de tension et de téléphone. Le protocole S y installe une formule courte, et le creux devient un atelier. La densité est la voie de la sunna : <blockquote>Selon le sens des hadiths rapportés par al-Bukhārī et Muslim : le Prophète ﷺ demandait pardon à Allah plus de soixante-dix fois par jour — cent fois selon une autre version.</blockquote> Cent fois, ce n’est pas une longue prière : c’est une densité répartie. <strong>L’istighfār qui tient habite les creux de la journée.</strong>",
          "Pourquoi les creux portent-ils mieux qu’une séance ? Parce qu’ils existent déjà : aucun créneau à trouver, aucun agenda à défendre. Le signal est fiable — la bouilloire montera, le feu passera au rouge — et le geste court tient dans un souffle. La formule simple — « astaghfiru Llāh » — sert de touche quotidienne ; la formule complète dite le matin, celle qui commence par « subhānaka Llāhumma wa bi-ḥamdika », est rapportée comme le maître des demandes de pardon selon le sens du hadith rapporté par al-Bukhārī : elle vaut le droit d’être sue par cœur. <strong>Dix souffles par creux valent mieux qu’une séance reportée.</strong>",
          "Un chauffeur-livreur de trente-huit ans que j’ai suivi en août avait des journées coupées de créneaux impossibles ; son istighfār s’installa sur trois creux réels : le portail du premier dépôt, le feu du pont, la descente du dernier colis. Son relevé de fin de mois : soixante-quinze demandes de pardon par jour, sans une minute prise sur personne. Ce que la méthode change : la densité spirituelle cesse de dépendre du temps libre — il n’y en a jamais assez ; elle s’adosse aux creux, qui sont infinis.",
          "Une objection honnête : « je vais réciter en automatique » — peut-être les premiers jours ; alors changez la formule du creux une semaine sur deux, et ajoutez une intention au premier creux du matin. L’automatisme du geste n’est pas un vide s’il est traversé par des retours. <em>Micro-instruction : choisissez trois creux de votre journée réelle — les nommer avec leur déclencheur précis : au feu rouge du pont, pendant la bouilloire, dans l’escalier du bureau — et les écrire.</em> Chaque creux nommé devient un point de nettoyage ; dix souffles par creux, et la journée aura porté trente demandes de pardon sans un seul créneau pris."
        ),
      },
      {
        t: "01:45 — 02:10",
        title: "Atelier — la séance du shukr (25 minutes)",
        objective: "À la fin de ce bloc, vous avez traversé la séance du shukr complète et rempli la première case de votre tableau.",
        content: P(
          "Deuxième atelier : nous construisons ensemble la séance du soir — vingt-cinq minutes qui se réduiront à dix dans votre quotidien. Assis, la feuille du soir devant vous, la lumière douce. La séance du shukr est le carburant du système : c’est elle qui montre chaque soir que quelque chose arrive déjà — le contrepoint exact du déficit que la rumination filme. <strong>La séance du shukr montre ce qui arrive déjà : c’est le contrepoint du déficit.</strong>",
          "Le déroulé : <strong>1.</strong> Caler (3 min) — trois respirations longues ; relire la feuille de départ, seulement la colonne « à remercier ». <br> <strong>2.</strong> Trois grâces nommées (10 min) — trois biens du jour, pas des catégories : « la santé » est une catégorie ; « j’ai marché jusqu’au bus sans douleur » est une grâce. Pour chacune : la nommer, la détailler en une phrase, dire « al-ḥamdu li-Llāh » avec le cœur posé dessus — trois souffles. <br> <strong>3.</strong> Le verset en face (7 min) — réciter lentement le verset 14:7 et poser la question honnête : qu’est-ce que ce bien, remis aujourd’hui, me demande de faire — et écrire une ligne. <br> <strong>4.</strong> Remplir le tableau (5 min) — la case du jour : trois grâces notées d’un mot chacune, case tenue/adaptée/manquée.",
          "La différence entre un shukr qui transforme et une liste de gratitude de magazine tient dans le détail : <strong>la grâce nommée précisément touche ; la catégorie endorme.</strong> Si le jour a été noir, cherchez la plus petite grâce : les soirs noirs sont précisément ceux où la séance compte le plus.",
          "Une nuance honnête : le shukr n’annule pas la difficulté — il l’empêche de se présenter comme la seule chose qui existe ; les deux peuvent être vraies dans la même soirée, et l’écrire est honnête. <em>Micro-instruction : à la fin de l’atelier, remplissez la première case du tableau de 40 jours et notez l’heure exacte de votre séance du soir pour demain.</em> C’est elle qui démarre le plan."
        ),
      },
      {
        t: "02:10 — 02:20",
        title: "Pause — ranger la feuille, respirer",
        objective: "À la fin de ce bloc, la feuille est rangée et la séance du soir a une heure et une adresse.",
        content: "Dix minutes : ranger la feuille du soir dans le carnet — c’est la même feuille pour 40 jours, elle ne se perdra pas — boire de l’eau, marcher. La mâchoire et les épaules se détendent : deux ateliers d’écriture ont demandé une tenue qui ne se voit pas et qui pèse. Prenez aussi une grande gorgée d’eau : les quarante premiers jours demandent un corps hydraté autant qu’un cœur tenu.<br><br>Ce qui reste est de la construction : les quatre semaines du plan, les règles anti-abandon, la première case déjà remplie ce soir. <strong>Consigne au retour :</strong> savoir dire la séance du soir fixée — heure et lieu précis, pas « avant de dormir » : plutôt « 22h30, sur le lit, après avoir coupé la lumière du salon ». Un rendez-vous sans adresse n’est pas un rendez-vous ; c’est une intention, et les intentions seules s’évaporent.",
      },
      {
        t: "02:20 — 02:45",
        title: "Le plan 40 jours — les quatre semaines",
        objective: "À la fin de ce bloc, votre plan de 40 jours est écrit selon votre lettre, avec ses jalons et ses règles anti-abandon.",
        content: P(
          "Quarante jours, quatre semaines, une montée graduée — et chacun démarre selon sa lettre. <strong>Semaine 1 — installer le soir :</strong> la séance du shukr chaque soir à heure fixe ; si votre lettre est S, c’est votre cœur de semaine. <strong>Semaine 2 — installer les creux :</strong> les trois creux d’istighfār chaque jour ; si votre lettre est I, c’est le vôtre — le shukr du soir continue, il ne recule pas. <strong>On n’ajoute jamais avant que ce qui est installé ne tienne.</strong>",
          "<strong>Semaine 3 — la tawba au milieu :</strong> relecture de la décision datée de la feuille, réparation si elle en demande une — un appel, un mot rendu, un droit rendu ; si votre lettre est T, c’est votre cœur, et la tawba se confirme chaque jour. La peur de reprendre est le premier obstacle de cette semaine — la sunna y répond : <blockquote>Selon le sens du hadith rapporté par Muslim : Allah se réjouit davantage du repentir de Son serviteur que l’un de vous de retrouver sa monture, sa nourriture et sa boisson perdues.</blockquote> Celui qui reprend n’est pas la moitié d’un croyant : il est l’objet d’une joie divine — c’est la base du retour, et la raison pour laquelle un jour manqué ne tue jamais le cycle. <strong>Le retour n’abîme pas la relation : il la réjouit.</strong>",
          "<strong>Semaine 4 — consolider :</strong> le triptyque complet tourne — tawba relue le lundi, istighfār dans les creux, shukr le soir ; le jalon des 40 jours : relire la feuille de départ et comparer, sans s’inventer ni se refuser le chemin. Un retraité de soixante-huit ans que j’ai suivi en mai, lettre I, tenait ses creux depuis le premier jour mais butait sur le soir ; son plancher a été abaissé à trois grâces d’un mot chacune — le cycle s’est terminé à trente-quatre jours sur quarante, jamais vide. Ce que la méthode change : <strong>le jalon se lit en constance, pas en perfection.</strong>",
          "Les règles anti-abandon : jamais de rattrapage — un jour manqué, on reprend le jour présent ; la case « adaptée » compte comme tenue ; et le dimanche, cinq lignes de relire le tableau. Si la motivation lâche — elle lâchera vers le douzième jour — le système reste : c’était exactement sa raison d’être. Et un garde-fou, une seule fois : si la tawba tourne au scrupule qui bloque la vie — prière refaite sans fin, décision impossible — l’accompagnement spécialisé précède la feuille ; ce relais est de la méthode, pas de la faiblesse. <em>Micro-instruction : écrivez vos quatre semaines en quatre lignes — chacune avec sa mission, son heure exacte et son lieu.</em> Le plan qui tient sur une page se tient ; celui qui déborde s’abandonne."
        ),
      },
      {
        t: "02:45 — 03:00",
        title: "Questions et clôture",
        objective: "À la fin de ce bloc, vos dernières questions de tenue du système sont traitées et la première case est remplie.",
        content: "<strong>« Puis-je changer d’habitude en cours de route ? »</strong> — non pendant les 40 jours : le changement d’objet tue le changement d’habitude ; notez l’idée pour le cycle suivant. <strong>« Je rate trois jours, que faire ? »</strong> — reprendre au jour présent, sans dette ; la feuille ne juge pas, elle mesure ; trois jours manqués ne sont pas un échec, quatre jours ruminés le sont.<br><br><strong>« Le tableau me stresse. »</strong> — réduire à une case : tenue/adaptée/manquée, rien d’autre ; le comptage existe pour le cœur, pas l’inverse. <strong>« Faut-il le faire en famille ? »</strong> — si la maison peut tenir la séance du shukr à deux, la constance double ; mais chaque feuille reste personnelle.<br><br>Clôture : la feuille de départ est écrite, votre lettre du triptyque est choisie, la séance du soir a une heure et une adresse. La formation indiquée prolonge ce travail sur 24 épisodes ; le replay reste disponible trente jours. Puisse votre quarantième jour vous ressembler déjà : c’est lui qui vous attend au bout de la feuille.",
      },
    ],
    bonus: [
      "PDF du système complet (triptyque, feuille de départ, tableau 40 jours)",
      "Audio guidé de la séance du shukr, 25 minutes",
      "Checklist des creux d’istighfār (PDF imprimable)",
      "Replay disponible 30 jours",
    ],
    upsellFormation: "formation-1-musulman",
    upsellNote: "La Formation 1 prolonge ce travail sur 24 épisodes guidés, du mushaf au journal du soir.",
  },
  {
    slug: "mc-ramadan-preparer-son-coeur",
    title: "Ramadan : préparer son cœur",
    tagline: "Avant le premier jour du mois : faire de la place, préparer la séance du cœur et monter l’escalier des quinze jours — débutants bienvenus.",
    pillar: "coeur",
    voie: "musulman",
    audience: "Toute la communauté — débutants bienvenus",
    duration: 2,
    price: 29,
    method: "Protocoles M + N + O — Tajallī, Munajāt, Béance",
    promise: "Deux heures accessibles à tous, même aux débutants complets. Vous repartez avec une séance complète préparée, trois enlèvements datés et un plan de quinze jours — pour que le mois trouve un cœur déjà ouvert.",
    outcomes: [
      "expliquer le but du jeûne selon le verset 2:183",
      "pratiquer la séance complète silence-verset-munājāt-béance en autonomie",
      "préparer trois munājāt de départ pour le mois",
      "dater vos trois enlèvements — un écran, un engagement, un bruit",
      "suivre l’escalier des quinze jours sans vous fatiguer avant le mois",
    ],
    forWho: "Pour toute la communauté — débutants bienvenus, sans prérequis de langue ni de méthode. Ce n’est pas pour vous si vous cherchez un programme d’iftār ou des recettes : ce soir, la table qui se prépare est celle du cœur.",
    segments: [
      {
        t: "00:00 — 00:12",
        title: "Ouverture — le cœur avant le calendrier",
        objective: "À la fin de ce bloc, vous avez écrit la phrase du mois : ce que votre cœur doit gagner cette année.",
        content: P(
          "Le Ramadan se prépare au marché du corps et se gagne au marché du cœur : les dates sont achetées, mais ce qui décidera du mois se joue avant le premier jour. Cette masterclass est une préparation du cœur — accessible à tous, même à celui qui n’a jamais médité une seule fois. <strong>Le mois se gagne avant le premier jour : au marché du cœur.</strong>",
          "<blockquote>« Ô vous qui croyez, le jeûne vous est prescrit comme il a été prescrit à ceux qui vous ont précédés — peut-être atteindrez-vous la piété. » (2:183)</blockquote> Le verset donne le but du jeûne, et ce n’est pas la faim : la taqwā — la piété, cette vigilance du cœur qui voit Allah dans la journée. Le jeûne est le moyen ; le cœur est la cible. Un Ramadan qui ne touche pas le cœur produit un corps fatigué et une liste de plats ; un Ramadan qui touche le cœur produit un homme qui sort du mois changé. La distinction est pratique : le corps peut jeûner parfaitement pendant que le cœur reste fermé — c’est exactement ce que la préparation vient éviter. <strong>Le jeûne est le moyen ; la taqwā est la cible.</strong>",
          "Un étudiant de vingt ans que j’ai suivi avant le mois dernier arrivait chaque année « à neuf sur dix d’ambition » et décrochait au dixième jour. Sa phrase d’ouverture — écrite ce soir, quinze jours avant — a tout changé : « cette année, je veux que mon cœur gagne la patience ». Chaque soif du mois est passée par cette phrase au lieu de passer par la plainte ; il a terminé le mois en l’ayant relue plus de vingt fois. Ce que la méthode change : le mois cesse d’être une saison qui arrive — il devient un objectif du cœur, écrit avant son arrivée.",
          "Une nuance honnête : la phrase du mois n’est pas un vœu d’amélioration générale — c’est un mot précis, en un ou deux termes, qui tient dans une respiration ; l’ambition vague s’évapore au troisième jour, le mot précis revient chaque soir. <em>Micro-instruction : écrivez une seule phrase, à la première personne : « cette année, je veux que mon cœur gagne… » — et complétez honnêtement, en un mot ou deux : la patience, le lâcher-prise, le goût de la prière.</em> Cette phrase est votre fil rouge du mois ; nous la retravaillerons en pratique guidée."
        ),
      },
      {
        t: "00:12 — 00:32",
        title: "Comprendre — le mois où le verset vous lit",
        objective: "À la fin de ce bloc, vous comprenez pourquoi le cœur se prépare avant la pluie, et vous avez nommé vos trois occupants.",
        content: P(
          "Il existe un moment que beaucoup connaissent sans le nommer : le verset entendu à la mosquée — ou lu chez soi — qui parle exactement de vous, de votre semaine, de votre peur précise. La tradition l’appelle tajallī : la manifestation qui vient à la rencontre, et non de votre propre fabrique. Le Ramadan en est la saison : la récitation nocturne, le mushaf ouvert, les cœurs assemblés en font le terrain le plus fertile de l’année. Le Coran désigne lui-même ce terrain : <blockquote>« Le mois de Ramadan durant lequel le Coran a été descendu comme guide pour les gens. » (2:185)</blockquote> <strong>Le Ramadan est la saison où le verset vient à la rencontre.</strong>",
          "Mais le terrain fertile se prépare avant la pluie. Un cœur arrivé plein laisse glisser le verset comme l’eau sur la pierre. Un cœur arrivé préparé — un peu vidé, un peu ouvert — reçoit. Ce n’est pas une question de niveau spirituel. La promesse du mois s’adresse au cœur qui s’ouvre : <blockquote>Selon le sens du hadith rapporté par al-Bukhārī et Muslim : « Quiconque jeûne le mois de Ramadan par foi et en espérant la récompense voit ses péchés passés pardonnés. »</blockquote> Par foi : le for intérieur est le lieu du pardon, pas seulement l’estomac vide. <strong>La place disponible décide de la réception, pas le niveau spirituel.</strong>",
          "Les débutants ont ici un avantage qu’ils ignorent : ils n’ont pas de routine à démonter. Une convertie de vingt-neuf ans que j’ai suivie avant son premier mois n’avait « rien » — et c’était sa force : quinze jours de séance courte ont ouvert une place que des habitués mettent des années à rouvrir. Ce que la méthode change : chacun part de son terrain réel, ni nié, ni idéalisé.",
          "Une objection honnête : « je n’ai pas le temps de préparer, le mois arrive dans quinze jours » — justement : quinze jours suffisent ; la préparation est une montée douce, pas un programme de plus. Et pour les hésitants, le jeûne a aussi son bouclier : <blockquote>Selon le sens du hadith rapporté par al-Bukhārī et Muslim : « Le jeûne est un bouclier. »</blockquote> <em>Micro-instruction : écrivez les trois occupants actuels de votre cœur — les trois sujets qui y tournent en boucle, sans les juger.</em> Ces trois noms sont la matière première de la pratique guidée qui vient : le verset ne parle pas à une pièce vide, il parle à ce qui y est posé."
        ),
      },
      {
        t: "00:32 — 00:49",
        title: "Munājāt — parler après avoir écouté",
        objective: "À la fin de ce bloc, vous savez écrire une munājāt de trois lignes et avez commencé vos trois munājāt du mois.",
        content: P(
          "Après avoir écouté vient le moment de parler — la munājāt, le dialogue confidentiel. Le Coran lui-même ouvre cette porte : <blockquote>« Quand Mes serviteurs t’interrogent sur Moi : Je suis proche, J’exauce l’appel de celui qui M’appelle. » (2:186)</blockquote> Notez l’ordre du verset : « Je suis proche » vient avant « J’exauce » — la proximité est déjà donnée ; l’appel ne la gagne pas, il l’habite. C’est ce qui distingue la munājāt d’une négociation : vous ne parlez pas pour obtenir d’abord, vous parlez parce que la proximité est déjà donnée. <strong>« Je suis proche » vient avant « J’exauce » : la porte est déjà ouverte.</strong>",
          "La munājāt n’est pas une longue prière : c’est trois lignes dites dans votre langue — pas dans celle d’un livre — et tout de suite vraies : « Ce verset m’a montré que je fuis X. Aide-moi à ne plus fuir. » La longueur est souvent une fuite : on aligne les phrases pour éviter d’arriver à la phrase vraie ; trois lignes suffisent quand elles sont vraies. Le jeûne ouvre l’oreille ; la munājāt ouvre la bouche — écouter le verset, puis répondre par le nom propre de ce que vous portez. <strong>Le jeûne ouvre l’oreille ; la munājāt ouvre la bouche : les deux moitiés du cœur en Ramadan.</strong>",
          "Un père de famille de quarante-quatre ans que j’ai suivi avant le mois dernier récitait des invocations générales depuis des années — « guide-nous tous » — et n’entendait rien revenir. Sa première munājāt écrite a nommé le sujet : le conflit avec son frère, gelé depuis deux ans. Trois lignes, dites chaque soir après la récitation pendant les quinze jours de préparation ; il a téléphoné à son frère le deuxième jour du mois. Ce que la méthode change : la demande générale devient un nom propre — et c’est le nom propre qui se dépose et se répond.",
          "Une nuance honnête : la munājāt n’est pas un bon de commande — « Je suis proche » ne garantit pas la réponse à notre montre ; elle garantit l’exaucement au moment, à la mesure et par la voie que Allah choisit. <em>Micro-instruction : préparez d’ici la fin de la séance trois munājāt de départ pour le mois — trois lignes chacune, écrites sur le carnet : une pour votre phrase du mois, une pour le sujet qui tourne en boucle, une pour ce que vous demandez à la fin du mois.</em> Elles seront dites après la récitation, avant de fermer le livre."
        ),
      },
      {
        t: "00:49 — 01:09",
        title: "Pratique guidée — séance pré-Ramadan (20 minutes)",
        objective: "À la fin de ce bloc, vous avez traversé la séance complète — silence, verset, munājāt, béance — que vous répèterez quinze jours durant.",
        content: P(
          "Nous faisons maintenant la séance complète que vous répéterez les quinze derniers jours avant le mois : silence, verset, munājāt, béance. Vingt minutes, assis, tranquille — aucune exigence de niveau. Les silences font partie de la séance : ne les comblez pas. <strong>Quatre gestes — silence, verset, munājāt, béance : c’est toute la séance.</strong>",
          "Le déroulé : <strong>1.</strong> Silence (2 min) — les yeux mi-clos, trois respirations longues ; écoutez les bruits de la pièce sans les suivre. <br> <strong>2.</strong> Verset (8 min) — relisez lentement, trois fois, le verset 2:186 ; à la première lecture, entendez les mots ; à la deuxième, laissez-les viser votre sujet en boucle ; à la troisième, posez la question : « qu’est-ce que TU vois dans ma semaine que je n’ai pas vu ? » <br> <strong>3.</strong> Munājāt (6 min) — dites votre première munājāt préparée, à voix basse ou en dedans, trois lignes ; ajoutez ce qui monte, sans le forcer. <br> <strong>4.</strong> Béance (4 min) — restez assis sans rien faire : pas de téléphone, pas de plan, pas même de dhikr compté ; soixante secondes de disponibilité, puis notez en une ligne l’état de la minute — agité, lourd, calme, ouvert.",
          "Cette séance ne produit rien — c’est exactement son rôle : elle fait de la place. Si rien n’a bougé, notez-le tel quel ; la fidélité sans goût fait partie du chemin, et le mois viendra saluer les cœurs qui ont préparé la chaise. Si le verset a visé plus juste que prévu, n’empilez pas : trois lignes de munājāt, puis on ferme. <strong>La place se creuse par la répétition, pas par la durée.</strong>",
          "Une règle de reprise : si vous interrompez la séance, notez-la « adaptée » — l’interrompu documenté compte, l’interrompu nié se transforme en dette. <em>Micro-instruction : recopiez sur votre feuille l’heure fixe de votre séance quotidienne des quinze jours et le lieu où elle se tiendra.</em>"
        ),
      },
      {
        t: "01:09 — 01:19",
        title: "Pause — dix minutes de silence réel",
        objective: "À la fin de ce bloc, vous avez laissé la place creusée se maintenir — sans flux, sans consultation.",
        content: "Dix minutes de silence réel — le mot est choisi : sans écran, sans fond sonore, sans « vérification ». La séance vient de creuser une petite place ; si vous la remplissez tout de suite d’un flux, elle se referme avant d’avoir servi. Si la maison est calme, restez assis une minute de plus que prévu : la place creusée ce soir se maintient par la répétition, et cette minute-là compte déjà comme la première.<br><br>Vous pouvez marcher, boire de l’eau, regarder par la fenêtre — en silence. Ceux qui vivent dans une maison bruyante peuvent s’asseoir près de la fenêtre et laisser le bruit extérieur être le seul paysage. <strong>Consigne au retour :</strong> être capable de relire votre phrase du mois — « cette année, je veux que mon cœur gagne… » — et de la dire en une respiration. Le silence de la pause est déjà de la préparation : c’est lui que le mois retrouvera.",
      },
      {
        t: "01:19 — 01:35",
        title: "La béance — faire de la place",
        objective: "À la fin de ce bloc, vos trois enlèvements — un écran, un engagement, un bruit — sont nommés et datés.",
        content: P(
          "La béance ne se limite pas à la séance : elle est une stratégie du mois entier. On ne peut pas remplir un cœur déjà plein — chaque interstice est déjà pris par les écrans, les bruits, les engagements. La préparation concrète consiste donc à enlever : un mois surchargé de nouveautés est un mois sans place pour sa propre lumière. Le paradoxe est celui de toute préparation : elle consiste surtout à libérer. <strong>La préparation consiste à enlever, pas à ajouter.</strong>",
          "Trois enlèvements, avant le premier jour. Un écran : la série ou le flux qui occupe chaque repas et chaque créneau libre — il ne s’arrête pas brutalement au premier jour, il se réduit les deux semaines avant ; le cœur qui arrive désintoxiqué reçoit au premier tajallī, le cœur qui arrive saturé reçoit au dixième jour — souvent trop tard pour le rythme du mois. Un engagement : la réunion, le rendez-vous, la charge qu’on peut déplacer — le mois est un invité rare, on lui rend la salle. Un bruit : la dispute non réglée, la dette non dite, le droit non rendu — le régler avant, ou au moins le nommer. <strong>Un bruit nommé avant le mois ne trône pas sur la table de l’iftār.</strong>",
          "Une cadette de trente ans que j’ai suivie avant le mois dernier portait trois écrans, deux engagements et un bruit — la dette d’un retour de virement à une amie, en suspens depuis huit mois. Les trois enlèvements ont été datés en une soirée : série arrêtée au jour moins sept, réunion déplacée, virement envoyé le lendemain. Elle écrivait après le premier iftār : « j’ai entendu le verset du tarāwīḥ dès la première nuit — je l’attendais depuis des années ». Ce que la méthode change : la place n’est pas espérée, elle est fabriquée par des retraits datés.",
          "Une nuance honnête : tout bruit ne se règle pas avant le mois — certains demandent un travail long ; alors nommez-le et fixez sa première étape après le mois : le non réglé mais nommé cesse de trôner, il devient un dossier en cours. <em>Micro-instruction : écrivez vos trois enlèvements — un écran, un engagement, un bruit — avec la date du retrait pour chacun.</em> Un enlèvement daté est une béance en construction ; un enlèvement vague est un vœu."
        ),
      },
      {
        t: "01:35 — 01:50",
        title: "Plan — l’escalier des quinze jours",
        objective: "À la fin de ce bloc, votre escalier de quinze jours est tracé : le corps, la parole, le cœur — sans vous fatiguer avant le mois.",
        content: P(
          "L’escalier des quinze jours : une montée douce, parce que le cœur se prépare comme un corps — jamais par le choc. <strong>Jours 1 à 5 — le corps :</strong> réduire le sucre et les écrans d’un cran, avancer le coucher de vingt minutes ; le Ramadan d’un corps cassé commence au dixième jour. Le corps fait la moitié invisible du mois : c’est lui qui tient le tajallī debout dans la nuit, lui qui rend la munājāt possible après l’iftār. <strong>Un corps préparé fait commencer le mois le premier soir.</strong>",
          "<strong>Jours 6 à 10 — la parole :</strong> une page de Coran par jour — traduction comprise, sans culpabilité si la langue d’origine n’est pas la vôtre — et la séance complète de ce soir, cinq jours sur sept. <strong>Jours 11 à 15 — le cœur :</strong> la séance complète chaque jour — silence, verset, munājāt, béance — à heure fixe ; les trois enlèvements achevés ; la phrase du mois relue chaque matin. Le premier jour du mois, vous n’arrivez pas en inconnu : une place déjà creusée, une langue déjà échauffée, un fil déjà tendu. <strong>Le premier soir, vous arrivez avec une place déjà creusée.</strong>",
          "Une mère de famille de trente-sept ans que j’ai suivie avant le mois dernier avait tenté deux années de suite le « grand plan » — tout changer au jour moins un ; deux mois démarrés au dixième jour, deux mois démarrés fatigués. L’escalier lui a convenu : cinq jours de corps, cinq de parole, cinq de cœur. Sa note du premier iftār de l’an dernier : « c’est la première fois que le mois me trouve prête ». Ce que la méthode change : la préparation cesse d’être un sprint épuisant — elle devient une montée qui arrive à temps, pas avant, pas après.",
          "Les règles anti-abandon : jamais de rattrapage — l’escalier se remonte à la marche du jour présent ; la case « adaptée » compte ; et si un jour lâche, la marche suivante reste simple : une page, trois lignes, une place. Un garde-fou, posé une fois : cette préparation ne remplace pas un suivi médical — grossesse, maladie chronique, traitement en cours relèvent du médecin ; si l’humeur s’effondre en route, le soin passe avant le protocole. Et c’est voulu : la préparation ne doit pas fatiguer avant le mois qu’elle sert. <em>Micro-instruction : écrivez vos quinze jours en trois lignes — la marche du corps, la marche de la parole, la marche du cœur, chacune avec son heure exacte.</em> Un escalier qui tient sur trois lignes se monte ; un programme qui déborde s’abandonne au jour moins trois."
        ),
      },
      {
        t: "01:50 — 02:00",
        title: "Questions et clôture",
        objective: "À la fin de ce bloc, vos questions sont traitées et votre préparation est datée de bout en bout.",
        content: "<strong>« Je n’arrive pas à jeûner — cette masterclass est-elle pour moi ? »</strong> — tout à fait : la préparation du cœur vaut pour chaque situation ; celui qui ne jeûne pas pour une raison reconnue prépare le cœur exactement comme les autres, et le mois lui est ouvert autant. <strong>« Je ne lis pas l’arabe. »</strong> — la page quotidienne peut être une traduction : le verset qui vous lit parle d’abord votre langue ; l’arabe viendra, ou viendra autrement.<br><br><strong>« Puis-je commencer sans rien connaître de la méditation ? »</strong> — c’est même le meilleur moment : la séance de ce soir était complète ; trois respirations, un verset, trois lignes, une minute de silence — il n’y a pas de prérequis caché. <strong>« Et les enfants à la maison ? »</strong> — dix minutes, tôt le matin ou après l’iftār quand la maison se calme ; la place se trouve toujours là où elle est vraiment cherchée.<br><br>Clôture : votre phrase du mois est écrite, vos trois enlèvements sont datés, l’escalier des quinze jours est tracé. La formation indiquée prolonge ce travail sur 24 épisodes ; le replay reste disponible trente jours. Puisse le premier soir du mois vous trouver une place déjà prête — et un cœur qui reconnaît la visite.",
      },
    ],
    bonus: [
      "PDF de la séance complète en pas-à-pas (quatre étapes)",
      "Audio guidé de la séance pré-Ramadan, 20 minutes",
      "Checklist de l’escalier des 15 jours (PDF imprimable)",
      "Replay disponible 30 jours",
    ],
    upsellFormation: "formation-1-musulman",
    upsellNote: "La Formation 1 prolonge ce travail sur 24 épisodes guidés, du mushaf au journal du soir.",
  },
];
