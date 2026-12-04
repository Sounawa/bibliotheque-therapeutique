/**
 * fix-seances-plaies-universelles.js — Task 5-SB
 * Crée les 12 JUMELLES UNIVERSELLES des séances « les plaies » :
 * num 13-24, voie "universel", séculières, zéro référence religieuse.
 *
 * Chaque séance est l'étage de soutien qui accompagne un protocole UNIVERSEL
 * (V, W, X, Y, Z, AA, AB, AC, AE, AF, AG) — elle ne le remplace pas.
 *
 * Règles :
 *  - gabarit séculier : <div class="meta"> + <div class="verse"> boussole + h4 sections
 *  - déroulé minuté 10/15/15/10/10 (Accueil et devoir rendu / Lecture lente de la boussole /
 *    L'outil de la séance et l'ancrage / Partage et observation / Prescription, clôture)
 *  - ancrage = respiration cadencée + phrase nominale répétée (zéro dhikr, zéro verset)
 *  - paire : id de la musulmane num=N si elle existe déjà (sinon null — croisée après
 *    par fix-paires-13-24.js)
 *  - idempotent : update si la séance universelle num=N existe déjà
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
    num: 13,
    titre: "Le Trauma — l'Amarrage Sécurisé",
    phase: "L'Amarrage",
    metaLine:
      "Séance 13 · phase L'Amarrage · Cible : le trauma — amarrer avant de se souvenir · Protocole relié : V — Le Port Sécurisant · Outil prescrit : la phrase de sécurité personnelle associée à la respiration lente — sept répétitions, une par expiration · Support : la carte du port, une phrase de sécurité écrite, un seul côté",
    boussole:
      "La sécurité d'abord ; la mémoire ne s'approche que par fragments, jamais en force.",
    corps: `<h4>Objectif de la séance</h4>
<p>Vous arrivez avec une mémoire qui joue par surprise : une odeur de freins et le cœur s'emballe, un claquement de porte et le dos se fige. Le trauma n'est pas l'événement raconté — c'est le corps qui revient sans prévenir. La séance pose l'ordre inverse : d'abord un port où revenir, ensuite seulement des fragments de mémoire, quand l'amarrage tient. Objectif : ressortir avec une phrase de sécurité personnelle, écrite de votre main, cadencée sur la respiration lente.</p>
<h4>Le rôle du praticien</h4>
<p>Il prépare : deux chaises en angle, la carte du port, de l'eau, la porte repérée. Son ton : il ne démonte pas l'événement, il construit le point de retour. Il ne demande jamais le récit complet, arrête tout si les mains tremblent trop : la phrase de sécurité reprend avant que la vague déborde. Il pose la frontière clinique à voix haute : flashbacks quotidiens, dissociation sévère ou usage actif de substances exigent un psychiatre ou une thérapie spécialisée d'abord — cette séance accompagne un suivi, elle ne le remplace pas. Pour le client pressé d'en finir : « Le port se construit avant la traversée. Sept expirations lentes valent mieux qu'un récit forcé. »</p>
<h4>Déroulé de la séance accompagnée</h4>
<p><strong>Accueil et devoir rendu — 10 min.</strong> Le praticien rend le carnet relu et cite une ligne datée. Karim, 41 ans, conducteur de bus, a noté « lundi 6 h 40, odeur de freins au dépôt, phrase dite une fois, la scène n'a pas tout repris ». On observe : ce qui s'est passé sans mémoire envahissante, et à quelle heure — on compte, on ne fouille pas.</p>
<p><strong>Lecture lente de la boussole — 15 min.</strong> « La sécurité d'abord ; la mémoire ne s'approche que par fragments, jamais en force. » Lecture trois fois, lente. Le client écrit ses réponses au matériel ci-dessous. On observe : la question du fragment fermé arrête la plume — c'est une décision, pas un évitement ; on attend, sans remplir.</p>
<p><strong>L'outil de la séance et l'ancrage — 15 min.</strong> La phrase de sécurité s'écrit ensemble : trois mots au plus, au présent — Mes pieds sont au sol. Puis la respiration lente : inspire quatre, expire six, la phrase une fois par expiration — sept répétitions, mains à plat sur les cuisses. On observe : les épaules qui descendent vers la quatrième répétition ; si la phrase coince, on repart du souffle seul.</p>
<p><strong>Partage et observation — 10 min.</strong> Le client relit sa phrase. « Qu'est-ce qui vous a dit : je peux revenir ici ? » On observe les mots concrets — un sol, une pièce, une température ; le praticien note la phrase au carnet de suivi : elle deviendra le port commun des séances suivantes.</p>
<p><strong>Prescription, clôture — 10 min.</strong> Doses écrites sous ses yeux : sept répétitions matin et soir, la phrase au premier signal du corps. « La mémoire attendra son fragment. Le port, lui, ne ferme jamais. » Une minute de silence avant de se lever : le silence fait partie du port.</p>
<h4>Matériel du praticien — écriture guidée</h4>
<p>Trois questions, une à une :</p>
<ol><li>Dans le mois passé, quels signaux du corps sont revenus sans prévenir — trois exemples, avec l'heure et le lieu ?</li><li>Quels trois mots, vrais maintenant, vous remettent au port — pas une promesse, un constat ?</li><li>Quel fragment de mémoire peut rester au bord de la page cette semaine — celui que vous décidez, daté au carnet, de ne pas rouvrir ?</li></ol>
<h4>Entre les deux séances</h4>
<p>La phrase de sécurité prescrite : celle écrite en séance — sept répétitions le matin, sept le soir, une par expiration, respiration lente inspire quatre expire six. Un geste quotidien : au premier signal du corps — poitrine, dos, mains — dire la phrase une fois avant toute autre action, puis noter l'heure. Au carnet, chaque soir, une ligne : le signal, l'heure, la phrase dite ou non. Le fragment de la question 3 reste fermé toute la semaine : un choix daté, pas un oubli.</p>
<h4>Critère de passage</h4>
<p>Le client passe à la séance 14 quand : la phrase de sécurité dite au moins cinq jours sur sept ; au moins trois signaux notés avec leur heure ; le fragment laissé au bord énoncé de mémoire, sans le rouvrir. On ralentit si la phrase devient une récitation sans souffle ou si la semaine a ramené des nuits blanches : on refait la séance 13 — l'amarrage passe avant la traversée. La mémoire ne se force pas ; elle s'approche par fragments, depuis un port qui tient. ${JUMELLE}</p>`,
  },
  {
    num: 14,
    titre: "L'Anxiété — la Résilience par le Souffle",
    phase: "Le Souffle",
    metaLine:
      "Séance 14 · phase Le Souffle · Cible : l'anxiété — remettre l'alarme à sa taille mesurée · Protocole relié : W — La Résilience Par le Souffle · Outil prescrit : la respiration 4-6 nommée — « j'inspire 4, j'expire 6 » — plus la phrase d'ancrage de six à dix mots · Support : la fiche du souffle — la crainte écrite, sa taille mesurée, la cadence au dos",
    boussole:
      "L'anxiété est une alarme déclenchée au mauvais moment, pas une panne.",
    corps: `<h4>Objectif de la séance</h4>
<p>Vous arrivez avec un corps qui sonne l'alerte pour rien : dimanche soir, l'estomac noué avant une semaine qui n'a pas commencé ; un mail qui reste fermé dix minutes. L'anxiété n'est pas une panne — c'est une alarme déclenchée au mauvais moment. La séance apprend deux gestes qui marchent ensemble : nommer le souffle pour rallonger l'expiration, mesurer la crainte écrite pour la remettre à sa taille réelle. Objectif : ressortir avec la cadence 4-6 installée sous les yeux du praticien et une phrase d'ancrage de six à dix mots, la vôtre.</p>
<h4>Le rôle du praticien</h4>
<p>Il prépare : chaises en angle, la fiche du souffle, une horloge visible. Son ton : il ne rassure pas à vide — il fait mesurer. Il ne dispute pas la crainte : il la fait écrire, puis mesurer — probabilité sur dix, gravité réelle, date de vérification. Si le client force l'inspiration, il repart de l'expiration seule. Frontière dite à voix haute : attaques de panique récurrentes, symptômes cardiovasculaires inexpliqués ou anxiété invalidante depuis des mois exigent un avis médical d'abord — la respiration accompagne un suivi, elle ne le remplace pas. Pour le client qui « respire déjà bien » : « Respirez en nommant les chiffres. C'est la voix qui fabrique le frein. »</p>
<h4>Déroulé de la séance accompagnée</h4>
<p><strong>Accueil et devoir rendu — 10 min.</strong> Le praticien rend le carnet relu et relève une ligne : Léa, 29 ans, chargée de clientèle, a noté « estomac, dimanche 21 h 10, mail non ouvert ». Le signal a un jour et une heure : il cesse d'être un brouillard. On observe : les alertes qui reviennent à heures fixes — on les compte, on ne les commente pas.</p>
<p><strong>Lecture lente de la boussole — 15 min.</strong> « L'anxiété est une alarme déclenchée au mauvais moment, pas une panne. » Lecture trois fois, lente, en s'arrêtant au mot panne. Le client écrit ses réponses au matériel ci-dessous. On observe : la question des mesures arrête la plume plus souvent que celle des signaux — le flou préfère durer ; on attend, sans remplir.</p>
<p><strong>L'outil de la séance et l'ancrage — 15 min.</strong> La respiration 4-6 nommée, à voix basse : « j'inspire 4, j'expire 6 » — dix cycles guidés, mains à plat sur les cuisses. Puis la phrase d'ancrage de six à dix mots, construite ensemble : Je mesure d'abord, je respire ensuite, j'agirai à l'heure dite. On observe : l'expiration qui s'allonge à partir du quatrième cycle ; si les chiffres s'emmêlent, on revient au souffle seul.</p>
<p><strong>Partage et observation — 10 min.</strong> « Qu'est-ce que la mesure a changé sur la crainte écrite ? » Le client relit sa ligne : la probabilité descend quand elle est sur le papier. On observe la précision — un chiffre, une date de vérification, pas une philosophie du calme.</p>
<p><strong>Prescription, clôture — 10 min.</strong> Doses écrites sous ses yeux : dix cycles 4-6 matin et soir, la phrase d'ancrage à chaque alerte. « L'alarme sonnera encore — vous aurez un frein nommé. » Une minute de silence avant de se lever : le silence fait partie du souffle.</p>
<h4>Matériel du praticien — écriture guidée</h4>
<p>Trois questions, une à une :</p>
<ol><li>Quels sont, cette semaine, les trois moments où l'alarme a sonné — heure, lieu, signal du corps ?</li><li>La crainte la plus bruyante, écrite en une ligne : qu'est-ce qui peut arriver, avec quelle probabilité sur dix, et quand saurez-vous si c'est arrivé ?</li><li>Quels six à dix mots, vrais aujourd'hui, remettent le frein dans vos mains — pas une promesse, un plan ?</li></ol>
<h4>Entre les deux séances</h4>
<p>La respiration 4-6 prescrite : dix cycles le matin, dix le soir, à voix basse — « j'inspire 4, j'expire 6 ». À chaque alerte : trois cycles, puis la phrase d'ancrage une fois, avant de relire la ligne de mesure. Au carnet, chaque soir : les heures d'alerte du jour et, pour la crainte la plus bruyante, la taille mesurée hier contre la taille ressentie. Le dimanche soir, vérifier la date écrite : la probabilité s'est-elle réalisée — oui, non, pas encore — et noter la réponse, sans commentaire.</p>
<h4>Critère de passage</h4>
<p>Le client passe à la séance 15 quand : dix cycles 4-6 comptés au moins cinq jours ; une ligne de mesure écrite pour au moins deux craintes datées ; la phrase d'ancrage dite à trois alertes au moins. On ralentit si le souffle devient un exercice en apnée : on refait la séance 14 — l'expiration doit rester plus longue que l'inspiration. L'alarme n'est pas une panne ; le frein s'entraîne à heures fixes. ${JUMELLE}</p>`,
  },
  {
    num: 15,
    titre: "La Dépression — Reconstruire le Fil",
    phase: "Le Fil",
    metaLine:
      "Séance 15 · phase Le Fil · Cible : la dépression — relancer le moteur par doses écrites · Protocole relié : X — Reconstruire le Fil · Outil prescrit : la carte de trois lignes matinale plus les micro-actions graduées · Support : la carte de trois lignes, remplie chaque matin au réveil",
    boussole:
      "Le fil se reconstruit par doses écrites, pas par décision spectaculaire.",
    corps: `<h4>Objectif de la séance</h4>
<p>Vous arrivez avec des matins murs : la journée attendue comme un mur, les gestes d'hier déjà lourds, la perspective réduite au couloir du jour. La dépression ne se lève pas par décision spectaculaire — le fil se reconstruit par doses écrites. La séance découpe la journée en segments visibles : trois lignes le matin, une micro-action graduée par segment, assez petite pour réussir même un jour de creux. Objectif : ressortir avec une carte de trois lignes remplie pour demain et une première micro-action datée.</p>
<h4>Le rôle du praticien</h4>
<p>Il prépare : chaises en angle, la carte de trois lignes, un stylo qui écrit sans effort — le creux respecte les détails. Son ton : il ne motive pas à la voix haute, il dose. Il refuse les objectifs du mois, exige le pas du matin ; il ne célèbre pas trop une réussite, ne soupire pas sur un échec : la carte observe, elle ne juge pas. Frontière dite à voix haute : anhédonie totale depuis plus de trois semaines, idées noires ou pensées de mort exigent un médecin ou un psychiatre d'abord — demandez directement, sans détour ; cette séance accompagne un suivi, elle ne le remplace pas. Pour le client qui veut tout refaire d'un coup : « Une dose par jour. Le fil se remet maille à maille. »</p>
<h4>Déroulé de la séance accompagnée</h4>
<p><strong>Accueil et devoir rendu — 10 min.</strong> Le praticien rend le carnet relu et choisit une ligne datée. Marc, 52 ans, technicien de maintenance, a écrit « mardi 8 h 15, café bu debout, noté quand même ». La ligne compte : noter, c'est déjà tenir. On observe : les gestes restés possibles même dans le creux — on les compte, sans commentaire moral.</p>
<p><strong>Lecture lente de la boussole — 15 min.</strong> « Le fil se reconstruit par doses écrites, pas par décision spectaculaire. » Lecture trois fois, lente. Le client écrit ses réponses au matériel ci-dessous, à son rythme — la plume peut être lente, la séance est taillée pour. On observe : la question du plus petit pas arrête souvent la main ; on laisse le silence travailler.</p>
<p><strong>L'outil de la séance et l'ancrage — 15 min.</strong> La carte de trois lignes se remplit ensemble : le matin — ce qui m'attend ; à midi — un pas réel ; le soir — une trace. Puis les micro-actions graduées : trois paliers écrits, du plus petit — ouvrir la fenêtre, deux minutes — au suivant, jamais au-delà. L'ancrage accompagne : respiration lente, une phrase nominale par expiration — Un pas écrit, un pas fait — sept répétitions. On observe : la première micro-action choisie plus petite que prévu — c'est le signe que ça prend.</p>
<p><strong>Partage et observation — 10 min.</strong> « Quelle ligne de la carte reste réalisable même un jour sans ? » Le client la lit à voix haute. On observe les dates : une micro-action sans date n'est pas une prescription, c'est un souhait.</p>
<p><strong>Prescription, clôture — 10 min.</strong> Doses écrites sous ses yeux : la carte remplie pour demain matin, la première micro-action à heure fixe. « La nuit traversée est un segment du fil, pas l'état du monde. » Une minute de silence avant de se lever : le silence fait partie du dosage.</p>
<h4>Matériel du praticien — écriture guidée</h4>
<p>Trois questions, une à une :</p>
<ol><li>Dans la semaine passée, quels gestes sont restés possibles même au creux — trois exemples, avec l'heure ?</li><li>Quel est le pas le plus petit programmable demain à heure fixe — assez petit pour réussir même un jour sans ?</li><li>Quelle trace du soir vous dira que le pas a eu lieu — un mot écrit, une croix, une photo dans le carnet ?</li></ol>
<h4>Entre les deux séances</h4>
<p>La carte de trois lignes prescrite : remplie chaque matin au réveil, avant le téléphone — le matin : ce qui m'attend ; à midi : un pas réel ; le soir : une trace. Une micro-action graduée par jour, à heure fixe, du palier le plus petit. L'ancrage au réveil : sept respirations lentes, une phrase nominale par expiration. Au carnet, chaque soir, une ligne : la case du soir remplie, ou le mot « vide » — les deux comptent. La carte observe, elle ne juge pas ; un jour vide n'annule pas le fil.</p>
<h4>Critère de passage</h4>
<p>Le client passe à la séance 16 quand : la carte remplie au moins cinq matins sur sept ; au moins trois micro-actions datées réalisées, même réduites ; le mot « vide » posé sans abandonner la carte. On ralentit si les paliers remontent trop haut trop vite : on refait la séance 15 — le pas doit rester possible un jour sans. Le fil se reconstruit par doses écrites ; la nuit traversée n'est pas l'état du monde. ${JUMELLE}</p>`,
  },
  {
    num: 16,
    titre: "La Colère — le Mécanisme sous le Volcan",
    phase: "Le Volcan",
    metaLine:
      "Séance 16 · phase Le Volcan · Cible : la colère — décoder le mécanisme sous les éruptions · Protocole relié : Y — Le Mécanisme Sous le Volcan · Outil prescrit : la régulation respiratoire d'alerte plus les cinq lignes du fait, de la plainte et de la demande · Support : la feuille à cinq lignes, écrite à froid",
    boussole:
      "La colère est un signal, pas une identité ; le frein s'entraîne à froid.",
    corps: `<h4>Objectif de la séance</h4>
<p>Vous arrivez avec des éruptions qui coûtent cher : un klaxon et le bras tendu, un mail sec envoyé à 23 h, une voix qui monte sans prévenir. La colère ne naît pas au moment de l'explosion — elle se construit en dessous : déclencheur, sensation, impulsion. La séance décode la chaîne et installe le frein physiologique avant le sommet. Objectif : ressortir avec votre chaîne personnelle écrite et les cinq lignes du fait, de la plainte et de la demande, prêtes à l'emploi.</p>
<h4>Le rôle du praticien</h4>
<p>Il prépare : chaises en angle, la feuille à cinq lignes, de l'eau. Son ton : il traite sous le seuil — jamais actionnée vers l'autre. Il ne condamne pas les éruptions passées, il les décompose : chaque incident devient une chaîne à trois maillons. Il n'excuse pas non plus : le coût réel se compte — relations, contrats, nuits. Frontière dite à voix haute : violences physiques déjà commises, envers soi ou autrui, ou colère comme seule émotion accessible exigent un thérapeute spécialisé d'abord ; en situation de violence conjugale, la sécurité passe avant tout. Pour le client qui dit « je suis quelqu'un de colérique » : « La colère est un signal. L'identité se discute ; la chaîne, elle, se décode. »</p>
<h4>Déroulé de la séance accompagnée</h4>
<p><strong>Accueil et devoir rendu — 10 min.</strong> Le praticien rend le carnet relu et repère une éruption datée. Sofia, 38 ans, infirmière de nuit, a noté « jeudi 17 h 40, parking : klaxon, mains qui tremblent, appel passé plus tard ». On observe : la chaîne commence bien avant le klaxon — le quart de nuit, les jambes, la voiture. On décompose, on ne juge pas.</p>
<p><strong>Lecture lente de la boussole — 15 min.</strong> « La colère est un signal, pas une identité ; le frein s'entraîne à froid. » Lecture trois fois, lente. Le client écrit ses réponses au matériel ci-dessous. On observe : la question du premier maillon arrête la plume — la colère paraît venir « de rien » ; écrire une heure la rend déjà datable.</p>
<p><strong>L'outil de la séance et l'ancrage — 15 min.</strong> La régulation respiratoire d'alerte : inspiration courte par le nez, expiration longue et posée — six cycles, épaules basses. Puis les cinq lignes, écrites à froid sur un incident réel : le fait sans adjectif ; la plainte en une phrase ; la sensation dans le corps ; l'impulsion abandonnée ; la demande à une personne réelle. On observe : la ligne du fait se raccourcit quand elle se corrige — « il m'a manqué de respect » devient « il a coupé ma phrase deux fois ».</p>
<p><strong>Partage et observation — 10 min.</strong> Le client relit ses cinq lignes. « Quelle ligne sera la plus dure à écrire à chaud — et laquelle sauve le plus ? » On observe la demande : vague ou datée ; on la précise ensemble, à une personne, à un jour.</p>
<p><strong>Prescription, clôture — 10 min.</strong> Doses écrites sous ses yeux : six cycles de frein à chaque premier maillon repéré, cinq lignes à froid dans les 24 heures après une éruption. « Le frein s'entraîne à froid pour tenir à chaud. » Une minute de silence avant de se lever : le silence fait partie du frein.</p>
<h4>Matériel du praticien — écriture guidée</h4>
<p>Trois questions, une à une :</p>
<ol><li>Reprendre la dernière éruption datée : quels étaient le déclencheur, la sensation dans le corps, l'impulsion — trois maillons, dans l'ordre ?</li><li>Sur le même incident, écrire les cinq lignes : le fait sans adjectif, la plainte, la sensation, l'impulsion abandonnée, la demande.</li><li>À quel maillon de la chaîne le frein peut-il se glisser dès demain — et à quelle heure le teste-t-on ?</li></ol>
<h4>Entre les deux séances</h4>
<p>La régulation d'alerte prescrite : six cycles d'expiration longue dès le premier maillon repéré — avant toute réponse, tout envoi, toute réplique écrite. La feuille à cinq lignes : remplie à froid dans les 24 heures après chaque éruption, une ligne par question. Au carnet, chaque soir : le nombre de maillons repérés avant le sommet — zéro se note aussi, la ligne observe, elle ne condamne pas. Une fois par semaine, relire la ligne « demande » : formulée à une personne réelle et datée, ou à reformuler plus petite.</p>
<h4>Critère de passage</h4>
<p>Le client passe à la séance 17 quand : au moins deux feuilles à cinq lignes écrites à froid ; le frein respiratoire posé à trois premiers maillons ; au moins une demande formulée à une personne réelle, datée. On ralentit si les lignes restent des généralités sur « les autres » : on refait la séance 16 — le fait sans adjectif fait le travail. La colère est un signal ; la chaîne se décode, le frein s'entraîne à froid. ${JUMELLE}</p>`,
  },
  {
    num: 17,
    titre: "L'Estime — la Valeur Propre",
    phase: "La Valeur",
    metaLine:
      "Séance 17 · phase La Valeur · Cible : l'estime de soi — fonder la valeur sur des faits datés · Protocole relié : Z — La Valeur Propre · Outil prescrit : le registre des faits, pas des jugements — trois faits par soir · Support : le registre daté, une page par semaine",
    boussole:
      "La valeur se constate sur des faits datés, elle ne se dispute pas.",
    corps: `<h4>Objectif de la séance</h4>
<p>Vous arrivez avec une voix interne qui juge tout : le travail rendu « pas assez », le compliment reçu « de politesse », l'erreur d'hier relue cent fois. Cette voix n'accepte que des jugements, jamais des faits. La séance change le tribunal : le registre des faits consignés, datés, sans adjectif — la valeur se constate, elle ne se dispute pas. Objectif : ressortir avec un registre commencé sous les yeux du praticien et la règle des trois faits par soir, tenue comme une dose.</p>
<h4>Le rôle du praticien</h4>
<p>Il prépare : chaises en angle, le registre daté, une règle pour la colonne. Son ton : il fait constater, il ne complimente pas. Quand le client dit « ce n'est rien », il demande le fait brut : qui, quoi, quand. Il ne contredit pas la voix critique frontalement — il la fait comparaître devant les faits écrits. Frontière dite à voix haute : estime effondrée avec dépression installée, dévalorisation obsessive ou comportements d'auto-agression exigent un thérapeute d'abord ; le registre accompagne un suivi, il ne le remplace pas. Pour le client qui ne « mérite » pas d'écrire ses faits : « On ne discute pas une date. On la consigne. »</p>
<h4>Déroulé de la séance accompagnée</h4>
<p><strong>Accueil et devoir rendu — 10 min.</strong> Le praticien rend le carnet relu et cite une ligne précise. Julien, 34 ans, développeur, avait noté « lundi, présentation tenue, vingt minutes » — puis l'avait qualifiée de « rien ». Le praticien reprend la ligne sans l'adjectif : le fait reste, le jugement n'était pas invité. On observe : ce que le client ajoute spontanément pour minimiser — « juste », « quand même », « c'était normal ».</p>
<p><strong>Lecture lente de la boussole — 15 min.</strong> « La valeur se constate sur des faits datés, elle ne se dispute pas. » Lecture trois fois, lente. Le client écrit ses réponses au matériel ci-dessous. On observe : la question du miroir arrête la plume — le jugement vient vite, le fait tarde ; on attend, sans remplir.</p>
<p><strong>L'outil de la séance et l'ancrage — 15 min.</strong> Le registre s'ouvre ensemble : une colonne de faits — datés, sans adjectif ; une colonne de la voix critique, citée mot pour mot entre guillemets. L'ancrage accompagne : respiration lente, une phrase nominale par expiration — Je consigne, je ne plaide pas — sept répétitions. On observe : la main qui hésite avant d'écrire un fait positif ; on l'écrit quand même.</p>
<p><strong>Partage et observation — 10 min.</strong> Le client relit trois faits de la semaine. « Lequel résiste le mieux à la voix critique ? » On observe la précision : un fait a une date et un verbe ; un jugement n'a ni l'un ni l'autre. Le praticien note au carnet de suivi les faits qui tiennent.</p>
<p><strong>Prescription, clôture — 10 min.</strong> Doses écrites sous ses yeux : trois faits par soir, datés, sans adjectif. « La valeur ne se gagne pas le soir — elle se constate. » Une minute de silence avant de se lever : le silence fait partie du registre.</p>
<h4>Matériel du praticien — écriture guidée</h4>
<p>Trois questions, une à une :</p>
<ol><li>Citer la phrase exacte de votre voix critique cette semaine — mot pour mot, entre guillemets, avec la date où elle est revenue le plus.</li><li>Lui opposer trois faits de la semaine, datés, sans adjectif : qui, quoi, quand ?</li><li>Quel fait, consigné ce soir, resterait vrai même si personne ne le remarque demain ?</li></ol>
<h4>Entre les deux séances</h4>
<p>Le registre prescrit : trois faits par soir, datés, sans adjectif — écrits avant la lumière éteinte, même les jours sans. La voix critique : citée entre guillemets dans la deuxième colonne, jamais discutée à voix haute. L'ancrage au coucher : sept respirations lentes, une phrase nominale par expiration. Au carnet, chaque dimanche : relire les vingt-et-un faits de la semaine et recopier celui qui résiste le mieux — le registre constate, il ne plaide pas ; un fait résistant se recopie, il ne s'argumente pas.</p>
<h4>Critère de passage</h4>
<p>Le client passe à la séance 18 quand : au moins quinze faits datés consignés dans la semaine ; la voix critique citée au moins trois fois entre guillemets ; un fait relu de mémoire, avec sa date. On ralentit si les faits deviennent des jugements déguisés — « j'ai été parfait » : on refait la séance 17, l'adjectif repart à la porte. La valeur se constate sur des faits datés ; elle ne se dispute pas. ${JUMELLE}</p>`,
  },
  {
    num: 18,
    titre: "Le Deuil — Traverser la Marée",
    phase: "La Marée",
    metaLine:
      "Séance 18 · phase La Marée · Cible : le deuil — garder le lien changé de forme · Protocole relié : AA — Traverser la Marée · Outil prescrit : le rituel de lien continu — lettre non envoyée, objet d'ancrage — plus la cadence respiratoire des vagues · Support : la lettre non envoyée, dans son enveloppe datée",
    boussole:
      "Le deuil n'est pas un oubli : le lien change de forme, il ne disparaît pas.",
    corps: `<h4>Objectif de la séance</h4>
<p>Vous arrivez avec des vagues : dix mois passés et pourtant un agenda qui éteint tout, un pull qui reste au cintre, une phrase saisie à mi-chemin du supermarché. On vous a peut-être dit d'« avancer », comme si le lien devait se fermer. La séance pose l'inverse : le lien change de forme, il ne disparaît pas. Objectif : ressortir avec un rituel de lien continu — lettre non envoyée, objet d'ancrage — et une cadence respiratoire pour traverser les vagues sans les nier.</p>
<h4>Le rôle du praticien</h4>
<p>Il prépare : deux chaises en angle, du papier et une enveloppe, l'objet apporté si le client l'a choisi. Son ton : il ne chronomètre pas le chagrin, il l'outille. Il ne dit ni « il faut passer à autre chose », ni « le temps arrange tout » : les vagues montent, culminent, redescendent — le rituel les traverse. Il laisse la lettre s'arrêter où elle s'arrête. Frontière dite à voix haute : si la personne ne peut plus être évoquée plus de quelques secondes des mois après, si l'alcool tient lieu de soirée, si le quotidien s'effondre — un thérapeute d'abord ; le rituel accompagne, il ne remplace pas. Pour le client qui s'excuse de ses larmes : « La vague n'est pas une faiblesse du dosage. Elle traverse, puis elle redescend. »</p>
<h4>Déroulé de la séance accompagnée</h4>
<p><strong>Accueil et devoir rendu — 10 min.</strong> Le praticien rend le carnet relu et relève une ligne datée. Hélène, 63 ans, retraitée, a noté « mardi 11 h, le pull du cintre, touché puis laissé ». La ligne se lit comme une marée : montée, contact, redescente. On observe : ce que la semaine a posé près du lien, sans forcer — on compte les lignes, on ne les commente pas.</p>
<p><strong>Lecture lente de la boussole — 15 min.</strong> « Le deuil n'est pas un oubli : le lien change de forme, il ne disparaît pas. » Lecture trois fois, à la cadence de la respiration. Le client écrit ses réponses au matériel ci-dessous. On observe : la question de la lettre ouvre souvent la gorge — on laisse la plume s'arrêter ; une phrase incomplète est aussi une réponse.</p>
<p><strong>L'outil de la séance et l'ancrage — 15 min.</strong> La lettre non envoyée s'ouvre : ce que le client dirait aujourd'hui, une page, sans ordre, sans adresse. Puis l'objet d'ancrage se choisit — une pierre du jardin, une écharpe, un ticket — et prend une place datée. L'ancrage accompagne : la cadence des vagues — inspire quatre, expire six — la vague monte, culmine, redescend. On observe : la respiration qui suit les phrases de la lettre, sans la forcer.</p>
<p><strong>Partage et observation — 10 min.</strong> Le client relit un passage choisi de la lettre, s'il le veut. « Qu'est-ce que ce lien, changé de forme, continue de faire dans vos jours ? » On observe les concrets : une recette, une phrase, un geste repris — le lien a des preuves datées.</p>
<p><strong>Prescription, clôture — 10 min.</strong> Doses écrites sous ses yeux : la lettre dans son enveloppe datée, l'objet à sa place, la cadence aux heures de vague. « Le lien se maintient par un geste, pas par un effort d'oubli. » Une minute de silence avant de se lever : le silence fait partie de la marée.</p>
<h4>Matériel du praticien — écriture guidée</h4>
<p>Trois questions, une à une :</p>
<ol><li>Quelle heure de la journée porte les vagues les plus régulières — et comment se présente-t-elle dans le corps ?</li><li>Que diriez-vous aujourd'hui à la personne disparue — trois phrases, sans ordre, sans adresse sur l'enveloppe ?</li><li>Quel objet du quotidien peut porter le lien, et à quelle place datée — table, poche, étagère du salon ?</li></ol>
<h4>Entre les deux séances</h4>
<p>Le rituel de lien continu prescrit : la lettre reprise une fois par semaine, même ligne, même date au verso de l'enveloppe ; l'objet d'ancrage à sa place, touché au passage du matin. La cadence des vagues : inspire quatre, expire six, jusqu'à la redescente — jamais sous la contrainte. Au carnet, chaque soir, une ligne : la vague de la journée, sa hauteur sur dix, son heure. Une vague à dix notée vaut une vague traversée : le carnet observe, il ne juge pas les hauteurs.</p>
<h4>Critère de passage</h4>
<p>Le client passe à la séance 19 quand : la lettre compte au moins deux reprises datées ; l'objet d'ancrage a sa place et a été touché la plupart des matins ; au moins trois vagues notées avec leur heure et leur hauteur. On ralentit si la lettre reste fermée en séance comme à la maison sans qu'on en parle : on refait la séance 18 — le lien se maintient par un geste, pas par un effort d'oubli. Le deuil n'est pas un oubli ; le lien change de forme, il ne disparaît pas. ${JUMELLE}</p>`,
  },
  {
    num: 19,
    titre: "La Peur — Descendre du Spectre",
    phase: "Le Spectre",
    metaLine:
      "Séance 19 · phase Le Spectre · Cible : la peur — transformer le spectre en données mesurables · Protocole relié : AB — Descendre du Spectre · Outil prescrit : l'échelle d'exposition en cinq marches plus la respiration étirée quatre-huit · Support : la feuille de l'échelle, cinq marches écrites et chiffrées",
    boussole:
      "La peur se descend par marches réelles, une à la fois, dans le corps.",
    corps: `<h4>Objectif de la séance</h4>
<p>Vous arrivez avec un spectre : flou, immense, partout — l'ascenseur « qui peut bloquer », l'appel « qui peut mal passer », la foule « qui peut se serrer ». Flou, il grandit ; mesuré, il se descend. La séance transforme le spectre en données — objet précis, probabilité, intensité — puis construit une échelle d'exposition de cinq marches dont la première se franchit dans la séance même, sous les yeux du praticien. Objectif : ressortir avec une échelle écrite, une marche franchie, un corps qui sait descendre.</p>
<h4>Le rôle du praticien</h4>
<p>Il prépare : chaises en angle, la feuille de l'échelle, l'horloge. Son ton : il fait mesurer, il ne pousse pas. Il demande des chiffres — intensité sur dix, durée, fréquence — sans minimiser ni dramatiser. La première marche se franchit en séance ou est reprogrammée à voix haute — jamais reportée en silence. Le « stop » du client vaut arrêt immédiat, sans justification à fournir ; jamais d'exposition forcée, jamais de saut de marches. Frontière dite à voix haute : malaise vagal, trouble cardiaque ou panique sévère exigent un avis médical avant toute exposition ; l'échelle accompagne un suivi, elle ne le remplace pas. Pour le client qui veut la cinquième marche tout de suite : « Le spectre descend marche par marche. La cinquième attendra son tour. »</p>
<h4>Déroulé de la séance accompagnée</h4>
<p><strong>Accueil et devoir rendu — 10 min.</strong> Le praticien rend le carnet relu et cite une ligne. Amina, 26 ans, étudiante en pharmacie, a noté « vendredi 9 h, escaliers prises jusqu'au 3e, quatre-vingt-dix secondes de plus ». La ligne se mesure : un lieu, une durée, un écart. On observe : ce que la semaine a déjà descendu sans le nommer — on le compte, on ne l'augmente pas.</p>
<p><strong>Lecture lente de la boussole — 15 min.</strong> « La peur se descend par marches réelles, une à la fois, dans le corps. » Lecture trois fois, lente. Le client écrit ses réponses au matériel ci-dessous. On observe : la question des chiffres arrête la plume — le spectre préfère le flou ; on attend le premier chiffre, même approximatif, il compte double.</p>
<p><strong>L'outil de la séance et l'ancrage — 15 min.</strong> L'échelle se construit : cinq marches écrites, de la plus basse — franchissable cette semaine — à la plus haute, chacune avec son intensité estimée. Puis la respiration étirée : inspire quatre, expire huit, mains sur les cuisses. Première marche franchie en séance si le « stop » ne tombe pas — réel, daté, mesuré : intensité avant, intensité après. On observe : l'expiration qui s'allonge à la troisième répétition ; les mains qui quittent les cuisses.</p>
<p><strong>Partage et observation — 10 min.</strong> « Qu'est-ce qui est descendu — la peur, ou son flou ? » Le client relit la marche franchie avec ses deux chiffres. On observe la précision : une marche sans chiffre n'est pas une marche ; une intensité identique avant et après se note aussi — c'est une donnée, pas un échec.</p>
<p><strong>Prescription, clôture — 10 min.</strong> Doses écrites sous ses yeux : la marche 1 répétée cette semaine, la marche 2 programmée à date. « On ne saute pas les marches — on les compte. » Une minute de silence avant de se lever : le silence fait partie de la descente.</p>
<h4>Matériel du praticien — écriture guidée</h4>
<p>Trois questions, une à une :</p>
<ol><li>Nommer le spectre en une phrase mesurable : quel objet précis, quelle situation, à quelle heure ?</li><li>Écrire cinq marches, de la plus basse à la plus haute : quelle est celle que vous pouvez franchir cette semaine, avec son intensité estimée sur dix ?</li><li>Sur la marche la plus haute, quels chiffres pouvez-vous déjà estimer — intensité sur dix, durée, fréquence de la situation ?</li></ol>
<h4>Entre les deux séances</h4>
<p>L'échelle prescrite : la marche 1 franchie au moins trois fois cette semaine, chacune datée avec son intensité avant et après ; la marche 2 programmée à date fixe, jamais en improvisation. La respiration étirée : inspire quatre, expire huit — trois cycles avant chaque marche, jamais pendant. Au carnet, chaque soir : les marches franchies, leurs chiffres, le « stop » éventuel — un « stop » noté compte autant qu'une marche franchie ; il garde l'échelle honnête et le corps aux commandes.</p>
<h4>Critère de passage</h4>
<p>Le client passe à la séance 20 quand : la marche 1 franchie trois fois avec ses chiffres ; la marche 2 datée ; trois cycles de respiration étirée posés avant au moins deux marches. On ralentit si l'intensité ne bouge d'aucun point ou si le « stop » revient à chaque essai : on refait la séance 19 — on ne saute pas les marches, on les rend plus petites. La peur se descend par marches réelles, une à la fois, dans le corps. ${JUMELLE}</p>`,
  },
  {
    num: 20,
    titre: "La Solitude — le Cercle et le Centre",
    phase: "Le Cercle",
    metaLine:
      "Séance 20 · phase Le Cercle · Cible : la solitude — un geste daté vers un nom réel · Protocole relié : AC — Le Cercle et le Centre · Outil prescrit : la carte du cercle réel — trois noms, un geste par nom — plus l'ancrage quotidien du centre · Support : la carte du cercle, trois noms écrits et datés",
    boussole:
      "La solitude se dénoue par un geste daté vers un nom réel.",
    corps: `<h4>Objectif de la séance</h4>
<p>Vous arrivez avec des semaines sans prénom prononcé : un logement silencieux, des conversations réduites aux caissières, un téléphone qui ne sonne que pour les rappels automatiques. La solitude ne se dissout pas en « rencontrant des gens » — elle se dénoue par un geste daté vers un nom réel. La séance construit deux choses : un centre habitable — le lieu sûr intérieur — et un cercle réel de trois noms. Objectif : ressortir avec la carte du cercle remplie et un premier geste daté sous soixante-douze heures.</p>
<h4>Le rôle du praticien</h4>
<p>Il prépare : deux chaises en angle, la carte du cercle, du papier. Son ton : il fait préciser, il ne fait pas la morale. Il ne dit pas « il faut sortir plus » : il demande des noms — qui existait déjà, qui répond encore, qui a déjà été utile. Il ne promet pas d'amitié : un geste daté se mesure ; une amitié ne se promet pas. Frontière dite à voix haute : isolement total depuis des mois, anhédonie généralisée ou repli avec altération marquée du fonctionnement exigent un thérapeute d'abord — la solitude peut être un symptôme, pas un défaut de volonté. Pour le client qui n'a « personne » : « Trois noms suffisent pour commencer. Le centre se construit en même temps que le cercle. »</p>
<h4>Déroulé de la séance accompagnée</h4>
<p><strong>Accueil et devoir rendu — 10 min.</strong> Le praticien rend le carnet relu et cite une ligne. Paul, 45 ans, expatrié depuis un an, avait noté « mercredi, quatre mots échangés avec le voisin de palier — noté quand même ». La ligne compte : quatre mots sont un début daté. On observe : les contacts de la semaine déjà présents, même minuscules — on les compte, on ne les ridiculise pas.</p>
<p><strong>Lecture lente de la boussole — 15 min.</strong> « La solitude se dénoue par un geste daté vers un nom réel. » Lecture trois fois, lente. Le client écrit ses réponses au matériel ci-dessous. On observe : la question des noms arrête la plume plus que les autres — on attend sans remplir ; un prénom qui tarde à sortir est un prénom gagné.</p>
<p><strong>L'outil de la séance et l'ancrage — 15 min.</strong> Le centre d'abord : le lieu sûr intérieur se visualise — un endroit réel ou inventé, trois détails, une température ; l'ancrage suit : respiration lente, une phrase nominale par expiration — Je suis ici, le cercle attend — sept répétitions. Puis la carte du cercle : trois noms réels, un geste par nom — appel, message, marche — chacun daté de la semaine qui vient. On observe : les noms qui sortent avant les gestes ; on écrit les gestes quand même.</p>
<p><strong>Partage et observation — 10 min.</strong> « Quel nom de la carte a le plus de chances d'être appelé jeudi — et qu'est-ce qui le retient ? » Le client lit son premier geste daté. On observe la précision : un jour, une heure, un moyen — pas une intention.</p>
<p><strong>Prescription, clôture — 10 min.</strong> Doses écrites sous ses yeux : le premier geste daté sous soixante-douze heures, l'ancrage du centre chaque matin. « Un geste daté vaut mille bonnes intentions. » Une minute de silence avant de se lever : le silence fait partie du centre.</p>
<h4>Matériel du praticien — écriture guidée</h4>
<p>Trois questions, une à une :</p>
<ol><li>Quels trois noms réels existent déjà dans votre vie — des personnes qui ont répondu cette année, même une seule fois ?</li><li>Pour chaque nom : quel geste précis — appel, message, café, marche — et à quelle date de la semaine qui vient ?</li><li>Dans le lieu sûr intérieur, quels trois détails rendent le centre habitable — une couleur, un son, une température ?</li></ol>
<h4>Entre les deux séances</h4>
<p>La carte du cercle prescrite : le premier geste exécuté sous soixante-douze heures, daté au carnet, quel qu'en soit le résultat — un « non » reçu se note aussi ; il reste un geste daté. L'ancrage du centre : chaque matin, trois respirations lentes et les trois détails du lieu sûr. Au carnet, chaque soir : les prénoms prononcés dans la journée, même un seul — zéro se note sans commentaire. Le dimanche, relire la carte : un geste reporté se redate, il ne s'annule pas.</p>
<h4>Critère de passage</h4>
<p>Le client passe à la séance 21 quand : au moins deux gestes datés exécutés vers deux noms réels ; le centre visualisé avec ses trois détails au moins cinq matins ; les prénoms notés chaque soir, même zéro. On ralentit si la carte reste à trois noms sans geste : on refait la séance 20 — la solitude se dénoue par un geste daté, pas par un plan. Un nom réel, un geste daté : le cercle commence là. ${JUMELLE}</p>`,
  },
  {
    num: 21,
    titre: "L'Addiction — Retrouver sa Source Interne",
    phase: "La Vague",
    metaLine:
      "Séance 21 · phase La Vague · Cible : l'addiction — traverser la vague de l'envie · Protocole relié : AE — Retrouver sa Source Interne · Outil prescrit : la cartographie du fil — déclencheur, envie, geste alternatif — plus le chiffre d'envie sur dix · Support : la cartographie du fil, une ligne par jour d'envie",
    boussole:
      "L'envie est une vague : elle monte, culmine, redescend — on apprend à la traverser.",
    corps: `<h4>Objectif de la séance</h4>
<p>Vous arrivez avec des soirs qui tournent en boucle : le déclencheur connu, la sensation connue, la relance connue — et le matin d'après, la facture. L'addiction n'est pas d'abord une question de volonté : c'est une source déplacée. Le soulagement immédiat a coûté cher ; la source interne — valeurs, liens, capacités déjà prouvées — attend d'être remise en service. Objectif : ressortir avec la cartographie du fil écrite — déclencheur, envie, geste alternatif — et la règle du chiffre d'envie sur dix, qui rend la vague traversable.</p>
<h4>Le rôle du praticien</h4>
<p>Il prépare : chaises en angle, la cartographie du fil, de l'eau. Son ton : il fait cartographier, il ne sermone pas. Il ne compte pas les reprises comme des fautes : chaque vague notée est une donnée. Il distingue à voix haute la fausse source — soulagement immédiat, coût différé — de la source interne — ce que le client sait déjà faire, avec qui, pour quoi. Frontière dite à voix haute : le sevrage non supervisé peut être dangereux, mortel pour l'alcool et les benzodiazépines — un accompagnement médical est toujours requis ; cette séance accompagne un suivi, elle ne le remplace jamais. Pour le client qui dit « je sais m'arrêter quand je veux » : « Alors vous saurez noter le chiffre. C'est plus utile qu'une capacité déclarée. »</p>
<h4>Déroulé de la séance accompagnée</h4>
<p><strong>Accueil et devoir rendu — 10 min.</strong> Le praticien rend le carnet relu et cite une ligne. Nadia, 31 ans, gestionnaire de flotte, avait noté « mercredi 22 h 40, envie 8 sur 10, marche autour du pâté de maisons, redescente à 5 ». La ligne est une cartographie complète : heure, chiffre, geste, redescente. On observe : la durée de la vague — jamais « toute la nuit » ; elle culmine, elle redescend.</p>
<p><strong>Lecture lente de la boussole — 15 min.</strong> « L'envie est une vague : elle monte, culmine, redescend — on apprend à la traverser. » Lecture trois fois, lente. Le client écrit ses réponses au matériel ci-dessous. On observe : la question du rendez-vous arrête la plume — l'envie garde ses heures ; les écrire les rend visibles.</p>
<p><strong>L'outil de la séance et l'ancrage — 15 min.</strong> La cartographie du fil se trace ensemble : le déclencheur — heure, lieu, état ; l'envie — son chiffre sur dix et sa durée ; le geste alternatif — un seul, réalisable, tiré de la source interne. L'ancrage accompagne : respiration lente, une phrase nominale par expiration — La vague monte, elle redescend — sept répétitions. On observe : le geste alternatif proposé d'abord trop grand ; on le coupe jusqu'à ce qu'il tienne dans un quart d'heure.</p>
<p><strong>Partage et observation — 10 min.</strong> « À quel chiffre sur dix la vague devient-elle traversable sans geste — et au-delà, quel geste tient ? » Le client relit sa ligne. On observe la précision : une vague sans chiffre n'est pas une donnée ; une redescente horodatée vaut un plan.</p>
<p><strong>Prescription, clôture — 10 min.</strong> Doses écrites sous ses yeux : une ligne de cartographie par jour d'envie, le chiffre avant et après le geste. « La vague ne se discute pas — elle se mesure et se traverse. » Une minute de silence avant de se lever : le silence fait partie de la mesure.</p>
<h4>Matériel du praticien — écriture guidée</h4>
<p>Trois questions, une à une :</p>
<ol><li>Quand l'envie a-t-elle son rendez-vous — heures, lieux, états du corps et de la journée ?</li><li>Retracer la dernière vague : déclencheur, chiffre au sommet sur dix, durée de la redescente — dans l'ordre.</li><li>Quel geste alternatif, tiré de ce que vous savez déjà faire ou aimiez faire, peut tenir dans quinze minutes à l'heure du rendez-vous ?</li></ol>
<h4>Entre les deux séances</h4>
<p>La cartographie prescrite : une ligne par jour d'envie — heure, chiffre sur dix, geste alternatif tenté, chiffre après. Le geste alternatif : un seul par vague, du quart d'heure ; s'il échoue, il se note comme échec de dosage, pas comme faute. L'ancrage dès le chiffre 4 : sept respirations lentes, une phrase nominale par expiration — La vague monte, elle redescend. Au carnet, chaque soir : la source interne servie aujourd'hui — un lien, une capacité, une valeur posée en acte, même petit. Les jours sans vague se notent aussi : ils comptent double.</p>
<h4>Critère de passage</h4>
<p>Le client passe à la séance 22 quand : au moins cinq lignes de cartographie datées ; le chiffre noté avant et après le geste au moins trois fois ; un geste alternatif de la source interne tenu quatre jours sur sept. On ralentit si les lignes restent vides ou si le même geste échoue toujours : on refait la séance 21 — la vague se mesure avant de se traverser. L'envie monte, culmine, redescend ; le fil se retrace ligne par ligne. ${JUMELLE}</p>`,
  },
  {
    num: 22,
    titre: "Le Burnout — Raviver le Feu Juste",
    phase: "Le Feu",
    metaLine:
      "Séance 22 · phase Le Feu · Cible : le burnout — raviver le feu juste, décision par décision · Protocole relié : AF — Raviver le Feu Juste · Outil prescrit : la grille des quatre zones de charge plus les deux colonnes retirer et entretenir · Support : la grille des quatre zones, remplie puis relue chaque soir",
    boussole:
      "Le feu ne s'éteint pas d'un coup : il se nourrit ou s'épuise, décision par décision.",
    corps: `<h4>Objectif de la séance</h4>
<p>Vous arrivez avec un feu bas : réveils déjà fatigués, café qui ne soulève plus rien, cynisme qui remplace l'envie, « je tiens » répété comme un mot de passe. Le burnout ne tombe pas d'un coup — il s'épuise, décision par décision mal dosée. La séance fait ce que les mois ont laissé à personne : cartographier la charge sur quatre zones et décider, en séance, d'une seule limite ferme et datée. Objectif : ressortir avec la grille remplie, deux colonnes écrites — retirer, entretenir — et une limite posée à une personne réelle.</p>
<h4>Le rôle du praticien</h4>
<p>Il prépare : chaises en angle, la grille des quatre zones, un agenda ouvert pour dater la limite. Son ton : il légitime le repos comme acte de reconstruction, pas comme échec ; il refuse le « quand la charge baissera » — la limite se pose maintenant, sur une charge réelle. Une limite sans date est un vœu. Frontière dite à voix haute : douleurs thoraciques, perte de poids, troubles du sommeil majeurs ou idées noires exigent un médecin d'abord — le burnout avéré est un diagnostic médical et l'arrêt se décrète avec lui, pas contre lui. Pour le client qui se croit indispensable : « Le feu juste chauffe sans consumer. Une limite datée protège ce que vous conduisez. »</p>
<h4>Déroulé de la séance accompagnée</h4>
<p><strong>Accueil et devoir rendu — 10 min.</strong> Le praticien rend le carnet relu et cite une ligne. Thomas, 44 ans, chef de projet hospitalier, avait noté « trois gardes, deux relais annulés, le café décide encore ». La ligne dit qui commande cette semaine : les décisions par défaut. On observe : les décisions prises par épuisement, par habitude, par peur de déplaire — on les compte, on ne les pèse pas.</p>
<p><strong>Lecture lente de la boussole — 15 min.</strong> « Le feu ne s'éteint pas d'un coup : il se nourrit ou s'épuise, décision par décision. » Lecture trois fois, lente. Le client écrit ses réponses au matériel ci-dessous. On observe : la question des quatre zones se remplit vite, celle du retrait tarde — on attend, la plume revient.</p>
<p><strong>L'outil de la séance et l'ancrage — 15 min.</strong> La grille se remplit : quatre zones — corps, sommeil, charge de travail, liens — chacune notée sur dix avec un exemple daté. Puis les deux colonnes : retirer cette semaine — une charge précise ; entretenir — ce qui nourrit encore. La limite ferme se formule en séance, datée : « pas de mail après 20 h, à partir de lundi ». L'ancrage accompagne : respiration lente, une phrase nominale par expiration — Une décision, un feu gardé — sept répétitions.</p>
<p><strong>Partage et observation — 10 min.</strong> « Quelle zone a demandé la limite — et qui doit l'entendre en premier ? » Le client lit sa limite datée à voix haute. On observe la formulation : une limite dit ce qui cesse et à partir de quand, pas ce qui « faudrait ».</p>
<p><strong>Prescription, clôture — 10 min.</strong> Doses écrites sous ses yeux : la limite datée dans l'agenda, la grille relue chaque soir, les deux colonnes ouvertes. « Le repos n'est pas une récompense — c'est l'entretien du feu. » Une minute de silence avant de se lever : le silence fait partie du feu.</p>
<h4>Matériel du praticien — écriture guidée</h4>
<p>Trois questions, une à une :</p>
<ol><li>Noter les quatre zones sur dix — corps, sommeil, charge, liens — avec un exemple daté pour la plus basse.</li><li>Quelle charge précise peut être retirée cette semaine — une tâche, une horaire, une disponibilité — et à qui l'annoncer ?</li><li>Qu'est-ce qui nourrit encore votre feu — trois choses réelles, pratiquées ou abandonnées depuis trop longtemps ?</li></ol>
<h4>Entre les deux séances</h4>
<p>La limite prescrite : une seule, ferme, datée, annoncée à la personne concernée sous quarante-huit heures — « pas de mail après 20 h, à partir de lundi » vaut mieux qu'une charte. La grille relue chaque soir : les quatre zones notées sur dix, une ligne par zone, sans commentaire. Les deux colonnes : une entrée retirer par semaine au moins, une entrée entretenir par jour. L'ancrage au coucher : sept respirations lentes, une phrase nominale par expiration. Le dimanche, relire la colonne entretenir : ce qui a eu lieu se coche, ce qui manque se redate.</p>
<h4>Critère de passage</h4>
<p>Le client passe à la séance 23 quand : la limite datée annoncée à une personne réelle ; la grille relue au moins cinq soirs ; au moins trois actions de la colonne entretenir réalisées et cochées. On ralentit si la limite reste interne sans jamais être dite : on refait la séance 22 — une limite non annoncée n'est pas une limite. Le feu se nourrit ou s'épuise, décision par décision ; la première décision se date. ${JUMELLE}</p>`,
  },
  {
    num: 23,
    titre: "La Culpabilité — Réparer et se Libérer",
    phase: "La Réparation",
    metaLine:
      "Séance 23 · phase La Réparation · Cible : la culpabilité — convertir la rumination en acte · Protocole relié : AG — Réparer et se Libérer · Outil prescrit : la feuille à deux colonnes — responsabilité utile, rumination — plus l'acte de réparation daté · Support : la feuille à deux colonnes et l'acte daté dans le carnet",
    boussole:
      "La responsabilité mène à un acte ; la rumination ne mène nulle part.",
    corps: `<h4>Objectif de la séance</h4>
<p>Vous arrivez avec une scène qui rejoue : la lettre envoyée trop vite, la parole qui a dépassé la pensée, le rendez-vous manqué — et les trois heures du matin qui la repassent. La culpabilité utile mène à un acte ; la rumination refacture la même scène, nuit après nuit, sans rien solder. La séance sépare les deux par écrit : d'un côté la responsabilité utile — qui agit et solde ; de l'autre la rumination — qui refacture. Objectif : ressortir avec un acte de réparation daté et la règle de la feuille à deux colonnes.</p>
<h4>Le rôle du praticien</h4>
<p>Il prépare : chaises en angle, la feuille à deux colonnes, le carnet. Son ton : il fait solder, il ne fait pas pénitence. Il ne dit ni « ce n'est rien », ni « il faut vous punir » : il demande le regret exact — qui, quoi, quand, à qui réparer. Il borne la séance : un acte daté, pas dix promesses. Frontière dite à voix haute : si la culpabilité porte sur une victimisation subie — abus, violence — aucune réparation ne s'engage ici ; la responsabilité est entièrement celle de l'auteur, et un thérapeute d'abord. Pour le client qui rumine depuis des mois : « Trois nuits de rumination ne réparent rien qu'une lettre de deux lignes ne solde pas. »</p>
<h4>Déroulé de la séance accompagnée</h4>
<p><strong>Accueil et devoir rendu — 10 min.</strong> Le praticien rend le carnet relu et cite une ligne. Claire, 36 ans, comptable, avait noté « dimanche 2 h 10, encore la lettre, version quatorze ». La version quatorze se remarque : treize réécritures qui n'ont rien réparé. On observe : ce que la rumination a produit cette semaine — des heures, aucun geste ; on compte les heures, on ne juge pas les nuits.</p>
<p><strong>Lecture lente de la boussole — 15 min.</strong> « La responsabilité mène à un acte ; la rumination ne mène nulle part. » Lecture trois fois, lente. Le client écrit ses réponses au matériel ci-dessous. On observe : la question du regret exact arrête la plume — la rumination préfère le brouillard ; on attend le fait daté, il vient toujours.</p>
<p><strong>L'outil de la séance et l'ancrage — 15 min.</strong> La feuille à deux colonnes se remplit : à gauche, la responsabilité utile — le regret exact, l'arrêt, la réparation possible ; à droite, la rumination — les replays nocturnes, les verdicts sur soi. Puis l'acte de réparation se choisit : un seul, daté, à une personne réelle — appel, courriel, geste rendu. L'ancrage accompagne : respiration lente, une phrase nominale par expiration — J'agis une fois, je solde — sept répétitions. On observe : la colonne de droite qui reprend du volume ; on la note, on ne la nourrit pas.</p>
<p><strong>Partage et observation — 10 min.</strong> « Quelle différence, dans le corps, entre la colonne qui agit et celle qui rejoue ? » Le client lit son acte daté. On observe la précision : un acte a un destinataire, un jour, un moyen ; une rumination n'a ni l'un ni l'autre.</p>
<p><strong>Prescription, clôture — 10 min.</strong> Doses écrites sous ses yeux : l'acte exécuté sous soixante-douze heures, la feuille reprise après chaque replay. « La réparation est un acte daté, pas une sentence. » Une minute de silence avant de se lever : le silence fait partie de la clôture.</p>
<h4>Matériel du praticien — écriture guidée</h4>
<p>Trois questions, une à une :</p>
<ol><li>Écrire le regret exact en une ligne datée : qui, quoi, quand, à qui la réparation est due ?</li><li>Dans la colonne rumination : quels replays reviennent la nuit, et depuis combien de nuits ?</li><li>Quel acte de réparation, un seul, peut être daté sous soixante-douze heures — appel, courriel, geste rendu, parole tenue ?</li></ol>
<h4>Entre les deux séances</h4>
<p>L'acte prescrit : exécuté sous soixante-douze heures, daté au carnet, quel qu'en soit l'accueil — un silence reçu se note aussi. La feuille à deux colonnes : reprise après chaque replay nocturne — le regret exact à gauche, le replay à droite, jamais mêlés. L'ancrage à l'heure des replays : sept respirations lentes, une phrase nominale par expiration. Au carnet, chaque soir : le nombre de replays, et la ligne de l'acte s'il a eu lieu. Après trois nuits sans baisse, l'acte se reformule — plus petit, plus daté, plus près de la personne due.</p>
<h4>Critère de passage</h4>
<p>Le client passe à la séance 24 quand : l'acte de réparation réalisé, daté, avec un destinataire réel ; la feuille reprise après au moins trois replays ; le nombre de replays notés en baisse d'une nuit à l'autre, même d'un seul. On ralentit si l'acte reste « en préparation » au bout d'une semaine : on refait la séance 23 — la réparation se date, elle ne se prépare pas indéfiniment. La responsabilité mène à un acte ; la rumination ne mène nulle part. ${JUMELLE}</p>`,
  },
  {
    num: 24,
    titre: "La Honte — la Dignité",
    phase: "La Dignité",
    metaLine:
      "Séance 24 · phase La Dignité · Cible : la honte — distinguer l'acte de la personne · Protocole relié : AG — Réparer et se Libérer, volet honte · Outil prescrit : la distinction écrite « j'ai fait » contre « je suis » plus le geste de dignité quotidien · Support : la feuille des deux phrases, une page par semaine",
    boussole:
      "La honte dit je suis mauvais ; la vérité dit un acte a eu lieu, et l'acte se répare.",
    corps: `<h4>Objectif de la séance</h4>
<p>Vous arrivez avec une phrase qui colle à la peau : « je suis ça ». La honte ne dit pas « j'ai fait une erreur » — elle dit « je suis l'erreur ». Cette bascule d'un mot change tout : l'acte peut se réparer ; la personne condamnée ne peut plus rien. La séance écrit la distinction en toutes lettres — « j'ai fait » contre « je suis » — et installe un geste de dignité quotidien, pour les journées où la phrase collante essaie de reprendre. Objectif : ressortir avec la feuille des deux phrases remplie et un acte réparable daté.</p>
<h4>Le rôle du praticien</h4>
<p>Il prépare : chaises en angle, la feuille des deux phrases, le carnet. Son ton : il sépare, il ne console pas à vide. Il reprend chaque « je suis » entendu et le repasse à l'atelier : « je suis mauvais » devient « j'ai fait X », et le X se répare. Il ne contredit pas avec des compliments — la honte dévorera tout compliment ; il oppose des actes datés. Frontière dite à voix haute : honte chronique avec dévalorisation obsessive ou comportements d'auto-agression exigent un thérapeute d'abord ; cette séance accompagne un suivi, elle ne le remplace pas. Pour le client qui se défend en riant : « La honte aime la blague qui coupe. Ici, on écrit — l'encre ne rit pas. »</p>
<h4>Déroulé de la séance accompagnée</h4>
<p><strong>Accueil et devoir rendu — 10 min.</strong> Le praticien rend le carnet relu et cite une ligne. Yasmine, 28 ans, aide-soignante, avait noté « jeudi, erreur de dosage signalée, corrigée, et pourtant : je suis ça ». La ligne contient tout : l'acte signalé, corrigé — et la phrase collante. On observe : combien de fois « je suis » a remplacé « j'ai fait » dans la semaine ; on compte les bascules, on ne les moque pas.</p>
<p><strong>Lecture lente de la boussole — 15 min.</strong> « La honte dit je suis mauvais ; la vérité dit un acte a eu lieu, et l'acte se répare. » Lecture trois fois, lente. Le client écrit ses réponses au matériel ci-dessous. On observe : la question des deux phrases arrête la plume — écrire « j'ai fait » après des mois de « je suis » demande du temps ; on laisse la main prendre le sien.</p>
<p><strong>L'outil de la séance et l'ancrage — 15 min.</strong> La feuille des deux phrases se remplit : à gauche, les « j'ai fait » — actes datés, bornés, réparables ; à droite, les « je suis » — repris un à un et réécrits en actes. Le geste de dignité se choisit : un acte quotidien qui traite la personne comme une personne — table dressée, marche au soleil, vêtement porté avec soin — daté chaque jour. L'ancrage accompagne : respiration lente, une phrase nominale par expiration — Un acte a eu lieu, l'acte se répare — sept répétitions.</p>
<p><strong>Partage et observation — 10 min.</strong> « Quelle phrase de la colonne de droite a été la plus dure à réécrire — et qu'est-ce que la réécriture a changé ? » Le client lit une ligne réécrite. On observe la grammaire : un sujet qui fait reste un sujet qui peut réparer — c'est toute la différence.</p>
<p><strong>Prescription, clôture — 10 min.</strong> Doses écrites sous ses yeux : la réécriture de chaque « je suis », le geste de dignité daté chaque jour. « La dignité ne se prouve pas — elle se pratique, jour par jour. » Une minute de silence avant de se lever : le silence fait partie de la dignité.</p>
<h4>Matériel du praticien — écriture guidée</h4>
<p>Trois questions, une à une :</p>
<ol><li>Citer la phrase collante exacte de la semaine — mot pour mot, avec la date de sa première apparition.</li><li>Réécrire chaque « je suis » en « j'ai fait » : quel acte daté se cache derrière — et que peut-il devenir une fois réparé ?</li><li>Quel geste de dignité quotidienne peut se tenir chaque matin — un acte qui traite la personne comme une personne, pas comme un verdict ?</li></ol>
<h4>Entre les deux séances</h4>
<p>La feuille prescrite : chaque « je suis » entendu dans la semaine se note à droite et se réécrit à gauche en acte daté — l'acte réparable reprend le chemin de la séance 23 et de sa feuille à deux colonnes. Le geste de dignité : un acte par jour, daté, choisi une fois pour toutes au matin — la constance vaut mieux que la variété. L'ancrage à l'heure où la phrase colle : sept respirations lentes, une phrase nominale par expiration. Au carnet, chaque soir : le geste de dignité fait ou non, et le nombre de « je suis » convertis — les deux lignes se notent, sans commentaire.</p>
<h4>Critère de passage</h4>
<p>Le cycle des plaies se clôt quand : au moins cinq « je suis » réécrits en actes datés ; le geste de dignité tenu au moins cinq jours sur sept ; la phrase collante citée de mémoire puis réécrite à voix haute. On ralentit si la réécriture tourne au procès de soi en règle de plus : on refait la séance 24 — l'acte se répare, la personne ne se condamne pas. La honte dit je suis mauvais ; la vérité dit un acte a eu lieu, et l'acte se répare. ${JUMELLE}</p>`,
  },
];

(async () => {
  let created = 0, updated = 0;
  for (const s of seances) {
    const html = `<div class="meta">${s.metaLine}</div>\n<div class="verse">« ${s.boussole} »<br><em>— Boussole de séance</em></div>\n${s.corps}`;
    // paire pré-liée si la musulmane du même num existe déjà (l'agent parallèle peut finir plus tard)
    const mu = await db.seance.findFirst({ where: { num: s.num, voie: "musulman" } });
    const search = norm(`${s.metaLine} ${s.titre} ${html}`);
    const existing = await db.seance.findFirst({ where: { num: s.num, voie: "universel" } });
    const data = { num: s.num, titre: s.titre, meta: `Séance ${s.num} · phase ${s.phase}`, arabe: "", html, voie: "universel", search };
    if (existing) {
      await db.seance.update({ where: { id: existing.id }, data: { ...data, paire: mu ? mu.id : existing.paire } });
      updated++;
    } else {
      await db.seance.create({ data: { ...data, paire: mu ? mu.id : null } });
      created++;
    }
    console.log(`num ${s.num} — ${s.titre} — html ${html.length} car. — paire: ${mu ? mu.id : "null"} — ${existing ? "update" : "create"}`);
  }
  console.log(`\nFait. créées: ${created}, mises à jour: ${updated}`);
  await db.$disconnect();
})().catch((e) => { console.error(e); process.exit(1); });
