/**
 * Seed des masterclasses — Lot K : la Voie musulmane, thèmes nouveaux du catalogue.
 * Six intensifs de 2h en direct + replay, ancrés coraniquement et adossés aux
 * protocoles codés de la bibliothèque (P, O, L, N, R, K, B, U, T, S…).
 * Chaque séance a sa jumelle universelle (pairSlug) : même finalité, autre entrée.
 * Contrat de types : seed-mc-types.ts — aucun autre fichier n'est modifié.
 */
import type { MCSeed } from "./seed-mc-types";

const P = (...paras: string[]) => paras.join("<br><br>");

export const DATA: MCSeed[] = [
  /* ————————————— 1. Khushū' — Protocoles P + O (13:28, 29:45) ————————————— */
  {
    slug: "mc-khushu-priere-vivante",
    title: "Khushū' : redonner vie à la prière",
    tagline: "Deux heures pour retrouver un cœur présent dans la salāt : comprendre pourquoi elle s’est vidée, pratiquer le dhikr qui la remplit, poser un seuil avant chaque entrée.",
    pillar: "coeur",
    voie: "musulman",
    pairSlug: "mc-silence-et-presence-initiation",
    audience: "Adultes musulmans en quête de présence dans la salāt",
    duration: 2,
    price: 39,
    method: "Protocole P (Dhikr du cœur débutant) + O (Béance courte — le seuil)",
    promise:
      "Une séance de travail sur le khushū’ — cette présence du cœur que la routine a éteinte. Vous pratiquez en direct le dhikr qui prépare la prière, vous apprenez un seuil de quelques secondes à poser avant chaque salāt, et vous repartez avec un plan de vingt et un jours portant sur deux prières seulement. Sobre, concret, fidèle au Coran.",
    outcomes: [
      "Diagnostiquer ce qui a vidé votre salāt : automatisme du corps, course pour finir, cœur fatigué avant de commencer, ou recherche d’émotion au lieu de présence.",
      "Pratiquer seul le dhikr du cœur en version débutante : les trois stades progressifs, sans jamais forcer le dernier.",
      "Poser la béance courte — un seuil de quelques souffles — avant chaque prière, chez vous comme à la mosquée.",
      "Transposer le dhikr pratiqué dans les gestes de la salāt : récitation posée, transitions habitées, retour doux quand la pensée fuit.",
      "Dérouler votre plan de vingt et un jours : deux prières travaillées, un dhikr nourricier quotidien, un relevé du soir d’une ligne.",
    ],
    forWho:
      "Adultes musulmans qui prient régulièrement et sentent que la prière est devenue un geste exact mais vide. Aucune exigence de niveau : les pratiques sont guidées pas à pas et les versets sont traduits. Ce n’est pas pour vous si vous attendez des états mystiques spectaculaires — ici on cherche la présence, pas le frisson —, si vous voulez un débat de fiqh sur les détails de la salāt : nous ne discutons pas le comment des écoles, nous travaillons le cœur ; ou si vous avez complètement arrêté de prier : parlez-en d’abord à une personne de confiance, cette séance vous attendra sans s’impatienter.",
    segments: [
      {
        t: "00:00 — 00:15",
        title: "Accueil — quand la salāt devient une routine",
        objective:
          "À la fin de ce bloc, vous avez nommé par écrit ce qui a vidé votre salāt et vous connaissez le plan de la séance.",
        content: P(
          "Bienvenue. Une promesse honnête d’abord : cette masterclass ne va pas rendre votre prière « passionnante ». Elle va travailler une chose plus humble et plus solide — la présence. Le khushū’ n’est pas une émotion qui tombe du ciel ; c’est une posture du cœur qui s’entraîne, se prépare et se nourrit. Deux heures de travail réel, avec une pratique guidée complète et un plan de vingt et un jours. <strong>Le khushū’ s’entraîne : il ne tombe pas du ciel.</strong>",
          "La bibliothèque du problème d’abord. La salāt vidée a quatre visages. L’autopilote : le corps est exact, le cœur est parti finir la journée. La course : on prie pour finir, le salām tombe comme une clôture. La fatigue : le cœur est épuisé avant même le takbīr — il ne reste rien à offrir. Le décor : on cherche l’émotion, la voix qui émeut, le frisson — et l’absence de frisson devient une preuve d’échec. Ces quatre visages se traitent différemment ; les confondre est la première cause d’abandon. Le Coran nomme lui-même le danger du geste sans cœur : <blockquote>« Malheur donc à ceux qui font la prière, tout en étant négligents à son égard. » (107:4-5)</blockquote> La négligence visée n’est pas l’oubli du geste — c’est l’oubli du sens ; et le remède du sens est précisément le travail de cette séance. <strong>Le corps peut jouer la séquence sans la présence : c’est l’automatisme ordinaire du cerveau.</strong>",
          "Pourquoi le problème est si répandu : la salāt est le seul rendez-vous répété cinq fois par jour toute la vie — et tout ce qui se répète sans préparation s’automatise. Le corps apprend la séquence jusqu’à pouvoir la jouer sans présence ; la tradition le sait depuis toujours, d’où l’art de préparer le cœur avant le geste. Cas type : un enseignant qui priait depuis trente ans et n’avait jamais posé une seconde avant le takbīr — sa salāt n’était pas cassée ; elle n’avait jamais eu de seuil. C’est le diagnostic le plus commun de la salle : non pas une prière morte, mais une prière sans porte d’entrée.",
          "<strong>Micro-instruction :</strong> écrivez en une ligne ce qui décrit le mieux votre salāt de cette semaine — autopilote, course, fatigue ou décor. Cette phrase sera votre terrain de travail ce soir — et le point de départ du relevé qui suivra pendant vingt et un jours. Écrivez-la telle quelle, sans l’adoucir : le diagnostic honnête est déjà la moitié du remède.",
        ),
      },
      {
        t: "00:15 — 00:30",
        title: "Le verset central — le cœur cherche son apaisement",
        objective:
          "À la fin de ce bloc, vous expliquez le lien entre le rappel, l’apaisement du cœur et une salāt habitée.",
        content: P(
          "Le verset qui fonde la séance : <blockquote>« Ce sont ceux qui ont cru et dont les cœurs s’apaisent à l’évocation d’Allah. N’est-ce pas qu’à l’évocation d’Allah les cœurs s’apaisent ? » (13:28)</blockquote> La mécanique est donnée d’un trait : l’apaisement n’est pas produit par l’effort de se concentrer, il répond à l’évocation. Le cœur n’est pas un réservoir à remplir par la volonté ; c’est une terre qui reprend vie quand le rappel y revient. <strong>L’apaisement ne répond pas à l’effort : il répond à l’évocation.</strong>",
          "Ce que la physiologie confirme : l’attention ne se force pas en restant sur place — elle se ramène, et c’est le retour répété qui construit la capacité, pas la tension. Un cœur entre en salāt avec la densité qu’on lui a donnée dans la journée : nourri de rappel, il reconnaît le lieu ; laissé à jeun, il cherche ailleurs. C’est pourquoi la séance commence par le dhikr et non par la prière — on nourrit avant d’entrer. Et le Coran pose l’appel comme une date : <blockquote>« N’est-il pas venu le temps pour les cœurs des croyants de s’humilier à l’évocation d’Allah ? » (57:16)</blockquote> Le temps, justement, est le matériau de ce soir : quelques minutes de dhikr avant chaque salāt, et le verset n’est plus une question ouverte.",
          "La salāt est le rendez-vous où ce rappel est réuni : récitation qui rappelle, prosternation qui abandonne, silences qui écoutent. Si elle semble vide, ce n’est presque jamais la prière qui manque de contenu — c’est le rappel qui n’a pas de place en dehors d’elle. <strong>Un cœur nourri toute la journée entre en salāt comme un invité qui connaît la maison.</strong> Le second verset complète le premier : <blockquote>« Accomplis la prière ! Certes, la prière préserve de la turpitude et des actes blâmables. Le rappel d’Allah est certes plus grand encore. » (29:45)</blockquote> La prière garde — mais le rappel la garde elle-même. Voilà la thèse de la séance : le khushū’ se prépare avant l’entrée — le Protocole P nourrit, le Protocole O pose le seuil.",
          "Une nuance honnête : le verset ne promet pas l’émotion — « s’apaiser » n’est pas « frissonner » ; l’apaisement peut être aussi discret qu’une respiration qui descend, et c’est déjà lui. Ne jugez pas votre prière sur sa température : jugez-la sur votre retour. <strong>Micro-instruction :</strong> relisez la phrase écrite à l’accueil — votre visage dominant se lit sous ces versets : rappel manquant ou seuil manquant ; ce diagnostic oriente votre plan de vingt et un jours.",
        ),
      },
      {
        t: "00:30 — 00:50",
        title: "Pratique guidée — Protocole P, le dhikr du cœur",
        objective:
          "À la fin de ce bloc, vous savez mener seul vingt minutes de dhikr du cœur en trois stades progressifs.",
        content: P(
          "Pratique guidée complète, vingt minutes — pas expliquée : vécue. La tradition distingue trois corps du dhikr, et le Protocole P les traverse dans l’ordre. Stade un, la langue : une formule courte, posée sur la cadence du souffle — la langue éveille. Stade deux, l’attention : elle suit la formule, se pose derrière le sternum ; quand elle s’échappe, on la ramène sans se gronder. Stade trois, le cœur : le Nom retenu alors même que la langue s’est tue. On ne force jamais ce stade : il descend quand il descend, parfois pour quelques secondes — et ces quelques secondes valent des années de discours. <strong>On ne force pas le stade du cœur : il descend quand il descend.</strong>",
          "Déroulé, minute par minute : <strong>1.</strong> trois minutes de posture, dos libre, épaules relâchées ; <strong>2.</strong> sept minutes de dhikr de langue, lent, cadencé sur l’expiration ; <strong>3.</strong> sept minutes d’attention derrière le sternum, la formule de plus en plus discrète ; <strong>4.</strong> trois minutes de silence final, sans demander quoi que ce soit — simplement tenir la place. Si le mental part dix fois, revenez dix fois : ce sont dix répétitions de l’exercice, pas dix échecs. Cas type à garder en tête : un jeune père qui pratiquait entre deux réveils nocturnes — ses dhikr duraient parfois trois minutes ; la régularité a fait le travail que la durée ne faisait pas.",
          "À la fin, relevez : où était votre attention — sur les mots, dans la pièce, ou un instant sous les mots ? Ce relevé brut est votre première mesure : c’est exactement l’aptitude que la salāt demandera, au même moment, dans le même corps. Et une nuance de sécurité : si une charge émotionnelle remonte pendant l’assise — tristesse soudaine, larmes sans raison — ne la combattez pas et ne l’analyse pas à chaud ; terminez la séance en douceur, et si cela se répète, parlez-en à une personne de confiance. L’exercice ouvre des portes, il ne force personne à les traverser.",
        ),
      },
      {
        t: "00:50 — 01:05",
        title: "Intégration — du dhikr à la salāt",
        objective:
          "À la fin de ce bloc, vous savez transposer le dhikr pratiqué dans chaque phase concrète de la prière.",
        content: P(
          "Le passage du dhikr à la salāt n’est pas un saut : c’est une transposition. La récitation devient dhikr parlé — lire lentement, poser les mots un à un, comme vous veniez de le faire ; une Fatiha posée vaut mieux qu’une sourate avalée. Les transitions deviennent attention : les pauses entre inclinaison et prosternation sont des lieux réels de la prière, pas des ralentis techniques — habitez-les. La prosternation devient béance : le cœur posé sans discours, quelques secondes de silence intérieur où l’on ne demande rien. Le Coran décrit exactement ce profil : <blockquote>« Bienheureux sont certes les croyants, ceux qui sont humbles dans leur salāt. » (23:1-2)</blockquote> L’humble dans la salāt n’est pas celui qui ressent le plus : c’est celui qui est là — du début à la fin, transitions comprises.",
          "Le retour doux, ensuite. Quand une pensée fuit pendant la prière — le dossier du travail, le dîner, la conversation d’hier —, ramenez-la sans commentaire et sans procès : c’est le même geste que dans le dhikr, entraîné il y a dix minutes. Vous n’êtes pas mauvais parce que la pensée est venue ; <strong>vous priez bien parce que vous revenez.</strong> Le mécanisme est le même qu’à l’entraînement : chaque retour sans gronde enseigne au cœur que la salāt est un lieu sûr où revenir ; chaque retour avec reproche enseigne qu’elle est un tribunal où l’on échoue — et le cœur évite les tribunaux. La douceur n’est pas de la complaisance : c’est la condition technique du retour.",
          "Une garde-fou enfin : ne cherchez pas le frisson. Cherchez la présence. L’émotion suit parfois, suit rarement, et n’est jamais le critère. Le critère du soir sera simple : suis-je revenu ? Beaucoup de prières se sont relevées sur cette seule question. Objection courante : « et si je ne comprends pas ce que je récite ? » — la présence commence par la posture et le souffle, pas par la traduction intégrale ; apprenez le sens de la Fatiha et de vos récitations les plus fréquentes, quelques phrases suffisent pour transformer dix prières. Cas type : une retraitée qui récitait depuis l’enfance sans en connaître le sens ; le sens de la seule Fatiha a rendu la récitation habitée — le reste est venu ensuite, mot par mot. <strong>Micro-instruction :</strong> choisissez la phase de votre salāt où le cœur part le plus — c’est celle que vous habiterez en premier cette semaine.",
        ),
      },
      {
        t: "01:05 — 01:15",
        title: "Pause — le seuil en expérience",
        objective:
          "À la fin de ce bloc, vous avez testé une première fois le seuil avant d’entrer, sans téléphone ni discussion.",
        content: P(
          "Dix minutes de pause, mais pas vides : c’est l’exercice du deuxième volet en réel. Mettez le téléphone hors de portée. Au lieu de vérifier un fil d’actualité, faites une fois la béance courte au seuil de la salle — celle où vous retournez — : arrêtez-vous un instant devant la porte, trois souffles complets, l’intention nommée en silence, puis entrez.",
          "Notez mentalement la différence entre entrer comme ça et entrer après un scroll. Ce n’est pas une idée abstraite : c’est une donnée corporelle, la même que votre corps fera avant chaque prière de la semaine. Buvez, marchez quelques pas, laissez la pratique de vingt minutes se déposer. Nous reprenons au signal.",
        ),
      },
      {
        t: "01:15 — 01:35",
        title: "Protocole O — la béance courte avant chaque prière",
        objective:
          "À la fin de ce bloc, vous savez poser le seuil avant la salāt : trois souffles, une intention, puis le takbīr.",
        content: P(
          "Le Protocole O — la béance courte — est l’assise orientée sans paroles : quelques minutes complètes dans sa version longue, quelques souffles dans sa version seuil. C’est cette version seuil qui nous occupe : elle précède chaque salāt. Le Coran lie déjà les deux gestes qui préparent la prière : <blockquote>« Cherchez secours dans l’endurance et la prière. » (2:45)</blockquote> L’endurance ici se lit dans le corps : tenir un instant avant d’entrer — trois souffles complets, l’expiration longue qui descend le corps — est une forme d’endurance à la taille de dix secondes, et elle change la salāt entière. Trois temps. Le wudū’ d’abord, vécu comme un seuil et non comme une formalité — l’eau ferme la porte à la journée. Puis le moment assis : s’asseoir un instant avant de commencer, trois souffles complets, l’expiration longue qui descend le corps. Puis l’intention nommée en silence, en vos mots : « je viens me tenir devant Celui qui m’entend ». Puis le takbīr — et la prière commence avant la prière.",
          "Pourquoi un seuil si court fait une si grande différence : l’entrée sans transition hérite de l’état du corps au moment du takbīr — si vous arrivez en courant, la prière démarre en courant et dépense ses premières minutes à rattraper le corps. Le seuil ne fait pas autre chose que remettre le corps à la vitesse de la prière : trois souffles, et l’alerte de la journée descend d’un cran. <strong>La prière commence avant la prière.</strong> C’est le même mécanisme que la marche au ralenti avant une scène importante : on ne force pas le calme, on le laisse avoir lieu.",
          "Les objections, réglées franchement. Au travail ou en déplacement, sans coin tranquille : version micro — trois souffles en marchant vers le tapis, l’intention dans une demi-phrase. À la mosquée, entre deux rangées : le seuil se tient assis, il ne dérange personne. Le jour où l’on arrive déjà en retard : le seuil de dix secondes vaut mieux que l’entrée en courant — il coûte moins que ce qu’il rend. Cas type : un vendeur qui priait entre deux clients, toujours en retard d’esprit sur le tapis ; le seuil assis de dix secondes a suffi — les mêmes prières, tenues par un corps enfin présent. <strong>En direct :</strong> nous le pratiquons deux fois, complet, avec le relevé du souffle entre les deux. Vous repartirez avec le geste installé dans les mains, pas seulement dans la tête.",
        ),
      },
      {
        t: "01:35 — 01:50",
        title: "Le plan 21 jours — deux prières, un relevé",
        objective:
          "À la fin de ce bloc, vous avez écrit votre plan de vingt et un jours : deux prières travaillées, un dhikr nourricier, un relevé du soir.",
        content: P(
          "Le plan tient en trois blocs, et il commence par un renoncement : pas les cinq prières d’un coup. Choisissez deux prières piliers à travailler — Fajr et ʿIshā’ sont les plus fertiles, Maghrib convient très bien aussi. Les trois autres continuent leur vie normale : elles ne sont pas déclassées, elles sont simplement hors du chantier. <strong>Deux prières bien travaillées valent mieux que cinq prières survolées.</strong>",
          "Pourquoi limiter le chantier : le khushū’ est un entraînement, et un entraînement dispersé ne construit rien — deux prières travaillées chaque jour avec seuil, dhikr et relevé créent dix à quatorze répétitions hebdomadaires d’un même geste ; cinq prières survolées en créent zéro. La restriction n’est pas un renoncement : c’est la mise au point du geste sur un terrain choisi, avant de l’étendre. C’est le même principe qu’apprendre la lecture sur un seul livre : la compétence se transfère ensuite toute seule, prière après prière, sans nouvel effort de méthode.",
          "Chaque jour, trois gestes. <strong>1.</strong> Le seuil avant les deux prières choisies — trois souffles, une intention, pas plus. <strong>2.</strong> Un dhikr nourricier de trois minutes dans la journée : la langue puis l’attention, le même muscle que ce soir. <strong>3.</strong> Le relevé du soir, une ligne : « où était mon cœur à la Fatiha ? » — sans note, sans punition, une mesure. Chaque semaine, relisez les relevés : la tendance compte, pas la nuit parfaite. Et si une prière tombe — elle tombera, c’est prévu — pas de culpabilité : on reprend au seuil suivant. Le critère de ces vingt et un jours n’est pas « j’ai ressenti », il est « je suis revenu ». <strong>Le critère n’est pas « j’ai ressenti » : c’est « je suis revenu ».</strong> C’est le seul que le cœur puisse tenir.",
          "Une nuance pour les semaines chargées : les trois gestes se réduisent, ils ne disparaissent pas — un seuil de deux souffles, un dhikr d’une minute, un relevé de cinq mots ; le plan plie, il ne casse pas. Et une objection honnête : certains soirs, vous oublierez — le relevé du lendemain commence alors par la ligne « oublié hier » ; l’honnêteté du relevé fait partie du relevé. <strong>Micro-instruction :</strong> écrivez maintenant vos deux prières piliers et l’heure de votre dhikr nourricier — un créneau, un lieu, une durée : le plan est déjà en route.",
        ),
      },
      {
        t: "01:50 — 02:00",
        title: "Clôture — ce que vous emportez ce soir",
        objective:
          "À la fin de ce bloc, vous avez retenu les trois gestes de la séance et formulé votre demande du soir.",
        content: P(
          "Trois gestes à emporter. Le seuil : trois souffles et une intention avant l’entrée, chez vous comme à la mosquée. Le dhikr nourricier : trois minutes par jour, la langue qui éveille, l’attention qui suit, le cœur qui retient quand il veut. Le retour doux : dans la salāt comme dans le dhikr, revenir sans se gronder — c’est cela, prier avec le cœur. <strong>Trois gestes, dix minutes par jour : le khushū’ tient dans ce budget.</strong>",
          "Le verset du soir le disait : les cœurs s’apaisent à l’évocation. Votre prière n’était pas cassée ; son alimentation était coupée. Vingt et un jours suffisent à rouvrir la conduite. Et le verset qui nommait la négligence a son revers exact : la même prière, préparée par un seuil et nourrie par un dhikr, cesse d’être un geste négligé — <strong>le malheur nommé dans le verset n’est pas un destin : c’est un état réversible.</strong> Cas type de fin de séance : ceux qui travaillent déjà le seuil rapportent d’abord un détail modeste — leur salāt reprend sa vraie durée, plus longue à la Fatiha, plus courte au reste, comme si le corps savait enfin où va le temps. C’est là que la présence commence : dans le temps qui redevient habité.",
          "Une munajat courte avant de dormir ce soir, une seule ligne de demande : « donne à mon cœur sa part de la prière ». Écrivez-la, dites-la, ne la relisez pas pour la rendre jolie. Le replay et ses timecodes vous attendent, les bonus sont dans votre espace. Et si un proche préfère une entrée séculière, la masterclass jumelle universelle enseigne la même assise sans vocabulaire religieux. Pour continuer semaine après semaine, la formation F1 prolonge ce travail sur vingt-quatre épisodes guidés.",
          "Une dernière limite, dite une fois : si la prière vous renvoie une détresse qui ne s’apaise pas — angoisse persistante à chaque entrée, obscurité qui s’installe —, parlez-en à une personne de confiance et, si besoin, à un professionnel ; le khushū’ se travaille sur un cœur ordinaire, il ne soigne pas une détresse installée. Que votre prochaine salāt soit habitée — le seuil est déjà à vous.",
        ),
      },
    ],
    bonus: [
      "Le PDF feuille de route 21 jours : le seuil avant la salāt, les deux prières travaillées et le relevé du soir.",
      "L’audio guidé du dhikr du cœur débutant (15 minutes), à utiliser avant les prières de la semaine.",
      "La fiche « la béance courte » : version trois minutes et version seuil, imprimable pour l’entrée.",
      "Le replay intégral accessible 30 jours, avec les timecodes de chaque bloc.",
    ],
    upsellFormation: "formation-1-musulman",
    upsellNote:
      "Pour installer ce travail dans la durée, la formation F1 « Méditer le Coran — Musulman » prolonge le dhikr et la méditation coranique sur 24 épisodes guidés, avec un trésor de versets consacré à la salāt et au khushū’. La masterclass jumelle universelle, « Silence & présence », enseigne la même assise par une entrée séculière — utile aussi pour partager la méthode avec un proche.",
  },

  /* ————————————— 2. Pardon — Protocoles R + K (24:22, 41:34) ————————————— */
  {
    slug: "mc-pardon-liberation-du-coeur",
    title: "Pardon : la libération du cœur",
    tagline: "Deux heures pour poser le fardeau : nommer la rancune, pardonner sans s’oublier, régler sa propre part, et écrire la munajat qui libère.",
    pillar: "coeur",
    voie: "musulman",
    pairSlug: "mc-pardon-se-liberer",
    audience: "Adultes musulmans porteurs de rancunes ou de rancœurs familiales",
    duration: 2,
    price: 39,
    method: "Protocole R (Tawba en trois actes) + K (Culpabilité — Le Poids du Passé)",
    promise:
      "Une séance de travail sur la rancune — celle qui dort dans les dossiers familiaux et celle qui tourne en boucle depuis des années. Vous distinguez pardon, indulgence et réconciliation, vous triez le fardeau avec le Protocole K, vous réglez votre propre part avec la tawba en trois actes, et vous repartez avec une munajat écrite et un plan de vingt et un jours. Le pardon n’y est pas une injonction : c’est un protocole.",
    outcomes: [
      "Nommer par écrit ce que vous portez : qui, quoi, depuis quand, et ce que la rancune coûte réellement à vos semaines.",
      "Distinguer en vos mots pardon intérieur, indulgence et réconciliation — et savoir lequel est possible aujourd’hui, lequel doit attendre.",
      "Pratiquer le tri du fardeau du Protocole K sur un dossier réel, jusqu’à l’acte de pardon écrit, sans vous remettre en danger.",
      "Accomplir la tawba en trois actes sur votre propre part du conflit : regret exact, arrêt réel, réparation concrète.",
      "Écrire votre munajat de pardon en cinq lignes et installer le plan de vingt et un jours qui tient la libération.",
    ],
    forWho:
      "Adultes musulmans porteurs de rancunes — familiales, conjugales, d’amitié ancienne — qui sentent que le poids loge chez eux plus longtemps que la faute chez son auteur. Aucun prérequis : les versets sont traduits, les pratiques guidées pas à pas. Point de sécurité essentiel : si le dossier porte sur une violence subie, le pardon intérieur ne remplace jamais un accompagnement professionnel, et aucune réconciliation ne sera demandée — la distance protégée fait partie des décisions possibles. Ce n’est pas pour vous si vous cherchez une séance où l’on vous dira de « passer à autre chose » sans travail : ici, on ouvre le dossier, en douceur mais en profondeur.",
    segments: [
      {
        t: "00:00 — 00:15",
        title: "Accueil — ce que la rancune coûte",
        objective:
          "À la fin de ce bloc, vous avez écrit votre dossier en une phrase et vous connaissez le cadre de sécurité de la séance.",
        content: P(
          "Bienvenue. Une image pour commencer : la rancune est un loyer qu’on paie sans loger personne. Le grief occupe des mètres carrés de votre cœur — les sujets qu’on n’aborde plus, la table où l’on ne s’assoit plus, les nuits où le dossier rouvre — et son auteur, lui, dort peut-être très bien. Cette séance ne vise pas d’abord à changer l’autre : elle vise à vous rendre votre maison. <strong>La rancune est un loyer qu’on paie sans loger personne.</strong>",
          "La bibliothèque du problème. Les rancunes longues ont une structure commune : un acte non réparé, une réparation impossible ou refusée, une réclamation intérieure qui tourne en boucle — « il devrait comprendre », « elle devrait venir » — et un corps qui garde la facture : mâchoire serrée, sommeil fragile, irritabilité qui déborde sur d’autres. Le temps n’efface rien de tout cela ; il les enterre. Le mécanisme est connu : la réclamation non résolue fonctionne comme un dossier jamais fermé — le cerveau y revient parce qu’il reste ouvert ; et chaque réactivation rejoue l’alarme d’origine avec la même intensité. <strong>La rancune ne s’use pas : elle se recharge.</strong>",
          "Cas type : une sœur en brouille depuis sept ans qui racontait l’histoire avec la même précision que le premier jour — les mots exacts, la date exacte. Sa mémoire était intacte parce que le dossier n’était pas clos ; chaque évocation coûtait une nuit. Ce que la séance change : le dossier se trie, se dépose, se ferme — pas en faisant semblant que l’acte n’a pas eu lieu, mais en le rendant à qui il appartient. Et la distinction sera totale : pardon, indulgence, réconciliation — trois décisions que la séance séparera pour la première fois.",
          "Le cadre de sécurité maintenant, et il est ferme : rien ne sera demandé de contacter qui que ce soit ce soir ; pardonner n’oblige pas à se remettre en danger ; et si le dossier porte sur une violence subie, un professionnel prendra le relais que la séance ne peut pas prendre. <strong>Micro-instruction :</strong> écrivez votre dossier en une phrase — qui, quoi, quand. Gardez-la devant vous : c’est le dossier qui traversera tous les exercices de la séance.",
        ),
      },
      {
        t: "00:15 — 00:30",
        title: "Enseignement — pardonner n’est pas absoudre",
        objective:
          "À la fin de ce bloc, vous distinguez pardon, indulgence et réconciliation, et vous savez pourquoi le premier est toujours possible.",
        content: P(
          "Le verset qui ouvre le travail : <blockquote>« Qu’ils pardonnent et fassent preuve d’indulgence. N’aimez-vous pas qu’Allah vous pardonne ? » (24:22)</blockquote> Deux mots y sont posés : l’ʿafw, le pardon généreux qui efface sans même réévoquer, et le ṣafḥ, l’indulgence qui tourne la page sans la relire. Et la raison donnée n’est pas une morale, c’est un miroir : vous voulez être pardonné — pardonnez. <strong>La rancune bloque une porte qu’il vous faut ouverte des deux côtés.</strong>",
          "Le second verset garde la dignité du geste : <blockquote>« La bonne action et la mauvaise ne se valent pas. Repousse par ce qui est meilleur : celui avec qui tu avais de l’inimitié deviendra comme un ami intime. » (41:34)</blockquote> Pardonner n’est pas capituler : répondre par ce qui est meilleur est un acte de force, pas de soumission. <strong>Le pardon est un acte de force, jamais une soumission.</strong> Et la logique spirituelle éclaire la psychologie : tant que la réclamation reste en vous, c’est votre poitrine qui la porte ; la déposer devant le Juge n’affaiblit pas votre cas — il le déplace là où il sera traité avec justice, et libère la place qu’il occupait.",
          "Trois décisions distinctes ensuite, à ne plus jamais confondre. Le pardon : une décision intérieure — ne plus réclamer, laisser le dossier au Juge ; elle est toujours possible, elle ne dépend que de vous. L’indulgence : traiter moins durement, adoucir le ton, rendre un appel ; elle suit quand elle peut. La réconciliation : la relation restaurée ; elle dépend de l’autre, parfois elle doit attendre des années, parfois — devant une violence — elle ne doit jamais avoir lieu. On vous a vendu le paquet complet en un bloc : c’est pour cela que beaucoup refusent de pardonner. Cas type : une femme qui refusait de « pardonner » à un frère — en réalité elle refusait la réconciliation ; le pardon intérieur, lui, était déjà prêt. La confusion lui volait deux libérations à la fois. Séparez les décisions, et la première redevient libre.",
          "Une objection honnête : « pardonner, c’est oublier » — non. L’oubli n’est pas commandé ; ce qui est visé, c’est l’arrêt de la réclamation intérieure. La mémoire garde la leçon, le cœur lâche la dette — ce sont deux fonctions différentes, et la première protège la seconde. <strong>Micro-instruction :</strong> écrivez en une ligne quelle décision est possible aujourd’hui — le pardon, l’indulgence, la réconciliation — et laquelle doit attendre.",
        ),
      },
      {
        t: "00:30 — 00:50",
        title: "Pratique guidée — Protocole K, trier le fardeau",
        objective:
          "À la fin de ce bloc, vous avez trié votre dossier en trois piles et écrit l’acte de pardon, à votre rythme.",
        content: P(
          "Pratique guidée complète, vingt minutes, avec le Protocole K — le Poids du Passé — appliqué aux rancunes. Installez-vous, trois souffles longs, le dossier écrit sous les yeux. <strong>1.</strong> Étape un : nommer le grief en une phrase exacte — pas « il m’a détruit », mais l’acte précis, le jour précis si possible ; l’exactitude dégonfle, la généralité enflamme. <strong>2.</strong> Étape deux : mesurer ce que le poids coûte — les nuits, les sujets interdits, les fêtes évitées ; écrire ce décompte réveille la motivation : on ne dépose pas par bonté d’âme, on dépose parce que le prix est réel. <br> <strong>3.</strong> Étape trois, le tri en trois piles. Ce qui est à moi : ma part de faute dans l’histoire — elle ira à la tawba du deuxième volet. Ce qui est à lui ou à elle : son acte, sa responsabilité — elle se dépose au Juge, pas sur votre étagère. Ce qui est à déposer : tout le reste — les scénarios de la conversation rêvée, les verdicts répétés, la réclamation infinie. <br> <strong>4.</strong> Étape quatre : l’acte de pardon écrit, une phrase adressée en intérieur — « je ne réclame plus… ».",
          "Sans forcer : si le cœur n’est pas prêt, écrivez « je suis prêt à vouloir pardonner » — c’est déjà un acte, et la séance le compte comme tel. Personne ne vous regardera écrire. Le mécanisme du tri : la rancune mélange tout dans un seul bloc — votre faute, sa faute, la fiction ; trois piles séparées, et chaque chose retourne à son propriétaire. <strong>Trois piles séparées, et chaque chose retourne à son propriétaire.</strong> La tawba prend la vôtre, le dépôt prend la sienne, la corbeille prend la fiction. Cas type : un père qui portait la brouille avec son fils et découvrait au tri que la moitié du dossier était sa propre part non réglée — le tri a transformé une plainte unique en deux travaux distincts, chacun possible.",
        ),
      },
      {
        t: "00:50 — 01:05",
        title: "Intégration — pardon, sécurité et dignité",
        objective:
          "À la fin de ce bloc, vous savez poser les limites qui protègent le pardon et ce qu’il change concrètement dans la famille.",
        content: P(
          "Un passage nécessaire, sans détour. Pardonner n’efface pas la leçon : on peut ne plus réclamer et poser des limites claires — ne plus discuter tel sujet, ne plus prêter telle somme, garder la distance tant que rien n’a changé. La limite n’est pas l’inverse du pardon ; elle en est la protection, pour vous et souvent pour la relation. Pardonner n’excuse pas non plus le dit ni le fait : dire « je ne te réclame plus » n’est pas dire « tu n’as rien fait » — l’un appartient à votre cœur, l’autre reste la vérité. Le Coran réunit les deux postures dans un même souffle : <blockquote>« Ceux qui dominent leur colère, qui pardonnent aux hommes. Et Allah aime les bienfaisants. » (3:134)</blockquote> Dominer la colère — la limite ; pardonner — le dépôt : le verset les tient ensemble comme la séance. <strong>La limite et le pardon ne se contredisent pas : l’un protège l’autre.</strong>",
          "En famille, le pardon se réalise par seuils : la ṣadaqa cachée à son nom qui commence sans visite ; la visite rendue possible avant d’être rendue ; le mot doux transmis par un intermédiaire quand la bouche ne peut pas encore ; la table partagée plus tard, quand le corps l’accepte. Aucun seuil n’est obligatoire : ce sont des portes ouvertes, pas des quotas. Cas type : deux cousins brouillés qui ont repris par le seuil le plus bas — un message de condoléances transmis par la tante ; six mois plus tard, la table était possible. Le plus petit geste vrai ouvre plus que la grande déclaration ajournée.",
          "Ce que le pardon change d’abord, c’est celui qui pardonne : le sommeil revient, la table redevient possible, l’irritabilité descend — le corps rend les clés. Et si le dossier est une violence subie : le protocole s’arrête à la distance protégée, et c’est une décision entière, pas un échec. Un professionnel est le relais légitime — la séance le dit comme une carte, pas comme un aveu.",
          "Une objection courante : « si je pardonne, il pensera que c’était permis » — le pardon intérieur ne publie rien ; il se passe dans votre poitrine. La limite, elle, se communique. Les deux messages ne se contredisent pas, ils ne s’adressent pas au même endroit. <strong>Micro-instruction :</strong> écrivez la limite que vous garderez et le seuil de pardon le plus petit possible cette semaine — un mot transmis, une ṣadaqa cachée : le plus petit compte.",
        ),
      },
      {
        t: "01:05 — 01:15",
        title: "Pause — noter ce qui bouge",
        objective:
          "À la fin de ce bloc, vous avez observé sans rouvrir le dossier ce que le travail a déplacé dans le corps.",
        content: P(
          "Dix minutes de vraie pause. Ne rouvrez pas le dossier : la séance a assez travaillé, et le cœur continue après la séance — laissez-le. Levez-vous, marchez quelques pas, buvez de l’eau, regardez par la fenêtre. Téléphone éloigné : le fil d’actualité rouvrirait vingt dossiers que vous n’avez pas choisis.",
          "Pendant la pause, une seule observation, en passant : qu’est-ce qui a bougé dans le corps depuis le début ? Plus léger au buste, ou plus serré à la gorge — les deux sont des informations, aucune n’est une note. Le serré accompagne souvent les dossiers qui datent : il desserre par paliers, sur des jours. Vous n’avez pas à finir ce soir ; vous avez à déposer. Nous reprenons au signal.",
        ),
      },
      {
        t: "01:15 — 01:35",
        title: "Protocole R — régler d’abord mon compte",
        objective:
          "À la fin de ce bloc, vous avez accompli la tawba en trois actes sur votre propre part du conflit.",
        content: P(
          "Deuxième volet : avant de déposer le compte d’autrui, on règle le sien — c’est ce qui garde le pardon humble et tient l’ʿafw debout. Le Protocole R, la tawba en trois actes, se déroule sur votre part du conflit, et il exige une seule faute à la fois : au plus un dossier ouvert. <strong>1.</strong> Acte un, le regret exact : nommer l’acte précis — « j’ai dit cette phrase ce jour-là », « j’ai cessé d’appeler depuis cette date » — pas « j’ai été mauvais », qui est un verdict, pas un regret. <strong>2.</strong> Acte deux, l’arrêt réel : décider ce qui change concrètement — le ton, le sujet, la distance, la manière d’en parler aux autres. <strong>3.</strong> Acte trois, la réparation concrète : à la personne si c’est possible et utile — un mot, un geste, une visite rendue possible ; sinon déportée : ṣadaqa à son nom, bienfait réel rendu à quelqu’un d’autre, lettre écrite et jamais envoyée si l’envoi blesserait.",
          "Pourquoi régler son compte avant de déposer celui d’autrui : la tawba désarme la position du juge. Tant que vous portez votre propre part sans la traiter, la réclamation envers l’autre porte un double — chaque reproche tient aussi pour vous ; après la tawba, vous déposez un dossier du côté où vous êtes crédible, parce que vous avez ouvert le vôtre. <strong>Celui qui connaît sa dette pardonne moins lourdement.</strong> Et le cadre coranique de l’exercice est le verset 39:53, celui que la bibliothèque place au cœur du Protocole K : <blockquote>« Ne désespérez pas de la miséricorde d’Allah. Allah pardonne tous les péchés. » (39:53)</blockquote> La tawba n’est pas un sentiment à prolonger : trois actes, un dossier clos, et l’on passe à l’écriture de la munajat.",
          "Cas type : une tante qui réclamait depuis dix ans un mot qui n’était jamais venu ; la tawba a révélé sa propre part — des paroles dites à la famille élargie, qui avaient fermé le canal. La réparation déportée — ṣadaqa à son nom — a fait plus que dix reprises de la plainte. <strong>Micro-instruction :</strong> écrivez votre regret exact en une phrase, votre arrêt en une phrase, votre réparation en une phrase — trois lignes, un dossier clos. Si votre part vous semble minuscule à côté de la sienne, écrivez-la quand même : la tawba ne compare pas les parts, elle traite la seule qui vous obéisse.",
        ),
      },
      {
        t: "01:35 — 01:50",
        title: "La munajat écrite et le plan 21 jours",
        objective:
          "À la fin de ce bloc, vous avez écrit votre munajat de pardon en cinq lignes et posé votre plan de vingt et un jours.",
        content: P(
          "La munajat écrite maintenant — le dialogue intime, écrit, jamais relu pour être joli. Cinq lignes, en direct. <strong>1.</strong> Ligne un, la louange vraie : ce dont vous êtes réellement reconnaissant dans votre vie, en vos mots. <strong>2.</strong> Ligne deux, la plainte entière : « je suis fatigué de porter ce dossier depuis… » — la plainte a le droit d’être entière devant Lui, c’est la tradition même de la munajat. <strong>3.</strong> Ligne trois, la demande précise : « lave ce dossier de mon cœur », « donne-moi la force de la réparation utile », « protège la famille de ce que je ne dis plus ». <strong>4.</strong> Ligne quatre, le dépôt : le nom de la personne, remis nommément. <strong>5.</strong> Ligne cinq, l’engagement du jour : le seuil de pardon ou l’acte d’indulgence de cette semaine. On plie la feuille, on la ferme — la munajat se fait, elle ne se perfectionne pas.",
          "Pourquoi la munajat écrite agit : la plainte entière devant Lui est la seule plainte qui ne blesse personne et ne tourne plus en boucle — dite à qui peut la porter, elle cesse d’errer dans la poitrine. Et l’écrit fait le reste : la ligne trois transforme la plainte en demande précise, et une demande précise a un futur — contrairement à une réclamation. <strong>La plainte déposée cesse d’errer : elle devient une demande.</strong> Le plan de vingt et un jours, en trois blocs. Chaque soir, le relevé du poids en une ligne : de zéro à dix, combien le dossier pèse aujourd’hui. Chaque semaine, un acte d’indulgence réel — le mot doux, l’appel rendu, la ṣadaqa, la porte ouverte à demi. Le vingt et unième jour, relire la munajat : la distance parcourue se voit mieux d’un mois de distance.",
          "Une objection honnête : « écrire la plainte, n’est-ce pas la nourrir ? » — non : la nourrir, c’est la répéter sans destinataire ; l’écrire devant Lui la déplace. Et la relecture du jour vingt et un ne réouvre pas le dossier : elle mesure la distance. Cas type : un frère dont le relevé du poids passait de huit à trois en trois semaines — pas parce que l’histoire avait changé, mais parce que le dossier avait changé de lieu. <strong>Micro-instruction :</strong> écrivez vos cinq lignes maintenant — louange, plainte, demande, dépôt, engagement — puis pliez la feuille sans la relire.",
        ),
      },
      {
        t: "01:50 — 02:00",
        title: "Clôture — le cœur déchargé",
        objective:
          "À la fin de ce bloc, vous retenez les trois gestes de la libération et la direction du mois qui vient.",
        content: P(
          "Trois gestes à emporter. Le tri : trois piles — ma part, sa part, le reste — et plus rien de la troisième pile sur votre étagère. L’acte de pardon : écrit ce soir, même sous la forme « je suis prêt à vouloir pardonner » — le cœur descend par paliers, et chaque palier compte. La tawba sur ma part : regret exact, arrêt réel, réparation concrète — c’est elle qui garde le pardon debout. <strong>Le cœur descend par paliers : chaque palier compte.</strong>",
          "Le verset de départ le promettait : celui qui pardonne en voulant être pardonné n’annule pas sa dignité — il la place au bon endroit, devant le bon Juge. La rancune vous retenait à une table que l’autre a quittée depuis longtemps ; la munajat écrite ce soir vous en rend les clés. Et la tradition l’assure : <blockquote>« Jamais un serviteur ne pardonne une offense sans qu’Allah ne l’élève en dignité à cause de cela » — selon le sens du hadith rapporté par Muslim.</blockquote> Le pardon n’appauvrit pas celui qui le donne : il l’élève. <strong>Le pardon n’appauvrit pas : il élève.</strong>",
          "Une dernière ligne à dire ce soir, en vos mots : « Ô Allah, si ce dossier doit se rouvrir, rouvre-le devant Toi, pas dans ma poitrine. » Le replay et les bonus vous attendent. Si un proche vit le même poids et préfère une entrée séculière, la masterclass jumelle universelle travaille la même libération sans vocabulaire religieux. Et pour continuer semaine après semaine — le tadabbur, la munajat, la tawba comme manière de vivre — la formation F1 vous accueille sur vingt-quatre épisodes guidés.",
          "Une dernière limite, dite sans détour : si le dossier rouvre avec force dans les jours qui suivent — images qui reviennent, corps qui se tend —, c’est le signe d’un poids qui demande un accompagnement ; le protocole s’ajoute alors, il ne suffit pas. La paix visée ce soir est réelle, elle n’est pas magique. Que votre cœur dorme léger ce soir.",
        ),
      },
    ],
    bonus: [
      "Le PDF feuille de route 21 jours : le tri du fardeau, les actes de pardon et le relevé du poids.",
      "La fiche « pardon, indulgence, réconciliation » : les trois décisions distinctes et leurs limites de sécurité.",
      "La carte de la munajat de pardon en cinq lignes, avec les formulations d’ouverture.",
      "Le replay intégral accessible 30 jours, avec les timecodes de chaque bloc.",
    ],
    upsellFormation: "formation-1-musulman",
    upsellNote:
      "La formation F1 « Méditer le Coran — Musulman » prolonge ce chemin sur 24 épisodes guidés, avec un module consacré aux versets du pardon et de la tawba. La masterclass jumelle universelle, « Se libérer du poids du passé », travaille la même libération sans vocabulaire religieux — utile pour y inviter un proche. Les deux se complètent sans se répéter.",
  },

  /* ————————————— 3. Écrans — Protocoles L + N (63:9, 103:1-3) ————————————— */
  {
    slug: "mc-ecrans-presence-numerique",
    title: "Écrans : une présence numérique consciente",
    tagline: "Deux heures pour reprendre votre attention en mains : comprendre ce que le scroll fait au cœur, pratiquer le silence, et consacrer ce qui est repris.",
    pillar: "coeur",
    voie: "musulman",
    pairSlug: "mc-ecrans-sans-esclavage",
    audience: "Adultes musulmans saturés de notifications et de scroll",
    duration: 2,
    price: 39,
    method: "Protocole L (Fana standard — l’assise centrale) + N (Munajat du soir — 5 lignes)",
    promise:
      "Une séance de travail sur l’attention volée par les écrans — et sur ce qu’on en fait une fois récupérée : la consacrer. Vous pratiquez en direct l’assise centrale du silence, vous installez des rites de seuil numérique, vous protégez une heure de dhikr et vous repartez avec une munajat du soir et un plan de vingt et un jours. Ni moraline anti-techno, ni détox spectaculaire : un travail de cœur.",
    outcomes: [
      "Mesurer votre attention réelle : décompte des déverrouillages, durées de scroll, moments précis où le téléphone prend le relais.",
      "Expliquer ce que le flux fait à l’âme — dispersion, comparaison, soif sans fin — et pourquoi la volonté seule ne suffit pas.",
      "Pratiquer seul l’assise centrale du silence, vingt minutes, pour réhabituer le cœur à tenir sans stimulation.",
      "Installer vos rites de seuil numérique : avant de déverrouiller, en sortant d’un flux, aux heures sensibles du matin et du soir.",
      "Protéger une heure de dhikr et écrire votre munajat du soir en cinq lignes, dans un plan de vingt et un jours.",
    ],
    forWho:
      "Adultes musulmans saturés de notifications et de scroll, qui sentent que le temps des écrans mange le temps du cœur — la récitation avalée, la munajat repoussée, les enfants observés à travers un écran. Aucun prérequis technique ni spirituel : tout est guidé, tout est traduit. Le téléphone n’est pas diabolisé ici : il servira, il ne régnera pas. Ce n’est pas pour vous si vous cherchez un procès de la technologie ou une méthode de productivité pour scroller plus efficacement. Et si un usage compulsif détruit installément votre travail ou vos nuits, ce travail s’ajoute à un accompagnement — il ne le remplace pas.",
    segments: [
      {
        t: "00:00 — 00:15",
        title: "Accueil — l’attention en miettes",
        objective:
          "À la fin de ce bloc, vous avez mesuré votre dispersion réelle et identifié le moment où votre attention se perd le plus.",
        content: P(
          "Bienvenue. Un test en direct d’abord : combien de fois avez-vous déverrouillé votre téléphone hier ? La plupart des participants ne savent pas — et l’outil le sait mieux que vous. Allez le voir maintenant, cinq secondes, dans le temps d’écran : le chiffre n’est pas une honte, c’est une donnée. Notez-le, nous y reviendrons en fin de séance. <strong>Ce chiffre n’est pas une honte : c’est une donnée.</strong>",
          "La bibliothèque du problème. Le scroll a la structure d’une compulsion : une soif, un geste, un soulagement d’une seconde, une soif renforcée. Le mécanisme est celui des récompenses variables : le fil distribue des contenus imprévisibles — parfois nuls, parfois excellents — et l’imprévisibilité est exactement ce qui cale le système de motivation sur la répétition ; c’est la mécanique de la machine à sous, portée à la poche. Il apporte trois visiteurs qu’on ne lui a pas commandés : la dispersion — l’attention entraînée à changer d’objet toutes les trente secondes ; la comparaison — votre vie réelle contre les vies montées des autres ; et la fatigue de fond, cette impression d’avoir été partout et d’être passé nulle part. <strong>L’imprévisibilité du fil est ce qui fabrique la répétition.</strong>",
          "Cas type : une chargée de projet qui consultait son téléphone soixante-dix fois par jour sans le vouloir — le décompte de l’outil lui a montré que la moitié des ouvertures datait de moins de trois minutes après la précédente. Ce n’était pas une décision répétée : c’était un réflexe de soif, et un réflexe se démonte par un seuil, pas par une résolution.",
          "Une nuance importante d’emblée : le téléphone n’est pas l’ennemi. Il appelle votre mère, il porte le Coran, il dirige les prières. La question de la séance n’est pas « l’écran ou pas l’écran » ; elle est : qui décide — vous, ou le robinet de soif ? <strong>Micro-instruction :</strong> écrivez le moment de votre journée où vous perdez le plus d’attention. Ce moment deviendra votre premier seuil.",
        ),
      },
      {
        t: "00:15 — 00:30",
        title: "Le verset central — ce qui distrait du rappel",
        objective:
          "À la fin de ce bloc, vous reliez le verset de la distraction à votre usage réel des écrans, sans moralisation.",
        content: P(
          "Le verset qui ouvre le travail est étonnamment moderne : <blockquote>« Ô vous qui avez cru ! Que vos biens et vos enfants ne vous distraient pas du rappel d’Allah. Quiconque se laisse ainsi dominer, ce sont eux les perdants. » (63:9)</blockquote> Regardez ce que le verset nomme comme risques : vos biens — un bien ; vos enfants — une bénédiction. Ce qui peut distraire du rappel n’est pas d’abord le mauvais : c’est le légitime. <strong>Ce qui distrait du rappel n’est pas d’abord le mauvais : c’est le légitime.</strong> Tout ce qui est bon peut occuper la place du meilleur. Les écrans sont le cas extrême de cette loi : utiles, légitimes — et capables d’absorber toutes les marges d’une vie.",
          "Le second verset donne la mesure du capital en jeu : <blockquote>« Par le temps ! L’homme est certes en perdition, sauf ceux qui croient, font le bien, s’enjoignent la vérité et s’enjoignent la constance. » (103:1-3)</blockquote> Le temps est juré comme richesse. Le scroll est le prélèvement invisible sur cette richesse : pas d’une traite, mais de trente secondes en trente secondes, jusqu’à ce que les années aient des interstices à la place des journées. La logique spirituelle rejoint la logique cognitive : l’attention est un bien fongible — chaque minute passée dans le flux est une minute retirée au rappel, à la famille, au sommeil, à la réflexion profonde ; il n’existe pas de minute gratuite.",
          "Et la thèse de la séance, dès maintenant : on ne reprend pas l’attention pour rien. Si on arrache du temps au flux sans proposer autre chose au cœur, la soif revient au même robinet. On reprend l’attention pour la consacrer — c’est tout le deuxième volet. Cas type : un étudiant en mémoire qui avait coupé tous les réseaux sociaux et retrouvait sa soif dans les jeux en ligne en trois semaines — le robinet avait changé de nom, pas de fonction. La consécration du temps repris n’est donc pas un supplément pieux : c’est la condition de la tenue.",
          "Une nuance honnête : le verset ne condamne ni les biens ni les enfants — il les remet à leur place, ce qui est une forme de respect. De même, cette séance ne vous demandera pas de jeter votre téléphone ; elle vous demandera de reprendre les décisions. <strong>Micro-instruction :</strong> écrivez en une ligne ce que vous feriez de dix minutes de attention reconquise chaque jour — votre première destination.",
        ),
      },
      {
        t: "00:30 — 00:50",
        title: "Pratique guidée — Protocole L, l’assise centrale",
        objective:
          "À la fin de ce bloc, vous avez tenu vingt minutes d’assise sans stimulation et relevé votre nombre de reprises.",
        content: P(
          "Pratique guidée complète, vingt minutes, avec le Protocole L — fana standard, l’assise centrale. Son objet s’appelle le Point Noir : éteindre le bruit, pas se forger des états. Avant de commencer, un geste concret qui n’est pas un détail : posez le téléphone hors de portée, hors du champ visuel. Un objet en poche se rappelle au corps — vous le sentirez tirer pendant l’assise ; hors de la pièce, il ne parle plus. <strong>Hors de la pièce, il ne parle plus.</strong>",
          "Déroulé, minute par minute : <strong>1.</strong> posture droite et relâchée, les mains posées ; <strong>2.</strong> un seul point d’attention — derrière le sternum ou le bout du nez, choisi une fois pour toutes ; <strong>3.</strong> dix premières minutes assumées comme bruyantes — c’est prévu, ce n’est pas un échec ; chaque notification mentale — un souvenir, une envie de vérifier, un commentaire intérieur — est nommée puis relâchée : « souvenir », « envie », « planification », et retour au point, sans procès, sans gronder ; <strong>4.</strong> les dernières minutes laissent venir un silence plus dense, celui qu’on ne fabrique pas. Le corps qui démange : on remarque, on ne gratte pas si possible. Le bruit qui revient : il revient parce que le silence commence, pas parce que vous échouez.",
          "À la fin, le relevé : combien de reprises, et quelle qualité de silence dans les dernières minutes. Vous venez de tenir vingt minutes sans stimulation — c’est la preuve que cela s’entraîne, et la première pierre de la semaine. Une nuance de sécurité : si une charge émotionnelle remonte pendant l’assise, ne la combattez pas à chaud ; terminez en douceur et, si cela se répète, parlez-en à une personne de confiance. Cas type : un papa qui testait l’assise après le dîner familial — la première semaine, vingt-deux reprises ; la quatrième, onze : le muscle existait, il n’attendait que l’entraînement.",
        ),
      },
      {
        t: "00:50 — 01:05",
        title: "Intégration — les rites de seuil numérique",
        objective:
          "À la fin de ce bloc, vous avez défini vos rites de seuil : avant de déverrouiller, en sortant d’un flux, aux heures sensibles.",
        content: P(
          "Le cœur s’entraîne dans l’assise ; l’attention se défend aux portes. Le Coran pose la question au cœur même de la séance : <blockquote>« Ne méditent-ils pas sur le Coran ? Ou y a-t-il des cadenas sur leurs cœurs ? » (47:24)</blockquote> Le flux est l’art des cadenas : il remplit l’espace où la méditation pourrait se poser. Les rites de seuil sont des serrures inversées — trois, à la taille exacte du quotidien. <strong>Le flux est l’art des cadenas : il remplit l’espace de la méditation.</strong>",
          "<strong>Rite un, avant de déverrouiller :</strong> un souffle, un dhikr court, une question — « pourquoi j’ouvre ? » — dix secondes. La plupart des ouvertures n’ont pas de réponse : elles sont des réflexes de soif. Nommer la raison transforme la moitié des ouvertures en décisions — et laisse les autres au robinet, mais choisies. <strong>Rite deux, en sortant d’un flux :</strong> fermer l’application par une intention nommée — « je ferme » — plutôt que par le nerf du geste suivant. Le passage d’un feed à l’autre sans intervalle est l’endroit où la journée se dissout ; dix secondes de seuil recousent les heures. <strong>Rite trois, les heures sensibles :</strong> la première heure du matin — sans écran, remplacée par le dhikr du matin, trois minutes suffisent pour commencer ; les vingt minutes avant de dormir — hors écran, la munajat du soir y viendra au deuxième volet.",
          "Pourquoi ces rites tiennent là où les résolutions cassent : ils ne demandent pas de la volonté au moment du danger — ils insèrent dix secondes entre l’impulsion et le geste. C’est suffisant : la compulsion vit de l’instantanéité ; ralentie d’un souffle, elle se voit, et ce qui se voit peut se choisir. Cas type : un commercial qui déverrouillait par réflexe en voiture aux feux rouges ; le rite du souffle-question a divisé ces ouvertures par quatre en deux semaines — sans jamais interdire le téléphone.",
          "Et une règle qui garde la séance honnête : l’écran qui sert reste servi — le Coran en ligne, le cours, l’appel à la mère. Ce n’est pas l’outil qu’on assigne, c’est le seuil qu’on installe. <strong>Micro-instruction :</strong> écrivez vos trois rites — avant de déverrouiller, en sortant d’un flux, à l’heure sensible du matin — en une ligne chacun, en vos mots.",
        ),
      },
      {
        t: "01:05 — 01:15",
        title: "Pause — dix minutes sans téléphone",
        objective:
          "À la fin de ce bloc, vous avez vécu une pause réelle sans écran et décompté les appels de votre main.",
        content: P(
          "Dix minutes de pause, avec un cadre : l’écran reste hors de la salle, au lieu que vous lui avez assigné tout à l’heure. C’est l’expérience réelle de ce que nous venons de poser — le seuil n’est pas une théorie, c’est un mouvement de main.",
          "Pendant ces dix minutes : marcher, regarder par la fenêtre, boire de l’eau, ou simplement rester assis sans rien faire. Vous savez déjà ce qui va arriver — la main cherchera la poche. Comptez les fois. Ce décompte est une donnée, pas une honte : il dit exactement où en est l’entraînement, et il descendra de semaine en semaine sans que vous y pensiez.",
          "Profitez-en aussi pour observer quelque chose de rare : ce que fait le silence à une idée. Beaucoup de participants rapportent qu’une idée simple arrive dans ces dix minutes — la réponse au mail espéré, la phrase juste pour une conversation. Ce n’est pas de la magie : le mental, privé de distraction, termine les dossiers ouverts. Nous reprenons au signal.",
        ),
      },
      {
        t: "01:15 — 01:35",
        title: "L’heure du dhikr protégée et la munajat du soir",
        objective:
          "À la fin de ce bloc, vous avez choisi votre heure de dhikr protégée et écrit votre munajat du soir en cinq lignes.",
        content: P(
          "Deuxième volet : donner au temps repris sa destination. Choisissez d’abord l’heure protégée — le créneau réaliste de quinze à vingt minutes que votre semaine peut vraiment tenir : après ʿIshā’ pour beaucoup, après Fajr pour ceux qui se lèvent tôt. L’heure protégée a trois propriétés : un créneau écrit, un lieu fixé, une durée honnête — mieux vaut quinze minutes tenues que quarante rêvées. <strong>Mieux vaut quinze minutes tenues que quarante rêvées.</strong>",
          "Son contenu est simple : le dhikr du soir — la langue qui éveille avec l’istighfār, l’attention qui suit, puis quelques minutes de silence. Ce n’est pas une prouesse : c’est une infusion quotidienne qui redonne au cœur sa densité, celle que le flux dilue tous les jours. Pourquoi le créneau écrit fait toute la différence : une intention sans créneau se dispute chaque soir au flux, et le flux gagne par défaut ; un créneau écrit décide une fois pour toutes, et la soirée n’a plus de vote à organiser. C’est la même mécanique que le rendez-vous médical : fixé, il arrive ; flou, il recule.",
          "Puis le Protocole N, la munajat du soir en cinq lignes, écrite en direct maintenant : <strong>1.</strong> ligne un, la louange vraie ; <strong>2.</strong> ligne deux, la plainte entière — « je suis fatigué de la dispersion, rends-moi mon attention » ; <strong>3.</strong> ligne trois, la demande précise ; <strong>4.</strong> ligne quatre, le dépôt de la journée, écrans compris ; <strong>5.</strong> ligne cinq, l’engagement de demain — le seuil du matin. On plie, on ferme, on ne relit pas. La munajat reprend au cahier ce que le flux avait pris au cœur — ligne par ligne, soir après soir.",
          "Une objection honnête : « et les soirées où tout tombe ? » — le créneau se réduit, il ne disparaît pas : trois minutes d’istighfār au lit valent mieux qu’un créneau abandonné ; le plan plie, il ne casse pas. Cas type : une infirmière de nuit qui a fixé son heure protégée au réveil, quinze minutes après le café — l’heure protégée n’a pas d’heure canonique, elle a une heure vraie. <strong>Micro-instruction :</strong> écrivez votre créneau — jour, heure, lieu, durée — et la première ligne de votre munajat de ce soir.",
        ),
      },
      {
        t: "01:35 — 01:50",
        title: "Le plan 21 jours — attention rendue",
        objective:
          "À la fin de ce bloc, vous avez écrit votre plan de vingt et un jours : mesure, seuils, heure protégée et plage d’écran assignée.",
        content: P(
          "Le plan de vingt et un jours, en quatre blocs écrits ce soir. <strong>1.</strong> Bloc un, la mesure : relever les déverrouillages de base chaque soir pendant la première semaine — pas pour se noter, pour voir le muscle grandir. <strong>2.</strong> Bloc deux, les seuils : avant de déverrouiller — souffle, dhikr court, question ; en sortant d’un flux — l’intention nommée ; les deux heures sensibles protégées — la première du matin, les vingt minutes du soir. <strong>3.</strong> Bloc trois, l’heure de dhikr protégée : créneau, lieu, durée — écrits, avec le contenu simple du soir : istighfār, attention, munajat. Si un soir tombe, il tombe : le plan ne se rachète pas, il reprend au créneau suivant.",
          "<strong>4.</strong> Bloc quatre, la plage d’écran assignée — la règle la plus libératrice de la séance : pas interdite, assignée. Un créneau choisi, par exemple trente minutes après le dîner, où la consommation choisie a droit de cité. Ce qui est assigné quitte les interstices : le feed ne remplira plus les trous, parce que les trous seront occupés. <strong>Ce qui est assigné quitte les interstices.</strong> Chaque semaine, relire les relevés et ajuster un seul paramètre — le créneau, la durée, un seuil. Un seul : les plans qui changent tout en même temps ne changent rien.",
          "Le verset 59:18 met ce relevé en orbite : <blockquote>« Ô vous qui avez cru ! Craignez Allah. Que chaque âme voie bien ce qu’elle a avancé pour demain. » (59:18)</blockquote> Le relevé d’attention est exactement cela : voir, chaque soir, ce qu’on a avancé — et le corriger sans se punir. Cas type : un enseignant qui a gardé son créneau de feed mais l’a assigné après Maghrib ; en trois semaines, ses relevés ont montré la mécanique entière — les déverrouillages impulsive ont suivi le créneau au lieu de le précéder. L’assignation déplace, elle ne supprime pas.",
          "Une nuance honnête : la première semaine, les chiffres peuvent monter — vous voyez enfin ce qui existait déjà ; c’est le prix de la mesure, pas le signe d’une aggravation. <strong>Micro-instruction :</strong> écrivez vos quatre blocs sur une page — mesure, seuils, heure protégée, plage assignée — chacun en une ligne datée.",
        ),
      },
      {
        t: "01:50 — 02:00",
        title: "Clôture — consacrer ce qui est repris",
        objective:
          "À la fin de ce bloc, vous retenez les trois gestes du travail et vous avez comparé vos chiffres du début.",
        content: P(
          "Reprenez le chiffre du début — vos déverrouillages d’hier. Vous n’allez pas le diviser par deux ce soir, et ce n’est pas le but. Le but est devant vous : trois gestes qui, tenus vingt et un jours, rendent au cœur ce que le robinet prenait. Le seuil : dix secondes avant chaque déverrouillage — souffle, dhikr, question. L’assise : vingt minutes, trois fois par semaine au minimum, le Point Noir qui désaltère autrement. L’heure protégée : le créneau écrit où le temps repris est consacré — dhikr, munajat, silence. <strong>Trois gestes tenus rendent au cœur ce que le robinet prenait.</strong>",
          "Le verset du soir le disait : ce qui distrait du rappel n’est pas le mauvais, c’est le légitime qui occupe la place. Vous n’avez pas à renoncer à vos biens ni à vos enfants — ni à votre téléphone ; vous avez à rendre au rappel sa place, et le cœur reprendra ce qu’il a toujours su faire : s’apaiser. Et la tradition rappelle le capital en jeu : <blockquote>« Deux bienfaits auxquels bien des gens ne prêtent pas attention : la santé et le temps libre » — selon le sens du hadith rapporté par al-Bukhârî.</blockquote> Le temps libre est précisément ce que le flux prélève sans reçu : <strong>le reconquérir est un acte de comptabilité spirituelle, pas une performance digitale.</strong>",
          "Le replay et les bonus vous attendent. Si un proche préfère une entrée séculière — sans vocabulaire religieux —, la masterclass jumelle universelle travaille la même reconquête de l’attention. Et pour installer la méditation coranique dans tout le temps repris, la formation F1 déploie la méthode sur vingt-quatre épisodes guidés.",
          "Une dernière limite, dite une fois : si l’usage de l’écran détruit installément votre travail, vos nuits ou vos relations — incapacité de vous arrêter malgré des conséquences graves —, ce travail s’ajoute à un accompagnement spécialisé, il ne le remplace pas. Que votre attention redevienne un dépôt confié — elle l’a toujours été.",
        ),
      },
    ],
    bonus: [
      "Le PDF feuille de route 21 jours : rites de seuil, plage d’écran assignée et heure de dhikr protégée.",
      "L’audio guidé de l’assise centrale (20 minutes), à utiliser à la place de la première session du matin.",
      "La fiche « décompte d’attention » : le protocole d’une semaine de mesure, sans application supplémentaire.",
      "Le replay intégral accessible 30 jours, avec les timecodes de chaque bloc.",
    ],
    upsellFormation: "formation-1-musulman",
    upsellNote:
      "La formation F1 « Méditer le Coran — Musulman » transforme le temps repris aux écrans en parcours de méditation coranique : 24 épisodes guidés, dont un module entier sur la munajat du soir. La masterclass jumelle universelle, « Écrans sans esclavage », offre la même reconquête de l’attention en entrée séculière. Les deux se prêtent à un travail en couple ou entre amis.",
  },

  /* ————————————— 4. Sommeil — Adhkār du soir (25:47, 39:42) ————————————— */
  {
    slug: "mc-dormir-en-paix-nuit-apaisee",
    title: "Dormir en paix : la nuit apaisée",
    tagline: "Deux heures pour confier vos nuits : un rituel du coucher adouci, un dhikr lent qui allonge l’expiration, et une réponse douce aux réveils nocturnes.",
    pillar: "coeur",
    voie: "musulman",
    pairSlug: "mc-sommeil-retrouver-la-nuit",
    audience: "Adultes musulmans aux nuits agitées",
    duration: 2,
    price: 39,
    method: "Adhkār du soir (Protocole N + S adaptés) + hygiène du sommeil",
    promise:
      "Une séance de travail sur la nuit : le ruminage qui retarde l’endormissement, le corps qui ne lâche pas, les réveils à trois heures du matin. Vous apprenez le dhikr lent qui allonge l’expiration, vous construisez votre rituel du coucher adouci autour des adhkār du soir et d’une munajat en cinq lignes, et vous repartez avec un plan de vingt et un jours. La médecine garde le premier mot si l’insomnie s’est installée : ici, on confie et on apaise.",
    outcomes: [
      "Identifier ce qui tient vos nuits : ruminage du soir, écrans tardifs, corps en alerte ou réveils à répétition — et repérer le signal qui demande un médecin.",
      "Pratiquer le dhikr lent allongeant l’expiration, allongé, jusqu’à sentir le corps descendre vers le sommeil.",
      "Construire votre rituel du coucher adouci en trois étapes, adossé aux adhkār du soir et à l’hygiène réaliste du sommeil.",
      "Écrire votre munajat de cinq lignes à confier avant de dormir, et savoir occuper les réveils nocturnes sans allumer l’alarme intérieure.",
      "Dérouler votre plan de vingt et un jours : clôture du jour, dhikr du lit, relevé du matin d’une ligne.",
    ],
    forWho:
      "Adultes musulmans aux nuits agitées — difficulté à s’endormir, réveils nocturnes, matins sans repos. Important d’abord : si l’insomnie dure depuis plus de quelques semaines, si elle abîme vos journées, ou si un traitement est en cours, commencez par un médecin ; cette masterclass accompagne, elle ne remplace ni diagnostic ni traitement, et les relevés que vous y apprendrez serviront précisément à ce rendez-vous. Ce n’est pas pour vous si vous attendez une promesse d’endormissement garanti : le sommeil ne se commande pas — il se confie. C’est l’exact propos de la séance.",
    segments: [
      {
        t: "00:00 — 00:15",
        title: "Accueil — vos nuits ont une histoire",
        objective:
          "À la fin de ce bloc, vous avez décrit votre nuit type et vous connaissez les critères qui imposent un avis médical.",
        content: P(
          "Bienvenue. Avant tout propos, une règle de la maison : la nuit est un terrain médical autant que spirituel. Si l’insomnie dure depuis plus de trois semaines, si les journées s’effondrent, si des ronflements avec pauses respiratoires sont rapportés par l’entourage — le premier rendez-vous est chez le médecin, pas dans une masterclass. Ce que nous construisons ce soir accompagne et prépare ; il ne remplace pas. C’est dit, et on travaille. <strong>La nuit est un terrain médical autant que spirituel.</strong>",
          "La bibliothèque du problème. Les nuits agitées ont trois mécanismes dominants. Le ruminage du soir : le jour rejoué, les phrases reformulées, les dossiers qui s’ouvrent précisément quand la lumière s’éteint — le narrateur profite du silence. Le corps en alerte : caféine tardive, écrans qui repoussent l’heure, journées sans vraie descente — le corps n’a pas reçu le signal. Et le cercle de la surveillance : moins je dors, plus je surveille ; plus je surveille, moins je dors. C’est ce cercle que la séance démonte — non pas en forçant le sommeil, mais en cessant de l’assaillir. Les trois se combinent souvent : le ruminage retarde, la lumière et la caféine repoussent, la surveillance achève — et chaque nuit agitée nourrit la peur de la suivante, qui devient le vrai moteur de l’insomnie. <strong>Le cercle de la surveillance est le pire ennemi de la nuit.</strong>",
          "Pourquoi le forçage échoue : le sommeil n’est pas une commande — c’est un processus qui descend quand les conditions sont réunies ; vouloir dormir active l’alerte, et l’alerte est l’exact contraire du sommeil. Toute la méthode de ce soir agit sur les conditions, jamais sur la commande. Cas type : un contrôleur aérien qui comptait ses heures de sommeil perdues chaque nuit — le compteur était la moitié du problème ; le relevé neutre du matin, sans calcul, a desserré le cercle en dix jours.",
          "<strong>Micro-instruction :</strong> écrivez comment s’est passée votre nuit d’hier, une ligne honnête — sans calcul d’heures, sans verdict. C’est la première donnée de votre relevé, et elle servira de point de comparaison au jour vingt et un.",
        ),
      },
      {
        t: "00:15 — 00:30",
        title: "Enseignement — la nuit comme don",
        objective:
          "À la fin de ce bloc, vous relisez le sommeil comme un don reçu et un dépôt confié, et non comme une performance.",
        content: P(
          "Le verset qui cadre la séance : <blockquote>« C’est Lui qui a fait de la nuit pour vous un vêtement, et du sommeil un repos, et qui a fait du jour un retour à la vie. » (25:47)</blockquote> Regardez l’image : le sommeil est un vêtement. On ne coud pas un vêtement en le fixant ; on se laisse couvrir. Toute la séance tient dans ce renversement : le sommeil n’est pas une réussite à forcer, c’est un don à recevoir — et l’agitation nocturne est souvent une tentative de coudre. <strong>Le sommeil est un vêtement : on se laisse couvrir, on ne le coud pas.</strong>",
          "Le second verset va plus loin encore : <blockquote>« Allah reçoit les âmes au moment de leur mort, et celles qui ne meurent pas, pendant leur sommeil. Il retient celles dont Il a décrété la mort, et renvoie les autres jusqu’à un terme fixé. » (39:42)</blockquote> Chaque nuit, l’âme est remise ; chaque matin, elle est rendue. Dormir est le tawakkul le plus littéral de la journée : on confie sa vie, on la reçoit rendue. Celui qui confie sa vie chaque nuit peut confier ses dossiers la même veille — c’est exactement le travail de ce soir. La logique spirituelle désarme la logique du contrôle : vous n’êtes pas le garant de votre nuit, vous en êtes le confiant ; cette redistribution des rôles est la seule qui apaise, parce qu’elle est vraie avant d’être utile.",
          "La conséquence pratique : la lutte est le problème. On ne gagnera pas contre l’insomnie en la frappant ; on cesse de la nourrir en préparant, en confiant, en laissant. Le Prophète ﷺ enseignait des adhkār du soir pour poser la journée avant de dormir : nous les adaptons ici en version adoucie, à la taille de votre fatigue. Cas type : une mère de famille qui restait debout à vérifier trois fois les alarmes et le thermomètre du bébé — le rituel de clôture du soir, papier et adhkār, a rendu la vérification unique au lieu de triple : la nuit a suivi.",
          "Une nuance honnête : confier n’est pas garantir — certaines nuits resteront courtes pour des raisons réelles (enfants, travail posté, douleur) ; la méthode ne promet pas huit heures, elle promet de retirer à la lutte sa part du problème. <strong>Micro-instruction :</strong> écrivez en une ligne ce que vous voulez confier cette nuit, en vos mots — c’est la première munajat de la séance, une phrase suffira.",
        ),
      },
      {
        t: "00:30 — 00:50",
        title: "Pratique guidée — le dhikr lent, allongé (20 min)",
        objective:
          "À la fin de ce bloc, vous savez mener le dhikr lent allongé dont l’expiration allongée fait descendre le corps.",
        content: P(
          "Pratique guidée complète, vingt minutes, allongée — comme vous la referez ce soir au lit. Installez-vous : couverture, coussin sous les genoux si le dos le demande, téléphone hors de la chambre ou face vers le bas et silencieux. <strong>1.</strong> Le souffle d’abord, naturel, observé sans le corriger pendant une minute. <strong>2.</strong> Puis le dhikr lent : une formule courte — l’istighfār convient parfaitement — posée une fois par expiration, et l’expiration s’allonge d’elle-même, séance après séance, nuit après nuit. <br> <strong>3.</strong> Dix minutes de dhikr lent : la formule sur l’expiration, le corps qui descend — pieds, jambes, dos, mâchoire, front, vérifiés un à un dans l’ordre. <br> <strong>4.</strong> Dix minutes de silence total : plus de formule, plus d’effort, seulement la nuit et le souffle.",
          "Ce qui se passe mécaniquement : l’expiration longue est le frein du système d’alerte — le corps descend un degré à chaque souffle rendu. Et le dhikr occupe le narrateur : la langue et l’attention sont employées, le ruminage perd son poste. Ce n’est pas une astuce d’endormissement garanti ; c’est une porte ouverte — et, étrangement, le sommeil n’entre presque jamais quand on le sommons, et entre presque toujours quand on cesse de le surveiller. <strong>L’expiration longue est le frein du système d’alerte.</strong>",
          "Si le sommeil vient en plein exercice, ne le contrariez pas — c’est la réussite de la séance, pas son interruption. Cas type : un chauffeur routier qui refaisait les dix minutes de dhikr lent après chaque postée de nuit — pas toujours pour dormir, souvent pour couper le jour de la nuit ; la formule est devenue sa frontière, et le sommeil a suivi la frontière.",
        ),
      },
      {
        t: "00:50 — 01:05",
        title: "Intégration — hygiène et rituel du coucher",
        objective:
          "À la fin de ce bloc, vous avez ajusté votre hygiène du sommeil au réel et esquissé votre rituel du coucher en trois étapes.",
        content: P(
          "Le corps d’abord — hygiène réaliste, pas militaire. La lumière baisse une heure avant le coucher : le corps lit la lumière, pas l’horloge. Les écrans hors du lit : le lit garde deux fonctions — dormir et l’intimité du couple ; le feed y est un invité encombrant. La caféine coupée à heure fixe — pour beaucoup, après quatorze heures ; le corps la garde plus longtemps qu’on ne le sent. Et l’heure de coucher régulière, même le week-end : le sommeil aime les habitudes plus que les rattrapages. <strong>Le corps lit la lumière, pas l’horloge.</strong>",
          "Le rituel du coucher adouci, en trois étapes, ce soir esquissé. <strong>1.</strong> Étape un, clôturer le jour : une ligne écrite de ce qui reste en suspens — la tâche non faite, la conversation à avoir — le papier garde, la tête lâche ; c’est le secret le mieux gardé du ruminage du soir. <strong>2.</strong> Étape deux, le seuil des ablutions : le wudū’ comme passage — l’eau ferme la journée comme le seuil ferme une porte. <strong>3.</strong> Étape trois, les adhkār au lit : les formules du soir que le Prophète ﷺ enseignait, prises en version adoucie — trois suffisent, dites lentement, sans obligation de tout dire ; le dhikr lent que vous venez de pratiquer les porte.",
          "Parmi ces formules, le verset du Trône tient la première place : <blockquote>« Allah, nulle divinité à part Lui, le Vivant, Celui qui subsiste par Lui-même. Ni somnolence ni sommeil ne Le saisissent. » (2:255)</blockquote> Et selon le sens du hadith rapporté par al-Bukhârî, qui récite ce verset en se couchant se trouve sous la garde d’Allah jusqu’au matin : <strong>le verset qui veille quand vous ne veillez plus.</strong> C’est exactement la posture que la nuit demande : le gardiennage confié, pas la surveillance exercée. Trois formules lentes suffisent — le verset du Trône, une formule de louange, une formule de demande.",
          "La munajat de cinq lignes rejoindra le rituel au deuxième volet. Pour l’instant, retenez la colonne vertébrale : clôturer, seuil, adhkār — trois étapes, dix minutes au total, ni plus ni moins solennelles que la nuit qu’elles préparent. Une objection honnête : les soirs très tardifs existent — le rituel se réduit à sa ligne écrite et à une formule ; la continuité compte plus que la longueur. <strong>Micro-instruction :</strong> écrivez vos trois étapes avec leur heure, et choisissez vos trois formules du soir dès ce soir.",
        ),
      },
      {
        t: "01:05 — 01:15",
        title: "Pause — écouter le corps",
        objective:
          "À la fin de ce bloc, vous avez relevé l’état du corps après le dhikr lent — le repère que vous chercherez ce soir.",
        content: P(
          "Dix minutes de pause réelle : se lever, marcher, boire, sans téléphone — la salle n’a pas besoin d’un écran de plus, et vos yeux non plus à cette heure-ci de la séance.",
          "Pendant la pause, une seule observation : quel est l’état du corps après vingt minutes de dhikr lent ? Plus lourd, plus chaud, plus lent — c’est le repère que vous chercherez au lit ce soir : ce degré de descente est le signe que la porte est ouverte. Certains participants le reconnaissent immédiatement, d’autres le découvrent sur quelques nuits ; les deux rythmes conviennent.",
          "Une remarque pour la route : ne transformez pas ce repère en performance. « Je dois descendre » est exactement le genre d’ordre que le sommeil désobéit. Le repère se note, il ne se commande pas. Nous reprenons au signal.",
        ),
      },
      {
        t: "01:15 — 01:35",
        title: "Munajat du soir et réveils nocturnes",
        objective:
          "À la fin de ce bloc, vous avez écrit votre munajat de cinq lignes et acquis le protocole des réveils nocturnes.",
        content: P(
          "Deuxième volet. La munajat du soir d’abord — le Protocole N adapté à la nuit : cinq lignes, écrites dans le rituel, après les adhkār. <strong>1.</strong> Ligne un, la louange vraie de la journée. <strong>2.</strong> Ligne deux, la plainte entière — « cette journée m’a fatigué, je la dépose » : la munajat est le lieu où la plainte a droit de cité, c’est pourquoi elle vide la poitrine mieux que le plaid. <strong>3.</strong> Ligne trois, la demande précise : « donne-moi un repos qui répare », pas « fais que je dorme huit heures » — on demande, on ne passe pas commande. <strong>4.</strong> Ligne quatre, le dépôt des dossiers, nommés. <strong>5.</strong> Ligne cinq, la remise de la nuit : « ma vie est à Toi cette nuit, rends-la-moi au matin » — le verset 39:42 dit exactement cela, en plus juste. On ferme la feuille, on dort.",
          "Les réveils nocturnes ensuite — le moment où tout peut se perdre en dix secondes de lumière et de calcul. Le protocole des trois minutes : pas de lumière forte, pas d’heure consultée ; trois souffles longs, une formule courte, puis l’invocation douce. Si le sommeil revient — il revient souvent, parce qu’on n’a pas allumé l’alarme intérieure — tant mieux. S’il ne revient pas : une tranche de récitation lente transforme la veille en petite nuit spirituelle — vous perdez du sommeil, pas la paix ; et cette paix rend le matin habitable. <strong>Vous perdez du sommeil, pas la paix.</strong>",
          "Et pour ces veilles qui durent, le Coran leur donne une dignité : <blockquote>« Et durant une partie de la nuit, veille en prière sur elle — c’est une action surérogatoire : peut-être que ton Seigneur te ressuscitera dans une station digne de louange. » (17:79)</blockquote> La partie de la nuit où vous êtes debout n’est pas toujours une panne : remplie de récitation lente, elle devient une prière de nuit — la tradition appelle cela qiyām al-layl. Ce n’est pas une consigne : c’est une porte — si la veille vient, elle peut être habitée.",
          "Une nuance honnête : ne transformez pas chaque réveil en devoir — la veille habitée est une option, pas une obligation ; la nuit suivante garde ses droits. Et si les réveils s’accompagnent d’angoisse persistante, d’idées noires ou d’une fatigue qui s’installe, le médecin reprend sa place de premier relais. <strong>Micro-instruction :</strong> écrivez les trois minutes du protocole sur une carte — trois souffles, une formule, l’invocation douce — posée sur la table de nuit.",
        ),
      },
      {
        t: "01:35 — 01:50",
        title: "Le plan 21 jours — la nuit, pas à pas",
        objective:
          "À la fin de ce bloc, vous avez écrit votre plan de vingt et un jours et posé son critère de réussite.",
        content: P(
          "Le plan de vingt et un jours, en trois blocs. <strong>1.</strong> Bloc un, la clôture du jour : une heure de coucher régulière choisie cette semaine, la lumière qui baisse, l’écran hors du lit, la ligne écrite des dossiers en suspens — quatre gestes, dix minutes, chaque soir. <strong>2.</strong> Bloc deux, le rituel adouci : les ablutions comme seuil, les adhkār du soir en version adoucie — trois formules lentes —, puis le dhikr lent de quinze minutes au lit avec l’audio guidé les premières semaines, puis la munajat fermée. <strong>3.</strong> Bloc trois, le relevé du matin : une ligne — facilité d’endormissement de zéro à dix, réveils notés sans calcul d’heures, humeur du matin. <strong>Le relevé du matin se fait sans calcul d’heures.</strong>",
          "Semaine deux : ajuster un seul paramètre — l’heure, la caféine, ou l’écran ; jamais les trois ensemble, c’est le moyen le plus sûr de ne rien savoir. Semaine trois : relire les relevés. La tendance compte, pas la nuit parfaite — les nuits seront toujours inégales ; ce qui change, c’est leur rareté et leur coût. Cas type : un cadre dont les relevés de la première semaine semblaient catastrophiques ; la relecture à trois semaines a montré la vraie courbe — deux nuits réussies la première, six la troisième. La tendance ne se voit qu’à distance : c’est pourquoi on relit, et qu’on ne juge pas chaque matin.",
          "Et le critère médical, écrit noir sur blanc : si après trois semaines sérieuses les relevés ne bougent pas, prenez-les — ils sont une donnée excellente — et prenez rendez-vous chez le médecin. Le plan n’aura pas échoué : il aura fait son travail de cartographie. <strong>Le plan ne remplace jamais un avis médical : il prépare la consultation.</strong>",
          "Une nuance honnête pour les horaires décalés : postés de nuit, jeunes parents, aidants — le plan s’adapte aux fenêtres réelles de sommeil, pas à l’horaire social ; la régularité se prend là où votre vie la permet. <strong>Micro-instruction :</strong> écrivez vos trois blocs en une page, datés du jour — et relevez déjà la ligne du matin pour demain.",
        ),
      },
      {
        t: "01:50 — 02:00",
        title: "Clôture — confier, c’est déjà dormir",
        objective:
          "À la fin de ce bloc, vous retenez les trois gestes de la nuit et vous repartez avec votre première munajat fermée.",
        content: P(
          "Trois gestes à emporter ce soir. Le dhikr lent : la formule sur l’expiration qui s’allonge, le corps qui descend, le narrateur qui perd son poste — quinze minutes au lit, pas une performance. Le rituel adouci : clôturer le jour sur le papier, passer le seuil des ablutions, dire les adhkār — trois suffisent. L’invocation douce des réveils : trois souffles, une formule, la veille transformée en petite nuit de dhikr si le sommeil tarde. <strong>Trois gestes, dix minutes : la nuit redevient un lieu confié.</strong>",
          "Le verset du début le promettait : le sommeil est un vêtement posé sur vous par Celui qui l’a fait. Votre travail de la nuit n’est pas de le coudre — il est de vous laisser couvrir : <strong>le sommeil se reçoit, il ne se commande pas.</strong> Et chaque matin, l’âme rendue est un renouvellement du dépôt : vous vous réveillez confié. Cas type de fin de séance : la participante qui rapportait non pas des nuits parfaites, mais des nuits où le réveil de trois heures ne déclenchait plus de calcul — la peur du réveil avait quitté la nuit avant la nuit : c’est exactement le signe que le cercle est démonté. Ce résultat ne se voit jamais la première nuit : il se relit dans les relevés, à trois semaines de distance — c’est pourquoi le plan demande de la patience et pas de la performance.",
          "Dites votre munajat ce soir, la feuille fermée. Le replay et les bonus vous attendent. Si un proche préfère une entrée séculière, la masterclass jumelle universelle travaille le même apaisement nocturne sans vocabulaire religieux. Et pour faire du soir un rendez-vous stable de méditation et de munajat toute l’année, la formation F1 déploie la méthode sur vingt-quatre épisodes guidés.",
          "Une dernière limite, dite une fois : si l’insomnie s’installe malgré trois semaines de travail sérieux, ou si la fatigue abîme vos journées, le médecin est le relais — et vos relevés seront sa meilleure première page. La méthode accompagne la nuit ; elle ne la possède pas. Que votre nuit soit remise entre de bonnes mains — elle l’a toujours été.",
        ),
      },
    ],
    bonus: [
      "Le PDF feuille de route 21 jours : le rituel du coucher en trois étapes et le relevé du matin.",
      "L’audio guidé du dhikr lent (20 minutes), à lancer au lit pour les premières semaines.",
      "La fiche « réveils nocturnes » : le protocole des trois minutes, à poser sur la table de nuit.",
      "Le replay intégral accessible 30 jours, avec les timecodes de chaque bloc.",
    ],
    upsellFormation: "formation-1-musulman",
    upsellNote:
      "La formation F1 « Méditer le Coran — Musulman » fait du soir un rendez-vous stable : 24 épisodes guidés, dont un module entier sur la munajat et les adhkār du soir. La masterclass jumelle universelle, « Retrouver la nuit », offre le même apaisement du sommeil en entrée séculière — utile aussi pour un proche réticent au vocabulaire religieux.",
  },

  /* ————————————— 5. Parler en public — Protocoles B + U (13:28, 9:129) ————————————— */
  {
    slug: "mc-parler-en-public-baraka",
    title: "Parler en public avec baraka",
    tagline: "Deux heures pour transformer le trac en présence : préparer comme si tout dépendait de vous, parler comme si tout était déjà confié.",
    pillar: "pro",
    voie: "musulman",
    pairSlug: "mc-parler-en-public-presence",
    audience: "Professionnels musulmans appelés à s’exprimer devant un auditoire",
    duration: 2,
    price: 79,
    method: "Protocole B (Anxiété — La Présence Apaisante) + U (Tawakkul — recentralisation)",
    promise:
      "Une séance de travail pour professionnels appelés à prendre la parole — réunions, soutenances, formations, khutba. Vous comprenez la mécanique du trac, vous pratiquez l’apaisement par la présence avant de monter, vous déposez le résultat par la recentralisation du tawakkul, et vous repartez avec un rituel de scène, une échelle d’exposition progressive et un plan de vingt et un jours. La baraka ne se force pas : elle suit l’intention sincère et la préparation loyale.",
    outcomes: [
      "Lire votre trac comme un corps qui se prépare : l’expliquer en vos mots, sans le prendre pour une preuve d’incompétence.",
      "Pratiquer l’apaisement par la présence en version longue et sa version de scène en deux minutes, avant chaque montée.",
      "Dérouler la recentralisation du tawakkul sur une intervention réelle : influence, partage, contrôle — et déposer la troisième liste par écrit.",
      "Poser votre intention sincère et conduire les quatre-vingt-dix premières secondes d’une intervention : ancrage, premier mot, débit, silences.",
      "Bâtir votre échelle d’exposition en cinq paliers bénis et votre plan de vingt et un jours, avec le débrief en trois lignes.",
    ],
    forWho:
      "Professionnels musulmans qui s’expriment devant un auditoire — managers, enseignants, consultants, formateurs, imams — et qui paient leur trac en insomnies de veille, en voix qui se pressent ou en occasions évitées. Aucun niveau requis : les pratiques sont guidées et les versets traduits. Important : si l’anxiété de performance déclenche des attaques de panique répétées ou vous fait fuir des occasions majeures de façon installée, consultez un psychothérapeute ; ce travail accompagne, il ne remplace pas un suivi. Ce n’est pas pour vous si vous cherchez du charisme rapide sans travail du cœur ni du corps : ici, on travaille les deux, et l’intention avant tout.",
    segments: [
      {
        t: "00:00 — 00:15",
        title: "Accueil — le trac n’est pas un défaut",
        objective:
          "À la fin de ce bloc, vous relisez le trac comme une mobilisation du corps et vous avez écrit votre terrain de travail.",
        content: P(
          "Bienvenue. La relecture qui fonde la séance : le trac n’est pas un défaut de fabrication. Cœur qui accélère, souffle qui se raccourcit, mains qui s’agitent — ce n’est pas la preuve que vous allez échouer : c’est le corps qui se mobilise, exactement comme la veille d’un heureux événement. Le circuit est le même ; les deux différences tiennent dans l’interprétation — « je vais échouer » — et dans l’absence de rituel. Cette séance corrige les deux : elle réinterprète, puis elle outille. <strong>Le trac n’est pas un défaut : c’est le corps qui se prépare.</strong>",
          "Pourquoi la réinterprétation n’est pas de la psychologie de salon : l’activation qui monte avant une prise de parole mobilise du glucose, aiguise les sens, met le corps à disposition — c’est un carburant, pas une panne. Ce qui décide de son effet, ce n’est pas son intensité : c’est son étiquette. Supprimer le signal le renforce ; le relire comme une préparation le met au service de la voix. <strong>L’étiquette posée sur la vague décide de ce qu’elle porte.</strong> Restent les deux visages du trac. Le blocage : le noir moment, les mots absents — le corps figé devant un auditoire qu’il perçoit comme un jury. La précipitation : parler trop vite pour finir au plus tôt — le corps fuit en avançant. Même racine : la scène est devenue un tribunal où se jouerait votre valeur — or elle ne s’y joue pas, et le Protocole U en fera le dépôt. <strong>La scène n’est pas un tribunal : c’est un lieu de service.</strong>",
          "Cas type : un ingénieur promotionné qui évitait depuis deux ans d’animer la réunion hebdomadaire — il envoyait un mail à la place, et le mail n’a jamais remplacé la voix. Sa première victoire a précédé tout outil : le cœur qui battait était un corps qui se mettait à l’ouvrage, pas une alerte de naufrage. Le rituel est venu après ; l’évitement a commencé à céder dès la relecture — ce qui retient devant la scène n’est pas la difficulté de parler : c’est le verdict redouté.",
          "Une règle de sécurité, dite une fois pour toutes : si le trac déclenche des attaques de panique répétées ou vous fait fuir des occasions majeures de façon installée, un psychothérapeute est le bon relais — cette masterclass accompagne, elle ne remplace pas un suivi. <strong>Micro-instruction :</strong> écrivez votre prochaine prise de parole réelle — la réunion, le cours, la khutba — avec sa date ; il sera le terrain de toute la séance — pratique, recentralisation, paliers.",
        ),
      },
      {
        t: "00:15 — 00:30",
        title: "Enseignement — la niyya et le dépôt",
        objective:
          "À la fin de ce bloc, vous reliez intention sincère, préparation loyale et dépôt confié — le cadre complet du travail.",
        content: P(
          "La niyya d’abord — l’intention qui déplace tout. Pourquoi parlez-vous ? Pour servir, enseigner, réparer, faire passer une vérité utile. Un auditoire sent, plus vite qu’on ne croit, la différence entre celui qui se montre et celui qui donne — et l’oreille de la salle distingue mieux que le discours. La conséquence spirituelle est libératrice : si vous parlez pour donner, le regard des gens redevient un feedback — utile, parfois blessant, jamais un jugement dernier. <strong>La valeur ne se joue pas sur la scène.</strong> La scène est un lieu de service : elle n’attend pas la perfection, elle attend le don.",
          "L’image de la tradition : on noue d’abord sa monture, puis on confie — les deux temps, dans cet ordre. Préparer comme si tout dépendait de vous — le contenu, les répétitions à voix haute, les questions probables. Puis déposer comme si tout était déjà entre les mains d’Allah — parce qu’il l’est. L’un sans l’autre donne deux maladies : sans dépôt, l’angoisse du contrôle — le dossier ruminé à trois heures du matin ; sans préparation, le relâchement qui s’appelle confiance et n’en est pas — le tawakkul vient après l’ouvrage, jamais à sa place. <strong>On noue la monture, puis on confie : les deux temps, dans cet ordre.</strong>",
          "Cas type : une consultante qui préparait ses slides jusqu’à deux heures du matin — non par manque de maîtrise : elle préparait le contenu pour régler l’issue, et l’issue ne se règle pas au lit. La recentralisation a changé l’ordre, pas la préparation : répétitions gardées, verdict cessé d’être négocié la nuit. <strong>La préparation s’occupe de l’ouvrage ; le dépôt s’occupe de l’issue.</strong>",
          "Trois textes portent la séance pour les soirs où l’issue pèse. La promesse : <blockquote>« Quiconque craint Allah, Il lui donnera une issue, et pourvoira pour lui de là où il ne compte pas. » (65:2-3)</blockquote> L’issue d’un trac n’est pas toujours un auditoire conquis : parfois la phrase juste au moment juste, ou le calme qui reste quand la diapositive saute. La formule de dépôt, à dire avant de monter : <blockquote>« Allah me suffit ; nul dieu à part Lui. En Lui je place ma confiance ; Il est le Seigneur du Trône immense. » (9:129)</blockquote> L’invocation de Moûsâ avant sa plus lourde scène : <blockquote>« Ô mon Seigneur, élargis ma poitrine et facilite ma tâche ; et dénoue un nœud de ma langue, afin qu’ils comprennent mes paroles. » (20:25-28)</blockquote> <strong>Micro-instruction :</strong> écrivez votre niyya en une phrase — pour qui, pour quoi ; elle rejoindra le rituel de scène.",
        ),
      },
      {
        t: "00:30 — 00:50",
        title: "Pratique guidée — Protocole B, présence apaisante",
        objective:
          "À la fin de ce bloc, vous savez pratiquer l’apaisement par la présence en version longue et en version de scène.",
        content: P(
          "Pratique guidée complète, vingt minutes, avec le Protocole B — la Présence Apaisante, construite dans la bibliothèque autour du verset 13:28 : <blockquote>« Ce sont ceux qui ont cru et dont les cœurs s’apaisent à l’évocation d’Allah. » (13:28)</blockquote> Le principe du protocole : on ne gagne pas contre la vague du trac en la frappant — on apprend à ne plus être emporté par elle, parce que le cœur tient à autre chose que l’issue.",
          "Déroulé, debout, comme avant une vraie intervention. <strong>1.</strong> Les pieds au sol, le poids senti — le corps qui touche le sol cesse de chercher un appui ailleurs. <br> <strong>2.</strong> La respiration ralentie : quatre temps à l’inspiration, six à l’expiration — <strong>l’expiration longue est le frein du système d’alerte</strong>. <br> <strong>3.</strong> Le dhikr de langue cadencé sur le souffle, dix répétitions lentes, l’attention derrière le sternum. <br> <strong>4.</strong> L’horizon du long terme remis en place : ce trac est un chapitre, pas le livre — l’auditoire de demain n’écrit pas votre destinée, et cela change la taille de la vague. <br> <strong>5.</strong> La salle, visualisée concrètement : pas le succès — la salle, les visages, la place où vous serez debout. On prépare le corps au lieu réel, pas au verdict imaginaire.",
          "La version de scène, ensuite — deux minutes, répétée ce soir et avant chaque montée : quatre-vingt-dix secondes de souffle en quatre-temps inspire, six d’expiration ; trois répétitions du dhikr court ; la formule de dépôt du 9:129 à voix basse. Relevez votre trac de zéro à dix avant et après la pratique longue : la différence, même modeste, est votre preuve de travail. Cas type : un enseignant stagiaire qui répétait la version longue dans la salle vide avant chaque cours — la vague n’a pas disparu ; elle a cessé de l’emporter, et les cours ont commencé à voix posée. Nuance de sécurité : si l’assise fait remonter une charge — tristesse soudaine, larmes sans raison —, terminez en douceur et, si cela se répète, parlez-en à une personne de confiance.",
        ),
      },
      {
        t: "00:50 — 01:05",
        title: "Intégration — la voix posée et les 90 secondes",
        objective:
          "À la fin de ce bloc, vous savez conduire les quatre-vingt-dix premières secondes et poser voix, débit et silences.",
        content: P(
          "La voix suit le souffle — c’est la loi du terrain. L’expiration longue que vous venez d’entraîner est exactement ce qui pose le débit : on ne parle pas « calmement » par décision, on parle posément parce que le souffle est rendu. C’est pourquoi le rituel de scène précède chaque montée : la voix n’est pas le premier problème, le souffle l’est — la voix est son produit. <strong>La voix suit le souffle : le débit se règle au niveau du souffle.</strong>",
          "Les quatre-vingt-dix premières secondes, ensuite — le moment où tout se joue : c’est là que la précipitation s’installe ou que la présence prend. Écrivez-les presque mot à mot : l’accroche, puis le plan en une phrase. Le corps s’appuie sur un rail ; passé le rail, l’élan porte. Ne scriptez pas la suite : le par-cœur intégral est l’usine à blocage — la mémoire qui cherche le mot suivant occupe la bande passante qui devrait servir la salle. Un rail court laisse l’esprit libre de parler. <strong>Écrivez les quatre-vingt-dix premières secondes, pas le reste.</strong>",
          "Trois réglages de scène, sans plus. Les silences sont des gestes : deux secondes de pause après une idée forte portent plus que deux minutes de remplissage — et elles rendent l’expiration au souffle. Les mains : un objet tenu, un plan posé, quelque chose d’honnête à faire de leurs paumes. Le regard : trois points d’ancrage dans la salle — pas les yeux de chacun, trois zones ; le reste suit. <strong>Deux secondes de silence après une idée forte valent deux minutes de remplissage.</strong> Cas type : un formateur qui s’essoufflait à la quatrième minute — le rail écrit des quatre-vingt-dix premières secondes a réglé son débit plus que tout conseil de diction : le souffle rendu, la voix a suivi.",
          "Le lien avec la prosternation enfin, qui n’est pas une image : la même descente du cœur — on parle à genoux intérieurs, servi par une préparation debout. C’est la structure même de la monture nouée puis confiée. Votre intervention de la semaine s’écrira avec ce gabarit : le rail des quatre-vingt-dix secondes, les trois ancrages, les deux silences posés. Objection courante : « et si j’oublie mon rail en montant ? » — le rail se porte sur un papier de deux lignes, pas dans la tête ; le lire avant le premier mot fait partie du rituel. <strong>Micro-instruction :</strong> écrivez votre rail — l’accroche et le plan en une phrase — et notez vos trois zones de regard.",
        ),
      },
      {
        t: "01:05 — 01:15",
        title: "Pause — tester le rituel de scène",
        objective:
          "À la fin de ce bloc, vous avez appliqué une fois le rituel de scène avant une prise de parole réelle de trente secondes.",
        content: P(
          "Dix minutes de pause avec un micro-défi : testez le rituel en conditions réelles. Si un autre participant est près de vous, faites-le ensemble — sinon, devant un miroir ou une caméra éteinte. Le protocole : quatre-vingt-dix secondes de souffle en quatre-six, trois répétitions du dhikr court, la formule de dépôt à voix basse. Puis trente secondes de prise de parole réelle : présentez ce que vous ferez cette semaine, à voix posée, avec un silence posé au milieu.",
          "Notez mentalement ce que le rituel change : la voix avant et après, la précipitation, les mains. Ce n’est pas une démonstration de talent — c’est la prise de mesure d’un outil que vous utiliserez avant chaque montée pendant vingt et un jours.",
          "Le reste de la pause : marchez, buvez, éloignez le téléphone — la salle des pauses est le meilleur observatoire des seuils de la séance de ce soir. Nous reprenons au signal.",
        ),
      },
      {
        t: "01:15 — 01:35",
        title: "Protocole U — recentralisation et exposition",
        objective:
          "À la fin de ce bloc, vous avez recentralisé votre dossier réel en trois cercles et tracé votre échelle d’exposition en cinq paliers.",
        content: P(
          "Deuxième volet : le Protocole U, la recentralisation du tawakkul, appliqué à votre intervention réelle. Trois cercles, écrits — pas pensés : ce qui reste dans la tête continue de tourner ; l’écrit cesse de tourner. Cercle d’influence : le contenu, les répétitions à voix haute, le plan, les questions probables, le sommeil de la veille. Cercle de partage : la réaction de l’auditoire, les questions surprises, l’humeur de la salle — vous y participez, vous ne le décidez pas. Cercle du contrôle : le verdict des hommes, la réputation, le résultat final — hors de vos mains, et rendu à Celui qui les tient.",
          "Puis le dépôt : remettre par écrit, en une phrase nominative, ce qui appartient au troisième cercle — « le verdict, je le remets ce soir ; ma préparation, je la garde. » La feuille se referme : ce qui y est déposé ne rumine plus à trois heures du matin. Pourquoi l’écrit tient là où la volonté échoue : la rumination est une boucle ouverte — le cerveau y revient tant que le dossier n’a pas de lieu ; la phrase de dépôt lui donne un lieu, et le tawakkul lui donne une adresse. <blockquote>« Une fois ta décision prise, remets-toi en Allah. Allah aime ceux qui Lui remettent leur sort. » (3:159)</blockquote> La décision d’agir appartient au premier cercle ; ce qui suit la décision appartient au troisième — le verset découpe exactement la frontière des cercles. <strong>La rumination est une boucle ouverte : le dépôt écrit la ferme.</strong>",
          "Cas type : un manager qui répétait ses réunions de suivi dans son lit — les mêmes slides à trois heures du matin. La phrase de dépôt écrite a fait ce que dix relectures n’avaient pas fait : le dossier est sorti du lit ; les préparations du soir sont restées — la préparation a gagné du temps.",
          "L’exposition progressive ensuite — bénie, c’est-à-dire graduée sans saut de foi. Cinq paliers : une phrase prise en petit comité ; une présentation de cinq minutes devant trois collègues ; une réunion entière tenue ; un groupe de vingt ; puis le format qui fait peur — celui que vous évitiez. Chaque palier se traverse avec le rituel de scène et le dépôt écrit — la gradation est un acte de tawakkul autant que la montée finale. <strong>On ne saute pas les marches : on les bénit une à une.</strong> <strong>Micro-instruction :</strong> écrivez vos cinq paliers et la phrase de dépôt de votre dossier — trois lignes suffisent ce soir.",
        ),
      },
      {
        t: "01:35 — 01:50",
        title: "Le plan 21 jours — cinq paliers bénis",
        objective:
          "À la fin de ce bloc, vous avez écrit votre plan de vingt et un jours : paliers, rituels, débrief et relevé du trac.",
        content: P(
          "Le plan de vingt et un jours, en trois blocs écrits ce soir. <strong>Bloc un — l’échelle :</strong> vos cinq paliers datés sur le calendrier réel, à la taille de votre année — un palier par semaine environ, avec la liberté de répéter un palier avant de monter : répéter est un acte du plan, pas un recul. <strong>Bloc deux — les rituels :</strong> avant chaque intervention réelle, la préparation pleine — la monture nouée, contenu et répétitions à voix haute ; puis le rituel de scène en deux minutes — souffle quatre-six, dhikr court, formule de dépôt ; puis la recentralisation écrite — trois cercles et la phrase de dépôt. Les trois temps se font dans cet ordre, toujours.",
          "<strong>Bloc trois — le débrief :</strong> après chaque intervention, trois lignes écrites — la niyya tenue ? le souffle posé ? le dépôt fait ? — et un grain de reconnaissance ajouté : ce qui a été donné, même un mot qui a marché. Pourquoi ce débrief est le moteur du plan : il rend l’expérience mesurable sans la rendre jugée — le relevé du trac de zéro à dix, avant et après chaque montée, dessine une courbe qui descend lentement et remonte parfois sur un palier difficile ; trois lignes suffisent pour empêcher une mauvaise soirée de rouvrir le verdict général. <strong>Le trac descend par paliers : il remonte parfois sur un palier difficile.</strong>",
          "Cas type : une avocate dont le relevé passait de huit à cinq en deux semaines, remontait à sept le jour du palier du groupe de vingt — et redescendait la semaine suivante. La relecture à trois semaines montrait la vraie courbe : descendante, avec une bosse là où la marche était plus haute. Sans relevé, la bosse aurait eu le dernier mot ; avec relevé, elle occupe sa taille exacte — une marche, pas un mur.",
          "Le critère des vingt et un jours n’est pas « je n’ai plus peur » : c’est « j’ai monté mes paliers avec le rituel, et le soir je dépose ». La peur viendra encore ; elle viendra avec un protocole, et protégée, elle ne décidera plus à votre place. Une nuance honnête : si un palier reste infranchissable après deux tentatives, diminuez la marche — <strong>un palier plus petit vaut mieux qu’un palier quitté</strong>. <strong>Micro-instruction :</strong> écrivez vos trois blocs en une page datée, et relevez la date de votre premier palier.",
        ),
      },
      {
        t: "01:50 — 02:00",
        title: "Clôture — parler pour servir",
        objective:
          "À la fin de ce bloc, vous retenez les trois gestes de la séance et l’intention qui porte la baraka du travail.",
        content: P(
          "Trois gestes à emporter. Le rituel de scène : deux minutes avant chaque montée — le souffle rendu, le dhikr court, la formule de dépôt. La recentralisation : trois cercles écrits, le troisième remis nominativement, la feuille fermée. L’échelle bénie : cinq paliers gradués, traversés dans l’ordre, chacun avec son débrief en trois lignes et son grain de reconnaissance. <strong>Trois gestes, deux minutes avant chaque montée : c’est tout le budget de la séance.</strong>",
          "Et la niyya, pour finir, parce qu’elle porte tout le reste : celui qui parle pour donner trouve une présence que celui qui parle pour briller n’atteint pas — et c’est là que la baraka se place, jamais dans le vernis. La tradition le pose en tête de toute action : <blockquote>« Les actions ne valent que selon leurs intentions » — selon le sens du hadith rapporté par al-Bukhârî.</blockquote> Une intention droite ne rend pas le trac invisible : elle change ce que le trac signale — plus un examen de votre valeur, un service rendu, préparé comme si tout dépendait de vous, déposé comme tout Lui appartient déjà. <strong>La baraka suit l’intention sincère et la préparation loyale.</strong>",
          "Une munajat courte ce soir : « fais que ma parole serve, et remets-moi le résultat en paix. » Le replay et les bonus vous attendent, avec les timecodes de chaque bloc. Si un collègue préfère une entrée séculière, la masterclass jumelle universelle travaille le même trac avec les mêmes outils de souffle et d’exposition, sans vocabulaire religieux. Et pour porter ce travail au niveau professionnel — tawakkul au bureau, iḥsān dans les dossiers —, la formation F2 « Méditer le Coran — professionnels » prolonge la méthode sur un parcours dédié.",
          "Une dernière limite, dite une fois : si les attaques de panique reviennent ou si l’évitement vous ferme des portes majeures de façon installée, le psychothérapeute reprend sa place de premier relais — la séance s’ajoute, elle ne remplace pas un suivi. Que votre prochaine parole ait la baraka d’une intention droite : montée nouée, dépôt fait, et la salle laissée à son verdict — qui ne vous appartient pas.",
        ),
      },
    ],
    bonus: [
      "Le PDF feuille de route 21 jours : l’échelle d’exposition en cinq paliers et le débrief en trois lignes.",
      "La fiche « rituel de scène » : les deux minutes avant de monter, la formule de dépôt et les 90 premières secondes.",
      "Le modèle de recentralisation du tawakkul, à remplir avant chaque intervention réelle.",
      "Le replay intégral accessible 30 jours, avec les timecodes de chaque bloc.",
    ],
    upsellFormation: "formation-2-musulman-professionnel",
    upsellNote:
      "Pour porter ce travail dans toute votre vie professionnelle, la formation F2 « Méditer le Coran — professionnels » déploie la même méthode — présence, dépôt, iḥsān — sur un parcours dédié aux enjeux du métier. La masterclass jumelle universelle, « Parler en public : la présence », travaille le même trac sans vocabulaire religieux, pour vos collègues qui préfèrent une entrée séculière.",
  },

  /* ————————————— 6. Jeunes — Protocoles P + T (67:2, 94:5-6) ————————————— */
  {
    slug: "mc-jeunes-focus-et-baraka",
    title: "Jeunes : focus, sens et baraka",
    tagline: "Deux heures pour étudier avec un cœur posé : des sessions rythmées par le dhikr, le stress des examens traversé, et un carnet de grâces qui tient.",
    pillar: "jeunes",
    voie: "musulman",
    pairSlug: "mc-etudiants-focus-et-sens",
    audience: "Adolescents et jeunes adultes musulmans (16-28 ans), étudiants et lycéens",
    duration: 2,
    price: 29,
    method: "Protocole P (Dhikr du cœur) + T (Shukr — le carnet de grâces)",
    promise:
      "Une séance de travail pour lycéens et étudiants : comprendre pourquoi l’attention part, installer la session d’étude rythmée par le dhikr court, traverser le stress des examens avec la promesse coranique, et tenir un carnet de grâces adapté au rythme étudiant. Vous repartez avec votre semaine type écrite et un plan de vingt et un jours. Ton direct, zéro sermon : on travaille.",
    outcomes: [
      "Identifier ce qui disperse vos révisions — téléphone, fatigue, angoisse de l’examen ou étude sans cap — et choisir votre priorité du mois.",
      "Installer la session d’étude rythmée : 25 minutes de focus, 2 minutes de dhikr court, pause vraie — testée en direct.",
      "Pratiquer le dhikr du cœur en version courte pour revenir au calme avant les révisions et avant d’entrer en examen.",
      "Relire le stress des examens avec la promesse du 94:5-6 et le sens de l’effort du 67:2, sans en faire une formule magique.",
      "Écrire votre semaine type — révisions, écrans, sommeil, dhikr — et démarrer votre carnet de grâces pour 21 jours.",
    ],
    forWho:
      "Lycéens et étudiants de 16 à 28 ans qui révisent mal, scrollent beaucoup, et veulent que leur effort ait un sens. Tout est guidé, tout est traduit, aucun niveau requis : si vous savez lancer un minuteur, vous savez faire la séance. Point important : si vous traversez une période lourde — découragement qui dure, idées noires, isolement —, parlez-en à un adulte de confiance ou à un professionnel ; cette masterclass accompagne le travail scolaire, elle ne soigne pas la détresse. Ce n’est pas pour vous si vous cherchez un truc miracle pour réussir sans réviser — il n’existe pas, et la séance le dira franchement, en deux minutes, avant de vous donner ce qui marche vraiment.",
    segments: [
      {
        t: "00:00 — 00:15",
        title: "Accueil — où part votre attention",
        objective:
          "À la fin de ce bloc, vous avez identifié votre dispersion dominante et écrit le dossier réel sur lequel on travaille.",
        content: P(
          "Bienvenue. Un constat direct, et il est bon : votre attention n’est pas cassée — elle a été entraînée dans l’autre sens. Dix ans de contenus de trente secondes ont façonné un muscle : celui de changer vite. Ce n’est pas un défaut de caractère ; c’est un entraînement inversé. Et la nouvelle qui compte : un muscle réapprend. Deux heures, une méthode, votre prochain examen comme terrain réel — pas une théorie : votre propre dossier. <strong>Votre attention n’est pas cassée : elle a été entraînée dans l’autre sens.</strong>",
          "La bibliothèque du problème, en quatre visages distincts. Le téléphone à portée de main pendant les fiches : chaque vibration coûte bien plus que la vibration — la tâche quittée laisse un résidu d’attention, et le retour au texte prend des minutes que le minuteur ne compte pas. L’angoisse de l’examen : la mémoire se vide au moment du devoir parce que le stress occupe la scène intérieure — la bande passante est finie, et le stress est un locataire bruyant. La fatigue : réviser tard, dormir mal, retenir mal — la nuit archive ce que la journée a écrit ; sans elle, l’heure en plus ne sauve rien. Et l’étude sans cap : travailler sans savoir pourquoi — la moindre difficulté semble absurde, l’abandon devient raisonnable. <strong>Le retour au texte coûte plus cher que la distraction elle-même.</strong>",
          "Cas type : une étudiante en master qui révisait avec la conversation ouverte et la playlist en fond — trois heures sur le canapé, une page retenue. Le diagnostic n’a rien changé à sa vie sociale : il a changé l’ordre — téléphone hors de la pièce pendant les sessions, sessions plus courtes, réellement closes. Deux semaines plus tard, la même page demandait vingt minutes. Rien de nouveau n’a été appris : l’attention a cessé de payer des péages.",
          "Un mot d’honnêteté, parce que vous ne l’attendiez pas d’une masterclass : il n’existe aucun truc pour réussir sans réviser — la séance ne vous en vendra pas, et ce qu’elle donne à la place fonctionne, mais demande des sessions. Limite posée tout de suite : si vous traversez autre chose qu’une mauvaise passe d’étude — découragement qui dure, idées noires, isolement —, parlez-en à un adulte de confiance ou à un professionnel ; cette séance travaille le travail scolaire, elle ne soigne pas la détresse. <strong>Micro-instruction :</strong> écrivez votre prochain examen ou devoir, avec sa date. C’est le dossier sur lequel on teste tout ce soir — la session d’étude, le dhikr court, le plan de vingt et un jours.",
        ),
      },
      {
        t: "00:15 — 00:30",
        title: "Enseignement — l’effort a un sens",
        objective:
          "À la fin de ce bloc, vous relisez l’effort et le stress à la lumière des deux versets centraux, sans formule magique.",
        content: P(
          "Premier verset, le sens : <blockquote>« Celui qui a créé la mort et la vie afin de vous éprouver, et de voir qui de vous fera les meilleures actions. » (67:2)</blockquote> La vie est une épreuve — pas une punition : un test dont l’effort est le sujet. Étudier en fait partie. La découpe qui protège la motivation : l’effort est votre cercle — vous le décidez, vous le tenez ; la note est un partage de circonstances — le prof, le jour, le barème. Celui qui a travaillé sincèrement n’a jamais travaillé pour rien : il a travaillé là où il était vu. <strong>L’effort est votre cercle ; la note est un partage de circonstances.</strong>",
          "Deuxième verset, la promesse : <blockquote>« Avec la difficulté vient, assurément, la facilité. Oui, avec la difficulté vient la facilité. » (94:5-6)</blockquote> La promesse est répétée deux fois dans le même verset — c’est rare, c’est voulu. Elle ne dit pas que la difficulté disparaît : elle dit qu’une facilité vient après, assurément. Ce n’est pas une formule magique qui annule les révisions : c’est une promesse qui soutient celui qui continue — la révision terminée, l’examen passé, la compréhension qui tombe enfin en sont les déclinaisons quotidiennes. La difficulté d’aujourd’hui fabrique la facilité de demain, pas l’inverse — il n’y a pas de facilité d’avance. <strong>La facilité vient après la difficulté, jamais à sa place.</strong>",
          "Le stress, relu avec ces deux éclairages : un corps qui se mobilise — utile à dose moyenne, contre-productif en excès, régulable. Ni ennemi ni identité : un état qui descend quand on lui donne une poignée. Le dhikr court de la séance est exactement cela : un régulateur à la taille d’un couloir d’examen, pour le moment où la poitrine se ferme. Et pour l’effort qui dure, l’invocation tenue par les étudiants de toujours : <blockquote>« Ô mon Seigneur, augmente mes connaissances. » (20:114)</blockquote> Une demande courte, dite avant la session : elle replace l’étude dans son vrai cadre — une connaissance qui vient d’en haut par un effort d’en bas.",
          "Une niyya à écrire enfin, en une phrase : pour qui, pour quoi, j’étudie. Pas la réponse polie pour la famille — la vraie, même minuscule : « réussir pour subvenir », « apprendre pour comprendre », « tenir la promesse faite à ma mère ». Cette phrase tiendra les mauvaises soirées, celles où la motivation n’existe pas : elle rappellera le cap quand l’énergie sera absente. <strong>Micro-instruction :</strong> écrivez votre niyya en une ligne — elle reviendra en clôture, et elle tiendra le plan.",
        ),
      },
      {
        t: "00:30 — 00:50",
        title: "Pratique guidée — dhikr du cœur, version courte",
        objective:
          "À la fin de ce bloc, vous avez pratiqué le dhikr du cœur en version courte et vous savez le ramener à deux minutes.",
        content: P(
          "Pratique guidée complète, vingt minutes, avec le Protocole P en version courte — taillée pour le rythme étudiant. Trois minutes de posture : assis droit, dos posé, épaules relâchées, téléphone hors de la pièce — pas face cachée, hors de la pièce ; vous verrez pourquoi, ça compte. Huit minutes de dhikr de langue : une formule courte, lente, cadencée sur le souffle — la langue éveille, rien de plus à ce stade. Six minutes d’attention derrière le sternum : la formule de plus en plus discrète, l’attention qui suit. Trois minutes de silence : sans demander quoi que ce soit, simplement tenir la place. <strong>Le téléphone hors de la pièce protège les dix-huit minutes suivantes.</strong>",
          "Quand le mental repart sur l’examen — et il repartra —, le geste est le même que dans le sport : noter mentalement « retour », revenir, sans se gronder. Dix retours en dix minutes, c’est dix répétitions, pas dix échecs — <strong>on compte les retours, jamais les départs</strong>. À la fin, le relevé : où était votre attention dans les dernières minutes ? Ce relevé n’est pas une note — c’est la première mesure du muscle que la semaine va faire travailler. Cas type : un étudiant qui pratiquait entre deux trains, debout sur le quai — trois minutes la plupart des jours ; la régularité a fait le travail que la durée ne faisait pas.",
          "La transposition d’étude, enfin — le cœur de la méthode : avant chaque session de révision, deux minutes du même dhikr, en petit ; pendant la session, le téléphone reste hors de la pièce ; après, une respiration longue et une ligne de ce qui est acquis. Le même geste que vous venez de faire en vingt minutes, ramené à deux — répété des dizaines de fois par semaine. Et une nuance de sécurité : si une charge remonte pendant l’assise — tristesse soudaine, larmes sans raison —, terminez en douceur et, si cela se répète, parlez-en à une personne de confiance.",
        ),
      },
      {
        t: "00:50 — 01:05",
        title: "Intégration — la session d’étude rythmée",
        objective:
          "À la fin de ce bloc, vous avez installé la session d’étude rythmée : 25-2-5, les règles du téléphone, la veille et le jour J.",
        content: P(
          "La session d’étude rythmée, le format qui tient : vingt-cinq minutes de focus sur une seule tâche — pas trois sujets en parallèle, une tâche nommée avant de commencer —, puis deux minutes de dhikr court, puis cinq minutes de vraie pause : se lever, boire, regarder loin — pas de feed, sinon la pause relance la dispersion qu’elle devait réparer. Trois sessions d’affilée au maximum, puis une vraie pause longue : manger, marcher, dormir un peu si nécessaire. <strong>Une tâche nommée, vingt-cinq minutes, une vraie pause : rien de plus.</strong>",
          "Pourquoi chaque pièce du format est nécessaire : la tâche unique, parce que le cerveau change mal de contexte — chaque bascule laisse un résidu qui rouvre le sujet précédent ; le dhikr de deux minutes, parce qu’il coupe la journée de révision en séquences — le seuil empêche la fatigue d’attention de s’accumuler et rend le retour au calme habituel ; la vraie pause, parce que le feed pendant la pause réinstalle le réflexe de changement d’objet toutes les trente secondes — la pause réparait, le feed recommence. <strong>Le feed pendant la pause relance la dispersion qu’elle devait réparer.</strong>",
          "Les règles du téléphone, assumées franchement : hors de la pièce pendant les sessions — la volonté devant un écran posé à côté est un match perdant d’avance, et ce n’est pas une question de caractère, c’est une question de design ; notifications coupées ; et un seul créneau par jour où le feed est autorisé — assigné, pas interdit : ce qui a un créneau quitte les interstices. Cas type : un étudiant en prépa qui révisait le téléphone posé à côté, « juste au cas où » ; les mêmes sessions avec l’appareil dans une autre pièce ont doublé ce qu’il retenait — sans une minute de révision en plus.",
          "La veille d’examen : révision légère, dhikr long le soir, sommeil protégé — la nuit compte plus qu’une heure de révision en plus, votre mémoire le confirmera au matin. Le jour J, le rituel d’entrée : trois respirations longues à l’expiration, le dhikr court, et la promesse du 94:5-6 relue en une ligne de vos mots — sans la transformer en amulette : c’est un régulateur, pas un talisman, et le travail reste la monture nouée. Objection légitime : « vingt-cinq minutes, c’est trop pour moi » — commencez à quinze, tenez une semaine, allongez ensuite ; le format suit le muscle, il ne le teste pas. <strong>Micro-instruction :</strong> écrivez les horaires de vos trois premières sessions — jour, heure, tâche nommée.",
        ),
      },
      {
        t: "01:05 — 01:15",
        title: "Pause — votre session test de dix minutes",
        objective:
          "À la fin de ce bloc, vous avez mesuré votre dispersion de base sur une vraie session de dix minutes.",
        content: P(
          "Dix minutes de pause — mais la première partie est un test réel. Lancez un minuteur de dix minutes, une seule tâche de votre dossier — revoir une page, résoudre un exercice, rédiger un paragraphe — téléphone loin de vous. À la fin du minuteur, notez mentalement : combien de fois l’attention a quitté la tâche ? Ce chiffre est votre baseline — votre point de départ. Il descendra de semaine en semaine avec la méthode, sans que vous y pensiez ; ce qui se mesure descend, ce qui se rumine stagne.",
          "Le reste de la pause : levez-vous, marchez, regardez loin de la fenêtre, buvez. Pas d’écran — vous venez de comprendre pourquoi : dix minutes de session valent plus que dix minutes de scroll, et la pause fait partie de la méthode, pas de la récompense.",
          "Une remarque honnête pendant la pause : si votre baseline est haute — beaucoup de départs en dix minutes —, c’est exactement pour cela que la séance existe, et c’est le cas de presque toute la salle. La comparaison est inutile ici : chacun fait ses paliers. Nous reprenons au signal.",
        ),
      },
      {
        t: "01:15 — 01:35",
        title: "Le carnet de grâces et la semaine type",
        objective:
          "À la fin de ce bloc, vous avez démarré votre carnet de grâces avec trois grains écrits et dessiné votre semaine type.",
        content: P(
          "Deuxième volet : le Protocole T, le carnet de grâces, adapté au rythme étudiant. La règle est simple : chaque soir, trois grains d’aujourd’hui — exacts, pas cosmiques. Pas « la santé » ni « ma famille » : des grains du jour précis — « le prof a réexpliqué le chapitre que je n’avais pas compris », « le pote a prêté son résumé », « j’ai tenu trois sessions alors que la motivation était nulle ». Écrire petit, c’est ce qui rend le carnet tenable ; écrire exact, c’est ce qui le rend vrai. <strong>Trois grains par soir : exacts, petits, d’aujourd’hui.</strong>",
          "Pourquoi cela marche pour un étudiant sous pression : le cerveau en période d’examen voit surtout ce qui manque — le chapitre raté, la note en retard ; filtre de la menace, utile en vrai danger, épuisant en période d’examen. Le carnet rééquilibre la vue : trois grains par soir, et la semaine cesse d’être une liste de dettes. C’est le sens du shukr — la reconnaissance qui aperçoit le donné, pas seulement le manquant — et sa promesse est directe : <blockquote>« Si vous êtes reconnaissants, très certainement Je vous donnerai davantage. » (14:7)</blockquote> La gratitude ne remplace pas l’effort : elle lui retire son arrière-goût de verdict, et rend l’effort tenable sur la durée. <strong>Le carnet rééquilibre la vue : la semaine cesse d’être une liste de dettes.</strong>",
          "Cas type : une étudiante en licence qui ne notait que ses lacunes — le carnet lui a d’abord semblé de la complaisance ; à la deuxième semaine, la relecture du dimanche donnait la mesure exacte de la semaine : trois pages comprises, une session tenue de justesse, un cours rendu enfin clair. La note d’examen, elle, n’était pas encore tombée — mais la semaine avait cessé d’être vécue comme un échec global.",
          "Puis la semaine type, à dessiner ce soir à la maison — une page suffit : les créneaux de révision avec leurs sessions rythmées, l’heure de sommeil réelle, le créneau unique de feed, la sortie réelle de la semaine — et le dhikr du matin ou du soir, cinq minutes, quelque part de fixe. Le plan de vingt et un jours est cette semaine répétée, ajustée chaque dimanche. Objection honnête : « et si je n’ai rien à écrire ? » — le grain peut être minuscule : « j’ai tenu la session » compte, et c’est souvent celui des jours noirs. <strong>Micro-instruction :</strong> écrivez vos trois premiers grains maintenant, puis tracez votre semaine type en une page.",
        ),
      },
      {
        t: "01:35 — 01:50",
        title: "Le plan 21 jours — une semaine tenue",
        objective:
          "À la fin de ce bloc, vous avez posé votre plan de vingt et un jours avec son critère de réussite et sa règle de reprise.",
        content: P(
          "Le plan de vingt et un jours, en trois blocs. <strong>Bloc un — le quotidien :</strong> au moins une session rythmée par jour — même une, les jours chargés ; une est tenable, zéro est un effondrement —, le carnet de grâces le soir, trois grains, le téléphone hors de la pièce pendant les sessions, et le dhikr court avant chaque créneau d’étude. <strong>Bloc deux — le hebdomadaire :</strong> le dimanche, relire les carnets et les relevés de session, ajuster un seul paramètre — l’heure de coucher, le créneau de feed, la durée des sessions. Un seul : ceux qui changent tout en même temps ne sauront jamais ce qui a marché.",
          "Le critère de réussite, posé franchement : ce n’est pas la note. C’est le nombre de sessions tenues et le carnet rempli. Pourquoi ce décalage : les notes suivent avec du retard — souvent au deuxième mois —, et juger le plan sur un seul devoir est la meilleure façon de l’abandonner avant qu’il ne marche. L’effort est votre cercle, le verdict se dépersonnalise — c’est la leçon du verset 67:2 appliquée au carnet de notes ; et l’effort a sa propre visibilité, promise au même endroit : <blockquote>« Que l’homme ne reçoit que ce pour quoi il a travaillé, et que son effort sera bientôt vu. » (53:39-40)</blockquote> <strong>Ce qui est travaillé est vu — même quand le barème tarde.</strong> <strong>Le critère est le nombre de sessions tenues, pas la note d’un devoir.</strong>",
          "Cas type : un étudiant qui a tenu le plan avant un partiel — onze sessions la première semaine, cinq la deuxième, un devoir décevant au milieu ; sans relevé, il abandonnait au jour quinze comme d’habitude. Avec relevé, il a lu la vraie courbe : des sessions tenues en période chargée, un carnet plein, et la note qui a suivi au deuxième devoir — avec deux semaines de retard, comme toujours.",
          "Et la règle de reprise, la plus importante du plan : si une semaine s’effondre — maladie, contrôle surprise, vie qui arrive —, il n’y a pas de rachat, pas de rattrapage puni. On reprend au prochain créneau, la semaine suivante, sans discours. Les plans qui exigent la perfection se cassent ; celui-ci est construit pour plier et reprendre. Une limite d’honnêteté : ce plan ne fabrique pas des notes garanties — il fabrique des sessions tenues ; la réussite suit la régularité, sans promesse de résultat chiffré. <strong>Micro-instruction :</strong> écrivez vos trois blocs en une page datée, et posez le créneau de votre première session de demain.",
        ),
      },
      {
        t: "01:50 — 02:00",
        title: "Clôture — votre effort est vu",
        objective:
          "À la fin de ce bloc, vous retenez les trois gestes de la séance et vous partez avec votre niyya écrite.",
        content: P(
          "Trois gestes à emporter. La session rythmée : vingt-cinq minutes de focus, deux de dhikr, cinq de vraie pause — le téléphone hors de la pièce, le feed assigné à son créneau. Le dhikr court : deux minutes avant chaque créneau d’étude, trois souffles et la formule avant d’entrer en examen — un régulateur, pas une amulette. Le carnet de grâces : trois grains exacts chaque soir, pour relire votre semaine sans verdict. <strong>Trois gestes, dix minutes par jour : c’est tout le budget de la méthode.</strong>",
          "Et la niyya, relue une dernière fois : la phrase que vous avez écrite — pour qui, pour quoi vous étudiez. C’est elle qui transforme une année de devoirs en œuvre : l’effort compte même quand la note déçoit, et la difficulté d’aujourd’hui porte sa facilité promise. Les mauvaises soirées viendront : la niyya les attend, le carnet les compte, et la règle de reprise ne fait pas payer le jour manqué. Votre travail n’est pas invisible : il est vu là où il compte. <strong>Votre travail est vu là où il compte.</strong>",
          "Dites ce soir une munajat courte, en vos mots : « rends mon effort fructueux, et mon cœur tranquille devant les résultats. » Le replay et les bonus vous attendent, avec les timecodes de chaque bloc. Si un ami préfère une entrée séculière, la masterclass jumelle universelle travaille le même focus sans vocabulaire religieux. Et pour rythmer toute l’année avec la méditation coranique — trésors de versets compris —, la formation F1 prolonge la méthode sur vingt-quatre épisodes guidés.",
          "Une dernière limite, dite une fois : si le découragement dure, si l’isolement s’installe ou si les idées noires se présentent, parlez-en à un adulte de confiance ou à un professionnel avant toute session — cette séance accompagne le travail scolaire, elle ne soigne pas la détresse. Bonnes sessions, et que votre effort ait sa baraka : une tâche nommée, un souffle rendu, trois grains le soir.",
        ),
      },
    ],
    bonus: [
      "Le PDF feuille de route 21 jours : la semaine type de l’étudiant, sessions rythmées et carnet de grâces.",
      "La fiche « session d’étude rythmée » : le minuteur, les règles du téléphone et le rituel d’entrée en examen.",
      "Le carnet de grâces imprimable en 21 pages de trois lignes, adapté au rythme étudiant.",
      "Le replay intégral accessible 30 jours, avec les timecodes de chaque bloc.",
    ],
    upsellFormation: "formation-1-musulman",
    upsellNote:
      "La formation F1 « Méditer le Coran — Musulman » prolonge la méthode sur 24 épisodes guidés, avec des trésors de versets à la taille des années d’études — effort, stress, sens. La masterclass jumelle universelle, « Focus et sens », offre la même session rythmée en entrée séculière — idéale à partager avec des amis du lycée ou de la fac.",
  },
];
