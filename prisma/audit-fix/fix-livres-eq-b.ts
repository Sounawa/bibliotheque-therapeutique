// Task 6-c — Enrichissement des 13 livres universels ids 114-126 (lot B, moitié haute par id)
// Objectif : chaque livre < 29 500 car passe entre 29 500 et 33 000 car.
// Usage : bun prisma/audit-fix/fix-livres-eq-b.ts --dry   (projection des tailles, sans écriture)
//         bun prisma/audit-fix/fix-livres-eq-b.ts --run   (écriture en base, un livre à la fois, retry sur "database is locked")
const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();

// Format `search` vérifié identique sur les 13 livres du lot (match exact) :
// search = norm(titre + " " + resume + " " + chapitres.map(c => c.titre + " " + c.html).join(" "))
const norm = (s) => s.replace(/<[^>]+>/g, " ").replace(/&#x27;|&#39;|&quot;|&amp;/g, " ").toLowerCase().replace(/['’]/g, " ").replace(/[^a-zà-öø-ÿ0-9]+/g, " ").replace(/\s+/g, " ").trim();

const DRY = !process.argv.includes('--run');
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

// Insère un paragraphe AVANT le paragraphe de clôture (<p>...<strong>...</strong></p>) d'un chapitre existant.
function insertBeforeClosing(html, para) {
  const p = para.replace(/\s+/g, ' ').trim();
  const idx = html.lastIndexOf('<p>');
  if (idx > 0) {
    const rest = html.slice(idx);
    if (rest.includes('</strong>') && html.trimEnd().endsWith('</strong></p>')) {
      let head = html.slice(0, idx);
      if (!head.endsWith('\n')) head += '\n';
      return head + p + '\n' + html.slice(idx);
    }
  }
  return html.trimEnd() + '\n' + p + '\n';
}

// ───────────────────────── Contenu rédigé (11 livres à enrichir) ─────────────────────────
const CHANGES = {
  114: {
    chapitre: {
      titre: "Passage à la pratique — le protocole de sept jours",
      html: `<h2>Passage à la pratique — le protocole de sept jours</h2>
<p>Lire des rituels ne change pas une journée ; les répéter dans une vraie semaine, avec ses réunions déplacées et ses soirs qui débordent, oui. Ce protocole fait passer du livre au quotidien par une seule discipline : l'ajout unique — un rituel nouveau par jour, jamais deux. La règle semble lente ; c'est elle qui distingue une installation durable d'un enthousiasme qui s'éteint au premier contretemps. Aurélie, la chargée de clientèle du premier chapitre, l'a suivie un mardi de janvier : six mois plus tard, son rituel tenait encore — approximatif les jours de rush, mais vivant.</p>
<h3>Le déroulé, jour par jour</h3>
<ul>
<li><strong>Jour 1 — l'inventaire des poteaux.</strong> Une page, sans rien changer : écrire les gestes qui arrivent déjà chaque jour sans décision — le café, la fermeture de l'ordinateur, le coucher des enfants — et cocher les trois plus stables. C'est là, et nulle part ailleurs, que les rituels se grefferont.</li>
<li><strong>Jour 2 — l'ouverture seule.</strong> Vingt minutes greffées sur le premier poteau, avant tout écran. Contenu minimal : cinq respirations lentes, la liste des trois affaires du jour, une phrase d'intention. Noter seulement les minutes de début et de fin.</li>
<li><strong>Jour 3 — la fermeture écrite.</strong> Au seuil du soir, trois lignes : ce qui est fait, ce qui reste, la première affaire de demain. Les lignes se déposent et ne se relisent pas le soir même — c'est un dépôt, pas une reprise de service.</li>
<li><strong>Jour 4 — la première ancre.</strong> Un seul rendez-vous de la journée reçoit les trois minutes d'avant : respiration longue, rappel du rôle, phrase d'intention. Les autres rendez-vous attendent le jour 10 — jamais la même semaine.</li>
<li><strong>Jour 5 — la transition du seuil.</strong> Le retour au domicile reçoit son geste : l'objet du travail posé au même endroit, une phrase d'entrée dite à voix basse, la première action choisie — qui n'est jamais la messagerie.</li>
<li><strong>Jour 6 — refaire un jour raté.</strong> Reprendre le jour où tout a sauté, sans rattraper : le rituel manqué ne se double pas, il se refait le lendemain à l'heure normale. La souplesse n'est pas un vice du système — c'est le système.</li>
<li><strong>Jour 7 — le bilan d'une page.</strong> Compter les exécutions : quatre sur sept est un socle viable. Ajuster l'heure ou la durée des deux rituels les plus fragiles, écrire le réglage final, puis le tenir trois semaines avant tout nouvel ajout.</li>
</ul>
<h3>Les pièges de la semaine d'installation</h3>
<p>Le premier piège est l'installation totale : six rituels nouveaux le jour 1 tiennent trois jours, s'effondrent ensemble, et l'effondrement colporte l'idée fausse que « ça ne marche pas ». Le second est le suivi nerveux — applications, comptages, notifications : une croix au carnet suffit, relue le jour 7 seulement. Le troisième est le perfectionnisme horaire : un rituel fait à 8 h 12 au lieu de 8 h 00 a eu lieu ; c'est la présence qui installe le geste, pas la ponctualité.</p>
<blockquote>On ne bâtit pas une journée en voulant mieux : on la bâtit en reprenant le même geste au même poteau, jusqu'à ce que le poteau rappelle le geste tout seul.</blockquote>`
    },
    ajouts: {}
  },
  116: {
    chapitre: {
      titre: "Atelier — composer ses dix invitations de secours",
      html: `<h2>Atelier — composer ses dix invitations de secours</h2>
<p>Les quarante invitations du livre couvrent les soirs ordinaires ; les soirs difficiles — le conflit non réglé, la surcharge qui déborde, la nuit hors de chez soi, la nouvelle qui inquiète — exigent des phrases préparées d'avance, parce qu'on ne rédige jamais bien à vingt-trois heures : la grammaire demande un esprit de jour. Cet atelier se fait un dimanche après-midi, en une heure, carnet en main ; il produit dix invitations de secours, deux par situation difficile répertoriée, copiées sur une page unique.</p>
<h3>L'atelier, pas à pas</h3>
<ul>
<li><strong>Étape 1 — l'inventaire des soirs qui résistent.</strong> Cinq situations maximum, tirées des deux dernières semaines : après une dispute, en surcharge, hors de chez soi, après une veille forcée, quand une nouvelle inquiétante est arrivée. Cinq lignes, pas plus.</li>
<li><strong>Étape 2 — choisir le mécanisme avant les mots.</strong> Un conflit appelle l'expiration longue ; une surcharge, la liste des trois faits clos ; un lieu inconnu, l'ancrage sensoriel ; une inquiétude, la mise en file du lendemain. Le mécanisme décide de la phrase — jamais l'inverse.</li>
<li><strong>Étape 3 — rédiger avec la grammaire du chapitre six.</strong> Deuxième personne, présent, corps visé, dix mots maximum. Une invitation par situation, puis sa jumelle : même situation, autre angle — l'une portera mieux que l'autre, on ne sait pas encore laquelle.</li>
<li><strong>Étape 4 — le test à voix basse.</strong> Chaque invitation lue à voix basse, les yeux fermés : une phrase qui sonne en discours se raccourcit ; une phrase qui sonne en injonction — « calme-toi » — se réécrit en description — « les épaules peuvent descendre ».</li>
<li><strong>Étape 5 — la page de secours.</strong> Les dix invitations copiées sur une seule feuille posée sous la lampe de chevet. Pas dans le téléphone : l'écran du soir est l'adversaire même de la phrase qui ferme.</li>
<li><strong>Étape 6 — la révision du premier dimanche.</strong> Chaque mois, trois minutes : l'invitation qui a servi deux fois reste ; celle qui n'a jamais servi, ou qui a sonné fausse une fois, se réécrit selon la même grammaire.</li>
</ul>
<h3>Les trois ratés classiques</h3>
<p>La promesse morale d'abord — « tu seras calme, tu es en paix » : elle affirme un état que le corps conteste, la bande verbale repère le mensonge, et la phrase sonne creux dès la deuxième répétition. La négation ensuite — « tu n'as plus rien à régler » : elle redonne à la pensée interdite sa scène, l'esprit voyant « régler » au lieu du repos. Le discours enfin — « les journées difficiles arrivent à tout le monde » : il informe au lieu de décrire ; c'est une réflexion, pas une invitation. La correction est la même partout : plus petit, plus corporel, plus vrai — « les mains peuvent peser » tient là où « tu es en paix » glisse.</p>
<p>La mesure de l'atelier tient dans deux chiffres, relevés au bout de six semaines : le nombre de soirs où une invitation de secours a servi, et le nombre de celles qui restent sans réécriture — quatre ou cinq tenues sur dix est un atelier réussi. Les autres ne sont pas des échecs : elles sont le stock qu'on ne regrette d'avoir écrit que le soir où l'on n'en a pas besoin. Et le reste de la page tient sa place : une invitation jamais servie depuis trois mois se relit au premier dimanche — parfois c'est la saison qui a changé et non la phrase ; on garde alors la copie au brouillon, prête à revenir. Deux couleurs de stylo suffisent à tout tenir : encre pour les vivantes, crayon pour les en attente.</p>
<blockquote>Une invitation de secours se juge le lendemain matin : si le corps l'a entendue sans protester, elle reste ; s'il a poursuivi sa course, elle se raccourcit.</blockquote>`
    },
    ajouts: {}
  },
  117: {
    chapitre: {
      titre: "Le protocole de sept jours — désencombrer sans tout trancher",
      html: `<h2>Le protocole de sept jours — désencombrer sans tout trancher</h2>
<p>Le livre a donné l'inventaire, le tri en trois colonnes, l'art de déposer, le traitement daté et l'atelier du premier dimanche ; il reste à assembler le tout dans une semaine réelle. Ce protocole prend chaque jour quarante minutes, pas davantage — le désencombrement qui déborde devient une nouvelle rumination, et quarante minutes, c'est le temps qui reste, pas celui qu'on rêve d'avoir. Vincent, l'électricien du premier chapitre, l'a suivi en février avec dix-sept objets qui tournaient : il en a traité deux, déposé neuf, jeté six — et les trente minutes rendues chaque soir ont fait le reste.</p>
<h3>Le déroulé, quarante minutes par jour</h3>
<ul>
<li><strong>Jour 1 — l'inventaire brut.</strong> Tout ce qui tourne, écrit, sans tri ni commentaire : chaque objet mental sur sa ligne, au présent, avec sa charge estimée de 0 à 10. Ne rien décider aujourd'hui : compter seulement. L'inventaire se fait assis, à une table — jamais allongé.</li>
<li><strong>Jour 2 — le premier traitement.</strong> Choisir UNE affaire de la colonne à traiter — la plus chargée qui soit terminable en une heure — et la terminer ce jour, datée. Le critère du choix tient en une question : celle dont dépend une personne réelle cette semaine. Une seule : le jour du premier traitement est un jour d'exemple, pas un jour de rattrapage.</li>
<li><strong>Jour 3 — la colonne à jeter.</strong> Les objets mentaux périmés sortent : le projet reprissé trois ans, la conversation rejouée sans fin, le comparatif jamais clos. Le critère du périmé tient en une question : cet objet changerait-il quelque chose s'il était réglé demain ? Si la réponse a été non trois mois de suite, il est périmé. Chacun se nomme d'une ligne, puis se raye — la ligne rayée fait le travail, la cérémonie fait la rechute.</li>
<li><strong>Jour 4 — la liste de dépôt.</strong> Tout ce qui reste sans être traitable cette semaine rejoint la liste de dépôt : la décision remise à une date écrite, avec son critère. Déposer n'est pas fuir — c'est décider de ne pas décider avant la date.</li>
<li><strong>Jour 5 — le second traitement.</strong> Une affaire encore, terminée et datée. Deux traitements en sept jours paraissent peu ; c'est le rythme que le sac à dos supporte sans se vider d'un coup — et sans que le client, le voisin ou la mère remarquent le changement.</li>
<li><strong>Jour 6 — la place vide.</strong> Un engagement se retire volontairement — la réunion sans objet, la souscription jamais lue — et la place n'est pas rebouchée dans la foulée. Le retrait se note au carnet : ce qui a été retiré, et le temps rendu — trente minutes, un soir, une réunion. Replanter demande du vide ; le vide se tolère avant d'être habité.</li>
<li><strong>Jour 7 — le premier atelier répété.</strong> Le bilan tient en trois lignes : objets au départ, objets qui tournent encore, objets déposés avec leur date. Le premier dimanche du mois suivant reprend le même geste — c'est l'atelier, désormais.</li>
</ul>
<h3>Les pièges de la semaine</h3>
<p>Le tri nocturne est le piège principal : l'inventaire fait à minuit tourne mieux qu'il ne dépose — quarante minutes de jour, jamais une minute de nuit, sinon le grenier se vide dans le lit et la nuit paie pour le jour. Le second piège est la rafale : traiter cinq affaires le jour 2 promet une semaine ; elle s'écroule, et le sac paraît plus lourd qu'avant le départ. Le troisième est le tri parfait : une affaire mal classée se reclasse dimanche prochain — le système fonctionne parce qu'il se répète, pas parce qu'il est juste dès la première fois. Le quatrième est le tri émotionnel : déposer la conversation avec le frère pendant la semaine d'inventaire la fait revenir déguisée en urgence — les objets chargés attendent le premier dimanche, avec un calme que la semaine de travail ne donne pas.</p>
<blockquote>Le sac ne s'allège pas en marchant mieux : il s'allège aux relais — une affaire traitée, une affaire déposée, une affaire jetée, et la date qui rappelle le geste le mois suivant.</blockquote>`
    },
    ajouts: {
      3: `<p>La fiche de dépôt se vérifie au dépôt : une décision remise porte une date, un critère et, si la décision n'est pas la vôtre, la personne qui la porte — « le devis de l'abri se relit le 4 mars ; s'il dépasse le budget, il passe au recours, sinon il se classe ». Une remise sans ces trois éléments n'est pas un dépôt : c'est un renvoi déguisé, qui tournera aussi sûrement que l'original. Et le critère de la personne se note : une décision qui ne dépend de personne se donne une date de relance, non une date d'attente.</p>`
    }
  },
  118: {
    chapitre: {
      titre: "La semaine qui suit — installer son carnet de voix",
      html: `<h2>La semaine qui suit — installer son carnet de voix</h2>
<p>Le carnet de voix du dernier chapitre — trente fragments, trois scènes — ne s'installe pas en une soirée d'enthousiasme : il s'installe en une semaine mesurée, un geste par jour. Adèle, la bibliothécaire du premier chapitre, a bâti le sien ainsi ; trois ans plus tard, il reste ce qu'il était dès la première semaine — une pharmacie entretenue, pas une collection.</p>
<h3>Sept jours, sept gestes</h3>
<ul>
<li><strong>Jour 1 — une seule voix.</strong> Choisir un auteur du livre, pas trois : le stoïcien dont une phrase a déjà servi, ou le poète qui revient sans y être invité. La profondeur d'une voix vaut la dispersion de cinq.</li>
<li><strong>Jour 2 — la scène d'écoute.</strong> Fixer le lieu et l'heure : dix minutes, une chaise précise, le carnet à portée. La scène répétée fait la moitié de l'effet — le corps s'y calme avant la première ligne.</li>
<li><strong>Jour 3 — trois fragments copiés à la main.</strong> Copier, ne pas imprimer : la main retient la phrase mieux que l'œil, et le copié-collé ne fait pas un carnet. Trois fragments suffisent pour commencer.</li>
<li><strong>Jour 4 — la première scène d'usage.</strong> Noter sous le fragment la scène réelle où il a servi — la file, la nuit courte, la conversation dure. Un fragment sans scène d'usage est un meuble ; deux scènes en font un outil.</li>
<li><strong>Jour 5 — la deuxième voix.</strong> Élargir à un second auteur, d'une famille différente — un stoïcien et un poète, par exemple. Le contraste entre deux voix fait le tri : la vôtre apparaît par différence.</li>
<li><strong>Jour 6 — le test de l'orage.</strong> Relire le carnet dans un vrai moment difficile — pas un moment de démonstration : c'est le seul test qui vaille, et il décide des fragments qui restent.</li>
<li><strong>Jour 7 — le tri d'installation.</strong> Six fragments maximum après la semaine : ceux qui ont servi restent, les décoratifs attendent. Le carnet grandira par l'usage, jamais par l'achat.</li>
</ul>
<h3>Le piège du collectionneur</h3>
<p>Le piège de la première semaine est la récolte : trente fragments copiés en deux soirées, zéro scène d'usage notée — le carnet devient un dossier, et un dossier n'apaise personne. La règle inverse tient tout : aucun nouveau fragment n'entre tant que les précédents n'ont pas servi au moins une fois.</p>
<blockquote>Le carnet de voix ne se remplit pas, il s'utilise : chaque semaine qui passe doit laisser au moins une scène écrite sous une phrase — c'est là, et pas dans le nombre, que la pharmacie se prouve.</blockquote>`
    },
    ajouts: {}
  },
  119: {
    chapitre: {
      titre: "Cahier d'exercices — trente jours, trois lignes, zéro dette",
      html: `<h2>Cahier d'exercices — trente jours, trois lignes, zéro dette</h2>
<p>Les chapitres ont donné les gestes — prélever, tailler, retravailler, trier ; ce cahier les met en séquence sur trente jours, avec la règle fondatrice : zéro dette. Un jour manqué ne se rattrape pas ; il se saute. Mathilde, la rédactrice du premier chapitre, a perdu six jours sur trente à son premier mois — et le recueil s'est quand même construit : c'est la dette qui tue les carnets, pas les trous. Le cahier du mois est un cahier d'école, pas un chef-d'œuvre : la qualité est le travail de la semaine trois, la régularité celui des quatre.</p>
<h3>Les quatre semaines</h3>
<ul>
<li><strong>Semaine 1 — prélever sans retoucher.</strong> Une phrase par jour, trois minutes, transcrite telle quelle — même banale, même tronquée. Objectif : le geste seul, sans le regard de l'écrivain. Sept prélèvements, aucune coupe.</li>
<li><strong>Semaine 2 — la coupe.</strong> Chaque phrase du jour passe de quarante mots à vingt : un verbe fort à la place de trois adverbes, un concret à la place d'un abstrait. Les versions longues vont au tiroir des brutes — on ne jette rien, on met de côté.</li>
<li><strong>Semaine 3 — le repeindre.</strong> Un mot par phrase se remplace chaque jour : le mot général devient le mot précis — « la ville » devient « la boulangerie », « le travail » devient « la copie de mars ». C'est l'exercice le plus court et le plus payant du mois.</li>
<li><strong>Semaine 4 — le tri et la lecture.</strong> Le tri du chapitre six s'applique : dix phrases gardées, le reste en réserve. Puis la lecture à voix haute, seul, du recueil d'un mois — l'oreille décide mieux que l'œil de ce qui tient. Le mois se juge à un chiffre : vingt jours sur trente tenus — c'est le diplôme du premier mois, et la base du suivant.</li>
</ul>
<h3>Les trois pièges du premier mois</h3>
<p>Le premier piège est la phrase-état : « aujourd'hui j'étais fatigué » décrit un jour, elle ne taille rien — elle se prélève quand même, mais elle ne se retravaille pas. Le deuxième est le rattrapage : une semaine entière recopiée d'un coup produit des phrases mortes et tue le goût ; un trou se saute, toujours. Le troisième est la publication précoce : relire ses phrases à quelqu'un avant le trentième jour expose l'œuvre en chantier, et le chantier ferme.</p>
<blockquote>Trente jours ne font pas un écrivain : ils font un carnet vivant — vingt phrases taillées, quelques-unes repeintes, et surtout la preuve que trois lignes tiennent partout où la vie presse.</blockquote>`
    },
    ajouts: {}
  },
  120: {
    chapitre: {
      titre: "Atelier — douze soirs déjà écrits pour s'installer",
      html: `<h2>Atelier — douze soirs déjà écrits pour s'installer</h2>
<p>Le protocole des quinze minutes semble simple ; il se bloque toujours au même endroit — la première fois qu'on écrit face à soi. Cet atelier contourne le blocage par progression : douze soirs en trois séries de quatre, où les voix entrent une à une, dans l'ordre du livre. Julie, l'institutrice du premier chapitre, a commencé par la série une un mardi de novembre ; le jeudi, elle écrivait déjà dix minutes sans recommencer à zéro. Le secret n'est pas dans le style : les faits peuvent être plats, le verbatim mal choisi — l'installation demande un ordre, pas du talent.</p>
<h3>Les trois séries</h3>
<ul>
<li><strong>Série 1, soirs 1 à 4 — déposer seuls.</strong> Le moi de la journée écrit ses faits, cinq minutes, sans réponse, sans critique, sans protecteur : les faits au passé, datés, terminés par une ligne de fermeture — « la journée est déposée ». On apprend d'abord à déposer avant d'apprendre à discuter.</li>
<li><strong>Série 2, soirs 5 à 8 — le critique entre.</strong> Après les faits, une seule phrase du moi critique, citée verbatim entre guillemets — la phrase exacte du jour, pas sa paraphrase. On ne lui répond pas : on la recopie, puis on écrit une ligne de fait qui la contredit sans la discuter. Le verbatim apprend à l'entendre sans obéir.</li>
<li><strong>Série 3, soirs 9 à 12 — le protecteur conclut.</strong> Les trois voix tiennent les quinze minutes : faits, verbatim, puis la question du protecteur — ouverte, sans réponse imposée le soir même. La réponse, si elle vient, vient au petit matin, en relisant : c'est là que le dialogue devient fécond.</li>
</ul>
<h3>Les pièges de l'installation</h3>
<p>Le premier piège est le dialogue de tête : penser les trois voix dans le lit au lieu de les écrire — la rumination gagne, déguisée en pratique. Le deuxième est la réponse forcée au critique : vouloir le réfuter le soir même rouvre le procès ; le verbatim écrit sans réponse s'éteint de lui-même au bout de dix soirées. Le troisième est l'absence de ligne de fermeture : sans la dernière phrase qui clôt, le carnet reste ouvert toute la nuit — et l'esprit avec. Et le douzième soir se juge simplement : si la question du protecteur reste ouverte jusqu'au matin sans agacer, l'installation est faite.</p>
<blockquote>Douze soirs ne transforment pas une rumination : ils lui apprennent un endroit où se poser — et le cadre du livre reste le sien : si le dialogue tourne au procès, il se suspend et se porte à un accompagnement, que ce protocole ne remplace jamais.</blockquote>`
    },
    ajouts: {}
  },
  122: {
    chapitre: {
      titre: "Cahier d'exercices — sept jours pour choisir ses deux souffles",
      html: `<h2>Cahier d'exercices — sept jours pour choisir ses deux souffles</h2>
<p>Les dix protocoles du livre ne se lisent pas comme un catalogue : ils se testent. Ce cahier organise une semaine d'essai — deux exercices par jour maximum, tension relevée de 0 à 10 avant et après, une ligne au journal du souffle. Au bout de sept jours, deux souffles restent : un de jour, pour la montée ; un de soir, pour la descente. Thomas, le développeur du premier chapitre, a élu le frein 4-6 pour les réunions et la cohérence 5-5 pour le trajet du soir ; les huit autres attendent au tiroir, prêts si la vie change.</p>
<h3>La semaine d'essai</h3>
<ul>
<li><strong>Jours 1-2 — le frein 4-6.</strong> Trois minutes, deux fois par jour : une fois au calme pour apprendre le rythme, une fois dans une situation légèrement chargée — un mail agaçant, un appel programmé. Noter la tension avant/après à chaque séance : c'est la colonne qui décidera.</li>
<li><strong>Jour 3 — le soupir physiologique.</strong> Double inspiration par le nez, longue expiration par la bouche, trois fois de suite : l'exercice le plus rapide du livre. Le tester à la minute chargée réelle — pas en démonstration — et compter les secondes avant que la sensation de départ retombe.</li>
<li><strong>Jour 4 — la cohérence 5-5 chronométrée.</strong> Cinq minutes chrono, inspiration et expiration égales. Comparer honnêtement avec le frein : certains corps aiment l'égalité, d'autres la longueur d'expiration — la comparaison chiffrée tranche mieux que l'impression.</li>
<li><strong>Jour 5 — la box contre l'expiration 2:1.</strong> Les deux protocoles le même jour, séparés d'une heure, même situation, mêmes mesures : la box tient le cap dans l'agitation, le 2:1 descend plus bas mais sature plus vite. Choisir selon la courbe, pas selon la mode.</li>
<li><strong>Jour 6 — le souffle en march.</strong> La cadence-marche dehors, dix minutes : le seul protocole qui ne demande pas de s'asseoir. Le noter comme situationnel — files, trajets, salles d'attente — plutôt que quotidien.</li>
<li><strong>Jour 7 — l'élection.</strong> Relire les colonnes du journal : les deux souffles avec la meilleure baisse moyenne et le meilleur taux d'exécution gagnent. Écrire leur carte d'usage — déclencheur, durée, contre-indication — sur une page posée au bureau et au chevet.</li>
</ul>
<h3>Les pièges de la semaine d'essai</h3>
<p>Tout tester en un jour est le premier piège : huit protocoles le même matin produisent une légère hyperventilation et un verdict faux — deux exercices par jour maximum, espacés. Le deuxième piège est la respiration « profonde » à épaules montées : l'inspiration vient du ventre ou du nez, jamais du haut des poumons en gros effort — c'est exactement l'erreur du premier chapitre de Thomas. Le troisième est le test en pleine crise : une panique, un vertige, une douleur ne sont pas un terrain d'essai ; les protocoles se rodent sur des montées légères, jamais sur la tempête.</p>
<h3>La mesure de la semaine</h3>
<p>Le journal du souffle tient trois colonnes cette semaine : le protocole testé, la tension avant et après sur dix, et le taux d'exécution — deux séances prévues, deux faites ? Au jour 7, la baisse moyenne par protocole se calcule d'une soustraction : un souffle qui baisse de trois points en moyenne et se fait quatre fois sur cinq gagne contre un souffle spectaculaire fait une fois. La carte d'usage du jour 7 se limite à trois lignes par souffle élu — déclencheur, durée, contre-indication — et se colle au bureau comme au chevet : c'est elle qui rend les deux souffles disponibles dans la vraie montée, où l'on ne relit jamais un livre.</p>
<blockquote>Deux souffles appris valent dix connus : la carte d'usage écrite au jour 7 — un déclencheur, une durée, une contre-indication — vaut mieux que la maîtrise vague des dix pages du catalogue.</blockquote>`
    },
    ajouts: {
      6: `<p>Le compte des vertiges ferme la liste des erreurs : au-delà d'une simple légèreté passagère — un étourdissement qui s'installe, des fourmillements aux mains, un serrement derrière les yeux — tout protocole s'arrête immédiatement, assis ou adossé, et la séance du jour ne reprend pas. Trois arrêts en une semaine imposent de faire revoir le rythme par un professionnel formé ; ce cahier accompagne un suivi médical ou thérapeutique, il ne le remplace pas.</p>`,
      7: `<p>La ligne du soir ferme le journal : un mot sur le souffle de la journée — tenu, oublié, retrouvé — et la situation où il a servi. Trois mesures par jour au total, comme dit le livre ; la quatrième est un signe que le journal devient une tâche, et une tâche cesse au dixième jour. Et la mesure d'ensemble reste la baisse de tension relevée à chaque essai : c'est elle, et non la régularité des lignes, qui décide de l'élection au jour 7.</p>`
    }
  },
  123: {
    chapitre: {
      titre: "Atelier d'écoute — cinq séances prêtes pour la semaine qui suit",
      html: `<h2>Atelier d'écoute — cinq séances prêtes pour la semaine qui suit</h2>
<p>Les protocoles du livre se savent ; la difficulté réelle est de les poser dans une semaine chargée. Cet atelier donne cinq séances écrites d'avance, à enfiler comme un agenda : une par jour, dix minutes environ, chacune avec sa préparation, son déroulé et sa ligne au carnet d'écoute. Manon, la chef de rang du premier chapitre, les a posées du lundi au vendredi après sa semaine de service : le vendredi, son oreille avait changé de métier.</p>
<h3>Les cinq séances</h3>
<ul>
<li><strong>Lundi — le morceau lent (10 min).</strong> Un morceau choisi d'avance, lent, sans paroles comprises ; assise, yeux clos ou posés bas, une expiration longue d'abord. Les dix minutes se coupent en trois : les timbres seuls, puis un seul instrument à suivre, puis l'espace entre les notes. La ligne du carnet note ce qui a déplacé.</li>
<li><strong>Mardi — les trois sons de la pièce (8 min).</strong> Aucun morceau : la pièce même. Trois sons, nommés mentalement un par un — le lointain, le proche, le corps. Chaque son reçoit dix souffles d'attention, puis la cible passe. La ligne note le son qui a résisté le plus longtemps.</li>
<li><strong>Mercredi — la voix lente (12 min).</strong> Une voix humaine posée — lecture, podcast paisible, chanson en langue étrangère — au volume du seuil. L'attention se pose sur la voix comme sur un instrument, pas sur le sens : quand le sens attire, le retour se fait par le timbre. La ligne note la minute où le sens a gagné.</li>
<li><strong>Jeudi — le silence (10 min).</strong> Sans source sonore volontaire : la position du chapitre deux, la gradation du chapitre sept. Les dix minutes se tiennent si la première minute se tient — sinon cinq, sans reproche. La ligne note le texte de fond entendu dans le silence.</li>
<li><strong>Vendredi — l'écoute d'un proche (5 min).</strong> L'exercice du chapitre six, posé à l'avance : cinq minutes d'écoute pleine, sans préparer de réponse, puis la question qui suit. La ligne note ce qui a changé dans la conversation — pas dans l'autre.</li>
</ul>
<h3>Les pièges de la semaine d'écoute</h3>
<p>Le premier piège est le fond permanent : mettre le morceau lent en fond de cuisine transforme la séance en décoration — l'écoute du livre demande une position, pas une ambiance. Le deuxième est le silence parfait cherché hors de chez soi : une ville ne se tait jamais ; les séances marchent avec ses bruits, et c'est le sujet même du mardi. Le troisième est la fiche remplie à trois séances d'écart : la ligne s'écrit dans la minute, sinon elle écrit un souvenir — et le carnet d'écoute travaille sur du frais.</p>
<blockquote>Cinq séances ne changent pas une oreille : elles la remettent en main — la semaine qui suit est à refaire telle quelle, avec d'autres morceaux et la même grille, jusqu'à ce que la dixième minute s'ouvre toute seule.</blockquote>`
    },
    ajouts: {
      1: `<p>Le test de la chaise, à faire une fois pour toutes : s'asseoir deux minutes dans trois sièges différents — la chaise de table, le fauteuil droit, le coin du canapé — en écoutant le même morceau lent dans chacun. Le siège qui rend les épaules hautes se disqualifie, celui qui endort les jambes aussi ; le bon rend le dos large et les pieds posés. Ses réglages s'écrivent alors sur une fiche — hauteur des hanches, place des mains, distance des pieds — et la fiche se colle à l'intérieur du carnet d'écoute : chaque séance commence par la reprise de la position écrite, non par sa recherche. Au bout de trois semaines, la position se prend seule en dix secondes ; la fiche reste pour les jours fatigués, où le corps propose des compromis qu'il regrette à la troisième minute.</p>`,
      3: `<p>La cible-voisin change avec la pièce, et c'est voulu : dans la cuisine, le réfrigérateur fait un voisin fidèle et le lave-linge un invité de fin de cycle ; dans le bureau, c'est le ventilateur de l'ordinateur et le tramway du quart d'heure ; dans la chambre, la chaudière et le voisin qui ferme une porte. Refaire l'exercice dans chaque pièce une fois par semaine donne une carte sonore du logement — trois sons notés par pièce, sur la même page du carnet. Cette carte sert deux fois : elle prépare les séances de silence, qui se posent dans la pièce la plus douce ; et elle évite le piège du son qui gagne — si un voisinage précis occupe tout le champ un soir donné, la séance change de pièce au lieu de se battre : on ne tolère pas la cible-voisin qui crie, on la contourne.</p>
<p>La règle des dix souffles se garde souple : certains sons demandent plus — le lointain qui s'éloigne, le proche qui s'arrête — et la cible se tient tant qu'elle travaille ; la règle est un départ, pas un compteur. Ce qui se note au carnet, c'est le son qui a résisté, pas le nombre de passages faits. Et une variante pour les jours bruyants : les trois sons se remplacent par les trois blancs — les silences entre les sons —, plus faciles à tenir quand la pièce refuse de se taire.</p>`,
      5: `<p>L'exercice inverse — se faire écouter — complète le même soir quand c'est possible : cinq minutes de parole sur un sujet réel, pendant que l'autre écoute avec les mêmes règles — pas d'interruption, pas de conseil avant la fin, une question seulement à la sortie. L'asymétrie est précieuse : celui qui a passé la semaine à écouter découvre, à son tour écouté, ce que cinq minutes sans préparation de réponse font au discours — il ralentit, il dit plus de choses réelles, il finit plus tôt. La rotation se note au carnet comme les autres séances : qui a écouté, qui a parlé, ce que la minute cinq a changé. Et une limite honnête demeure : cet exercice reste un soin d'attention entre proches qui vont bien par ailleurs — un couple en conflit ouvert, un enfant en difficulté persistante, un proche qui inquiète appellent un accompagnement professionnel que cinq minutes ne remplacent jamais.</p>`,
      6: `<p>La gradation de cinq à vingt minutes a un palier, vers la troisième minute, que le carnet rendra visible : c'est là que le silence domestique cesse d'être un arrêt du bruit et devient un contenu — les sons lointains remontent, le corps entre dans le champ, le texte de fond se laisse lire. Beaucoup de séances s'arrêtent juste avant le palier, au moment où elles commençaient à marcher ; le minuteur réglé au-delà du désir — huit minutes quand cinq suffisent à croire, quinze quand dix deviennent familières — laisse le palier passer tout seul. La progression se lit au carnet, elle ne se force pas : trois séances de cinq avec le texte de fond noté, puis trois de dix avec le palier franchi, puis les vingt minutes du chapitre — et si les vingt restent dures au bout d'un mois, elles restent ; la durée n'est pas un diplôme, le texte lu à chaque séance est la mesure réelle.</p>`,
      2: `<p>La règle des trois écoutes prépare le lundi : le morceau s'entend une fois en fond pour le connaître, une fois assis pour repérer ses trois temps, une fois seulement pour la séance — un morceau inconnu demande une attention de découverte, qui fatigue plus qu'elle ne recentre. La durée se règle au morceau : quatre minutes se réécoutent deux fois, neuf minutes tiennent la séance entière. Et la ligne du carnet se limite à ce qui a déplacé — un mot, une sensation, un lieu —, jamais au verdict de la séance : « bien » ou « ratée » n'apprennent rien à une oreille.</p>`,
      4: `<p>La banque de voix se constitue sur un mois, trois entrées à la fois : une lecture lente, une émission paisible, une chanson étrangère — chacune testée une séance, notée une ligne, gardée si la minute du sens est restée tardive. Trois voix suffisent : la voix qui berce fatigue vite quand elle tourne chaque soir, et la rotation est la règle. Et le volume garde la règle du seuil : si la voix demande un effort pour être comprise, elle est trop basse ; si elle occupe la pièce, elle est trop haute — la juste place entend qu'elle parle sans suivre ce qu'elle dit.</p>`,
      7: `<p>La grille du carnet tient en quatre colonnes écrites d'avance : la séance du jour, la durée réelle, le déplacement en un mot, et la suite donnée — reprendre le même morceau, changer de pièce, raccourcir. La colonne de la suite est celle qui fait progresser : une séance sans suite se répète en boucle, une séance suivie compose un chemin. Au bout du mois, la page se relit en trois minutes, et le réglage du mois suivant — durées, pièces, voix — s'y lit tout seul.</p>`
    }
  },
  124: {
    chapitre: {
      titre: "Le banc d'essai — sept jours, phrase par phrase",
      html: `<h2>Le banc d'essai — sept jours, phrase par phrase</h2>
<p>Une phrase-pivot ne se juge pas au calme, où tout sonne bien ; elle se juge au banc d'essai — une semaine réglée, un critère par jour, avec des mesures relevées à chaque passage. Virginie, la contrôleuse de gestion du premier chapitre, y a mis sa phrase de mars : elle est sortie réécrite au jour 2, testée au jour 5, et élue au jour 7 — elle tourne depuis trois saisons.</p>
<h3>La semaine, critère par critère</h3>
<ul>
<li><strong>Jour 1 — la phrase brute.</strong> Écrire la phrase en dix mots maximum, sans la politiquer : ce qui se dirait vraiment dans la situation, en deuxième personne, au présent. La brute se garde au carnet — elle servira de témoin.</li>
<li><strong>Jour 2 — le test de sincérité.</strong> Relire la phrase à froid, hors situation : si elle promet plus que la vérité — « tout va bien » quand tout ne va pas —, la raboter jusqu'à moins que la vérité. La phrase du jour 2 devient la candidate ; le témoin du jour 1 reste pour comparer.</li>
<li><strong>Jour 3 — le réglage du tempo.</strong> La phrase se dit une fois au chronomètre, étalée sur l'expiration : viser six à huit secondes. Trop courte, elle s'accélère et excite ; trop longue, elle coupe. Réajuster les mots jusqu'au tempo, pas le tempo jusqu'aux mots.</li>
<li><strong>Jour 4 — trois boucles au calme.</strong> Trois répétitions à l'expiration, tension relevée de 0 à 10 avant et après. Cette mesure ne prouve rien encore : elle fixe la référence de calme à laquelle compareront les vraies montées.</li>
<li><strong>Jour 5 — la situation légère.</strong> Une vraie file d'attente, un vrai appel retardé : trois boucles en situation, tension avant/après. Une baisse d'au moins deux points sur dix valide le tempo ; sans baisse, revenir au jour 3.</li>
<li><strong>Jour 6 — la première montée.</strong> Une situation réellement chargée — la réunion, la nouvelle — et la boucle lancée tôt, avant le pic. Noter l'écart entre la phrase prévue et ce qui a vraiment pu se dire : l'écart écrit la réécriture du jour 7.</li>
<li><strong>Jour 7 — le verdict.</strong> Deux critères chiffrés tranchent : au moins deux situations sur trois avec baisse mesurée, et un taux de souvenir — la phrase appelée avant d'y penser. Les deux remplis : élection. Un seul : réécriture. Aucun : la phrase retourne au banc la saison suivante, sans drame.</li>
</ul>
<h3>Les pièges du banc d'essai</h3>
<p>Le premier piège est le test en pleine tempête : la première montée choisie au jour 6 doit être réelle mais moyenne — lancer une phrase neuve dans la pire réunion de l'année juge le banc sur le mauvais jour. Le deuxième est la boucle rapide : la phrase répétée à six secondes seulement dans la tête, sans l'expiration, devient un tic nerveux qui occupe sans rythmer — le tempo se vérifie au chronomètre, pas à l'impression. Le troisième est la phrase-moralité qui revient par la fenêtre : au jour 7, relire le test de sincérité du jour 2 — une phrase élue qui sonne en leçon perd son élection la saison suivante. Le quatrième est la réécriture infinie : trois bancs d'essai pour la même phrase valent une décision — au troisième verdict de réécriture, la situation change de phrase, et l'ancienne repose au carnet sans procès.</p>
<blockquote>Sept jours paraissent longs pour une phrase de dix mots : c'est le prix exact d'un outil qui doit marcher debout, sans vous, dans la montée — et la mesure d'effet reste tension avant, tension après, jamais une impression de mieux.</blockquote>`
    },
    ajouts: {
      1: `<p>Un cinquième critère, non écrit dans la liste, complète les quatre : la phrase se signe d'un geste. La main qui se pose sur le torse, le pouce qui frotte le bout des doigts, le pied qui sent le sol — un geste discret, répétable au bureau comme dans une salle d'attente, et toujours le même pour la même phrase. La paire phrase-geste tient deux fois mieux que la phrase seule : le geste porte la boucle quand la bande verbale est prise par la situation, et la situation ne voit qu'une main qui se pose. Le choix du geste se fait au jour d'écriture, en essayant deux ou trois options dans la position réelle du terrain — debout dans le couloir, assis en réunion — et le geste retenu reste attaché à sa phrase, sans rotation : c'est l'appariement répété qui fait l'effet, comme pour les vingt et un jours du chapitre six.</p>
<p>Les quatre critères se vérifient en une relecture réglée, quatre minutes, trois passages : la phrase se relit une fois à froid, une fois à voix basse, une fois en imaginant la salle réelle — et chaque passage rejoue un critère. La courte se voit d'un coup d'œil ; le présent se vérifie à l'oreille — un futur ou un passé se réécrit aussitôt ; le corporel se teste en fermant les yeux : si le corps ne trouve pas de lieu où accrocher la phrase, elle retourne au brouillon ; la fin avant la fin du souffle se mesurera au chrono du jour 3. Une phrase qui passe les trois relectures entre au banc d'essai avec ses critères déjà verts — et le geste du cinquième critère se choisit dans la foulée, pour ne pas le chercher en plein test.</p>`,
      3: `<p>Le tempo se règle une fois au chronomètre, puis se vérifie aux extrémités : une boucle à quatre secondes donne un comptage nerveux qui excite au lieu d'apaiser — on la reconnaît à l'épaule qui monte ; une boucle à onze secondes coupe la phrase en deux souffles et laisse une inspiration de reprise qui rouvre la porte à la pensée. Entre les deux, six à huit secondes, la phrase étalée sur une expiration entière, l'inspiration suivante muette et naturelle. Le réglage se vérifie debout, en marchant et assis, car le tempo d'un corps en mouvement est plus court que celui d'un corps posé : deux réglages légitimes — un de marche, un de repos — valent mieux qu'un compromis qui ne tient nulle part. La mesure d'effet reste la même partout : tension de 0 à 10 avant trois boucles et après trois boucles, notée au carnet ; le tempo qui donne la meilleure baisse moyenne est le tempo de la saison.</p>`,
      4: `<p>Le test des trois audiences prolonge le test de sincérité quand la phrase reste équivoque : la phrase se dit une fois seule, une fois devant un proche de confiance, une fois en pensée devant un collègue réel — et l'on écoute où elle coince. Devant soi, elle peut sonner juste ; devant l'autre, le corps la rétrécit ou la boude — ce rétrécissement écrit la réécriture. Une phrase qui passe les trois audiences sans se sentir empruntée sort du banc ; une phrase qui ne passe que la première garde sa place au carnet, pour une saison où elle deviendra vraie. La règle du banc reste celle du livre : mieux vaut une phrase pauvre et vraie qu'une phrase riche et courbée — l'audience extérieure n'est pas là pour valider le contenu, elle est là pour mesurer ce que le corps consent à dire sans se dédire.</p>`,
      6: `<p>L'échelle des situations garde la semaine de test honnête : la file d'attente d'abord, l'appel retardé ensuite, la réunion tendue en troisième — jamais le conflit ouvert en premier. Chaque marche se note au carnet avec ses deux chiffres, tension avant et tension après, et la phrase grimpe un échelon seulement quand deux essais au même échelon ont donné une baisse. Ce rythme paraît lent ; il évite le piège inverse du banc d'essai parfait : la phrase élue au calme qui se casse à la première vraie montée, laissant la conviction que « ça ne marche pas » — alors que l'échelon était trop haut. Et la limite du chapitre tient ici encore : un conflit qui demande une conversation, une montée qui ne redescend pas, une tension qui s'installe appellent autre chose qu'un métronome — la phrase retarde la riposte, elle ne déloge pas la cause ; ce protocole accompagne un accompagnement, il ne le remplace pas.</p>`
    }
  },
  125: {
    chapitre: {
      titre: "Atelier — votre première séance complète, pas à pas",
      html: `<h2>Atelier — votre première séance complète, pas à pas</h2>
<p>Les quatre scripts du livre sont complets ; il reste à en faire une séance réelle, une première fois, sans se perdre entre les pages. Cet atelier décrit la séance du début à la fin — vingt-cinq minutes, un carnet, un minuteur — avec les repères de reprise si le fil se perd. Judith, la responsable des ressources humaines du premier chapitre, a fait sa première séance un jeudi soir ; la deuxième, huit jours plus tard, durait le même temps et cherchait déjà moins son chemin.</p>
<h3>Avant la séance — trois minutes</h3>
<p>La pièce est choisie pour son calme relatif, pas pour son silence : les bruits de fond font partie de la phase un. Le minuteur se règle sur vingt-cinq minutes, posé hors du champ visuel — regarder le temps est la principale coupure de fil. Le carnet et le stylo attendent à côté : la ligne finale fait partie de la séance, pas une suite. Le téléphone en mode ne pas déranger, la lumière basse si le soir, la position assise du chapitre deux — et le test du tu déjà fait une fois, pour ne pas chercher sa voix en même temps que son chemin.</p>
<h3>Le déroulé, phase par phase</h3>
<ul>
<li><strong>Phase 1 — l'ancrage (5 min).</strong> Trois points de contact nommés, trois sons reçus sans les suivre, trois expirations longues. Si les yeux veulent se fermer dès ici, les laisser mi-clos : la séance se tient aussi les paupières lourdes.</li>
<li><strong>Phase 2 — la descente (10 min).</strong> L'attention descend du visage aux pieds, en suivant les scripts, sans pousser aucun étage : chaque zone reçoit l'autorisation de peser, pas un ordre. Un symptôme — picotement, lourdeur, chaleur — se note mentalement et se laisse : l'exploration est après.</li>
<li><strong>Phase 3 — l'exploration (8 min).</strong> Le lieu réel choisi d'avance — un lieu de mémoire, pas un rêve — recevant la question ouverte, sans y répondre. Si aucune image ne vient, rester sur les sensations du lieu : l'atmosphère suffit, la visite n'est pas un spectacle.</li>
<li><strong>Phase 4 — le retour (2 min).</strong> Le poids repris, la date rappelée — jour, heure, lieu —, les mains qui bougent avant les yeux. Puis la ligne au carnet : ce que la séance a déplacé, une phrase au présent.</li>
</ul>
<h3>Les ratés normaux de la première fois</h3>
<p>S'endormir à la descente est le raté le plus courant : la séance nocturne d'endormissement se fait alors en deux phases seulement, ancrage et descente — le protocole complet reste pour le jour. Perdre le fil à la phase trois est le deuxième raté : on reprend au point de consigne suivant, jamais au début — repartir de zéro transforme un écart en échec. Regarder le minuteur est le troisième : la séance se découpe à la relecture du carnet, pas pendant. Et si une forte émotion monte à l'exploration — larmes qui viennent vite, poitrine qui serre —, la séance saute à la phase quatre : le lieu se referme, le poids reprend, et le contenu qui a monté se note au carnet pour être porté, si besoin, à un accompagnement professionnel que ce livre ne remplace pas.</p>
<blockquote>La première séance ne vise pas la profondeur : elle vise le chemin complet — quatre phases traversées, une ligne écrite, et l'envie d'y revenir jeudi prochain, qui est la seule mesure qui compte à l'installation.</blockquote>`
    },
    ajouts: {
      0: `<p>Les trois blocages les plus fréquents, observés à l'installation : la voix qui commande — « détends-toi maintenant » — et fait le travail d'un chef au lieu d'un guide ; la séance chronométrée de l'intérieur, où chaque minute est surveillée et où aucun état ne se pose ; et l'attente d'un résultat mesuré à la première séance, qui transforme le chemin en examen. Les trois se corrigent par la même triple mise au point : décrire au lieu de commander, régler un minuteur extérieur, et juger la séance à la ligne du carnet — pas à la profondeur ressentie. Une séance « ratée » où l'on est resté tendu mais où la ligne a été écrite compte : c'est la régularité du chemin qui installe la voix, pas la qualité de chaque visite.</p>`,
      2: `<p>L'ancrage a une version debout, pour les pièces sans fauteuil et les soirs sans temps : les pieds au sol sentent les deux bords, les mains se posent l'une sur l'autre, le dos se détache du mur — trois contacts au lieu de trois appuis de chaise. Les trois sons reçoivent la même consigne, les trois expirations la même longueur ; la phase prend deux minutes au lieu de cinq et conduit à une descente raccourcie — visage, épaules, mains — quand la situation réelle l'exige. C'est la version de la salle d'attente et du couloir avant d'entrer : elle ne remplace pas l'ancrage complet du soir, elle en tient lieu de relais.</p>`,
      5: `<p>Le retour groggy existe et se gère : sortir de la séance dans une brume légère est normal après dix minutes de descente — les yeux s'ouvrent sur un point fixe, la date revient en deux fois. Le remède tient en trois gestes : les mains se frottent l'une à l'autre, les pieds se posent à plat et poussent doucement dans le sol, une gorgée d'eau froide finit le réveil. Si la brume dépasse cinq minutes ou descend en fatigue qui dure, la séance suivante raccourcit la descente de moitié — le protocole se règle sur la personne, jamais l'inverse. Et si la brume revient à chaque séance malgré le réglage, le moment change : la fin d'après-midi tient mieux que le soir tard pour qui repart ensuite conduire ou décider.</p>`,
      3: `<p>La descente se règle sur deux choses : la vitesse et le contenu. La vitesse se tient au souffle — un étage par expiration longue environ — et se raccourcit sans honte quand le soir presse : visage, épaules, mains, ventre, pieds font une descente complète en cinq minutes, et la séance entière tombe à quinze. Le contenu se choisit une fois pour la saison : certains corps ont besoin de la description exacte — « le front peut lisser, les mâchoires se desserrent » —, d'autres de l'autorisation large — « tout l'étage peut peser » ; le test du tu du chapitre deux le montre vite. Ce qui ne se règle jamais, c'est l'ordre descendant : remonter vers le visage au lieu de descendre réveille au lieu de poser — si la séance s'embrouille, revenir au dernier étage tenu et reprendre vers le bas, sans juger le fil perdu. Et une règle de mesure ferme la phase : la descente réussie se juge au poids noté dans la ligne du carnet — « épaules posées », « dos large » —, jamais au nombre de zones parcourues.</p>`
    }
  },
  126: {
    chapitre: {
      titre: "La semaine qui suit — installer le rituel nuit par nuit",
      html: `<h2>La semaine qui suit — installer le rituel nuit par nuit</h2>
<p>Un rituel nocturne ne s'assemble pas en une nuit : chaque outil du livre — scan, bruit sûr, playlist, voix — demande sa nuit d'essai, et les outils se combinent mal quand ils entrent ensemble. Cette semaine les pose un par un, dans l'ordre du livre, avec une règle d'or : ne rien chronométrer. L'endormissement observé est un endormissement retardé ; la seule mesure est la ligne du matin, déjà décrite au chapitre huit.</p>
<h3>Les sept nuits</h3>
<ul>
<li><strong>Nuit 1 — l'inventaire sans rien changer.</strong> Le journal commence : heure d'extinction, caféine après 16 heures, écran jusqu'à l'endormissement, latence estimée en un mot — vite, moyen, long, très long. Une nuit témoin vaut mieux qu'une nuit modèle.</li>
<li><strong>Nuit 2 — le body-scan seul.</strong> Le script de quinze minutes, allongé, dans le noir, une phrase par expiration. S'il s'interrompt parce que le sommeil passe — c'est le succès, pas l'échec : la nuit suivante le reprend au même étage.</li>
<li><strong>Nuit 3 — le bruit sûr réglé.</strong> Le même bruit que la nuit 2 + le scan : haut-parleur à deux ou trois mètres, volume au seuil du discernement, minuteur de quarante-cinq à soixante minutes réglé une fois pour la saison.</li>
<li><strong>Nuit 4 — la playlist ou la voix, au choix.</strong> Une seule des deux s'essaie : la playlist réglée du chapitre quatre, ou l'audio-livre connu et lent du chapitre cinq, en remplacement du scan — pas en plus. Noter l'outil de la nuit dans la colonne du journal.</li>
<li><strong>Nuit 5 — la règle de sortie préparée.</strong> La veille, l'activité terne est choisie et posée — le livre déjà lu, le pliage —, le téléphone sort du lit, l'horloge se tourne. Au lit, le protocole des vingt minutes s'applique si besoin, sans drame et sans compte.</li>
<li><strong>Nuit 6 — la nuit réelle.</strong> Tous les outils retenus cette semaine tiennent la nuit complète, réveil nocturne compris : pas d'horloge, le retour au son, la règle des vingt minutes si la veille dure. C'est la répétition générale — avec son décor réel.</li>
<li><strong>Nuit 7 — le bilan d'une ligne.</strong> Les deux outils qui ont le mieux servi deviennent le rituel de la saison ; le bilan écrit la nuit type — extinction, outils, latence moyenne estimée — et se relit à la revue de trente nuits du chapitre huit.</li>
</ul>
<h3>Les pièges de la semaine d'installation</h3>
<p>Le premier piège est la soirée-test parfaite : vendredi soir sans écran ni alcool, le rituel marche — puis le mardi réel s'effondre et semble prouver l'inverse ; les sept nuits se passent dans la semaine ordinaire, c'est leur seul intérêt. Le deuxième est la rotation des outils : changer de bruit ou de playlist chaque nuit empêche le conditionnement qui fait le fond du livre — le même son chaque nuit dit « c'est ici qu'on dort » avant que la pensée n'y consente. Le troisième est l'espoir d'une nuit immédiate : la semaine installe, elle ne promet pas ; la latence descend souvent en deux semaines, parfois plus — le journal le montre mieux que n'importe quelle nuit jugée seule. Et une nuit manquée ne remet pas la semaine à zéro : la nuit suivante reprend à l'étage du calendrier, sans rattrapage — le calendrier de sept nuits est un ordre, pas une chaîne. La comparaison des nuits se garde au journal, jamais au lit : deux nuits voisines ne disent rien l'une de l'autre — c'est la semaine qui parle, et elle parle au jour 7.</p>
<p>Une limite rappelée, puisqu'elle commande tout le reste : l'insomnie qui dure depuis plus de trois mois sur trois nuits par semaine ou plus, la somnolence du jour, les pauses respiratoires signalées — tout cela consulte, comme l'écrit le chapitre précédent. La semaine d'installation prépare et accompagne ce chemin, elle ne le remplace pas.</p>
<blockquote>Le rituel ne se promet pas : il s'installe, nuit par nuit, sur le même son et le même ordre — jusqu'à ce que la nuit reconnaisse le chemin avant que la pensée ait eu le temps de le réciter.</blockquote>`
    },
    ajouts: {
      2: `<p>La fiche du bruit se remplit au réglage, une fois : nom du son, volume exprimé en chiffre du haut-parleur, distance, minuteur — quatre lignes qui évitent de tout chercher à 23 heures. La fiche sert aussi au voyage : le même son au même réglage dans une chambre d'hôtel réduit la nuit inconnue à une pièce déplacée ; beaucoup de nuits d'hôtel se perdent sur la recherche du son, pas sur le son lui-même. Et elle garde une ligne de prudence : le volume reste au seuil du discernement partout — un masque monté pour couvrir un lieu bruyant doit toujours laisser passer une alarme réelle.</p>`
    }
  }
};

const SKIP = [115, 121]; // déjà conformes (30 713 et 29 875 car) — non modifiés

function taille(ch) { return ch.reduce((a, c) => a + (c.html || "").length, 0); }

async function updateWithRetry(id, data) {
  for (let t = 1; t <= 10; t++) {
    try { await db.livre.update({ where: { id }, data }); return; }
    catch (e) {
      if (String(e.message).includes('database is locked') && t < 10) { console.log(`   ... database is locked, essai ${t}, attente 2s`); await sleep(2000); continue; }
      throw e;
    }
  }
}

async function main() {
  const avant = new Map();
  console.log('=== PROJECTION (avant → après) ===');
  const rows = [];
  for (const id of SKIP) {
    const l = await db.livre.findUnique({ where: { id } });
    avant.set(id, taille(JSON.parse(l.chapitres)));
    rows.push({ id, before: avant.get(id), after: avant.get(id), note: 'déjà conforme — non modifié' });
  }
  for (const id of Object.keys(CHANGES).map(Number)) {
    const l = await db.livre.findUnique({ where: { id } });
    const ch = JSON.parse(l.chapitres);
    const before = taille(ch);
    avant.set(id, before);
    const { chapitre, ajouts } = CHANGES[id];
    const chapterLen = chapitre.html.length;
    let parasLen = 0;
    for (const [idx, para] of Object.entries(ajouts)) {
      const i = Number(idx);
      if (i < 0 || i >= ch.length) throw new Error(`id ${id}: index chapitre ${i} hors limites`);
      const newHtml = insertBeforeClosing(ch[i].html, para);
      parasLen += newHtml.length - ch[i].html.length;
    }
    const after = before + chapterLen + parasLen;
    rows.push({ id, before, after, chapterLen, parasLen, note: (chapitre.html.length > 4500 || chapitre.html.length < 2500) ? '!! chapitre hors plage 2500-4500' : 'ok' });
    if (!DRY) {
      // appliquer
      ch.push({ titre: chapitre.titre, html: chapitre.html });
      for (const [idx, para] of Object.entries(ajouts)) {
        const i = Number(idx);
        ch[i].html = insertBeforeClosing(ch[i].html, para);
      }
      const search = norm(l.titre + " " + l.resume + " " + ch.map(c => c.titre + " " + c.html).join(" "));
      await updateWithRetry(id, { chapitres: JSON.stringify(ch), search });
      console.log(`id=${id} écrit (chapitre ${chapterLen} car + paragraphes ${parasLen} car)`);
    }
  }
  console.log('');
  console.log('id | avant | après | delta | chapitre | paragraphes | note');
  for (const r of rows) {
    const ok = r.after >= 29500 && r.after <= 33000;
    console.log(`${r.id} | ${r.before} | ${r.after} | +${r.after - r.before} | ${r.chapterLen ?? '-'} | ${r.parasLen ?? '-'} | ${r.note}${ok ? '' : '  <<< HORS PLAGE'}`);
  }
  const nOk = rows.filter(r => r.after >= 29500 && r.after <= 33000).length;
  console.log(`\n${nOk}/${rows.length} dans [29500, 33000] ${DRY ? '(projection DRY — rien écrit)' : '(écrit en base)'}`);
  await db.$disconnect();
}
main().catch(e => { console.error(e); process.exit(1); });
