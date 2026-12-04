/**
 * fix-seances-plaies-musulmanes.js — DEUXIÈME CYCLE : 12 séances voie musulmane
 * num 13-24, une par plaie clinique, chacune reliée à son protocole (A-K).
 * Idempotence : si une séance num=N voie="musulman" existe avec num>12 → update.
 */
const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();

const norm = (s) =>
  s.replace(/<[^>]+>/g, " ")
    .replace(/&#x27;|&#39;|&quot;|&amp;/g, " ")
    .toLowerCase()
    .replace(/['’]/g, " ")
    .replace(/[^a-zà-öø-ÿ0-9]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const seances = [
  {
    num: 13,
    titre: "Le Trauma — la Sécurité d'abord",
    arabe: "الصدمة",
    meta: "Séance 13 · phase Al-Amān · Cible : le trauma (aṣ-ṣadma) · Protocole relié : A — Le Refuge Sécurisant · Dhikr prescrit : « Allah est avec nous » — sept répétitions lentes, une par expiration · Référence : sourate Ar-Raʿd, 13:28 et sourate At-Tawba, 9:40",
    html: `<div class="meta">Séance 13 · phase Al-Amān · Cible : le trauma (aṣ-ṣadma) · Protocole relié : A — Le Refuge Sécurisant · Dhikr prescrit : « Allah est avec nous » — sept répétitions lentes, une par expiration · Référence : sourate Ar-Raʿd, 13:28 et sourate At-Tawba, 9:40</div>
<div class="verse">« Ce sont ceux qui ont cru et dont les cœurs s'apaisent au rappel d'Allah. N'est-ce pas par le rappel d'Allah que les cœurs s'apaisent ? »<br><em>— Sourate Ar-Raʿd, 13:28</em></div>
<div class="verse">« Ne vous affligez pas : Allah est avec nous. »<br><em>— Sourate At-Tawba, 9:40</em></div>
<h4>Objectif de la séance</h4>
<p>La mémoire revient sans prévenir — un freinage, une odeur — et le corps repasse le film avant que la pensée puisse dire non. Le protocole Le Refuge Sécurisant a posé les doses : mémoire approchée par fragments, trois signaux d'arrêt, mot « stop » sans justification. Cette séance construit l'étage spirituel du même refuge : le verset du rappel posé sur le souffle. Comme Yasmine, 34 ans, accident il y a huit mois, vous sortez avec un refuge habité — main sur le sternum, sept mots lents — et la règle écrite : la sécurité d'abord, la mémoire ensuite.</p>
<h4>Le rôle du praticien</h4>
<p>Il prépare : deux chaises en angle, la liste des trois signaux d'arrêt du protocole A, traduction du verset, eau. Deux cas prévus : le praticien tient les deux rôles — clinique et spirituel — dans la même séance, ou cette séance est tenue en parallèle par un accompagnant spirituel qui reprend le refuge sans toucher à la mémoire. Son ton : il ne chasse pas l'image, il installe une adresse ; il ne réclame jamais le récit de l'événement. Sécurité : flashback quotidiens, dissociation, substances — clinicien d'abord ; cette séance accompagne le protocole, elle ne le remplace pas. Pour le client peu pratiquant : « Gardez la mécanique : main sur le sternum, expiration longue, sept mots. La traduction suffit. »</p>
<h4>Déroulé de la séance accompagnée</h4>
<p><strong>Accueil et devoir rendu — 10 min.</strong> Le praticien rend le carnet relu et cite une ligne : une nuit où la main a trouvé le sternum avant la mémoire. Yasmine lit la sienne : « Freinage du parking — main posée, sept mots, la scène n'a pas suivi. » On observe : le chiffre de l'échelle du protocole arrive avant tout autre mot ; on le note, on ne le commente pas.</p>
<p><strong>Tadabbur guidé du verset — 15 min.</strong> Lecture trois fois, lente. « Le cœur s'apaise au rappel — pas à l'explication de l'événement. On ne redit pas ce qui s'est passé : on apaise ce qui le porte. » Le client écrit ses réponses au matériel ci-dessous. On observe : la question des trois signaux arrête la plume — on attend, elle reprend seule.</p>
<p><strong>L'outil de la séance et le dhikr — 15 min.</strong> Main sur le sternum, expiration plus longue que l'inspiration, comme au refuge du protocole. « Allah est avec nous » — sept répétitions lentes, une par expiration. « Ces mots ont été dits dans la cachette, à deux, au plus étroit de la peur : ils ne nient pas la peur, ils l'accompagnent. » On observe : un fragment qui pousse pendant la répétition — le mot « stop » vaut ici aussi, séance ramenée à l'ancrage seul.</p>
<p><strong>Partage et observation — 10 min.</strong> « Qu'est-ce qui descend quand les mots arrivent — et qu'est-ce qui reste ? » On observe : la réponse cite le corps — épaules, souffle — pas une doctrine ; on la note telle quelle.</p>
<p><strong>Prescription, clôture et duʿā — 10 min.</strong> Doses écrites : sept répétitions matin et soir, jamais pendant l'évocation d'un fragment. Duʿā traduit : « Allah, sois mon refuge avant que la mémoire ne frappe. » — Amine. Une minute de silence, la porte refermée derrière les yeux.</p>
<h4>Matériel du praticien — tadabbur guidé</h4>
<p>Trois questions, une à une :</p>
<ol><li>Où se pose mon corps quand il a peur — et où va ma main quand la mémoire pousse ?</li><li>Quelle différence entre comprendre ce qui s'est passé et apaiser ce qui le porte ? Écrire les deux verbes côte à côte.</li><li>Si « Allah est avec nous » était vrai à hauteur de ma pièce, qu'est-ce que j'oserais fermer cette semaine ?</li></ol>
<h4>Entre les deux séances</h4>
<p>Le dhikr prescrit : « Allah est avec nous », sept répétitions lentes, une par expiration, matin et au coucher — jamais pendant un fragment. Un geste quotidien : main sur le sternum avant toute tâche qui réveille le bruit — voiture, couloirs, nouvelles — une expiration avant de franchir. Au carnet, une ligne chaque soir : le chiffre de l'échelle du protocole et un mot sur le refuge — tenu ou grince.</p>
<h4>Critère de passage</h4>
<p>Le client poursuit quand : les sept répétitions ont tenu cinq jours datés ; le chiffre de l'échelle descend d'un cran au moins ; le refuge a servi en séance clinique sans arrêt complet. On ralentit si un fragment s'ouvre pendant le dhikr plus de deux fois : retour à l'ancrage seul, le clinicien reprend la main — la sécurité d'abord, jamais l'inverse.</p>`,
  },
  {
    num: 14,
    titre: "L'Anxiété — la Présence",
    arabe: "القلق",
    meta: "Séance 14 · phase Al-Hudūr · Cible : l'anxiété (al-qalaq) · Protocole relié : B — La Présence Apaisante · Dhikr prescrit : Hasbuna Allah wa ni'ma l-wakil — 33 répétitions, une par souffle · Référence : sourate Ar-Raʿd, 13:28 et sourate At-Talaq, 65:2-3",
    html: `<div class="meta">Séance 14 · phase Al-Hudūr · Cible : l'anxiété (al-qalaq) · Protocole relié : B — La Présence Apaisante · Dhikr prescrit : Hasbuna Allah wa ni'ma l-wakil — 33 répétitions, une par souffle · Référence : sourate Ar-Raʿd, 13:28 et sourate At-Talaq, 65:2-3</div>
<div class="verse">« Ce sont ceux qui ont cru et dont les cœurs s'apaisent au rappel d'Allah. N'est-ce pas par le rappel d'Allah que les cœurs s'apaisent ? »<br><em>— Sourate Ar-Raʿd, 13:28</em></div>
<div class="verse">« Quiconque place sa confiance en Allah, Il lui suffit. »<br><em>— Sourate At-Talaq, 65:2-3</em></div>
<h4>Objectif de la séance</h4>
<p>Vous vivez dans la salle d'attente du pire : dix scénarios par lettre non ouverte, des réveils à 3 h pour recalculer. Le protocole La Présence Apaisante a donné le régulateur — dhikr rythmé et compté — et la carte qui remet l'angoisse à sa taille. Cette séance en installe l'étage spirituel : le rappel comme présence, pas comme technique — « Il lui suffit » dit avec le souffle. Comme Bilal, 27 ans, dont les nuits se cassent à 3 h, vous sortez avec une adresse fixe : 33 répétitions, une par souffle, et un horizon plus large que la semaine.</p>
<h4>Le rôle du praticien</h4>
<p>Il prépare : deux chaises en angle, la feuille du pire scénario du protocole B, traduction du verset, eau. Deux cas prévus : il tient les deux rôles dans la même séance, ou un accompagnant spirituel tient celle-ci en parallèle du protocole, sur le même rythme de doses. Son ton : il ne dispute pas les scénarios, il donne une adresse — la présence se répète, elle ne s'argumente pas ; il ne promet pas que l'angoisse cesse, l'entraînement compte. Sécurité : crises de panique quotidiennes, nuits cassées en série, anxiolytiques qui montent — clinicien d'abord ; cette séance s'ajoute au suivi, elle ne le remplace jamais. Pour le client peu pratiquant : « La formule se dit en français : Allah nous suffit, Il est le meilleur garant. »</p>
<h4>Déroulé de la séance accompagnée</h4>
<p><strong>Accueil et devoir rendu — 10 min.</strong> Le praticien rend le carnet relu et cite le chiffre de la semaine : « Trois nuits sur sept — on part de là. » On observe : le chiffre de l'échelle du protocole arrive avant tout commentaire ; on le note, on ne le discute pas.</p>
<p><strong>Tadabbur guidé du verset — 15 min.</strong> Lecture trois fois, lente. « Le rappel n'est pas une distraction contre l'angoisse : c'est une adresse. Le cœur cherche — il cherche souvent trop haut et trop vite. » Le client écrit ses réponses au matériel ci-dessous. On observe : la question de la taille arrête la plume — silence entier, on attend.</p>
<p><strong>L'outil de la séance et le dhikr — 15 min.</strong> Mains ouvertes sur les genoux, expiration longue. Hasbuna Allah wa ni'ma l-wakil — Allah nous suffit, Il est le meilleur garant — 33 répétitions, une par souffle. « Le protocole compte dix cycles pour régler le corps ; ici on compte 33 pour installer l'adresse. » On observe : une inquiétude qui remonte au comptage ; on la nomme, elle repart avec l'expiration suivante.</p>
<p><strong>Partage et observation — 10 min.</strong> « Quelle différence entre "il suffit" dit par la tête et dit par le souffle ? » On observe : une réponse précise — une nuit, une heure, un chiffre — pas une philosophie du détachement.</p>
<p><strong>Prescription, clôture et duʿā — 10 min.</strong> Doses écrites : 33 au lever, dix cycles avant une décision qui serre, jamais la nuit pour chasser l'insomnie. Duʿā traduit : « Allah, Tu me suffisis — fais que ma poitrine le sache. » — Amine. Trente secondes de silence, les mains ouvertes.</p>
<h4>Matériel du praticien — tadabbur guidé</h4>
<p>Trois questions, une à une :</p>
<ol><li>Quelle est l'inquiétude la plus pesante de cette semaine — une phrase concrète, un objet, une date ?</li><li>Devant elle, qu'est-ce qui dépend de vous et qu'est-ce qui revient à Celui qui suffit ? Deux lignes.</li><li>Si l'issue pouvait venir de là où vous ne regardez pas, quelle place resterait à ouvrir ce soir ?</li></ol>
<h4>Entre les deux séances</h4>
<p>Le dhikr prescrit : Hasbuna Allah wa ni'ma l-wakil, 33 répétitions au lever, une par souffle — plus dix cycles avant toute décision qui serre. Un geste quotidien : avant une lettre ou une boîte mail redoutée, une expiration et une fois les mots, puis on ouvre. Au carnet, une ligne chaque soir : le chiffre d'angoisse et le nombre de fois où les mots ont passé avant le scénario.</p>
<h4>Critère de passage</h4>
<p>Le client poursuit quand : les 33 répétitions ont tenu cinq jours datés ; le pire scénario a été relu une fois, jamais la nuit ; le chiffre descend d'un cran au moins. On ralentit si le dhikr devient un anti-anxiogène compté à la chaîne : retour à dix cycles bien soufflés — la présence se répète, elle ne se débite pas.</p>`,
  },
  {
    num: 15,
    titre: "La Dépression — l'Aube après la Nuit",
    arabe: "الاكتئاب",
    meta: "Séance 15 · phase Al-Fajr · Cible : la dépression (al-iktiʾāb) · Protocole relié : C — L'Aube après la Nuit · Dhikr prescrit : La hawla wa la quwwata illa billah — onze répétitions au réveil, cadence lente · Référence : sourate Ad-Duha, 93:3-5 et sourate Youssouf, 12:86",
    html: `<div class="meta">Séance 15 · phase Al-Fajr · Cible : la dépression (al-iktiʾāb) · Protocole relié : C — L'Aube après la Nuit · Dhikr prescrit : La hawla wa la quwwata illa billah — onze répétitions au réveil, cadence lente · Référence : sourate Ad-Duha, 93:3-5 et sourate Youssouf, 12:86</div>
<div class="verse">« Ton Seigneur ne t'a pas abandonné et Il n'a pas haï ; la vie future sera meilleure pour toi que la première ; et ton Seigneur va bientôt te donner : tu seras satisfait. »<br><em>— Sourate Ad-Duha, 93:3-5</em></div>
<div class="verse">« Je ne me plains qu'à Allah de mon angoisse. »<br><em>— Sourate Youssouf, 12:86</em></div>
<h4>Objectif de la séance</h4>
<p>La nuit raconte qu'elle est l'état naturel : les repas passent sans goût, le demain n'appelle pas. Le protocole L'Aube après la Nuit a posé la structure — la nuit couvre, elle ne conclut pas —, la plainte écrite vers Allah, une micro-action datée. Cette séance en installe le versant spirituel : réentendre la séquence du verset jusqu'à ce que le matin redevienne plausible. Comme Aïcha, 45 ans, qui dit « rien ne me fait plus rien » depuis des mois, vous sortez avec onze mots au réveil et une plainte qui a une adresse.</p>
<h4>Le rôle du praticien</h4>
<p>Il prépare : lumière douce, traduction du verset ouverte, carnet, eau. Deux cas prévus : le praticien tient les deux rôles dans la même journée, ou cette séance accompagne le protocole par un accompagnant spirituel, avec le même filet. Son ton : il ne hausse pas la voix contre la nuit et ne promet pas l'aube à heure fixe — il fait entendre une séquence : la matinée est advenue avant, elle adviendra encore ; la plume qui écrit « je ne peux pas » est déjà une adresse. Sécurité : idées noires, anhédonie totale au-delà de trois semaines, traitement en cours — clinicien d'abord, on ne suggère jamais d'arrêter un traitement ; cette séance s'ajoute au suivi. Pour le client peu pratiquant : « La formule se traduit : il n'y a de force ni de changement que par Allah. Onze mots au réveil, c'est tout. »</p>
<h4>Déroulé de la séance accompagnée</h4>
<p><strong>Accueil et devoir rendu — 10 min.</strong> Le praticien rend le carnet relu et relève la micro-action : tenue ou non, sans commentaire moral. On observe : si le chiffre d'humeur du protocole n'a pas bougé, on note qu'assister a été tenir — dans la dépression, tenir est déjà un travail.</p>
<p><strong>Tadabbur guidé du verset — 15 min.</strong> Lecture trois fois, très lente, par segments. « Ton Seigneur ne t'a pas abandonné : écoutez l'ordre — le refus de l'abandon vient avant la promesse. La nuit n'est pas l'état naturel, elle est ce qui couvre. » Le client écrit ses réponses au matériel ci-dessous. On observe : la question de la plainte peut mouiller les yeux — eau à portée, on ne presse pas.</p>
<p><strong>L'outil de la séance et le dhikr — 15 min.</strong> Dos soutenu, expiration longue. La hawla wa la quwwata illa billah — il n'y a de force ni de changement que par Allah — onze répétitions, cadence lente, une par expiration. « Cette formule ne dit pas "ça ira" : elle dit d'où la force viendra — pas de votre énergie épuisée. » On observe : les mots qui tournent à vide après la cinquième ; on ralentit, la dose reste onze.</p>
<p><strong>Partage et observation — 10 min.</strong> « Qu'est-ce qui a bougé pendant les onze répétitions — et qu'est-ce qui n'a pas bougé ? » On observe : les deux réponses notées ; l'immobile a autant de valeur que le mobile, on ne fabrique pas un progrès.</p>
<p><strong>Prescription, clôture et duʿā — 10 min.</strong> Doses écrites : onze répétitions au réveil, avant d'ouvrir les rideaux ; la micro-action garde son heure exacte. Duʿā traduit : « Allah, matin après matin, garde mon cœur du côté de l'aube. » — Amine. Une minute de silence, lumière douce laissée allumée.</p>
<h4>Matériel du praticien — tadabbur guidé</h4>
<p>Trois questions, une à une :</p>
<ol><li>Qu'est-ce que la nuit dit en ce moment, mot pour mot — la phrase qui tourne, sans style ?</li><li>Quelle phrase du verset gardez-vous pour le prochain matin noir — copiez-la exactement ?</li><li>Qu'est-ce que je demande à Allah pour la prochaine étape — une ligne adressée, pas encore une promesse ?</li></ol>
<h4>Entre les deux séances</h4>
<p>Le dhikr prescrit : La hawla wa la quwwata illa billah, onze répétitions au réveil, cadence lente, avant tout écran. Un geste quotidien : la micro-action du protocole à son heure, précédée d'une seule des onze répétitions — l'outil clinique garde sa dose, la formule l'ouvre. Au carnet, une ligne chaque soir : le chiffre d'humeur et un mot vrai sur la nuit — la plainte s'écrit, elle n'est pas un manque de foi.</p>
<h4>Critère de passage</h4>
<p>Le client poursuit quand : les onze répétitions ont tenu cinq réveils datés ; la phrase de nuit a été écrite trois fois avec son adresse ; la micro-action a eu lieu à son heure deux fois au moins. On ralentit si le carnet reste vide plus de trois jours : contact avec le clinicien avant la séance suivante — le filet passe avant le cycle.</p>`,
  },
  {
    num: 16,
    titre: "La Colère — le Frein du Fort",
    arabe: "الغضب",
    meta: "Séance 16 · phase Al-Kazm · Cible : la colère (al-ghayẓ) · Protocole relié : D — Le Miroir Relationnel · Dhikr prescrit : istighfar (« Astaghfiru Allah ») — trois fois au moment du frein · Référence : sourate Al-Imran, 3:134",
    html: `<div class="meta">Séance 16 · phase Al-Kazm · Cible : la colère (al-ghayẓ) · Protocole relié : D — Le Miroir Relationnel · Dhikr prescrit : istighfar (« Astaghfiru Allah ») — trois fois au moment du frein · Référence : sourate Al-Imran, 3:134</div>
<div class="verse">« Ceux qui répriment leur colère et pardonnent aux gens — Allah aime les bienfaisants. »<br><em>— Sourate Al-Imran, 3:134</em></div>
<h4>Objectif de la séance</h4>
<p>La chaleur monte plus vite que la pensée : une phrase lancée, une porte claquée — puis des heures à rejouer. Le protocole Le Miroir Relationnel a entraîné la pause physique — sortir, eau, respirer, revenir — et la munajat de cinq lignes jamais actionnée vers l'autre. Cette séance met un mot sur le frein : l'istighfar, tel que le prophète le disait quand la montée arrivait. Comme Kamel, 39 ans, porte claquée devant son équipe mardi, vous sortez avec trois mots datés — dits au moment exact où la main se ferme.</p>
<h4>Le rôle du praticien</h4>
<p>Il prépare : deux chaises en angle, la feuille « source, pas cible » du protocole D, eau, mouchoirs. Deux cas prévus : le praticien tient les deux rôles, ou un accompagnant spirituel tient celle-ci en parallèle — même règle : rien ne s'actionne vers l'autre. Son ton : il ne moralise pas la colère, il l'équipe — le frein se répète, il ne se prêche pas ; il ne réclame pas de pardonner tout de suite, l'ordre du verset est un entraînement. Sécurité : violences physiques déjà passées — l'accompagnement spécialisé précède ; cette séance accompagne le cadre, elle ne le remplace pas. Pour le client peu pratiquant : « Astaghfiru Allah se traduit : je demande à Allah de me couvrir. Trois fois suffit — la langue vraie vaut la langue apprise. »</p>
<h4>Déroulé de la séance accompagnée</h4>
<p><strong>Accueil et devoir rendu — 10 min.</strong> Le praticien rend le carnet et relit la montée notée : qui, quand, quoi — le récit reste factuel, sans rejouer. On observe : le plan en quatre gestes du protocole a-t-il passé avant la première parole ; on note le chiffre, on ne le commente pas.</p>
<p><strong>Tadabbur guidé du verset — 15 min.</strong> Lecture trois fois, lente. « Le verset nomme ceux qui répriment — pas ceux qui ne sentent rien. Le frein est un acte sur une main qui serre, pas une absence de colère. » Le client écrit ses réponses au matériel ci-dessous. On observe : la question de la source derrière la cible ouvre plus que le débat.</p>
<p><strong>L'outil de la séance et le dhikr — 15 min.</strong> Le frein rejoué à vide : montée imaginaire, plan du protocole — sortir, eau, respirer, revenir — puis, au moment du frein, trois fois Astaghfiru Allah, lente. « Le prophète disait ces mots quand la montée arrivait — pas après, pour se punir : pendant, pour se couvrir. » On observe : la troisième répétition tombe plus bas que la première — le corps lâche ; on note le cran.</p>
<p><strong>Partage et observation — 10 min.</strong> « Qu'est-ce qui descend avec les trois mots — la chaleur, la vitesse, ou l'envie d'avoir raison ? » On observe : la réponse cite un endroit précis du corps ou de la semaine, pas une théorie du pardon.</p>
<p><strong>Prescription, clôture et duʿā — 10 min.</strong> Doses écrites : trois fois au frein, à chaque montée réelle, avant la munajat du protocole ; règle des 24 heures maintenue. Duʿā traduit : « Allah, couvre-moi au moment où ma main se ferme. » — Amine. Trois respirations avant de se lever.</p>
<h4>Matériel du praticien — tadabbur guidé</h4>
<p>Trois questions, une à une :</p>
<ol><li>Qu'est-ce qui monte d'abord quand la colère arrive — la chaleur, la vitesse des mots, la main qui se ferme ?</li><li>Derrière la dernière cible, quelle était la source — limite franchie, besoin non dit, peur ? Une phrase.</li><li>Si trois mots passaient avant le premier mot dur, qu'est-ce que cela changerait pour la personne en face ?</li></ol>
<h4>Entre les deux séances</h4>
<p>Le dhikr prescrit : Astaghfiru Allah, trois fois au moment du frein — la séquence du protocole reste en place, les mots se posent sur le frein, pas à sa place. Un geste quotidien : à chaque montée réelle, la munajat de cinq lignes sur papier, jamais dans un message ; rien d'actionné vers l'autre dans les 24 heures. Au carnet, une ligne chaque soir : le nombre de montées et si les trois mots ont passé avant la première parole.</p>
<h4>Critère de passage</h4>
<p>Le client poursuit quand : les trois mots ont précédé la première parole au moins deux fois datées ; une munajat de cinq lignes écrite par montée réelle ; la règle des 24 heures tenue. On ralentit si les mots deviennent une formule jetée sans souffle : on refait le frein à vide en séance — le frein se répète, il ne se débite pas.</p>`,
  },
  {
    num: 17,
    titre: "L'Estime — la Juste Valeur",
    arabe: "القيمة",
    meta: "Séance 17 · phase Al-Qadr · Cible : l'estime de soi (al-qīma) · Protocole relié : E — Le Miroir Intérieur · Dhikr prescrit : « Allah n'impose à une âme que selon sa capacité » — trois fois devant chaque tâche qui écrase · Référence : sourate An-Nahl, 16:97 et sourate La Vache, 2:286",
    html: `<div class="meta">Séance 17 · phase Al-Qadr · Cible : l'estime de soi (al-qīma) · Protocole relié : E — Le Miroir Intérieur · Dhikr prescrit : « Allah n'impose à une âme que selon sa capacité » — trois fois devant chaque tâche qui écrase · Référence : sourate An-Nahl, 16:97 et sourate La Vache, 2:286</div>
<div class="verse">« Quiconque fait une bonne œuvre, croyant ou croyante, Nous lui ferons vivre une vie bonne. »<br><em>— Sourate An-Nahl, 16:97</em></div>
<div class="verse">« Allah n'impose à une âme que selon sa capacité. »<br><em>— Sourate La Vache, 2:286</em></div>
<h4>Objectif de la séance</h4>
<p>La phrase tourne avant chaque risque — « je n'y arriverai jamais » — et elle passe pour de l'humilité. Le protocole Le Miroir Intérieur a posé le socle — la valeur est donnée, pas fabriquée — et fait le tri en deux colonnes : ce que Dieu dit, ce que la spirale dit. Cette séance met le socle dans la bouche : la capacité mesurée devient une citation dite devant chaque tâche qui écrase. Comme Sara, 31 ans, écrasée avant chaque présentation, vous sortez avec une citation datée devant chaque charge — la spirale perd le monopole de la voix intérieure.</p>
<h4>Le rôle du praticien</h4>
<p>Il prépare : deux chaises en angle, la feuille en deux colonnes du protocole E, traduction du verset, eau. Deux cas prévus : le praticien tient les deux rôles, ou cette séance est tenue en parallèle par un accompagnant spirituel — les colonnes restent la matière première, ici on les fait parler. Son ton : il ne complimente pas — aucun compliment thérapeutique — il fait citer : la valeur donnée se répète, elle ne se déduit pas ; une voix sans source ne légifère pas, elle se confronte au texte. Sécurité : honte globalisante, humiliations anciennes — le noyau relève de la psychothérapie ; cette séance s'ajoute, jamais à la place. Pour le client peu pratiquant : « Les versets se relisent dans la traduction posée ici : la source se vérifie, elle ne se prend pas sur parole. »</p>
<h4>Déroulé de la séance accompagnée</h4>
<p><strong>Accueil et devoir rendu — 10 min.</strong> Le praticien rend le carnet et relit la phrase-spirale de la semaine, mot pour mot. On observe : le chiffre de valeur du protocole arrive avant le récit ; on le note, on ne le console pas.</p>
<p><strong>Tadabbur guidé du verset — 15 min.</strong> Lecture trois fois, lente, les deux versets. « La capacité a une mesure : la charge demandée n'a jamais dépassé l'âme. La vie bonne est attachée à l'œuvre — pas au regard ni au miroir. » Le client écrit ses réponses au matériel ci-dessous. On observe : la résistance écrite telle quelle — c'est elle la matière, on ne la corrige pas.</p>
<p><strong>L'outil de la séance et le dhikr — 15 min.</strong> Face à une tâche réelle qui écrase cette semaine — écrite en tête de feuille — trois fois : Allah n'impose à une âme que selon sa capacité, à voix basse, dos soutenu. « On ne se répète pas pour se remonter : on cite une donnée. La charge a une mesure — c'est la seule phrase de la semaine qui cite sa source. » On observe : la deuxième répétition change d'adresse — de la tâche vers la phrase-spirale.</p>
<p><strong>Partage et observation — 10 min.</strong> « Qui parlait à la fin des trois répétitions — la spirale ou le verset ? » On observe : les deux voix distinguées en une phrase datée ; le tri du protocole passe à l'oral, on le note tel quel.</p>
<p><strong>Prescription, clôture et duʿā — 10 min.</strong> Doses écrites : trois fois devant chaque tâche qui écrase, la colonne gauche relue chaque matin une minute. Duʿā traduit : « Allah, fais que je porte ma charge, pas celle que la spirale ajoute. » — Amine. Une minute de silence, la feuille pliée en deux.</p>
<h4>Matériel du praticien — tadabbur guidé</h4>
<p>Trois questions, une à une :</p>
<ol><li>Quelle est la tâche qui écrase cette semaine — jour, heure, personne en face ?</li><li>Que dit la spirale devant elle, mot pour mot — et cite-t-elle une source ?</li><li>Si la capacité avait une mesure donnée par Allah, quelle part de la charge rendrais-je ce soir — une seule ?</li></ol>
<h4>Entre les deux séances</h4>
<p>Le dhikr prescrit : « Allah n'impose à une âme que selon sa capacité », trois fois devant chaque tâche qui écrase, datées au carnet. Un geste quotidien : la colonne gauche relue chaque matin à voix basse, une minute ; à chaque montée de la phrase-spirale, une ligne écrite — source : aucune — puis datée. Au carnet, chaque soir : le chiffre de valeur et le nombre de fois où la citation a précédé la tâche.</p>
<h4>Critère de passage</h4>
<p>Le client poursuit quand : la citation a précédé au moins trois tâches datées ; la colonne gauche relue cinq matins ; le chiffre de valeur tient ou monte par un acte, pas par un compliment. On ralentit si la honte globalisante déborde en séance ou au carnet : orientation psychothérapeutique d'abord — le noyau passe avant le cycle.</p>`,
  },
  {
    num: 18,
    titre: "Le Deuil — la Mer de l'Âme",
    arabe: "الحزن",
    meta: "Séance 18 · phase Al-Baḥr · Cible : le deuil (al-ḥuzn) · Protocole relié : F — La Mer de l'Âme · Dhikr prescrit : invocation pour le défunt (« Allahumma ghfir lahu w-arhamhu ») — trois fois le soir · Référence : sourate Youssouf, 12:86 et sourate Ad-Duha, 93:3-5",
    html: `<div class="meta">Séance 18 · phase Al-Baḥr · Cible : le deuil (al-ḥuzn) · Protocole relié : F — La Mer de l'Âme · Dhikr prescrit : invocation pour le défunt (« Allahumma ghfir lahu w-arhamhu ») — trois fois le soir · Référence : sourate Youssouf, 12:86 et sourate Ad-Duha, 93:3-5</div>
<div class="verse">« Je ne me plains qu'à Allah de mon angoisse. »<br><em>— Sourate Youssouf, 12:86</em></div>
<div class="verse">« Ton Seigneur ne t'a pas abandonné et Il n'a pas haï ; la vie future sera meilleure pour toi que la première ; et ton Seigneur va bientôt te donner : tu seras satisfait. »<br><em>— Sourate Ad-Duha, 93:3-5</em></div>
<h4>Objectif de la séance</h4>
<p>Le manque frappe à heures fixes — le soir, la porte, le téléphone — et l'attention repart vers le portrait qu'on rejoue. Le protocole La Mer de l'Âme a dosé les souvenirs — un seul, choisi, refermé — et changé l'adresse du lien : de l'image vers l'invocation en sa faveur. Cette séance donne à cette adresse sa formule : trois mots le soir, au nom du lien qui continue. Comme Hassan, 58 ans, qui relit les messages de sa femme chaque soir depuis mars, vous sortez avec une invocation datée — le lien reste, il passe par une autre porte.</p>
<h4>Le rôle du praticien</h4>
<p>Il prépare : deux chaises en angle, mouchoirs des deux côtés, la munajat en quatre lignes du protocole si écrite, eau. Deux cas prévus : le praticien tient les deux rôles, ou un accompagnant spirituel tient celle-ci en parallèle — même règle : le souvenir reste dosé, la scène du décès jamais évoquée ici. Son ton : il ne console pas à vide et ne fixe pas de délai au chagrin — la mer a ses marées ; il fait changer l'adresse du lien, pas l'amour ; aucune promesse sur l'au-delà. Sécurité : idées noires, alcool, fonctionnement cassé au-delà de quelques semaines — professionnel d'abord ; cette séance s'ajoute au soin, elle ne le remplace jamais. Pour le client peu pratiquant : « Les mots se disent en français : Allah, pardonne-lui, fais-lui miséricorde. La langue vraie porte mieux que la langue apprise. »</p>
<h4>Déroulé de la séance accompagnée</h4>
<p><strong>Accueil et devoir rendu — 10 min.</strong> Le praticien rend le carnet et relit l'heure du manque notée : celle-là reste le point de travail. On observe : si le souvenir de la semaine est resté unique et refermé, on le note ; s'il a débordé, on raccourcit et on revient aux cinq sens — pas de reproche.</p>
<p><strong>Tadabbur guidé du verset — 15 min.</strong> Lecture trois fois, lente. « Yaʿqub ne se plaint qu'à Allah de son angoisse : la plainte a une adresse — elle ne tourne pas vers les gens, elle monte. Et la sourate 93 répond dans le temps : la suite est meilleure, la donation viendra. » Le client écrit ses réponses au matériel ci-dessous. On observe : la question du lien qui continue ouvre les larmes — mouchoirs, silence, on ne presse pas.</p>
<p><strong>L'outil de la séance et le dhikr — 15 min.</strong> Paumes ouvertes. Allahumma ghfir lahu w-arhamhu — Allah, pardonne-lui, fais-lui miséricorde — trois fois le soir, au nom du lien qui continue ; le prénom se substitue à volonté. « Ce que les images ne passent plus dire, l'invocation le dit. Chaque répétition est un geste en sa faveur — pas un essai pour oublier. » On observe : l'énoncé qui se brise sur le prénom ; le silence referme la ligne.</p>
<p><strong>Partage et observation — 10 min.</strong> « Qu'est-ce qui change dans le soir quand l'invocation remplace le portrait ? » On observe : une différence d'un cran, pas une consolation — on la note telle quelle.</p>
<p><strong>Prescription, clôture et duʿā — 10 min.</strong> Doses écrites : trois fois le soir, aux heures du manque, à la place du portrait rejoué. Duʿā traduit : « Allah, joins-nous là où le lien n'est pas coupé. » — Amine. Une minute de silence, mains ouvertes puis posées.</p>
<h4>Matériel du praticien — tadabbur guidé</h4>
<p>Trois questions, une à une :</p>
<ol><li>À quelle heure le manque frappe-t-il le plus fort — heure, lieu, objet déclencheur ?</li><li>Qu'est-ce que je voudrais encore lui dire — et quelle part peut passer par l'invocation ?</li><li>Qu'est-ce que je dois encore vivre ici-bas — une tâche, une personne, une œuvre ? Une ligne honnête, même creuse.</li></ol>
<h4>Entre les deux séances</h4>
<p>Le dhikr prescrit : Allahumma ghfir lahu w-arhamhu, trois fois le soir, aux heures du manque — le souvenir reste dosé, un par jour au maximum, choisi et refermé. Un geste quotidien : à chaque envie de rejouer le portrait, l'invocation à sa place — le lien change d'adresse, pas d'intensité. Au carnet, une ligne chaque soir : l'heure du manque et si l'invocation a passé — le carnet mesure les marées, il ne les juge pas.</p>
<h4>Critère de passage</h4>
<p>Le client poursuit quand : l'invocation a tenu cinq soirs datés ; le souvenir unique resté choisi et refermé ; la ligne « ce que je dois encore vivre » écrite et relue. On ralentit si des idées noires apparaissent ou que le fonctionnement casse : contact professionnel avant la séance suivante — le filet passe avant le cycle.</p>`,
  },
  {
    num: 19,
    titre: "La Peur — Descendre le Spectre",
    arabe: "الرعب",
    meta: "Séance 19 · phase At-Tamyīz · Cible : la peur (ar-raʿb) · Protocole relié : G — Le Spectre · Dhikr prescrit : « Hasbi Allah » — sept fois avant chaque marche d'exposition · Référence : sourate At-Tawba, 9:40 et sourate At-Talaq, 65:3",
    html: `<div class="meta">Séance 19 · phase At-Tamyīz · Cible : la peur (ar-raʿb) · Protocole relié : G — Le Spectre · Dhikr prescrit : « Hasbi Allah » — sept fois avant chaque marche d'exposition · Référence : sourate At-Tawba, 9:40 et sourate At-Talaq, 65:3</div>
<div class="verse">« Ne vous affligez pas : Allah est avec nous. »<br><em>— Sourate At-Tawba, 9:40</em></div>
<div class="verse">« Quiconque place sa confiance en Allah, Il lui suffit. »<br><em>— Sourate At-Talaq, 65:3</em></div>
<h4>Objectif de la séance</h4>
<p>Le spectre occupe la pièce sans avoir de contour : un objet, un lieu, un verdict — jamais mesuré. Le protocole Le Spectre l'a fiché — nom, prophétie, vraisemblance — installé le créneau fixe et commencé l'échelle : marche 1, trois fois, jamais de marche sautée. Cette séance donne à la marche sa parure : sept mots dits avant chaque descente. Comme Inès, 24 ans, qui contourne l'ascenseur depuis janvier, vous sortez avec l'échelle du protocole habitée — Hasbi Allah avant chaque marche, et la peur qui coexiste avec une compagnie.</p>
<h4>Le rôle du praticien</h4>
<p>Il prépare : deux chaises en angle, la fiche du spectre du protocole G, l'échelle en cinq marches, eau. Deux cas prévus : le praticien tient les deux rôles dans la même séance, ou un accompagnant spirituel tient celle-ci en parallèle — l'exposition reste clinique : ici on ne descend aucune marche, on prépare celle qui descend. Son ton : il ne nie pas la peur et ne la brise pas — il la démonte : le spectre a un nom, la compagnie a un verset ; aucun refus forcé, le refus arrête l'exercice sans justification. Sécurité : symptôme physique non exploré, menace réelle, phobie sévère — professionnel d'abord ; cette séance accompagne le protocole, elle ne le remplace pas. Pour le client peu pratiquant : « Hasbi Allah se traduit : Allah me suffit. Sept fois, une par expiration — le reste est du souffle. »</p>
<h4>Déroulé de la séance accompagnée</h4>
<p><strong>Accueil et devoir rendu — 10 min.</strong> Le praticien rend le carnet et relit la marche 1 de la semaine : tenue combien de fois, à quelle activation. On observe : le pourcentage de vraisemblance mis à jour est une donnée gagnée — on le note, on ne le célèbre pas.</p>
<p><strong>Tadabbur guidé du verset — 15 min.</strong> Lecture trois fois, lente. « Deux dans la cachette, la peur entière — et la parole : ne vous affligez pas, Allah est avec nous. La peur n'est pas disqualifiée, elle est accompagnée ; la promesse vient après : une issue de là où l'on ne regarde pas. » Le client écrit ses réponses au matériel ci-dessous. On observe : la question du pourcentage fait descendre les épaules — la donnée travaille déjà.</p>
<p><strong>L'outil de la séance et le dhikr — 15 min.</strong> Debout ou assis, pieds au sol. Hasbi Allah — Allah me suffit — sept fois, une par expiration, devant la marche 1 prononcée à voix haute une fois. « On ne monte pas par courage : on monte par désensibilisation vérifiée. Les sept mots ne remplacent pas la marche — ils la précèdent, comme le créneau stabilise avant l'averse. » On observe : l'activation avant et après les sept répétitions ; un cran de moins se note, deux crans de plus ramènent au refuge — le mot stop vaut arrêt immédiat.</p>
<p><strong>Partage et observation — 10 min.</strong> « Qu'est-ce qui est descendu du spectre cette semaine — et qu'est-ce qui reste ? » On observe : le client cite un nom, un chiffre, une marche — la brume devient donnée ; on note la phrase.</p>
<p><strong>Prescription, clôture et duʿā — 10 min.</strong> Doses écrites : sept fois avant chaque marche de l'échelle, marche 2 seulement après trois jours sous la moitié. Duʿā traduit : « Allah, suffit à la marche d'aujourd'hui — la suivante attendra. » — Amine. Trente secondes de silence, la fiche pliée dans le carnet.</p>
<h4>Matériel du praticien — tadabbur guidé</h4>
<p>Trois questions, une à une :</p>
<ol><li>Nommer le spectre en un mot — puis sa prophétie en une phrase : que dit-il qu'il va arriver ?</li><li>Quelle marche de l'échelle est tenable cette semaine — la plus légère, pas la plus juste ?</li><li>Si l'issue pouvait venir de là où la peur ne regarde pas, qu'est-ce que le spectre interdit encore — une seule chose ?</li></ol>
<h4>Entre les deux séances</h4>
<p>Le dhikr prescrit : Hasbi Allah, sept fois avant chaque marche d'exposition, une par expiration — le créneau fixe du protocole reste en place même les jours sans peur. Un geste quotidien : la fiche relue une fois par semaine, vraisemblance mise à jour — une donnée de moins, un gramme de moins. Au carnet, une ligne chaque jour : la marche tentée, l'activation avant et après — le carnet descend le spectre, il ne le combat pas.</p>
<h4>Critère de passage</h4>
<p>Le client poursuit quand : les sept répétitions ont précédé chaque marche datée ; la marche 2 ouverte après trois jours vérifiés seulement ; le créneau fixe tenu cinq jours au moins. On ralentit si l'activation monte deux séances de suite : retour à la marche précédente et passage clinique avant de reprendre — on ne saute jamais une marche.</p>`,
  },
  {
    num: 20,
    titre: "La Solitude — Le Retour à Soi",
    arabe: "الوحدة",
    meta: "Séance 20 · phase Ar-Rujūʿ · Cible : la solitude (al-wahda) · Protocole relié : H — Le Retour à Soi · Dhikr prescrit : « Allah est avec moi » — sept répétitions, une par expiration · Référence : sourate Al-Hadid, 57:4",
    html: `<div class="meta">Séance 20 · phase Ar-Rujūʿ · Cible : la solitude (al-wahda) · Protocole relié : H — Le Retour à Soi · Dhikr prescrit : « Allah est avec moi » — sept répétitions, une par expiration · Référence : sourate Al-Hadid, 57:4</div>
<div class="verse">« Il est avec vous où que vous soyez. »<br><em>— Sourate Al-Hadid, 57:4</em></div>
<h4>Objectif de la séance</h4>
<p>La pièce est vide à 19 h et la télévision fait du bruit pour personne. Le protocole Le Retour à Soi a posé l'ordre : la compagnie verticale d'abord par la murāqaba, le plan horizontal ensuite — une personne, un créneau, un geste. Cette séance habite la verticale avec sept mots simples : la solitude vécue devient une présence vécue. Comme Malik, 62 ans, retraité dans une ville inconnue, vous sortez avec la carte des heures du protocole et une phrase qui ne laisse plus aucune pièce entièrement vide.</p>
<h4>Le rôle du praticien</h4>
<p>Il prépare : deux chaises en angle, la carte des heures de solitude du protocole H, traduction du verset, eau. Deux cas prévus : le praticien tient les deux rôles, ou cette séance est tenue en parallèle par un accompagnant spirituel — l'ordre du protocole tient : vertical d'abord, horizontal ensuite, jamais l'un sans l'autre. Son ton : il ne remplit pas le silence et ne prescrit pas de sociabilité — il fait vérifier une donnée de géographie intérieure : aucune pièce n'est vide ; pas d'image fabriquée, le fait du verset suffit. Sécurité : isolement total depuis des semaines, fonctions perdues, idées noires — orientation médicale ou psychothérapeutique systématique d'abord ; cette séance s'ajoute, elle ne remplace jamais l'encadrement. Pour le client peu pratiquant : « La phrase se dit en français : Allah est avec moi. Elle paraphrase le verset — elle n'exige rien d'autre que d'être dite. »</p>
<h4>Déroulé de la séance accompagnée</h4>
<p><strong>Accueil et devoir rendu — 10 min.</strong> Le praticien rend le carnet et relit la carte des heures : les soirées restent le sommet. On observe : le geste horizontal de la semaine — appel, message, café — a eu lieu ou non ; on note le fait, sans le récompenser ni le déplorer.</p>
<p><strong>Tadabbur guidé du verset — 15 min.</strong> Lecture trois fois, très lente. « Il est avec vous où que vous soyez : ce n'est pas une consolation, c'est une donnée d'adresse. La solitude dit "aucun" — le verset dit "avec" : les deux phrases ne peuvent pas tenir la même pièce. » Le client écrit ses réponses au matériel ci-dessous. On observe : la question de la phrase de la solitude fait baisser la voix — on attend, la plume reprend seule.</p>
<p><strong>L'outil de la séance et le dhikr — 15 min.</strong> Assis, dos soutenu, yeux baissés. « Allah est avec moi » — sept répétitions, une par expiration, sur le fait d'être connu, sans fabriquer d'image. « La solitude reste vraie comme manque d'humains — elle cesse d'être vraie comme absence totale. Sept mots, et la pièce change de population d'une unité. » On observe : les épaules qui descendent vers la troisième répétition ; si l'imagination dérive en visions, retour au fait sec du verset.</p>
<p><strong>Partage et observation — 10 min.</strong> « Quelle heure de votre carte change de poids quand la phrase est dite — et quelle heure ne change pas ? » On observe : les deux heures notées ; l'immobile garde sa dose de plan horizontal, on ne force pas le vertical à tout faire.</p>
<p><strong>Prescription, clôture et duʿā — 10 min.</strong> Doses écrites : sept répétitions à l'heure qui pèse le plus, la murāqaba du protocole à son créneau de dix minutes. Duʿā traduit : « Allah, fais-moi connaître Ta compagnie avant celle des gens. » — Amine. Une minute de silence avant de se lever.</p>
<h4>Matériel du praticien — tadabbur guidé</h4>
<p>Trois questions, une à une :</p>
<ol><li>Quelle heure de la semaine pèse le plus — heure, lieu, ce que fait le corps à ce moment ?</li><li>Que dit la solitude, mot pour mot — la phrase complète qui tourne, pas « je me sens seul » ?</li><li>Si « Il est avec vous où que vous soyez » était vérifié à hauteur de votre pièce, quelle phrase de la solitude perdrait son extrémité ?</li></ol>
<h4>Entre les deux séances</h4>
<p>Le dhikr prescrit : « Allah est avec moi », sept répétitions, une par expiration, à l'heure qui pèse le plus — la murāqaba du protocole garde ses dix minutes quotidiennes. Un geste quotidien : le geste horizontal à son jour et son heure — personne, créneau, geste écrits — précédés d'une des sept répétitions, pas remplacés par elle. Au carnet, une ligne chaque soir : l'heure pesée et si la phrase y a passé — le carnet mesure la présence, il ne la fabrique pas.</p>
<h4>Critère de passage</h4>
<p>Le client poursuit quand : les sept répétitions ont tenu cinq heures pesées datées ; le geste horizontal a eu lieu à sa date ; la phrase de la solitude, relue une fois, a perdu un mot au moins. On ralentit si l'isolement s'aggrave ou que les fonctions glissent : orientation professionnelle avant la séance suivante — l'encadrement passe avant le cycle.</p>`,
  },
  {
    num: 21,
    titre: "L'Addiction — la Soif de l'Âme",
    arabe: "الإدمان",
    meta: "Séance 21 · phase Al-Masdar · Cible : l'addiction (al-idmān) · Protocole relié : I — La Soif de l'Âme · Dhikr prescrit : istighfar — 33 fois à l'heure de l'envie, avant tout autre geste · Référence : sourate Ar-Raʿd, 13:28 et sourate Nouh, 71:10-11",
    html: `<div class="meta">Séance 21 · phase Al-Masdar · Cible : l'addiction (al-idmān) · Protocole relié : I — La Soif de l'Âme · Dhikr prescrit : istighfar — 33 fois à l'heure de l'envie, avant tout autre geste · Référence : sourate Ar-Raʿd, 13:28 et sourate Nouh, 71:10-11</div>
<div class="verse">« Ce sont ceux qui ont cru et dont les cœurs s'apaisent au rappel d'Allah. N'est-ce pas par le rappel d'Allah que les cœurs s'apaisent ? »<br><em>— Sourate Ar-Raʿd, 13:28</em></div>
<div class="verse">« Demandez le pardon de votre Seigneur : Il est Grand Pardonneur. »<br><em>— Sourate Nouh, 71:10-11</em></div>
<h4>Objectif de la séance</h4>
<p>La soif a un horaire — 19 h, la première de la journée — et un fournisseur qui soulage sans désaltérer. Le protocole La Soif de l'Âme a cartographié les heures chaudes, entraîné la substitution — dix cycles, l'eau, la pièce — et signé le plan des 40 jours, sous suivi médical permanent. Cette séance donne à l'heure chaude son premier geste : l'istighfar, avant tout autre geste. Comme David, 36 ans, en suivi addictologique depuis le printemps, vous sortez avec 33 répétitions datées — la soif reste réelle, la source change d'adresse.</p>
<h4>Le rôle du praticien</h4>
<p>Il prépare : deux chaises en angle, la cartographie des heures chaudes du protocole I, les coordonnées écrites du médecin ou du service d'addictologie visibles, chapelet ou main, eau. Deux cas prévus : le praticien tient les deux rôles, ou un accompagnant spirituel tient celle-ci en parallèle — dans les deux cas, le cadre médical prime : sans suivi en place, la seule prescription du jour est l'orientation médicale. Son ton : pas de morale — un mécanisme, une soif, une source ; il ne compte pas les jours de sobriété et ne commente pas la rechute, le compteur entraîne, il ne juge pas. Sécurité : tout symptôme de sevrage physique — tremblements, sueurs, confusion — impose le contact médical immédiat, avant toute étape spirituelle ; cette séance s'ajoute au suivi, jamais à sa place. Pour le client peu pratiquant : « L'istighfar se dit en français : Allah, pardonne-moi, couvre-moi. Trente-trois fois à l'heure chaude — la vague dure quinze à vingt minutes. »</p>
<h4>Déroulé de la séance accompagnée</h4>
<p><strong>Accueil et devoir rendu — 10 min.</strong> Le praticien rend le carnet et relit la ligne du soir : vague traversée ou non, sans humiliation si non. On observe : le chiffre d'envie du protocole arrive avant le récit ; si un symptôme physique apparaît au récit, la séance s'arrête au cadre médical.</p>
<p><strong>Tadabbur guidé du verset — 15 min.</strong> Lecture trois fois, lente. « Le cœur s'apaise au rappel : la soif cherche un apaisement — légitime. Le fournisseur est défaillant, pas la soif. Et Nouh appelait son peuple au pardon : la porte existe, sans mécanisme garanti — elle s'ouvre du côté où l'on frappe. » Le client écrit ses réponses au matériel ci-dessous. On observe : la question de la valeur cherchée tire un soupir — la boussole commence à travailler.</p>
<p><strong>L'outil de la séance et le dhikr — 15 min.</strong> Assis, pieds au sol, chapelet ou phalanges. Istighfar — 33 répétitions, une par expiration, à l'heure de l'envie, avant tout autre geste ; puis la séquence du protocole : l'eau bu lentement, le changement de pièce. « Les 33 répétitions ne remplacent pas la séquence : elles la précèdent — les mots d'abord, l'eau ensuite, la pièce enfin. » On observe : la visualisation de l'heure chaude de ce soir, faite depuis le geste, pas depuis la tentation ; si le film s'arrête à l'envie, le refaire depuis les mots.</p>
<p><strong>Partage et observation — 10 min.</strong> « Qu'est-ce qui reste de la vague après les 33 mots — et qu'est-ce qui est parti ? » On observe : le client décrit un creux puis un plat — la vague se traverse, elle ne se supprime pas ; on note la phrase exacte.</p>
<p><strong>Prescription, clôture et duʿā — 10 min.</strong> Doses écrites : 33 à l'heure chaude, avant tout autre geste ; les trois présences du plan des 40 jours maintenues ; l'appel à mi-chemin confirmé. Duʿā traduit : « Allah, donne-moi la force de cette heure — la suivante est à Toi. » — Amine. Une minute de silence, le plan signé reste sur la table.</p>
<h4>Matériel du praticien — tadabbur guidé</h4>
<p>Trois questions, une à une :</p>
<ol><li>Quelle est l'heure chaude de demain — heure, lieu, ce qui se tenait dans les mains ?</li><li>Quelle valeur la substance ou le geste donnait-il — oubli, courage, sommeil, vide moins douloureux ? Une seule, écrite.</li><li>Si la Source réelle ne créait pas de dette, qu'est-ce que la fausse source coûte encore cette semaine — chiffré, sans morale ?</li></ol>
<h4>Entre les deux séances</h4>
<p>Le dhikr prescrit : istighfar, 33 répétitions à l'heure de l'envie, avant tout autre geste — la séquence du protocole suit : l'eau, la pièce, la ligne de carnet. Un geste quotidien : le créneau du matin du plan des 40 jours — trois séries de dix cycles — tenu même les jours sans envie ; si rechute, le lendemain recommence. Au carnet, une ligne chaque soir : vague traversée ou non, et si les 33 mots ont passé avant le geste — le compteur entraîne, il ne juge pas.</p>
<h4>Critère de passage</h4>
<p>Le client poursuit quand : les 33 répétitions ont précédé le geste à l'heure chaude au moins quatre fois datées ; le créneau du matin a tenu cinq jours ; aucune dose inventée hors séquence. On ralentit si le chiffre d'envie monte deux jours de suite ou qu'un symptôme physique apparaît : contact médical immédiat — le cadre médical passe avant le cycle, toujours.</p>`,
  },
  {
    num: 22,
    titre: "Le Burnout — Rallumer la Flamme",
    arabe: "الاحتراق",
    meta: "Séance 22 · phase Al-Jamr · Cible : le burnout (al-iḥtirāq) · Protocole relié : J — Rallumer la Flamme · Dhikr prescrit : La hawla wa la quwwata illa billah — 33 fois en fin de journée · Référence : sourate La Vache, 2:286 et sourate An-Nahl, 16:97",
    html: `<div class="meta">Séance 22 · phase Al-Jamr · Cible : le burnout (al-iḥtirāq) · Protocole relié : J — Rallumer la Flamme · Dhikr prescrit : La hawla wa la quwwata illa billah — 33 fois en fin de journée · Référence : sourate La Vache, 2:286 et sourate An-Nahl, 16:97</div>
<div class="verse">« Allah n'impose à une âme que selon sa capacité. »<br><em>— Sourate La Vache, 2:286</em></div>
<div class="verse">« Quiconque fait une bonne œuvre, croyant ou croyante, Nous lui ferons vivre une vie bonne. »<br><em>— Sourate An-Nahl, 16:97</em></div>
<h4>Objectif de la séance</h4>
<p>La journée finit à 22 h et la dette se reporte en dormant mal : le corps dit stop, la culpabilité dit continue. Le protocole Rallumer la Flamme a reclassé le repos en ʿibāda, fait respecter l'arrêt prescrit comme une prescription, posé une limite à sa date. Cette séance installe le geste de fin de journée : déposer ce qui n'a pas été fini. Comme Fatima, 44 ans, infirmière en arrêt depuis six semaines, encore sur les messages à 23 h, vous sortez avec 33 répétitions à heure fixe — la charge a un plancher, la flamme se rallume sur un combustible respecté.</p>
<h4>Le rôle du praticien</h4>
<p>Il prépare : deux chaises en angle, la feuille vide/remplit du protocole J, la copie de l'arrêt de travail si existant, traduction du verset, eau. Deux cas prévus : le praticien tient les deux rôles, ou cette séance est tenue en parallèle par un accompagnant spirituel — l'arrêt prescrit reste une prescription : y déroger par zèle n'est pas de la piété. Son ton : il ne motive pas et ne culpabilise pas — il reclassifie : le repos est compté, la surenchère n'est pas une fidélité ; il ne promet pas la flamme à une date, il fait respecter le combustible. Sécurité : troubles du sommeil majeurs, idées noires, incapacité fonctionnelle — suivi médical et psychothérapeutique requis ; cette séance accompagne l'arrêt, elle ne le remplace jamais, et on ne conseille jamais de reprendre « pour se tester ». Pour le client peu pratiquant : « La formule se traduit : il n'y a de force ni de changement que par Allah. Trente-trois fois en fin de journée — un dépôt, pas une prière à réussir. »</p>
<h4>Déroulé de la séance accompagnée</h4>
<p><strong>Accueil et devoir rendu — 10 min.</strong> Le praticien rend le carnet et relit la règle d'arrêt de la semaine : tenue ou crevée, et à quelle heure. On observe : le chiffre d'énergie du protocole arrive avant le récit du corps ; on le note, on ne le console pas.</p>
<p><strong>Tadabbur guidé du verset — 15 min.</strong> Lecture trois fois, lente, les deux versets. « Allah n'impose à une âme que selon sa capacité : la capacité a un plancher — quand il est atteint, continuer n'est plus fidélité mais surenchère. Et la vie bonne est attachée à l'œuvre, pas au nombre d'heures. » Le client écrit ses réponses au matériel ci-dessous. On observe : la question du dépôt fait monter la culpabilité — on la nomme, on ne la combat pas.</p>
<p><strong>L'outil de la séance et le dhikr — 15 min.</strong> Assis, mains ouvertes sur les genoux. La hawla wa la quwwata illa billah — 33 répétitions, une par expiration, en fin de journée : à chaque série de onze, une affaire non finie se nomme et se dépose. « Ces mots sont un dépôt : ce qui n'a pas été fini remet ses clés. La journée se ferme sur une remise, pas sur une dette rouverte à 23 h. » On observe : une affaire qui revient au milieu de la série ; on la nomme, elle repart avec l'expiration — sans reprendre le compte à un.</p>
<p><strong>Partage et observation — 10 min.</strong> « Qu'est-ce qui a changé de camp pendant les 33 répétitions — du travail rendu au soir ? » On observe : une affaire précise, une heure, une personne — pas une philosophie du repos.</p>
<p><strong>Prescription, clôture et duʿā — 10 min.</strong> Doses écrites : 33 en fin de journée à heure fixe, la limite du protocole dite à sa date, l'activité de remplissage maintenue. Duʿā traduit : « Allah, je rends la journée — prends ce qui n'est pas fini. » — Amine. Une minute de silence, les mains posées à plat.</p>
<h4>Matériel du praticien — tadabbur guidé</h4>
<p>Trois questions, une à une :</p>
<ol><li>Qu'est-ce qui reste ouvert à 22 h cette semaine — une affaire, une personne, un écran ? Nommer l'objet exact.</li><li>Quelle part de cette charge est à ma capacité réelle — et quelle part a été ajoutée par la peur de décevoir ?</li><li>Si le repos était compté comme une œuvre, qu'est-ce que j'oserais fermer dès ce soir — une seule porte ?</li></ol>
<h4>Entre les deux séances</h4>
<p>Le dhikr prescrit : La hawla wa la quwwata illa billah, 33 répétitions en fin de journée à heure fixe, comme un dépôt de ce qui n'a pas été fini. Un geste quotidien : les règles d'arrêt du protocole dès ce soir — heure de fin, messages hors créneau, téléphone hors chambre ; la phrase-limite dite à sa date. Au carnet, une ligne chaque soir : le chiffre d'énergie et l'heure réelle de fermeture — le carnet respecte le combustible, il ne le juge pas.</p>
<h4>Critère de passage</h4>
<p>Le client poursuit quand : les 33 répétitions ont tenu cinq fins de journée datées ; l'heure réelle de fermeture recule d'un cran au moins ; la limite a tenu une fois poussée. On ralentit si le chiffre d'énergie chute ou que le sommeil se casse : passage clinique avant la séance suivante — l'arrêt prescrit passe avant le cycle.</p>`,
  },
  {
    num: 23,
    titre: "La Culpabilité — Le Poids du Passé",
    arabe: "الذنب",
    meta: "Séance 23 · phase At-Tawba · Cible : la culpabilité (adh-dhanb) · Protocole relié : K — Le Poids du Passé · Dhikr prescrit : « Astaghfiru Allah wa atubu ilayh » — cent fois le soir, réparties · Référence : sourate Az-Zumar, 39:53 et sourate At-Tahrim, 66:8",
    html: `<div class="meta">Séance 23 · phase At-Tawba · Cible : la culpabilité (adh-dhanb) · Protocole relié : K — Le Poids du Passé · Dhikr prescrit : « Astaghfiru Allah wa atubu ilayh » — cent fois le soir, réparties · Référence : sourate Az-Zumar, 39:53 et sourate At-Tahrim, 66:8</div>
<div class="verse">« Ô Mes serviteurs qui avez excédé contre vous-mêmes, ne désespérez pas de la grâce d'Allah : Il pardonne tous les péchés. »<br><em>— Sourate Az-Zumar, 39:53</em></div>
<div class="verse">« Et faites le retour sincère vers Allah. »<br><em>— Sourate At-Tahrim, 66:8</em></div>
<h4>Objectif de la séance</h4>
<p>La même scène rejoue chaque soir : le tort est réel, la réparation en cours — et la boucle tourne quand même. Le protocole Le Poids du Passé a conduit la tawba en trois actes sur UNE faute — regret exact, arrêt réel, réparation datée — puis posé le poids sur la Table. Cette séance donne à la boucle du soir sa sortie : cent répétitions réparties, qui séparent le regret de la rumination. Comme Youssef, 29 ans, en réparation auprès de son associé depuis deux semaines, vous sortez avec des mots datés — le poids se pose, la responsabilité reste debout.</p>
<h4>Le rôle du praticien</h4>
<p>Il prépare : deux chaises en angle, la feuille en deux colonnes du protocole K — responsabilité utile / rumination —, la munajat de remise en trois lignes, mouchoirs, eau. Deux cas prévus : le praticien tient les deux rôles, ou cette séance est tenue en parallèle par un accompagnant spirituel — la distinction du protocole tient : le poids repris en main sert la réparation, jamais la rumination. Son ton : il ne minimise pas la faute — le verset ne dit pas que ce n'était pas grave, il dit que la gravité n'atteint pas le plafond de la grâce ; le nombre n'achète rien, la précision ouvre. Sécurité : honte globalisante ou abus subis dans le tableau — psychothérapie d'abord ; réparation impliquant une procédure légale ou une personne vulnérable — cadrage professionnel avant toute action ; cette séance s'ajoute, jamais à la place. Pour le client peu pratiquant : « La formule se traduit : je demande pardon à Allah et je reviens vers Lui. Cent fois le soir, réparties — dix par dix font dix paquets. »</p>
<h4>Déroulé de la séance accompagnée</h4>
<p><strong>Accueil et devoir rendu — 10 min.</strong> Le praticien rend le carnet et relit la colonne gauche de la semaine : la réparation datée, tenue ou reportée, sans drame. On observe : le poids de départ du protocole sur 10 arrive avant le récit ; on le note, on ne le console pas.</p>
<p><strong>Tadabbur guidé du verset — 15 min.</strong> Lecture trois fois, lente, les deux versets. « L'appel vise les excédés, pas les irréprochables. Il pardonne tous les péchés — le tous est pris au sérieux ici. Et le retour sincère se fait par actes : regret, arrêt, réparation — les trois actes sont déjà écrits au protocole. » Le client écrit ses réponses au matériel ci-dessous. On observe : la question de la boucle fait tourner la même phrase deux fois — on la ramène au tort, la page a une fin.</p>
<p><strong>L'outil de la séance et le dhikr — 15 min.</strong> Assis, mains ouvertes. Astaghfiru Allah wa atubu ilayh — cent répétitions le soir, réparties dix par dix, la faute nommée une seule fois au premier paquet, les suivants sans récit. « La première dizaine porte le regret exact — celui de la page du protocole. Les neuf suivantes ne rejouent rien : elles reviennent, elles ne ruminent pas. » On observe : la boucle qui rouvre au troisième paquet ; retour à l'expiration, le compte continue — cent, pas cent fois une scène.</p>
<p><strong>Partage et observation — 10 min.</strong> « Quelle différence sentez-vous entre le premier paquet et le dernier ? » On observe : un passage du récit au souffle décrit par le client — on note la phrase datée, pas une émotion estimée.</p>
<p><strong>Prescription, clôture et duʿā — 10 min.</strong> Doses écrites : cent le soir, réparties ; la réparation du protocole à sa date ; la munajat de remise chaque soir, trois lignes. Duʿā traduit : « Allah, tiens-moi ferme après le retour — et ôte les obstacles de la réparation. » — Amine. Une minute de silence, les mains ouvertes puis posées.</p>
<h4>Matériel du praticien — tadabbur guidé</h4>
<p>Trois questions, une à une :</p>
<ol><li>Quelle scène tourne en boucle cette semaine — datez-la : quoi, quand, devant qui ?</li><li>Y a-t-il encore une action due — réparation, excuse, arrêt à maintenir ? Si oui, elle se fait ; si non, écrire : aucune action due.</li><li>Si la grâce atteint tous les excès, qu'est-ce que la boucle ajoute encore au tort — une seule chose, écrite ?</li></ol>
<h4>Entre les deux séances</h4>
<p>Le dhikr prescrit : Astaghfiru Allah wa atubu ilayh, cent répétitions le soir, réparties dix par dix — la faute nommée une fois au premier paquet. Un geste quotidien : à chaque retour de boucle, la question unique du protocole — y a-t-il une action encore due ? Si oui, elle se fait ; si non, les mains ouvertes, la boucle se remet. Au carnet, une ligne chaque soir : le poids sur 10 et si les cent ont passé — le carnet mesure le dépôt, il ne rachète rien.</p>
<h4>Critère de passage</h4>
<p>Le client poursuit quand : les cent répétitions ont tenu cinq soirs datés ; la réparation a avancé à sa date ; la boucle a perdu au moins un tour par nuit, noté. On ralentit si la rumination déborde au carnet ou que la honte devient globale : orientation psychothérapeutique avant la séance suivante — le noyau passe avant le cycle.</p>`,
  },
  {
    num: 24,
    titre: "La Honte — la Dignité Rendue",
    arabe: "العار",
    meta: "Séance 24 · phase Al-Karāma · Cible : la honte (al-ʿār) · Protocole relié : K — Le Poids du Passé (volet honte) · Dhikr prescrit : « Allah n'impose à une âme que selon sa capacité » — trois fois chaque matin pendant le cycle · Référence : sourate Az-Zumar, 39:53 et sourate La Vache, 2:286",
    html: `<div class="meta">Séance 24 · phase Al-Karāma · Cible : la honte (al-ʿār) · Protocole relié : K — Le Poids du Passé (volet honte) · Dhikr prescrit : « Allah n'impose à une âme que selon sa capacité » — trois fois chaque matin pendant le cycle · Référence : sourate Az-Zumar, 39:53 et sourate La Vache, 2:286</div>
<div class="verse">« Ô Mes serviteurs qui avez excédé contre vous-mêmes, ne désespérez pas de la grâce d'Allah : Il pardonne tous les péchés. »<br><em>— Sourate Az-Zumar, 39:53</em></div>
<div class="verse">« Allah n'impose à une âme que selon sa capacité. »<br><em>— Sourate La Vache, 2:286</em></div>
<h4>Objectif de la séance</h4>
<p>La culpabilité dit : j'ai fait une chose mauvaise. La honte dit : je suis une chose mauvaise — et elle ferme tout : la prière d'abord, les gens ensuite. Le protocole Le Poids du Passé a dépisté la différence et orienté le noyau si besoin ; appliqué à la honte, il garde son triptyque et change la cible : ce n'est pas une faute qui se répare, c'est une identité qui se rend. Comme Leïla, 38 ans, qui n'a plus prié depuis deux ans en se croyant disqualifiée, vous sortez avec trois mots chaque matin — la dignité ne se fabrique pas, elle se rend.</p>
<h4>Le rôle du praticien</h4>
<p>Il prépare : deux chaises en angle, la feuille en deux colonnes du protocole K reprise pour la honte — « Ce que la grâce dit » / « Ce que la honte dit » —, mouchoirs, eau. Deux cas prévus : le praticien tient les deux rôles, ou cette séance est tenue en parallèle par un accompagnant spirituel — la règle du protocole vaut : si la honte est globalisante depuis l'enfance ou repose sur des abus subis, la psychothérapie prime et reste en place. Son ton : il ne proteste pas contre la honte et ne la complimente pas — il confronte : la honte ne cite jamais sa source, la grâce cite la sienne ; aucune promesse d'émotion de pardon, la séance produit des gestes datés. Sécurité : idée de se punir, honte qui coupe du monde depuis des mois — clinicien d'abord ; cette séance accompagne, elle ne remplace jamais le soin. Pour le client peu pratiquant : « Les deux phrases se lisent dans la traduction posée ici. On ne demande pas de croire encore : on demande de vérifier — la source se lit, elle ne s'impose pas. »</p>
<h4>Déroulé de la séance accompagnée</h4>
<p><strong>Accueil et devoir rendu — 10 min.</strong> Le praticien rend le carnet et relit la phrase de honte de la semaine, mot pour mot, sans l'adoucir. On observe : le dépistage du protocole reste le soubassement — culpabilité ou honte ; si la honte globalise en bloc devant tout, on raccourcit et on renvoie au clinicien avant de poursuivre.</p>
<p><strong>Tadabbur guidé du verset — 15 min.</strong> Lecture trois fois, lente, les deux versets. « Tous les péchés : le mot tous ferme la porte au tri que la honte fait — "sauf moi". Et la capacité : Allah n'impose pas l'écrasement — porter une honte de plus que sa capacité n'est pas une preuve de sérieux, c'est une surenchère. » Le client écrit ses réponses au matériel ci-dessous. On observe : la question du tribunal fait tomber une larme longue — mouchoirs, silence, on ne presse pas la conclusion.</p>
<p><strong>L'outil de la séance et le dhikr — 15 min.</strong> Assis, dos soutenu. « Allah n'impose à une âme que selon sa capacité » — trois fois chaque matin pendant le cycle de travail sur la honte, dites une fois ici, debout ou assis. « Ces trois mots n'effacent pas le passé : ils interdisent la surenchère. Ce qui dépasse la capacité est rendu — pas gardé par orgueil de souffrir. » On observe : la phrase qui change d'adresse entre la première et la troisième répétition — de la faute vers la personne ; on note le cran.</p>
<p><strong>Partage et observation — 10 min.</strong> « Qui parle à la fin des trois répétitions — la honte ou le verset ? Et qu'est-ce qui se rend ce matin ? » On observe : une réponse précise — un geste repris, une prière redevue, un appel passé ; les gestes comptent, l'émotion attend son heure.</p>
<p><strong>Prescription, clôture et duʿā — 10 min.</strong> Doses écrites : trois fois chaque matin pendant le cycle, la colonne de gauche relue une fois par jour, le geste de reprise daté. Duʿā traduit : « Allah, rends-moi à ma place de créature — ni plus bas, ni juge. » — Amine. Une minute de silence avant de se lever.</p>
<h4>Matériel du praticien — tadabbur guidé</h4>
<p>Trois questions, une à une :</p>
<ol><li>Que dit la honte, mot pour mot — et cite-t-elle une source, une date, une preuve ?</li><li>Que disent la grâce et la capacité en 39:53 et 2:286 — copiez les deux phrases exactes, l'une en face de l'autre ?</li><li>Si le « tous » vous inclut vraiment, quel est le premier geste rendu cette semaine — une prière, un appel, une porte ouverte ? Un seul, daté.</li></ol>
<h4>Entre les deux séances</h4>
<p>Le dhikr prescrit : « Allah n'impose à une âme que selon sa capacité », trois fois chaque matin pendant le cycle de travail sur la honte, avant le miroir et le téléphone. Un geste quotidien : à chaque montée de la phrase de honte, la question du protocole — source ? Si aucune, la ligne se barre d'un trait et se note, datée. Au carnet, chaque soir : le geste rendu du jour et la phrase de honte relue — pour vérifier si elle a perdu du poids, pas pour la nourrir.</p>
<h4>Critère de passage</h4>
<p>Le client poursuit quand : les trois répétitions ont tenu cinq matins datés ; un geste de dignité rendue a eu lieu par semaine — prière, contact, sortie ; la phrase de honte a perdu un mot au moins à la relecture. On ralentit si la honte globalise davantage ou qu'une idée de punition apparaît : orientation psychothérapeutique immédiate — le soin passe avant le cycle.</p>`,
  },
];

async function main() {
  let created = 0, updated = 0;
  for (const s of seances) {
    const data = {
      num: s.num,
      meta: s.meta,
      titre: s.titre,
      arabe: s.arabe,
      html: s.html,
      voie: "musulman",
      search: norm(s.meta + " " + s.titre + " " + s.html),
    };
    const existing = await db.seance.findFirst({ where: { num: s.num, voie: "musulman" } });
    if (existing && existing.num > 12) {
      await db.seance.update({ where: { id: existing.id }, data });
      updated++;
      console.log(`UPDATE num=${s.num} « ${s.titre} » — ${s.html.length} c`);
    } else if (existing) {
      console.log(`!! num=${s.num} voie musulmane existe déjà avec num<=12 (id=${existing.id}) — ignoré`);
    } else {
      await db.seance.create({ data });
      created++;
      console.log(`CREATE num=${s.num} « ${s.titre} » — ${s.html.length} c`);
    }
  }
  console.log(`\nTerminé : ${created} créées, ${updated} mises à jour.`);
}

main().finally(() => process.exit(0));
