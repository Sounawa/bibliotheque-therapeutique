/**
 * fix-seances-uni.js — crée les 12 séances universelles (voie="universel")
 * en miroir des 12 séances musulmanes "Qalb Salim" (voie="musulman").
 *
 * Règles :
 *  - zéro référence religieuse (Allah, Coran, sourate, verset, prière, hadith…)
 *  - dhikr → phrase d'ancrage respiratoire / carte de trois lignes / respiration étirée nommée
 *  - verset → « boussole de séance » : phrase de principe séculière en <div class="verse">
 *  - paire croisée : universelle.paire = id musulmane ; musulmane.paire = id universelle
 *  - idempotent : si la séance universelle num=N existe, on fait un update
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

const JUMELLE =
  "La jumelle spirituelle de cette séance existe dans le même programme, pour ceux qui pratiquent un chemin religieux.";

const seances = [
  {
    num: 1,
    titre: "La Sortie de l'Automatisme",
    meta: "Séance 1 · phase Le Réveil",
    metaLine:
      "Séance 1 · phase Le Réveil · Cible : la sortie de l'automatisme — reprendre la main sur les gestes dormants · Outil prescrit : la phrase d'ancrage « Je suis ici, je fais ceci » — dix répétitions guidées, une par souffle · Support : le carnet des trois moments volés",
    boussole: "L'attention survolée ne laisse rien ; l'attention posée laisse une trace.",
    corps: `<h4>Objectif de la séance</h4>
<p>Vous arrivez avec des semaines qui ont filé dans le téléphone : réveil dans le fil d'actualité, repas sans goût, soir réduit à une impression de vitesse. L'automatisme ne fait pas de douleur vive — voilà pourquoi il dure. La séance rend le voile visible : trois moments précis où l'attention a été mangée, avec leur heure. Puis elle y pose le premier geste de retour : la phrase d'ancrage s'apprend sous les yeux du praticien, pas seule devant une consigne.</p>
<h4>Le rôle du praticien</h4>
<p>Il prépare : deux chaises en angle, un carnet neuf à remettre, la carte de la phrase d'ancrage, de l'eau ; première rencontre, il relit la fiche d'entrée avant l'arrivée. Son ton : il ne convainc pas, il fait observer — si le client dit « ma semaine était normale », il demande une scène avec une heure, jamais un aveu. Il ne prescrit aucun traitement, ne juge ni l'automatisme ni les ratés, ne force jamais la répétition : la phrase se propose, elle ne s'impose pas. Pour le client pressé : « La phrase paraît trop simple — c'est son affaire. Répétée à cadence de souffle, elle descend dans le corps. »</p>
<h4>Déroulé de la séance accompagnée</h4>
<p><strong>Accueil et cadre — 10 min.</strong> Chaises en angle, carnet visible. « Aujourd'hui, vous n'êtes pas seul : je mène, je cadre, j'observe. » Le client raconte sa semaine en trois minutes. On observe : s'il généralise, on réclame une scène datée — heure, lieu, geste.</p>
<p><strong>Lecture lente de la boussole — 15 min.</strong> Le praticien lit la phrase de principe une fois, le client la reprend deux fois à voix basse. « Vous ne la lisez pas pour finir — vous vous laissez atteindre. » Le client écrit ses réponses au matériel ci-dessous. On observe : la première question ralentit la main — on laisse le silence tenir.</p>
<p><strong>Écriture et ancrage accompagné — 15 min.</strong> Les trois questions d'écriture posées une à une, puis la phrase d'ancrage, mains posées à plat sur les cuisses. « Une répétition par souffle — je compte les dix premières. » Je suis ici, je fais ceci — dix fois guidées, puis à son rythme. On observe : l'expiration qui s'allonge ; si la formule coince, on repart du souffle seul.</p>
<p><strong>Partage et observation — 10 min.</strong> Le client lit la phrase qu'il choisit. « Qu'est-ce que vous remarquez que vous ne saviez pas en entrant ? » On observe les mots concrets ; le praticien note au carnet de suivi.</p>
<p><strong>Prescription, clôture — 10 min.</strong> Prescription écrite sous ses yeux, doses exactes. « Ce que vous emportez tient en trois lignes. » Une minute de silence avant de se lever : le silence fait partie de l'ancrage.</p>
<h4>Matériel du praticien — écriture guidée</h4>
<p>Trois questions, sans forcer les réponses :</p>
<ol><li>Passer sans voir, dans ma vraie semaine, à quoi ça ressemble concrètement — trois moments, avec l'heure si possible.</li><li>Qu'est-ce que je perds quand je survole ma propre vie — mes goûts, mes sensations, mes visages ?</li><li>Quel est le plus petit moment de ma journée que je peux reprendre à la main dès demain ?</li></ol>
<h4>Entre les deux séances</h4>
<p>La phrase d'ancrage prescrite : Je suis ici, je fais ceci — dix répétitions le matin, avant de toucher le téléphone, une par souffle. Un geste quotidien : nommer le premier geste de la journée et le faire en le regardant, cinq secondes, avant le premier fil d'actualité. Au carnet, chaque soir, une ligne : le moment où le geste a eu lieu — ou celui où vous l'avez oublié. Un oubli noté vaut un geste réussi : le carnet observe, il ne juge pas.</p>
<h4>Critère de passage</h4>
<p>Le client passe à la séance 2 quand : le carnet compte au moins quatre jours notés sur sept ; il raconte de mémoire un moment précis d'automatisme, avec son heure ; la phrase d'ancrage a été dite au moins trois matins. Si le carnet reste vide ou que le geste n'a pas pris, on refait la séance 1 la semaine suivante — pas de progression sur un socle absent. L'automatisme se dissout par la reprise, jamais par la culpabilité. ${JUMELLE}</p>`,
  },
  {
    num: 2,
    titre: "Le Dépôt du Contrôle",
    meta: "Séance 2 · phase Le Réveil",
    metaLine:
      "Séance 2 · phase Le Réveil · Cible : le contrôle lâché — distinguer ce qui dépend de moi de ce qui n'en dépend pas · Outil prescrit : la phrase d'ancrage « Je fais ma part, je dépose le reste » — 33 répétitions, une par souffle · Support : la feuille à deux colonnes",
    boussole: "Ce qui dépend de moi se fait à fond ; le reste se dépose par écrit.",
    corps: `<h4>Objectif de la séance</h4>
<p>Vous arrivez avec des listes pour tout, des recalculs de nuit quand tout dort, un plan B derrière chaque plan A. Relâcher paraît risquer de tout perdre. La séance sépare nettement ce qui dépend de vous de ce qui n'en dépend pas — et ce travail se fait devant le praticien : seul, tout finit dans la même colonne. Objectif : ressortir avec une affaire réelle replacée à sa taille, et une phrase de dépôt installée, guidée jusqu'à ce que le rythme tienne.</p>
<h4>Le rôle du praticien</h4>
<p>Il prépare : il relit le carnet de la semaine 1 pour repérer les scènes réutilisables ; chaises en angle, la boussole imprimée, eau. Son ton : il ne rassure pas à vide, il fait séparer — les deux colonnes font le travail, pas le discours. Il ne promet jamais d'issue, ne juge ni les recalculs ni la vigilance excessive, ne force pas la remise : le dépôt se propose. Pour le client qui tout maîtrise : « Gardez le mécanisme : une fois la phrase avant d'agir à fond — la main fait sa part, le papier tient le reste. »</p>
<h4>Déroulé de la séance accompagnée</h4>
<p><strong>Accueil et devoir rendu — 10 min.</strong> Le praticien rend le carnet relu et cite une ligne précise. « Regardez celle-ci : le geste a eu lieu lundi. On part de là. » Le client raconte la semaine. On observe : les nuits de recalcul se comptent, on ne les commente pas.</p>
<p><strong>Lecture lente de la boussole — 15 min.</strong> Lecture trois fois, lente, en s'arrêtant à la fin de la phrase. « Ce qui dépend de moi se fait à fond — restez sur cette phrase, c'est elle qui dépose. » Le client écrit ses réponses au matériel ci-dessous. On observe : la question des mains serrées arrête la plume — on attend, sans remplir.</p>
<p><strong>Les deux colonnes et la phrase d'ancrage — 15 min.</strong> Écriture des deux colonnes, puis la phrase, mains ouvertes sur les genoux. « Ce qui dépend de vous reste à faire à fond ; le reste descend dans les mots. Une répétition par souffle. » Je fais ma part, je dépose le reste — 33 fois. On observe : un souci qui remonte pendant la répétition ; on le nomme, il se dépose dans les mots.</p>
<p><strong>Partage et observation — 10 min.</strong> « Qu'est-ce qui a changé de colonne pendant la séance ? » Le client lit sa ligne. On observe la précision : une affaire nommée, un chiffre, une personne — pas une philosophie du lâcher-prise.</p>
<p><strong>Prescription, clôture — 10 min.</strong> Doses écrites sous ses yeux. « Avant chaque décision, une fois la phrase, puis vous agissez à fond. » Une minute de silence avant de se lever : le silence fait partie du dépôt.</p>
<h4>Matériel du praticien — écriture guidée</h4>
<p>Trois questions, une à une :</p>
<ol><li>Sur quoi ai-je les mains serrées en ce moment — un résultat, une personne, un chiffre, une réponse attendue ?</li><li>Là-dedans, qu'est-ce qui dépend vraiment de moi, et qu'est-ce qui n'en dépend pas ? Séparer en deux colonnes.</li><li>Si le papier pouvait vraiment porter ce que mes mains ne tiennent pas, qu'est-ce que je m'autoriserais à déposer demain matin ?</li></ol>
<h4>Entre les deux séances</h4>
<p>La phrase d'ancrage prescrite : Je fais ma part, je dépose le reste — 33 répétitions au lever, une par souffle. Un geste quotidien : avant chaque action importante — appel, envoi, décision — dire une fois la phrase, puis agir comme si tout dépendait de vous. Au carnet, une ligne chaque soir : le nombre de nuits de recalcul, sans commentaire. Le dimanche soir, relire les deux colonnes et cocher ce qui a été déposé.</p>
<h4>Critère de passage</h4>
<p>Le client passe à la séance 3 quand : les deux colonnes sont écrites avec au moins une affaire réelle ; les nuits de recalcul notées baissent, même d'une seule ; la phrase a été dite avant au moins trois décisions datées. Ralentir si le carnet reste vide ou si le client répète à la chaîne sans souffle : on refait la séance 2 — la confiance se construit par des gestes répétés, pas par une décision spectaculaire. ${JUMELLE}</p>`,
  },
  {
    num: 3,
    titre: "L'Endurance aux Jours Longs",
    meta: "Séance 3 · phase Le Réveil",
    metaLine:
      "Séance 3 · phase Le Réveil · Cible : l'endurance aux jours longs — tenir la durée sans la combattre · Outil prescrit : la respiration étirée nommée — inspiration sur quatre temps, expiration sur huit, dix cycles · Support : le carnet des segments",
    boussole: "La durée ne se combat pas : elle se traverse, un coup à la fois.",
    corps: `<h4>Objectif de la séance</h4>
<p>Vous arrivez avec des jours qui ressemblent à un couloir sans porte : dossier qui traîne, attente de réponse, convalescence, recherche qui n'aboutit pas. La patience endurante n'est pas de l'immobilité : c'est l'art de traverser le temps long sans le maudire ni le fuir. La séance transforme la durée floue en segments comptés — un jour découpé en gestes tenables — et ce découpage se fait devant le praticien : seul, le couloir reste entier. Objectif : ressortir avec trois segments réels pour demain, et une respiration étirée installée, guidée jusqu'à ce que le rythme tienne.</p>
<h4>Le rôle du praticien</h4>
<p>Il prépare : il relit le carnet de la semaine 2 pour repérer ce qui tient déjà ; chaises en angle, la carte de la respiration, eau. Son ton : il ne promet pas la fin du couloir, il fait découper — les segments font le travail, pas le discours. Il ne juge ni la lassitude ni les jours ratés, ne force pas la respiration : l'étirement se propose. Pour le client épuisé : « La respiration longue agit avant les mots : l'expiration allongée descend l'alerte dans le corps. On compte les cycles, jamais les jours restants. »</p>
<h4>Déroulé de la séance accompagnée</h4>
<p><strong>Accueil et devoir rendu — 10 min.</strong> Le praticien rend le carnet relu et cite une ligne précise. « Le dépôt a tenu où ? On part de là. » Le client raconte la semaine. On observe : les jours « vides » se notent, on ne les commente pas.</p>
<p><strong>Lecture lente de la boussole — 15 min.</strong> Lecture trois fois, lente. « La durée ne se combat pas — restez sur cette phrase, c'est elle qui divise. » Le client écrit ses réponses au matériel ci-dessous. On observe : la question du segment arrête la plume — on attend, sans remplir.</p>
<p><strong>Le découpage et la respiration étirée — 15 min.</strong> Trois segments écrits, puis la respiration nommée, assis, pieds au sol. « Inspirez en comptant quatre, expirez en comptant huit — dix cycles. » La respiration des jours longs. On observe : les épaules qui s'abaissent vers le sixième cycle, le souffle qui reprend la mesure sans qu'on le force.</p>
<p><strong>Partage et observation — 10 min.</strong> « Quel segment est tenable dès demain, et lequel est encore trop grand ? » On observe la précision : un geste daté, une heure, une durée — pas une résolution de toujours.</p>
<p><strong>Prescription, clôture — 10 min.</strong> Doses écrites sous ses yeux. « Chaque matin, trois segments ; chaque soir, une coche par segment tenu. » Une minute de silence avant de se lever : le silence fait partie de la traversée.</p>
<h4>Matériel du praticien — écriture guidée</h4>
<p>Trois questions, une à une :</p>
<ol><li>Le jour qui n'en finit pas : quelle heure est la plus lourde, et que s'y passe-t-il concrètement ?</li><li>Ce jour-là, quels sont les trois gestes qui restent à votre main — un pour le corps, un pour le lien, un pour l'avancée ?</li><li>Si vous comptiez les coups traversés au lieu des jours restants, qu'est-ce que vous cocherez ce soir ?</li></ol>
<h4>Entre les deux séances</h4>
<p>La respiration prescrite : inspirez sur quatre temps, expirez sur huit — dix cycles le matin et dix le soir, nommée « la respiration des jours longs ». Un geste quotidien : découper chaque matin la journée en trois segments écrits — un pour le corps, un pour le lien, un pour l'avancée. Au carnet, chaque soir : une coche par segment tenu, sans commentaire. Un jour sans segment tenu se note pareil : le carnet observe, il ne juge pas.</p>
<h4>Critère de passage</h4>
<p>Le client passe à la séance 4 quand : les segments du matin sont écrits au moins quatre jours sur sept ; la respiration étirée a été faite au moins dix matins ; un jour lourd a été traversé en segments, raconté de mémoire avec son heure. Ralentir si les segments deviennent un programme de performance : on refait la séance 3 en réduisant à un seul segment — un seul suffit à rouvrir le travail. L'endurance se construit par la répétition de gestes tenables, pas par le raidissement. ${JUMELLE}</p>`,
  },
  {
    num: 4,
    titre: "L'Inventaire de la Gratitude",
    meta: "Séance 4 · phase Le Recentrage",
    metaLine:
      "Séance 4 · phase Le Recentrage · Cible : la gratitude — nommer le bénéfice invisible qui marche sans demander · Outil prescrit : la carte de trois lignes — trois bénéfices du jour, écrits à la main, datés · Support : la carte du bénéfice invisible",
    boussole: "Ce qui marche depuis toujours mérite d'être nommé une fois par jour.",
    corps: `<h4>Objectif de la séance</h4>
<p>Vous savez lister ce qui manque : la réponse attendue, la reconnaissance absente, le corps qui fatigue. Le bénéfice invisible — le toit qui tient, le sommeil qui est venu, la personne qui rappelle — ne se voit pas, parce qu'il ne coûte rien à votre attention. La séance renverse la liste : l'inventaire se fait devant le praticien, au ton du relevé de compteurs, jamais de la leçon. Objectif : trois bénéfices invisibles nommés par écrit, celui qui les porte désigné, et une carte datée qui reste à la table.</p>
<h4>Le rôle du praticien</h4>
<p>Il prépare : il relit le carnet de la semaine 3 pour repérer ce qui a tenu ; cartes vierges et stylo qui écrit bien, eau. Son ton : il ne fait pas dire merci, il fait relever — l'inventaire fait le travail, pas le discours. Il ne juge ni la plainte ni l'ingratitude de surface, ne moralise pas : le bénéfice se constate, il ne se réclame pas. Pour le client qui tout attend : « La carte n'est pas de l'auto-suggestion : trois lignes factuelles. Le corps lit des faits, pas des intentions. »</p>
<h4>Déroulé de la séance accompagnée</h4>
<p><strong>Accueil et devoir rendu — 10 min.</strong> Le praticien rend le carnet relu. « Les segments ont tenu où ? On part de là. » On observe : les coches se comptent, on ne les commente pas.</p>
<p><strong>Lecture lente de la boussole — 15 min.</strong> Lecture trois fois, lente. « Ce qui marche depuis toujours — restez sur cette phrase, c'est elle qui ouvre le relevé. » Le client écrit ses réponses au matériel ci-dessous. On observe : la plume qui hésite sur le troisième bénéfice — on attend, sans suggérer.</p>
<p><strong>La carte du bénéfice invisible — 15 min.</strong> Trois lignes écrites à la main sur la carte, une par bénéfice, avec le nom de qui les porte si possible ; puis la carte relue à voix basse par son auteur. On observe : la voix qui change à la deuxième ligne — mesurable, pas déclaré ; le praticien note le moment.</p>
<p><strong>Partage et observation — 10 min.</strong> « Quel bénéfice existait ce matin et n'existait pas dans votre tête en entrant ? » On observe la précision : un objet, une heure, une personne — pas une philosophie du positif.</p>
<p><strong>Prescription, clôture — 10 min.</strong> Doses écrites sous ses yeux. « Chaque soir, la carte du jour : trois lignes, cinq minutes, datées. » Une minute de silence avant de se lever : le silence fait partie du relevé.</p>
<h4>Matériel du praticien — écriture guidée</h4>
<p>Trois questions, une à une :</p>
<ol><li>Qu'est-ce qui a fonctionné pour vous aujourd'hui sans rien vous coûter — un toit, un repas, un trajet, un corps qui a tenu ?</li><li>Là-dedans, qu'est-ce qui marche depuis des années sans avoir jamais été nommé ?</li><li>Qui ou quoi porte ce bénéfice — et comment le nommer par écrit, une ligne, sans flatterie ?</li></ol>
<h4>Entre les deux séances</h4>
<p>La carte prescrite : chaque soir, trois lignes — trois bénéfices du jour, écrits à la main, datés. Un geste quotidien : nommer à voix basse un bénéfice invisible au moment de l'utiliser — la porte, l'eau chaude, la voix au téléphone. Au carnet : la carte du soir se colle ou se recopie — une seule, pas un roman. Un jour sans bénéfice trouvé se note pareil : la recherche compte comme relevé. Le dimanche, relire les sept cartes et entourer le bénéfice revenu chaque jour.</p>
<h4>Critère de passage</h4>
<p>Le client passe à la séance 5 quand : au moins cinq cartes datées figurent sur sept ; un bénéfice invisible a été nommé à quelqu'un qui le porte, avec sa date ; la relecture du dimanche a produit un constat écrit. Ralentir si la gratitude tourne au contrôle — « il faut que je sois reconnaissant » : on refait la séance 4 en revenant aux faits relevés, jamais au devoir d'aimer ce qui est. La gratitude se construit par le relevé répété, pas par une décision du cœur. ${JUMELLE}</p>`,
  },
  {
    num: 5,
    titre: "La Juste Place",
    meta: "Séance 5 · phase Le Recentrage",
    metaLine:
      "Séance 5 · phase Le Recentrage · Cible : la juste place — mesurer sa taille réelle sans se grandir ni s'écraser · Outil prescrit : la phrase d'ancrage « Je tiens ma place, ni plus, ni moins » — 33 répétitions, une par souffle · Support : la feuille des deux noms",
    boussole: "Ma place se mesure aux faits, pas au bruit du moi.",
    corps: `<h4>Objectif de la séance</h4>
<p>Vous relevez les fautes des autres avec une précision chirurgicale, vous défendez votre position jusqu'au bout, vous comparez — plus grand parfois, plus petit souvent, la même adresse : le moi qui veut compter. La séance ramène une fierté réelle à sa vraie taille, devant témoin : la juste place non vérifiée reste une théorie. Objectif : une scène de fierté décrite en trois lignes sans se juger, deux noms posés — devant qui vous grandissez, devant qui vous rapetissez — et un « je ne sais pas » préparé pour la semaine.</p>
<h4>Le rôle du praticien</h4>
<p>Il prépare : il relit le carnet de la semaine 4 ; il s'assoit exactement à hauteur du client si le lieu le permet ; la boussole imprimée, eau. Son ton : il ne rabaisse pas, il fait mesurer — la vraie taille se constate, elle ne se sermonne pas. Il ne juge ni la fierté ni la comparaison, ne joue pas au grand frère, ne force pas l'aveu : la scène se décrit, elle ne se confesse pas. Pour le client qui débat : « La phrase d'ancrage se traduit d'abord : ma place tient aux faits, pas au dernier mot. Le mécanisme suffit à la première semaine, la formule s'installe ensuite. »</p>
<h4>Déroulé de la séance accompagnée</h4>
<p><strong>Accueil et devoir rendu — 10 min.</strong> Le praticien rend le carnet relu. « Où la gratitude a-t-elle changé votre regard cette semaine, et où est-elle restée en liste ? » On observe : les cartes tiennent ou non — donnée, pas note de comportement.</p>
<p><strong>Lecture lente de la boussole — 15 min.</strong> Lecture trois fois, lentement. « La boussole ne dit pas petit — elle dit aux faits. Tenir sa place, c'est ne pas marteler. » Le client écrit ses réponses au matériel ci-dessous. On observe : la scène de fierté qui arrive par à-coups — on laisse décrire, on n'accélère pas.</p>
<p><strong>La scène ramenée à sa taille — 15 min.</strong> Les deux noms écrits, qui se répondent, puis la phrase d'ancrage, mains posées sur les cuisses. « Une répétition par souffle : je tiens ma place, ni plus, ni moins. » 33 fois. On observe : le souffle qui se pose vers la dixième répétition, la mâchoire qui se desserre — mesurable.</p>
<p><strong>Partage et observation — 10 min.</strong> « Devant qui vous rapetissez-vous, et que se disent ces deux noms ? » On observe : les deux noms posés sans drame ni bravade — c'est la dose juste d'honnêteté.</p>
<p><strong>Prescription, clôture — 10 min.</strong> Doses écrites. « Demandez conseil cette semaine à quelqu'un que vous ne considérez pas expert — et écoutez jusqu'au bout, sans corriger. Laissez aussi finir une phrase par jour sans intervenir. » On se relève en un geste posé.</p>
<h4>Matériel du praticien — écriture guidée</h4>
<p>Trois questions, vite — la première réponse est souvent la plus honnête :</p>
<ol><li>Une fierté qui a rendu sec avec quelqu'un : la scène en trois lignes, décrite, sans se juger.</li><li>Devant qui grandit-on, devant qui rapetisse-t-on — les deux noms, qui se répondent.</li><li>Quel orgueil le plus banal habite la journée : l'avis, le temps, l'écran, l'expertise ?</li></ol>
<h4>Entre les deux séances</h4>
<p>La phrase d'ancrage prescrite : Je tiens ma place, ni plus, ni moins — 33 répétitions au lever, une par souffle, avec le sens : ma place tient aux faits, pas à mon envie du dernier mot. Un geste quotidien : demander conseil à une personne qu'on ne tient pas pour experte et écouter jusqu'au bout, sans corriger ; laisser finir une phrase sans intervenir. Au carnet : chaque « je ne sais pas » dit sans lutte intérieure, avec son contexte. Un raté se note comme une réussite — la juste place se répète jusqu'à devenir une démarche.</p>
<h4>Critère de passage</h4>
<p>Le client passe à la séance 6 quand : un « je ne sais pas » est noté avec son contexte ; le conseil demandé a été écouté jusqu'au bout, avec sa date ; la scène de fierté a été relue sans se flageller ni se justifier. Ralentir si la comparaison tourne au procès intérieur : on refait la séance 5 en réduisant à un seul nom — l'un des deux suffit à rouvrir le travail. ${JUMELLE}</p>`,
  },
  {
    num: 6,
    titre: "L'Alignement Sincère",
    meta: "Séance 6 · phase Le Recentrage",
    metaLine:
      "Séance 6 · phase Le Recentrage · Cible : l'alignement sincère — un seul registre entre l'agir et le montré · Outil prescrit : la carte de trois lignes « fait pour qui ? » — un geste du jour, réécrite chaque soir · Support : la carte du double registre",
    boussole: "Ce que je fais quand personne ne regarde dit qui je suis.",
    corps: `<h4>Objectif de la séance</h4>
<p>Vous tenez deux registres sans le dire : ce que vous montrez et ce que vous vivez — la réunion où vous parlez pour être entendu, le geste fait pour l'histoire plutôt que pour la personne. Le décalage coûte une fatigue précise : celle de jouer un rôle à soi-même. La séance met les deux registres côte à côte, devant le praticien, au ton du contrôle de cohérence, jamais du tribunal. Objectif : un geste de la semaine réécrit sans public, une carte « fait pour qui ? » rédigée, et un acte invisible daté — fait pour le fond, gardé pour soi.</p>
<h4>Le rôle du praticien</h4>
<p>Il prépare : il relit le carnet de la semaine 5 pour repérer un « je ne sais pas » à citer ; cartes vierges et une enveloppe neutre, eau. Son ton : il ne moralise pas l'effort d'apparence, il fait trier — les gestes écrits font le travail, pas le discours. Il ne juge ni la vitrine ni le besoin de reconnaissance — humain, banal — ne force pas l'aveu : le registre se confronte, il ne se confesse pas. Pour le client persuadé d'être aligné : « La question n'est pas sincère ou pas — c'est fait pour qui ? Une seule réponse par geste, écrite. »</p>
<h4>Déroulé de la séance accompagnée</h4>
<p><strong>Accueil et devoir rendu — 10 min.</strong> Le praticien rend le carnet relu. « Le conseil écouté jusqu'au bout : quand, avec qui, qu'est-ce qui a résisté ? » On observe : le « je ne sais pas » noté ou non — donnée, pas note.</p>
<p><strong>Lecture lente de la boussole — 15 min.</strong> Lecture trois fois, lente. « Quand personne ne regarde — restez sur cette phrase, c'est elle qui trie. » Le client écrit ses réponses au matériel ci-dessous. On observe : la question du public qui arrête la plume — on attend, sans remplir.</p>
<p><strong>Les trois gestes et la carte — 15 min.</strong> Trois gestes de la semaine écrits, chacun suivi d'une ligne : fait pour qui ? Puis réécriture d'un geste sans public, sur la carte. Puis trois respirations étirées, expiration longue — la phrase revient seule, une par souffle. On observe : le geste qui change de registre à la réécriture — mesurable, ligne contre ligne.</p>
<p><strong>Partage et observation — 10 min.</strong> « Quel geste a changé de registre pendant la séance ? » Le client lit les deux versions. On observe : la différence tient dans un mot, un ton, un destinataire — pas dans une théorie de la sincérité.</p>
<p><strong>Prescription, clôture — 10 min.</strong> Doses écrites. « Un acte invisible cette semaine : bien fait, non publié, daté au carnet. » Une minute de silence avant de se lever : le silence fait partie du registre du fond.</p>
<h4>Matériel du praticien — écriture guidée</h4>
<p>Trois questions, une à une :</p>
<ol><li>Trois gestes de votre semaine : pour chacun, une ligne — fait pour qui, au fond ?</li><li>Là-dedans, lequel tiendrait exactement pareil si personne ne l'apprenait jamais ?</li><li>Quel acte invisible pouvez-vous faire cette semaine — bien fait, non publié, daté ?</li></ol>
<h4>Entre les deux séances</h4>
<p>La carte prescrite : chaque soir, une carte de trois lignes — un geste du jour, « fait pour qui ? », la réponse la plus honnête possible. Un geste quotidien : faire une fois par jour un acte invisible — aider sans dire, finir sans annoncer, réparer sans témoin. Au carnet : la carte du soir et l'acte invisible daté. Un jour sans acte invisible se note pareil : la recherche compte comme relevé. Le dimanche, relire les cartes et nommer le registre qui domine — vitrine ou fond — en une ligne.</p>
<h4>Critère de passage</h4>
<p>Le client passe à la séance 7 quand : cinq cartes datées figurent sur sept ; un acte invisible a été fait et gardé pour soi, avec sa date ; la réécriture d'un geste sans public a été faite au moins une fois. Ralentir si l'inventaire tourne au procès en hypocrisie : on refait la séance 6 en rappelant le ton — contrôle de cohérence, pas tribunal. L'alignement se construit par des gestes réécrits, pas par une résolution d'être vrai. ${JUMELLE}</p>`,
  },
  {
    num: 7,
    titre: "L'Attention Ouverte",
    meta: "Séance 7 · phase L'Intériorité",
    metaLine:
      "Séance 7 · phase L'Intériorité · Cible : l'attention ouverte — regarder longuement une chose réelle jusqu'à ce qu'elle parle · Outil prescrit : le regard tenu — cinq minutes sur un objet réel, respiration étirée, puis trois lignes écrites · Support : la fiche du regard tenu",
    boussole: "Regarder longtemps une seule chose apprend plus que courir sur mille.",
    corps: `<h4>Objectif de la séance</h4>
<p>Vous avez l'œil rapide : scanner, trier, passer. Rien n'est regardé deux fois — les visages, les arbres, vos propres gestes passent au même régime du survol. L'attention ouverte n'est pas un loisir : c'est une compétence qui se construit, répétition après répétition. La séance installe le regard tenu devant le praticien, au rythme du souffle, jamais du programme. Objectif : cinq minutes de regard posé sur un objet réel, trois lignes écrites de ce qui a paru, et une fiche du regard tenu pour la semaine.</p>
<h4>Le rôle du praticien</h4>
<p>Il prépare : il relit le carnet de la semaine 6 pour citer un acte invisible précis ; un objet réel sur la table — une feuille d'arbre, une pierre, une tasse aux bords usés ; minuteur silencieux, eau. Son ton : il ne fait pas de la poésie, il fait tenir le regard — l'objet fait le travail, pas le commentaire. Il ne juge ni l'impatience ni l'ennui : l'ennui fait partie du regard, il passe. Pour le client pressé : « Cinq minutes paraissent longues — elles sont exactes. La respiration étirée tient la durée ; l'objet fait le reste. »</p>
<h4>Déroulé de la séance accompagnée</h4>
<p><strong>Accueil et devoir rendu — 10 min.</strong> Le praticien rend le carnet relu. « L'acte invisible : fait, gardé, daté ? » On observe : le registre du fond qui s'installe — on s'appuie dessus pour ouvrir le regard.</p>
<p><strong>Lecture lente de la boussole — 15 min.</strong> Le praticien lit la phrase de principe une fois, le client la reprend deux fois à voix basse. « Regarder longtemps — restez sur cette phrase, c'est elle qui ralentit. » Le client écrit ses réponses au matériel ci-dessous. On observe : la première question qui vide la poche — on attend, sans suggérer.</p>
<p><strong>Le regard tenu — 15 min.</strong> L'objet au centre, la respiration étirée — inspirez quatre, expirez huit — puis cinq minutes de regard posé, minuteur silencieux. Ensuite trois lignes écrites : ce qui a paru. On observe : les trois premières minutes qui grattent, puis l'objet qui devient précis — un bord, une fissure, une usure ; le client décrit après coup ce qu'il n'avait jamais vu.</p>
<p><strong>Partage et observation — 10 min.</strong> « Qu'est-ce qui a paru que vous ne saviez pas en entrant ? » On observe les mots concrets — un détail, une couleur, un défaut — pas une métaphore générale.</p>
<p><strong>Prescription, clôture — 10 min.</strong> Doses écrites. « Trois regards tenus cette semaine : cinq minutes, un objet réel, trois lignes après. » Une minute de silence avant de se lever : le silence fait partie du regard.</p>
<h4>Matériel du praticien — écriture guidée</h4>
<p>Trois questions, une à une :</p>
<ol><li>Que regardez-vous sans voir — un visage, un trajet, votre propre main ? Trois exemples, avec le lieu.</li><li>Quand avez-vous regardé une seule chose plus de deux minutes — et qu'est-ce qui a paru ?</li><li>Quel objet réel de votre quotidien mérite le premier regard tenu de demain matin ?</li></ol>
<h4>Entre les deux séances</h4>
<p>L'outil prescrit : trois regards tenus dans la semaine — cinq minutes sur un objet réel, respiration étirée, puis trois lignes écrites. Un geste quotidien : à chaque trajet habituel, poser le regard cinq secondes sur un détail jamais vu — une façade, une plante, un visage. Au carnet : les trois lignes après chaque regard tenu, datées. Un regard raté se note pareil : le carnet observe, il ne juge pas. Le dimanche, relire les lignes et souligner ce qui a paru deux fois.</p>
<h4>Critère de passage</h4>
<p>Le client passe à la séance 8 quand : trois regards tenus sont datés ; un trajet habituel a rendu un détail nouveau, raconté de mémoire ; les trois lignes sont écrites en concret — pas de métaphore. Ralentir si le regard tourne à la leçon d'esthétique : on refait la séance 7 avec un objet plus pauvre — une pièce de monnaie, un bout de fil. L'attention ouverte se construit par des regards répétés, pas par des intentions de beauté. ${JUMELLE}</p>`,
  },
  {
    num: 8,
    titre: "L'Ancrage du Quotidien",
    meta: "Séance 8 · phase L'Intériorité",
    metaLine:
      "Séance 8 · phase L'Intériorité · Cible : l'ancrage quotidien — trois retours fixes dans la journée, tenus par le rythme · Outil prescrit : la phrase d'ancrage « Je reviens, un souffle, c'est assez » — trois heures fixes, dix répétitions par retour · Support : la fiche des trois retours",
    boussole: "Trois retours par jour valent une résolution de toujours.",
    corps: `<h4>Objectif de la séance</h4>
<p>Vous savez revenir — quand la secousse est là. Mais le retour attend la crise : sans secousse, pas de retour, et le fil se perd des semaines. La séance installe des heures fixes, comme des compteurs qui tournent seuls : matin, midi, soir — une phrase, un souffle. Le rythme fait le travail, pas la motivation, pas la mémoire. Objectif : trois retours datés installés dans la journée réelle du client, la phrase tenue à cadence respiratoire, et le premier retour venu seul — sans alarme, sans raison.</p>
<h4>Le rôle du praticien</h4>
<p>Il prépare : il relit le carnet de la semaine 7 ; la fiche des trois retours pré-imprimée — les heures seront choisies en séance ; alarme douce autorisée la première semaine ; eau. Son ton : il ne promet pas l'habitude en sept jours, il fait tenir le rythme — l'heure fait le travail, pas la volonté. Il ne juge ni les retours sautés ni les heures décalées : on ajuste l'heure, jamais l'exigence. Pour le client qui oublie : « L'alarme n'est pas une béquille — le premier mois, elle tient l'heure ; ensuite le rythme prend le relais. »</p>
<h4>Déroulé de la séance accompagnée</h4>
<p><strong>Accueil et devoir rendu — 10 min.</strong> Le praticien rend le carnet relu. « Le regard tenu : ce qui a paru deux fois ? » On observe : l'attention qui s'affine — on s'appuie dessus pour installer le rythme.</p>
<p><strong>Lecture lente de la boussole — 15 min.</strong> Lecture trois fois, lente. « Trois retours par jour — restez sur cette phrase, c'est elle qui découpe la journée. » Le client écrit ses réponses au matériel ci-dessous. On observe : le choix des heures qui hésite — on écrit ce qui existe déjà dans la journée, pas ce qui devrait exister.</p>
<p><strong>Les trois retours et la phrase — 15 min.</strong> Les heures fixées et écrites sur la fiche, puis la phrase d'ancrage à cadence respiratoire : « Je reviens, un souffle, c'est assez » — dix répétitions guidées, une par souffle, je compte les cinq premières. On observe : le souffle qui se règle sur la phrase, pas l'inverse ; la formule qui raccourcit toute seule.</p>
<p><strong>Partage et observation — 10 min.</strong> « Quel retour sera le plus facile à tenir, et lequel va manquer ? » On observe : la prévision honnête — c'est elle qui protège le rythme, pas l'optimisme.</p>
<p><strong>Prescription, clôture — 10 min.</strong> Doses écrites sur la fiche. « Une ligne au carnet par retour fait — ou par retour manqué : les deux comptent. » Une minute de silence avant de se lever : le silence fait partie du premier retour.</p>
<h4>Matériel du praticien — écriture guidée</h4>
<p>Trois questions, une à une :</p>
<ol><li>Dans votre journée réelle, quelles trois heures existent déjà et tiennent sans effort — repas, trajet, coucher ?</li><li>Qu'est-ce qui fait abandonner un rituel chez vous — la raison, l'heure, le lieu, la fatigue ?</li><li>Si la phrase revient seule un jour sans alarme ni secousse, qu'est-ce que vous noterez ce soir-là ?</li></ol>
<h4>Entre les deux séances</h4>
<p>L'outil prescrit : la phrase d'ancrage Je reviens, un souffle, c'est assez — à trois heures fixes, dix répétitions par retour, une par souffle. Un geste quotidien : poser l'alarme douce la première semaine ; le retour se fait debout ou assis, jamais en marchant. Au carnet, chaque soir : trois coches — une par retour fait ; un retour manqué se note d'un rond, sans commentaire. Le dimanche, compter coches et ronds : quatre coches sur neuf suffisent à la première semaine — le rythme se construit, il ne se décrète pas.</p>
<h4>Critère de passage</h4>
<p>Le client passe à la séance 9 quand : la fiche des trois retours est remplie d'heures réelles ; au moins neuf coches figurent sur la semaine ; un retour est venu seul, noté avec sa date. Ralentir si la phrase tourne en musique de fond sans souffle : on refait la séance 8 en revenant à un seul retour fixe — un seul tenu vaut trois sautés. ${JUMELLE}</p>`,
  },
  {
    num: 9,
    titre: "L'Examen Daté",
    meta: "Séance 9 · phase L'Intériorité",
    metaLine:
      "Séance 9 · phase L'Intériorité · Cible : l'auto-examen — ouvrir la comptabilité du jour devant témoin · Outil prescrit : la carte de trois lignes du soir — un avancé, une faute, un oubli, deux minutes · Support : la feuille comptable du soir",
    boussole: "Ce qui se note se voit ; ce qui se voit peut changer.",
    corps: `<h4>Objectif de la séance</h4>
<p>Vous savez juger les autres, l'actualité, les injustices — vous avez l'œil. Mais le tribunal intérieur reste fermé le soir, et les mêmes scènes se rejouent : le mot trop dur, la promesse non tenue. Il y a cette fatigue de tenir deux registres — vitrine et intérieur. La séance ouvre l'inventaire devant le praticien, au ton de la visite de routine, jamais de l'amende. Objectif : la comptabilité du jour en trois lignes, la faute récurrente nommée — son nom, pas son histoire — et un premier pas daté.</p>
<h4>Le rôle du praticien</h4>
<p>Il prépare : il relit le carnet de la semaine 8 ; une feuille comptable — trois lignes ; séance du soir de préférence ; eau. Son ton : il ouvre l'inventaire sans dramatiser et tient la phrase du début à la fin — je ne viens pas me punir, je viens me voir. Il ne juge pas la faute récurrente, ne rouvre pas les vieux dossiers sans demande, ne force pas l'aveu : l'inventaire se fait devant lui, pas contre lui. Pour le client qui se flagelle déjà : « L'examen daté n'est pas un procès : trois lignes factuelles, une par soir. Le jugement ne répare rien — la ligne, si. »</p>
<h4>Déroulé de la séance accompagnée</h4>
<p><strong>Accueil et devoir rendu — 10 min.</strong> Le praticien rend le carnet relu. « Le retour venu seul cette semaine : quand, où ? » On observe : l'ancrage qui tient — on s'appuie dessus pour ouvrir l'inventaire.</p>
<p><strong>Lecture lente de la boussole — 15 min.</strong> Lecture trois fois, lentement. « Ce qui se note se voit — restez sur cette phrase, c'est elle qui ouvre le cahier. » Le client écrit ses réponses au matériel ci-dessous. On observe : la ligne de la faute qui hésite — on rappelle le ton : inventaire, pas amende.</p>
<p><strong>La comptabilité du jour — 15 min.</strong> Trois lignes écrites — un avancé, une faute, un oubli — sans commentaire ; puis la faute récurrente nommée, son nom seulement. Puis la respiration de dépose, expiration longue. « Une expiration par ligne : laissez partir le poids le plus léger d'abord. » On observe : les épaules qui s'abaissent vers la troisième ligne.</p>
<p><strong>Partage et observation — 10 min.</strong> « Quel est le premier pas concret pour demain : réparer, dire, changer une habitude — un seul ? » On observe : le pas est daté et mesurable ; sinon on le réduit — un pas trop grand est un pas reporté.</p>
<p><strong>Prescription, clôture — 10 min.</strong> Doses écrites. « Chaque soir avant de dormir, deux minutes : un avancé noté, une faute nommée, un pas daté. Une seule feuille pour la semaine — l'essentiel tient sur une page. »</p>
<h4>Matériel du praticien — écriture guidée</h4>
<p>Trois questions, en phrases courtes — la comptabilité du jour n'aime pas les romans :</p>
<ol><li>La comptabilité du jour : un avancé, une faute, un oubli — une ligne chacun, sans commentaire.</li><li>La faute qui revient cette semaine, toujours la même — son nom, pas son histoire.</li><li>Le premier pas concret pour demain : réparer, dire, ou changer une habitude précise — un seul.</li></ol>
<h4>Entre les deux séances</h4>
<p>L'outil prescrit : la carte de trois lignes du soir — deux minutes avant de dormir, après la dernière lumière de la journée. Un geste quotidien : la respiration de dépose après la carte — trois expirations longues, « je dépose », une par ligne. Au carnet : la ligne du soir, trois items, pas un roman. Si une vieille dette réclame une réparation hors séance — un mot à dire, une chose à rendre — on en parle au praticien avant d'agir : elle se prépare à froid, jamais au milieu de la nuit.</p>
<h4>Critère de passage</h4>
<p>Le client passe à la séance 10 quand : quatre comptabilités du soir figurent sur sept ; la faute récurrente a été remarquée plus tôt qu'elle n'agissait, au moins une fois ; le premier pas est fait ou daté. Ralentir si l'inventaire tourne au procès : on refait la séance 9 en répétant la phrase d'ouverture et en réduisant à une ligne par soir. ${JUMELLE}</p>`,
  },
  {
    num: 10,
    titre: "Les Attachements Détachés",
    meta: "Séance 10 · phase La Mise en Œuvre",
    metaLine:
      "Séance 10 · phase La Mise en Œuvre · Cible : les attachements détachés — cartographier ce qui tient la main et le temps · Outil prescrit : la carte des deux colonnes — ce qui me nourrit, ce qui me consomme, cochée chaque soir · Support : la carte des dépendances",
    boussole: "Ce que je tiens me tient ; chaque dépendance nommée perd un gramme de pouvoir.",
    corps: `<h4>Objectif de la séance</h4>
<p>Vous savez nommer les grandes dépendances — l'alcool, l'argent, l'écran. Celles qui gouvernent sont plus discrètes : la réponse attendue dans la boîte mail, l'avis avant chaque choix, la série qui vide les soirs. Elles tiennent la main et le temps sans demander d'autorisation. La séance cartographie, devant le praticien, au ton du relevé de terrain, jamais de l'interdit. Objectif : deux colonnes écrites — ce qui me nourrit, ce qui me consomme — une dépendance à main desserrée choisie, et un geste de desserrement daté.</p>
<h4>Le rôle du praticien</h4>
<p>Il prépare : il relit le carnet de la semaine 9 ; une feuille à deux colonnes, grande, papier qui accepte les ratures ; eau. Son ton : il ne diabolise rien, il relève — la cartographie fait le travail, pas la morale. Il ne juge ni la dépendance ni la contradiction — on tient en même temps ce qui nous tient — ne force pas le sevrage : on commence par le desserrement, pas par la coupure. Pour le client qui coupe tout d'un coup : « La coupure pure tient trois jours. On desserre d'abord : moins, à heure fixe, par écrit. »</p>
<h4>Déroulé de la séance accompagnée</h4>
<p><strong>Accueil et devoir rendu — 10 min.</strong> Le praticien rend le carnet relu. « La faute récurrente remarquée plus tôt : quand ? » On observe : l'inventaire qui porte ses fruits — on s'appuie dessus pour cartographier.</p>
<p><strong>Lecture lente de la boussole — 15 min.</strong> Lecture trois fois, lente. « Chaque dépendance nommée — restez sur cette phrase, c'est elle qui allège. » Le client écrit ses réponses au matériel ci-dessous. On observe : la colonne « consomme » qui déborde — on attend, on ne tranche pas à sa place.</p>
<p><strong>Les deux colonnes et le desserrement — 15 min.</strong> Écriture des deux colonnes, puis choix d'une seule dépendance à desserrer cette semaine. Puis le geste de dépose : main posée à plat sur la table, expiration longue, « je desserre », une par souffle — dix fois. On observe : la main qui se pose vraiment vers la dixième — mesurable ; l'usage choisi reste nommé, jamais interdit.</p>
<p><strong>Partage et observation — 10 min.</strong> « Qu'est-ce qui a changé de colonne pendant la séance ? » On observe : la précision — un usage, une heure, un montant, pas une catégorie morale.</p>
<p><strong>Prescription, clôture — 10 min.</strong> Doses écrites sous ses yeux. « Cette semaine : moins, à heure fixe, noté. Pas de coupure, pas de serment. » Une minute de silence avant de se lever : le silence fait partie du desserrement.</p>
<h4>Matériel du praticien — écriture guidée</h4>
<p>Trois questions, une à une :</p>
<ol><li>Où va votre temps libre, vraiment — trois usages avec leurs heures, cette semaine ?</li><li>Là-dedans, qu'est-ce qui vous nourrit et qu'est-ce qui vous consomme ? Deux colonnes, sans licence ni interdit.</li><li>Laquelle allez-vous desserrer cette semaine — moins de quoi, à quelle heure, noté comment ?</li></ol>
<h4>Entre les deux séances</h4>
<p>L'outil prescrit : la carte des deux colonnes, relue chaque soir une minute — ce qui a nourri, ce qui a consommé, cochés. Un geste quotidien : le desserrement choisi — l'usage en question, réduit et encadré à heure fixe, noté au carnet : fait ou pas fait. Un usage qui nourrit se prolonge sans culpabilité : la colonne « nourrit » se remplit aussi par écrit. Au carnet : une ligne par soir — l'usage tenu, ou l'heure où il a débordé. Le dimanche, relire les deux colonnes : ce qui change de côté se note, sans procès.</p>
<h4>Critère de passage</h4>
<p>Le client passe à la séance 11 quand : les deux colonnes sont écrites avec des usages réels et datés ; le desserrement a tenu au moins quatre jours ; un usage nourrissant a été prolongé volontairement, avec sa date. Ralentir si la carte tourne au régime — interdits, serments, pesée quotidienne : on refait la séance 10 en revenant au desserrement d'un seul usage. La liberté se construit par des gestes desserrés, pas par des vœux de rupture. ${JUMELLE}</p>`,
  },
  {
    num: 11,
    titre: "Le Pardon Libérateur",
    meta: "Séance 11 · phase La Mise en Œuvre",
    metaLine:
      "Séance 11 · phase La Mise en Œuvre · Cible : le désencombrement du ressentiment — rendre la dette au papier, pas au corps · Outil prescrit : la lettre non envoyée — écrite intégralement, rangée, jamais postée · Support : l'enveloppe du ressentiment",
    boussole: "Le ressentiment loue une place en vous ; libérer la dette, c'est reprendre la pièce.",
    corps: `<h4>Objectif de la séance</h4>
<p>Vous portez des comptes exacts : le mot d'il y a trois ans, le silence de la sœur, le patron qui a pris le crédit. Ils ne coûtent rien à la mémoire et tout au corps — mâchoire, nuits, dos. La séance désencombre devant le praticien, au ton du déménagement, jamais du tribunal : la dette s'écrit intégralement, puis se range. Objectif : une lettre non envoyée écrite à fond — sans censure, sans adresse — une dette rendue au papier, et une respiration de dépose installée.</p>
<h4>Le rôle du praticien</h4>
<p>Il prépare : il relit le carnet de la semaine 10 ; papier qui accepte l'écriture rapide, enveloppe neutre ; séance du soir de préférence ; eau. Son ton : il ne dit jamais « il faut pardonner », il fait écrire — la lettre fait le travail, pas le discours. Il ne juge ni la rancune ni son retour, ne fixe pas de délai : le désencombrement se mesure à la place rendue, pas à la noblesse du sentiment. Pour le client qui croit avoir pardonné : « Pardonné se vérifie au corps : la scène revient-elle avec sa charge ? On écrit, on relit, on compare. »</p>
<h4>Déroulé de la séance accompagnée</h4>
<p><strong>Accueil et devoir rendu — 10 min.</strong> Le praticien rend le carnet relu. « Le desserrement : tenu où, débordé où ? » On observe : la place rendue se constate — on s'appuie dessus pour ouvrir le dossier.</p>
<p><strong>Lecture lente de la boussole — 15 min.</strong> Lecture trois fois, lente. « Le ressentiment loue une place — restez sur cette phrase, c'est elle qui prépare le déménagement. » Le client écrit ses réponses au matériel ci-dessous. On observe : la première dette qui arrive avec son détail — on laisse écrire, on ne décape pas.</p>
<p><strong>La lettre non envoyée — 15 min.</strong> Écriture intégrale de la lettre à la personne — tout dit, sans censure, sans adresse. Puis lecture silencieuse une fois, puis rangement dans l'enveloppe, fermée, datée au dos. Puis la respiration de dépose : expiration longue, « je rends la pièce », dix cycles. On observe : la différence du corps avant et après la fermeture de l'enveloppe — mesurable.</p>
<p><strong>Partage et observation — 10 min.</strong> « Qu'est-ce qui reste, une fois la lettre fermée ? » On observe : la nuance — la dette peut rester vraie et rendre néanmoins sa place ; c'est exactement le but.</p>
<p><strong>Prescription, clôture — 10 min.</strong> Doses écrites sous ses yeux. « La lettre reste rangée. Si elle rouvre, on la relit à heure fixe — jamais au milieu de la nuit. » Une minute de silence avant de se lever : le silence fait partie de la dépose.</p>
<h4>Matériel du praticien — écriture guidée</h4>
<p>Trois questions, une à une :</p>
<ol><li>Quelle dette loue une place en vous depuis trop longtemps — le nom, l'année, le fait : une ligne.</li><li>Qu'est-ce que cette dette coûte à votre corps — nuits, mâchoire, dos, silences — par écrit, sans métaphore.</li><li>Si la place était rendue, qu'est-ce que vous y mettriez à la place — un geste réel, datable ?</li></ol>
<h4>Entre les deux séances</h4>
<p>L'outil prescrit : la lettre non envoyée — si elle rouvre pendant la semaine, relire l'enveloppe à heure fixe, cinq minutes, puis la refermer. Un geste quotidien : une expiration longue à chaque retour du souvenir — « je rends la pièce », une par souffle, trois fois suffisent. Au carnet, chaque soir : une ligne — la dette est repassée ou pas ; un retour sans charge se note en gras, il compte double. Le dimanche, relire la ligne de la semaine : le ressentiment ne sort pas d'un coup, il s'aère par visites.</p>
<h4>Critère de passage</h4>
<p>Le client passe à la séance 12 quand : la lettre est écrite intégralement, datée, rangée ; trois retours du souvenir ont été gérés à heure fixe ou par expiration notée ; un retour sans charge a été observé et daté. Ralentir si la lettre devient un dossier de procès qu'on enrichit chaque soir : on refait la séance 11 en fermant l'enveloppe le jour même — la place se rend par geste répété, pas par verdict final. ${JUMELLE}</p>`,
  },
  {
    num: 12,
    titre: "L'Entretien du Fond",
    meta: "Séance 12 · phase La Mise en Œuvre",
    metaLine:
      "Séance 12 · phase La Mise en Œuvre · Cible : l'équilibre durable — installer l'entretien de fond qui tient la secousse · Outil prescrit : la carte de révision — trois points d'entretien, relue une fois par mois à heure fixe · Support : la carte du fond",
    boussole: "Un fond entretenu tient la secousse ; un fond oublié fissure au premier choc.",
    corps: `<h4>Objectif de la séance</h4>
<p>Vous avez traversé onze séances : l'attention reprise, le contrôle déposé, la durée traversée, le relevé ouvert, la place mesurée, le registre uni, le regard tenu, le rythme installé, l'inventaire daté, les mains desserrées, la dette rendue. Reste le fond : ce qui tient tout — et qui ne se voit que quand ça fissure. La séance construit l'entretien, devant le praticien, au ton du carnet d'entretien d'une maison, jamais du bilan final. Objectif : trois points d'entretien écrits, un rituel de révision mensuelle daté, et un critère de secousse — savoir quoi faire quand ça craque.</p>
<h4>Le rôle du praticien</h4>
<p>Il prépare : il relit les onze semaines du carnet, une ligne précise par séance passée ; la carte de révision vierge, eau. Son ton : il ne conclut pas, il équipe — la carte fait le travail, pas le discours d'adieu. Il ne promet pas une vie sans fissure : le fond se fissure comme toute maison — l'entretien décide si la fissure reste une fissure. Pour le client qui veut tout verrouiller : « On ne verrouille pas un fond, on l'entretient. Trois points, une révision mensuelle, une heure fixe — le reste suit. »</p>
<h4>Déroulé de la séance accompagnée</h4>
<p><strong>Accueil et devoir rendu — 10 min.</strong> Le praticien rend le carnet relu. « La place rendue : que reste-t-il dans la pièce ? » On observe : les onze semaines en un survol — le client confirme ou corrige.</p>
<p><strong>Lecture lente de la boussole — 15 min.</strong> Lecture trois fois, lente. « Un fond entretenu — restez sur cette phrase, c'est elle qui installe. » Le client écrit ses réponses au matériel ci-dessous. On observe : la question de la fissure qui ralentit la plume — on attend, sans dramatiser.</p>
<p><strong>La carte du fond — 15 min.</strong> Trois points d'entretien écrits — un pour l'attention, un pour le corps, un pour le lien ; l'heure de révision mensuelle fixée ; le critère de secousse rédigé : « quand ça craque, je fais ceci d'abord ». Puis la phrase d'ancrage de clôture, une par souffle, dix fois : « Je sais ce qui me tient. » On observe : le fond se touche du doigt, il ne se déclare pas.</p>
<p><strong>Partage et observation — 10 min.</strong> « Quel point d'entretien a déjà pris, et lequel demandera trois mois ? » On observe : la prévision honnête — le fond se mesure en saisons, pas en jours.</p>
<p><strong>Prescription, clôture — 10 min.</strong> Doses écrites sur la carte. « La révision se fait à l'heure fixe, devant la carte — trois coches, une ligne, un mois sur l'autre. » Une minute de silence : le silence fait partie de l'entretien. Le praticien nomme la séance pour ce qu'elle est : une clôture, pas une fin.</p>
<h4>Matériel du praticien — écriture guidée</h4>
<p>Trois questions, une à une :</p>
<ol><li>Sur vos onze semaines, qu'est-ce qui a tenu sans vous — et qu'est-ce qui tient encore parce que vous l'entretenez ?</li><li>Où fissure votre fond en ce moment — sommeil, colère, écran, silence, corps ? Nommer la fissure, une ligne.</li><li>Quand ça craque, quel est le premier geste qui a déjà marché — et à quelle heure de la journée le faire ?</li></ol>
<h4>Entre les deux séances</h4>
<p>L'outil prescrit : la carte de révision, relue une fois par mois à heure fixe — trois coches par point, une ligne par carte. Un geste quotidien : la phrase d'ancrage de clôture, Je sais ce qui me tient — dix répétitions le matin, une par souffle. Au carnet : la révision mensuelle datée ; une fissure ouverte se note avec son heure et son geste — jamais au milieu de la nuit. Le premier trimestre fait l'habitude : trois révisions datées avant de juger le fond.</p>
<h4>Critère de passage</h4>
<p>Le programme se clôt quand : la carte de révision est remplie de points réels ; le critère de secousse est écrit et daté ; une révision mensuelle a été faite, cochée, datée. Ralentir si la carte devient un contrat de perfection : on refait la séance 12 en réduisant à un seul point d'entretien — un seul point entretenu vaut trois points rêvés. Après la clôture, la porte reste ouverte : une révision à la demande, au rythme des saisons. ${JUMELLE} — même travail, autre adresse.</p>`,
  },
];

async function main() {
  for (const s of seances) {
    const mus = await db.seance.findFirst({ where: { num: s.num, voie: "musulman" } });
    if (!mus) {
      throw new Error(`Séance musulmane num=${s.num} introuvable`);
    }
    const html = `<div class="meta">${s.metaLine}</div>\n<div class="verse">« ${s.boussole} »<br><em>— Boussole de séance</em></div>\n${s.corps}`;
    const search = norm(s.metaLine + " " + s.titre + " " + html);
    const data = {
      num: s.num,
      meta: s.meta,
      titre: s.titre,
      arabe: "",
      html,
      voie: "universel",
      paire: mus.id,
      search,
    };
    const existing = await db.seance.findFirst({ where: { num: s.num, voie: "universel" } });
    let uni;
    if (existing) {
      uni = await db.seance.update({ where: { id: existing.id }, data });
      console.log(`num=${s.num} UPDATE id=${uni.id} (musulmane id=${mus.id})`);
    } else {
      uni = await db.seance.create({ data });
      console.log(`num=${s.num} CREATE id=${uni.id} (musulmane id=${mus.id})`);
    }
    if (mus.paire !== uni.id) {
      await db.seance.update({ where: { id: mus.id }, data: { paire: uni.id } });
      console.log(`  musulmane id=${mus.id} paire -> ${uni.id}`);
    }
    const len = uni.html.length;
    const flag = len < 4100 || len > 4700 ? "  !! HORS PLAGE (4100-4700)" : "";
    console.log(`  titre="${uni.titre}" htmlLen=${len}${flag} searchLen=${uni.search.length}`);
  }
  console.log("--- terminé");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => process.exit(0));
