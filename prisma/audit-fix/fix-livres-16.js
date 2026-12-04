/**
 * Task 3-L2 — Livre 16 : « Les Noms Divins — semaine par semaine » (Paroles de lumière).
 * 7 chapitres = sommaire exact (Miséricorde, Paix, Pardonneur, Patient, Aimant,
 * Garant, Lumière). Chaque semaine : sens simple, ancrage, dhikr 5 minutes, situation réelle.
 * Ancrages : uniquement des références déjà présentes dans les résumés de la bibliothèque
 * (13:28, 39:53, 94:5-6, 65:2-3) ou des textes universels non numérotés (basmala, Fatiha).
 * Renvoi final : porte Approfondir, du Nom qui console au Nom qui corrige.
 */
const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
const norm = (s) => s.replace(/<[^>]+>/g, " ").replace(/&#x27;|&#39;|&quot;|&amp;/g, " ").toLowerCase().replace(/['’]/g, " ").replace(/[^a-zà-öø-ÿ0-9]+/g, " ").replace(/\s+/g, " ").trim();

async function main() {
  const chapitres = [
    {
      titre: "La Miséricorde — ce qui enveloppe avant de juger",
      html: `<h4>Semaine un — le sens en langage simple</h4>
<p>Les deux Noms de miséricorde partent d'une racine qui désigne le ventre maternel : la miséricorde est ce qui enveloppe, nourrit et protège sans qu'on ait rien mérité ce jour-là. Le Tout-Miséricordieux enveloppe la création entière ; le Très-Miséricordieux réserve une tendresse particulière à ceux qui reviennent. L'ordre compte : la miséricorde est le cadre, pas la sanction d'un dossier bien tenu.</p>
<p>Aurélie, 39 ans, contrôleuse aérienne, se traitait depuis un an comme un dossier mal tenu : un divorce raté, un fils qui s'est éloigné, des nuits à refaire les mêmes scènes. Elle récitait chaque jour, dix-sept fois, une ouverture qu'elle ne voyait plus : « Au nom d'Allah, le Tout-Miséricordieux, le Très-Miséricordieux » — la miséricorde nommée deux fois avant toute autre chose, y compris avant le Jour du compte. Son ancrage de la semaine : lire cette ouverture à voix haute, chaque matin, en la regardant — vraiment — puis nommer un bienfait reçu qu'elle n'avait jamais demandé. Le quatrième jour, elle a écrit : « le souffle qui dort pendant que je rumine ».</p>
<p>Le dhikr de cinq minutes : assise, épaules relâchées, vingt répétitions lentes de « Yā Raḥmān », une à chaque expiration. Pas de demande attachée — le Nom est invoqué pour lui, ce matin-là, comme la lumière s'allume sans qu'on négocie.</p>
<p><strong>Tu n'as jamais vécu un matin en dehors du cadre de la Miséricorde — c'est ton ignorance du cadre, pas le cadre, qui rend les matins gris.</strong></p>
<p>Exercice de la semaine : chaque matin, l'ouverture lue en conscience, un bienfait non demandé nommé, et le dhikr de cinq minutes. Sept jours, sans rattrapage.</p>`
    },
    {
      titre: "La Paix — l'appui qui ne bouge pas",
      html: `<h4>Semaine deux — le sens en langage simple</h4>
<p>La Paix (as-Salām) désigne Celui qui est exempt de tout défaut, de tout vieillissement, de tout manque — et qui, de cette plénitude, fait descendre la sécurité sur les siens. La paix intérieure n'est donc pas l'absence de problème : c'est la présence d'un appui qui ne bouge pas pendant que tout le reste bouge.</p>
<p>Hamid, 48 ans, gardien d'immeuble, redoutait chaque dimanche soir comme une peine : la semaine qui revient, les heures qui pèsent, l'angoisse qui monte à vingt-deux heures. Son ancrage de la semaine : le verset des cœurs apaisés — « Ce sont ceux qui croient et dont les cœurs s'apaisent au rappel d'Allah » (13:28). Le texte ne dit pas que les cœurs s'apaisent quand les problèmes partent ; il dit qu'ils s'apaisent au rappel, pendant que les problèmes restent. Hamid a testé le dimanche à vingt-deux heures : assis dans le hall, téléphone posé face contre terre, trente répétitions lentes de « Yā Salām », les épaules qui se posent à chaque expiration. La semaine n'était pas devenue légère. L'appui, lui, avait changé de place — de son estomac vers Celui qui ne dort pas.</p>
<p>Le dhikr de cinq minutes, à l'heure exacte où l'angoisse a ses habitudes : trente répétitions de « Yā Salām », la main sur le sternum, sans visualisation compliquée — le mot suffit.</p>
<p>Et un geste caché du Nom : chaque prière se conclut par une salutation de paix, chaque rencontre s'ouvre par « paix sur toi ». La semaine de la Paix se termine en les prononçant enfin en conscience.</p>
<p><strong>La paix ne descend pas quand les problèmes s'en vont : elle descend quand tu sais qui ne bouge pas.</strong></p>
<p>Exercice de la semaine : repère l'heure de ton angoisse, pose le rendez-vous du dhikr à cette heure précise, et prononce une fois par jour la paix en conscience — à l'entrée ou à la sortie de la prière.</p>`
    },
    {
      titre: "Le Pardonneur — couvrir, pas publier",
      html: `<h4>Semaine trois — le sens en langage simple</h4>
<p>Pardonner, dans le Nom, se dit avec un verbe qui signifie couvrir — comme un casque couvre la tête. Le Pardonneur couvre la faute : il ne la publie pas, ne la recompte pas, ne l'étale pas quand elle a été vraiment remise. Ce que les hommes nomment « antécédents », le Nom le nomme « couvert » — à condition du retour sincère.</p>
<p>Juliette, 33 ans, boulangère, portait une faute contre une amie devenue associée : elle avait couvert un écart de caisse en accusant un client, la vérité s'est sue, l'amitié et la confiance ont sauté. Pendant un an, elle s'est punie en silence, croyant que se punir était humble. Son ancrage : « Ne désespérez pas de la grâce d'Allah : Il pardonne tous les péchés » (39:53) — le « tous » sans liste d'exception. Mais le verset ouvre un dossier à deux guichets, et Juliette a fini par ouvrir le second : la réparation envers l'amie — les excuses sans justification, la somme rendue au fonds de solidarité de la boutique, un an de gestes discrets. Le premier guichet, la demande à Dieu, s'est fermé en une soirée sincère ; le second a pris l'année. Les deux se sont refermés.</p>
<p>Le dhikr de cinq minutes : « Astaghfiru Allāh » réparti en dix paquets de dix au fil de la journée — le paquet du matin, celui du midi, celui du soir — plutôt que cent d'un coup, car la faute se couvre par récurrence, pas par cérémonie.</p>
<p><strong>Le Pardonneur ne relit jamais le dossier qu'il a couvert : c'est toi qui le rouvres chaque fois que tu te punis sans te corriger.</strong></p>
<p>Exercice de la semaine : si une faute à réparer dort quelque part, écris la première action de réparation et pose sa date ; ensuite seulement, les dix paquets de dix.</p>`
    },
    {
      titre: "Le Patient — Celui qui ne se hâte pas",
      html: `<h4>Semaine quatre — le sens en langage simple</h4>
<p>Le Patient (aṣ-Ṣabūr) ne se hâte pas de sanctionner, ne se lasse pas de donner, retient Sa réponse sans lâcher Sa main. Sa patience n'est pas l'inertie : c'est la retenue du très fort qui pourrait agir d'un mot et choisit le temps long. Invoquer ce Nom, c'est demander d'apprendre la retenue qui tient, à l'école de la Retenue même.</p>
<p>Moussa, 58 ans, conducteur de train, attend un diagnostic pour sa femme depuis trois mois : deux reports d'examen, un dossier qui circule, un téléphone qui ne sonne pas. Son ancrage de la semaine : « Certes, avec la difficulté vient la facilité » (94:5-6), dit deux fois — avec, pas après. La facilité du mois : le médecin remplaçant qui a pris le temps d'expliquer le protocole, un mardi, sans rendez-vous. Son dhikr de cinq minutes, à heure fixe — dix-huit heures, avant le dîner : quinze répétitions de « Yā Ṣabūr », puis une seule phrase écrite : « ce qui dépend de moi aujourd'hui ». Le jour du rapport d'attente, la phrase a été : « appeler le secrétariat à neuf heures ». Une phrase, un acte ; le reste n'était pas à lui.</p>
<p>La règle du Nom : la patience qui attend n'exclut jamais l'action qui avance. Celui qui invoque le Patient le jour même où il fait la seule démarche du jour a compris le Nom ; celui qui invoque pour ne rien faire l'a confondu avec l'abandon.</p>
<p><strong>La patience n'est pas l'attente des bras croisés : c'est l'attente des mains occupées et du cœur remis.</strong></p>
<p>Exercice de la semaine : fixe l'heure du dhikr, écris chaque jour la phrase « ce qui dépend de moi aujourd'hui », et fais-en une seule — petite, réelle, cochée.</p>`
    },
    {
      titre: "L'Aimant, dans une relation usée — l'amour qui se prouve",
      html: `<h4>Semaine cinq — le sens en langage simple</h4>
<p>L'Aimant (al-Wadūd) porte l'amour qui se voit — l'arabe distingue l'amour du cœur et ce wudd qui se montre dans les gestes, la provision, le soin. Dieu aime d'un amour agissant : Il donne avant qu'on demande, pardonne avant qu'on finisse de se corriger. Invoquer ce Nom dans une relation usée, c'est imiter l'ordre : faire précéder les preuves aux déclarations.</p>
<p>Sarah, 44 ans, restauratrice, vivait avec son mari une relation réduite à la logistique : deux services, une comptabilité, des phrases de planning. Le débat des soirées portait sur qui avait raison en 2019. Son ancrage de la semaine : la phrase qu'elle récitait déjà dix-sept fois par jour — « C'est Toi que nous adorons » — la déclaration d'attachement formulée en adoration, non en exigence réciproque. Son dhikr de cinq minutes : quinze répétitions de « Yā Wadūd » le matin, suivies d'un engagement écrit : un acte d'amour non demandé par jour — recharger le téléphone de son mari, préparer son thé comme il l'aime et le poser sans commentaire, annuler une récrimination programmée. Les actes précédaient les mots, comme la provision précède la demande.</p>
<p>Le dixième jour, son mari a refait le joint de la fenêtre de la cuisine sans rien annoncer. La relation n'était pas « retombée amoureuse » : elle était en panne de preuves. Les preuves sont redevenues courantes ; la comptabilité des griefs s'est arrêtée faute de dépôt.</p>
<p><strong>Dans une relation usée, on ne répare pas avec des déclarations : on répare avec des actes non demandés, dix jours de suite.</strong></p>
<p>Exercice de la semaine : quinze répétitions le matin, un acte non demandé par jour, rien à annoncer. Le bilan se fait à dix jours, sur les faits, jamais sur les impressions.</p>`
    },
    {
      titre: "Le Garant — remettre le dossier sans quitter le chantier",
      html: `<h4>Semaine six — le sens en langage simple</h4>
<p>Le Garant (al-Wakīl) est Celui à qui l'on remet un dossier pour qu'il le gère — le gérant qui pourvoit, protège et règle ce qui dépasse. Lui remettre un dossier ne supprime pas le chantier du demandeur : le Garant gère l'issue, l'homme gère les travaux du jour. Les deux rôles ne se confondent jamais — c'est là que la confiance se distingue de la démission.</p>
<p>Damien, 41 ans, frigoriste au chômage depuis cinq mois, tournait la nuit sur les mêmes scénarios : les candidatures sans réponse, le crédit qui arrive, le regard de son beau-père. Son ancrage : la promesse de l'issue et de la provision (65:2-3) — ce qu'elle dit : une issue ouverte et une provision d'où l'on ne l'attendait pas ; ce qu'elle tait : la date. Son protocole de la semaine : écrire sur une feuille la liste exacte de ce qu'il ne contrôle pas — les dates d'embauche, les décisions des autres —, la plier, la poser dans un lieu fixe de la maison, et la relire chaque soir en répétant quinze fois « Yā Wakīl ». Sur l'autre face de la feuille : ce qu'il contrôle — quatre candidatures par semaine, une formation d'homologation en juin. La nuit s'est raccourcie dès la première semaine ; l'entretien est arrivé la sixième, d'où il ne l'attendait plus.</p>
<p>Le dhikr de cinq minutes, le soir, face à la feuille pliée : quinze répétitions, puis la phrase du lendemain sur la face « contrôlé ». Remettre sans déposer sa candidature serait démission ; remettre après l'avoir déposée est le sens exact du Nom.</p>
<p><strong>Remets le dossier au Garant de tout ton cœur, mais remets-le après avoir travaillé, jamais à sa place.</strong></p>
<p>Exercice de la semaine : la feuille en deux faces, le lieu fixe, le dhikr du soir. La face « contrôlé » doit compter au moins une action cochée par jour.</p>`
    },
    {
      titre: "La Lumière — la marche suivante, pas tout l'escalier",
      html: `<h4>Semaine sept — le sens en langage simple</h4>
<p>La Lumière (an-Nūr) n'éclaire pas d'abord la pièce entière : elle éclaire la marche suivante. La lumière divine se demande pour l'étape, pas pour la décennie — c'est pourquoi elle se reçoit le matin et se redemande le lendemain matin, comme la lampe du voyageur qui n'éclaire que les dix mètres devant lui et avance quand même.</p>
<p>Yasmine, 27 ans, étudiante en droit, hésitait depuis un an entre deux voies de master, en refaisant indéfiniment la liste des avantages. Son ancrage : la phrase qu'elle récitait dix-sept fois par jour — « Guide-nous sur le droit chemin » — au présent, à la marche, pas au panorama. Son dhikr de cinq minutes avant chaque décision : dix répétitions de « Yā Nūr », puis une phrase unique écrite : « la marche suivante est… ». Le lundi : « rendre le mémoire de procédure avant vendredi ». Le vendredi soir, la marche suivante du lundi était chose faite, et la suivante s'écrivait. En trois semaines, la liste des avantages avait perdu son pouvoir — les marches, elles, étaient posées, et l'escalier se lisait en remontant.</p>
<p>Et le bilan des sept semaines, la clôture du livre : du Nom qui console à la Lumière qui corrige, chaque semaine a travaillé de la même façon — le sens en langage simple, un ancrage récité déjà chaque jour, cinq minutes d'invocation, une situation réelle. La douceur d'abord, la direction ensuite : les Noms se laissent ainsi travailler sans jamais forcer la main.</p>
<p><strong>La Lumière ne te montre pas l'escalier : elle pose une marche, puis attend que tu la poses.</strong></p>
<p>Sept Noms, sept semaines : on n'y apprend pas les Noms ; on s'y laisse travailler par eux — c'est ce que ce livre fait à la porte Approfondir, du Nom qui console au Nom qui corrige, la douceur d'abord.</p>`
    }
  ];
  const before = await db.livre.findUnique({ where: { id: 16 } });
  if (!before) throw new Error("livre 16 introuvable");
  const search = norm(chapitres.map(c => c.titre + " " + c.html).join(" ")) + " " + (before.search || "");
  await db.livre.update({ where: { id: 16 }, data: { chapitres: JSON.stringify(chapitres), statut: "livré", search } });
  chapitres.forEach((c, i) => console.log("  ch" + (i + 1), c.html.length, "c"));
  console.log("livre 16 ok,", chapitres.length, "chapitres,", chapitres.reduce((a, c) => a + c.html.length, 0), "c");
}
main().finally(() => process.exit(0));
