/**
 * Task 6-b — Lot A : enrichissement des 13 livres voie="universel" aux ids les plus faibles (101 à 113).
 *
 * Livres sous le seuil 29 500 caractères : 101, 102, 103, 104, 105, 106, 108, 109, 113.
 * Chacun reçoit un chapitre final rédigé (2500 à 4500 car HTML) — et, quand le déficit l'exige,
 * des paragraphes additionnels insérés AVANT le paragraphe final « <p><strong> » de chapitres existants.
 * Livres déjà conformes (107, 110, 111, 112) : jamais touchés.
 *
 * Champ `search` régénéré selon le format vérifié exact sur les livres 107 et 110 :
 *   search = norm(titre + " " + resume + " " + chapitres.map(c => c.titre + " " + c.html).join(" "))
 *   norm = suppression des balises, entités décodées, minuscules, apostrophes -> espace,
 *          tout caractère non [a-z à-ÿ 0-9] -> espace, espaces compactées.
 *
 * Idempotent : chapitre final ajouté seulement si son titre est absent ; paragraphes ajoutés
 * seulement si leur marqueur est absent ; search toujours recalculée (opération idempotente).
 * Usage : bun prisma/audit-fix/fix-livres-eq-a.ts [--dry]
 */
import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();
const DRY = process.argv.includes("--dry");

const norm = (s: string) =>
  s.replace(/<[^>]+>/g, " ")
    .replace(/&#x27;|&#39;|&quot;|&amp;/g, " ")
    .toLowerCase()
    .replace(/['’]/g, " ")
    .replace(/[^a-zà-öø-ÿ0-9]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

type Ch = { titre: string; html: string };

function insertBeforeFinalStrong(html: string, add: string): string {
  const idx = html.lastIndexOf("<p><strong>");
  if (idx === -1) return html + "\n" + add;
  return html.slice(0, idx) + add + "\n" + html.slice(idx);
}

async function updateWithRetry(id: number, data: { chapitres: string; search: string }) {
  for (let attempt = 1; attempt <= 10; attempt++) {
    try {
      await db.livre.update({ where: { id }, data });
      return;
    } catch (e: unknown) {
      const msg = String((e as Error)?.message || e);
      if (msg.includes("locked") && attempt < 10) {
        console.log(`  verrou DB (tentative ${attempt}/10), nouvel essai dans 2 s…`);
        await new Promise((r) => setTimeout(r, 2000));
        continue;
      }
      throw e;
    }
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// CONTENUS RÉDIGÉS
// ─────────────────────────────────────────────────────────────────────────────

const CH101: Ch = {
  titre: "Cahier d'exercices — douze soirées au miroir",
  html: `<h4>Douze soirées pour tester le miroir</h4>
<p>Les chapitres précédents ont installé le geste et les trois questions. Ce cahier les met à l'épreuve : douze soirées sur deux semaines — six par semaine, le septième soir libre —, un registre de texte par soir, pour vérifier que le miroir tient partout et repérer sur quels registres votre projection travaille le plus. À la fin des douze soirées, la grille remplie dit quelque chose qu'on ne peut pas deviner à l'avance : la carte de vos touches.</p>
<h3>Le menu des douze registres</h3>
<p>Un registre par soirée, choisi la veille, pris dans ce que vous possédez déjà — aucun achat requis, aucun ordre imposé :</p>
<ul>
<li>un poème court, vingt vers au plus ;</li>
<li>une page d'essai ou un article — là où la projection se glisse dans les idées ;</li>
<li>une lettre ancienne, familiale ou publiée ;</li>
<li>une lettre administrative récente — l'exercice le plus révélateur du lot ;</li>
<li>les paroles d'une chanson, lues comme un texte ;</li>
<li>une recette de cuisine — là où la question « où me touche-t-il ? » semble absurde, et ne l'est pas toujours ;</li>
<li>le début d'un roman jamais terminé, cinq pages au plus ;</li>
<li>une page d'un journal intime ancien, le vôtre ou celui d'un autre ;</li>
<li>une fable, une maxime, une strophe traduite ;</li>
<li>la dépêche de journal la plus neutre du jour ;</li>
<li>un texte de travail écrit par vous ou pour vous — mail long, note, compte rendu ;</li>
<li>un texte choisi par quelqu'un d'autre.</li>
</ul>
<h3>La grille de suivi</h3>
<p>La grille tient sur une double page du carnet : la date ; le registre et le texte ; la question qui a travaillé le plus ; le mot souligné avec son intensité de 0 à 10 ; la projection nommée en trois mots au plus ; une case honnête, séance faite ou non. Elle se remplit en trente secondes à la fin de la soirée, jamais de mémoire le lendemain — une ligne reportée de vingt-quatre heures perd la moitié de sa précision. Le dimanche, dix minutes de relecture : entourer la projection la plus fréquente, compter les soirées faites, une ligne de synthèse en bas de page.</p>
<h3>Les trois pièges des douze soirées</h3>
<p>Le texte-ordre de mission d'abord : choisir « le texte qui devrait m'aider » au lieu du registre prévu — le miroir se met à travailler sur commande et ne renvoie plus que ce qu'on veut y voir. Le retour de l'école ensuite : expliquer le texte au lieu de le laisser toucher — la grille le repère d'elle-même, la colonne du mot souligné reste vide trois soirs de suite. L'abandon de la ligne écrite enfin quand « rien ne vient » : la ligne « rien ce soir » compte ; la grille non remplie ne compte pas — six lignes sur six par semaine, y compris les maigres, est le seul critère de réussite du cahier.</p>
<p>L'exemple de Marc, le professeur de lettres retraité : sur ses douze soirées d'octobre, la lettre administrative du jour 4 a produit la projection la plus nette — « retraite = invisibilité, 7/10 » — et la recette du jour 7 la plus surprenante : « les ingrédients me parlent des courses de ma mère, 5/10 ». La dépêche du jour 10 n'a rien donné, et la ligne l'a dit telle quelle. À la fin, sa grille nommait trois touches récurrentes : l'invisibilité, la transmission, le temps des cours — une carte plus honnête que tous ses souvenirs de lecteur.</p>
<blockquote>« Jour 4 — lettre de la caisse de retraite — question 3 — projection : l'invisibilité, 7/10 — séance faite. »</blockquote>
<p>Après les douze soirées, la dose d'entretien se réduit : trois soirées au miroir par semaine, une relecture de grille le dimanche, et un retour au menu complet une fois par saison, quand les lignes du carnet redeviennent lisses. Le cahier n'est pas une performance à refaire plus vite : c'est un instrument d'étalonnage, et un étalonnage se reprend quand les mesures commencent à mentir.</p>
<p><strong>Douze registres, une grille honnête, trois soirées par semaine ensuite : le miroir ne demande pas d'être cru — il demande d'être tenu.</strong></p>`,
};

const ADD101_A = `<p>La question se transporte aussi hors des textes choisis, sur les lectures imposées du quotidien — et c'est là qu'elle rend ses services les plus discrets. Marc l'applique depuis au courrier administratif : la lettre de la caisse de retraite relue en octobre se reformule en une phrase — « l'organisme demande deux pièces et propose un rendez-vous » — puis passe au contrôle : ai-je ajouté quelque chose ? Oui, une menace que la lettre ne contenait pas ; enlevé ? Le délai réel de réponse, qui faisait trois semaines et non six jours. La même manœuvre marche sur le mail tendu d'un collègue : reformulé en une phrase, le mail perd sa tonalité, et la réponse se rédige au lieu de se préparer mentalement toute la nuit. La reformulation ne rend pas les textes gentils — elle les rend mesurables, et un texte mesurable cesse de gouverner une soirée entière.</p>
<p>La question se prête enfin à l'échange : la reformulation à deux, vingt minutes, un texte court connu des deux. Chacun écrit sa reformulation de son côté, puis les deux se comparent phrase à phrase au texte original — la règle de l'exercice tient en une ligne : celui qui a écrit ne défend pas sa reformulation, il la compare. Le partenaire repère en général ce que l'auteur ne peut plus voir : le mot ajouté qui trahit, la nuance retournée, le silence du texte comblé. Marc l'a pratiqué avec une ancienne collègue sur la même strophe de Verlaine : leurs deux phrases divergeaient sur un seul mot — « tranquille » chez lui, « figé » chez elle — et l'écart des deux mots a dit plus sur les deux lecteurs que trente années d'explication de texte. Une fois par mois suffit ; l'exercice ne remplace pas la soirée solo, il l'étalonne.</p>
<p>Une dernière extension ferme la question : la reformulation rétrospective. En fin de semaine, relire à la suite les six phrases de reformulation inscrites au carnet — sans rouvrir les textes — produit un résumé de la semaine écrit avec ses propres mots, et ce résumé-là ne ment pas : il garde ce qui a été assez porté pour être reformulé, et laisse de côté le reste. Marc, après trois semaines de pratique, a abandonné son journal d'événements séparé : ses six phrases de fin de semaine racontaient déjà la semaine, avec moins d'effort et plus de justesse. C'est le signe que la première question a passé sa frontière — elle ne se pose plus seulement au miroir du soir, elle est devenue un style de prise de notes pour la vie entière du lecteur.</p>`;

const ADD101_B = `<p>Le balayage des quatre zones s'entraîne aussi hors de la lecture, trente secondes à la fois, parce que l'interoception se calibre par répétition et pas par intention. Aïda a pris l'habitude du balayage express avant les réunions tendues — mâchoire, gorge, poitrine, ventre, une intensité notée de tête — et a découvert que le corps répond aux textes de la journée comme aux textes lus : le mail qui s'ouvre à 9 h 12 serre la gorge au mot « réorganisation » exactement comme le mot « calme » du poème. Cette calibration diurne a un effet retour sur la séance du soir : les zones se parlent plus vite, le mot sous la sensation se repère plus tôt, et la question « où » perd son air de devinette. La règle reste celle du soir : une donnée, pas une interprétation — gorge serrée 4/10, à tel moment ; le reste se laisse travailler.</p>
<p>Les mots soulignés méritent leur propre page : une double page hebdomadaire du carnet recopie, chaque dimanche, les mots touchés de la semaine avec leur intensité. La colonne dit des choses qu'aucune soirée ne dit seule : un mot souligné quatre soirs sur six n'est plus un détail de lecture, c'est un objet qui travaille — et il ne demande rien d'autre que d'être noté : ni discussion, ni décision, la récurrence fait son œuvre en étant vue. Une seule vigilance sur cette page : le mot dont l'intensité monte au fil des semaines — de 4 à 7, puis au-delà, toujours le même — n'est plus une donnée de séance, c'est un signal. Il se porte alors hors du carnet : à un proche d'abord, à un accompagnement professionnel ensuite si la montée continue. Le miroir des mots éclaire beaucoup ; il ne doit rien enfermer — la grille repère, la personne décide.</p>
<p>La calibration de l'intensité mérite un dernier mot, parce qu'elle fait la fiabilité de toute la colonne du mot souligné. Trois paliers, écrits une fois sur la première page du carnet : de 0 à 3, la sensation se remarque seulement en cherchant ; de 4 à 6, elle se remarque d'elle-même et ne gêne pas la lecture ; à 7 et plus, elle gêne — la gorge serre jusqu'à perdre la ligne. Cette convention rend les notes comparables entre elles et entre les semaines : un 4 de novembre vaut un 4 de février, et la grille peut dire une montée sans que la montée soit un artefact de notation. Sans elle, les intensités dérivent — on finit par noter 6 ce qui en valait 4 au début, et le carnet raconte alors une aggravation qui n'a pas eu lieu. La convention tient en trois lignes ; elle vaut tous les instruments de mesure de la maison.</p>`;

const CH102: Ch = {
  titre: "Le second tour — sept portes, un texte nouveau",
  html: `<h4>Refaire le chemin avec un texte nouveau</h4>
<p>Le premier tour des sept portes s'achève toujours de la même façon : la page porte sept titres superposés, et la question suivante arrive — et maintenant ? La réponse de ce livre tient en trois mots : refaire le chemin. Le second tour reprend exactement les mêmes portes, les mêmes vingt minutes, le même écrit par porte — mais sur un texte différent, choisi selon trois critères : un registre éloigné du premier (un poème puis une page de carnet, ou l'inverse), une longueur comparable, et un texte qu'on n'a jamais expliqué à personne. Trois à quatre semaines séparent les deux tours : le délai laisse le premier chemin se déposer sans le sacraliser.</p>
<h3>Ce qui change au second tour</h3>
<p>Le protocole ne change pas — le lecteur a changé, et les portes le révèlent autrement. Cinq différences reviennent presque chez tous les lecteurs :</p>
<ul>
<li>à la porte 1, le mot se laisse repérer plus vite — l'œil a appris à s'arrêter, et le choix devient plus net, moins défensif ;</li>
<li>à la porte 3, les silences se tiennent plus naturellement — trois secondes ne coûtent plus d'effort, et l'écrit porte sur autre chose que la difficulté de se taire ;</li>
<li>à la porte 6, la mémoire ouvre souvent sur le premier texte — noter l'intrusion en une ligne, puis revenir au texte du tour ;</li>
<li>à la porte 7, les phrases d'avenir se lisent avec l'expérience du premier tour — on sait désormais ce qu'une phrase autorisée peut déclencher ;</li>
<li>l'écrit de chaque porte tient en plus court — pas par paresse : par précision.</li>
</ul>
<h3>La relecture comparée des deux pages</h3>
<p>Le soir de la septième porte du second tour, vingt minutes supplémentaires sont prévues pour la seule relecture comparée : poser les deux pages côte à côte, porte par porte, et répondre par écrit à trois questions. Où mes choix de mots se ressemblent-ils d'un texte à l'autre ? Quelles portes ont travaillé plus vite au second tour, et lesquelles plus lentement ? Et la question centrale : qu'est-ce que les deux textes ont eu en commun de me toucher — puisque le commun entre deux textes choisis à trois semaines d'écart appartient au lecteur, pas aux textes. Cette page comparée, datée, devient la meilleure photographie du déplacement : elle ne juge pas la progression, elle la montre.</p>
<p>Thomas, l'infirmier de réanimation du premier chapitre, a fait son second tour en janvier avec un extrait de carnet de service relu dix ans après. À la porte 4, son premier tour avait retenu l'image d'une fenêtre ; le second a retenu la poignée d'une porte de chambre. La comparaison des deux pages lui a dit la seule chose qu'aucun des deux tours ne disait séparément : ses images étaient presque toutes des seuils — des passages entre deux pièces, deux états. La page comparée, écrit-il, « m'a montré mon regard, pas mes lectures ».</p>
<h3>Les trois pièges du second tour</h3>
<ul>
<li>refaire le premier texte au lieu d'un neuf — le chemin connu rassure, mais la comparaison exige deux textes ; un troisième tour du premier texte reste possible, il se reporte seulement après le second ;</li>
<li>mélanger deux portes en une soirée pour aller plus vite — sept soirées, sept portes : l'économie de temps coûte le chemin entier ;</li>
<li>considérer l'écrit « déjà fait » — la porte ne se traverse pas en se souvenant de ce qu'on a écrit : elle se traverse en écrivant ce soir.</li>
</ul>
<p>La dose ensuite : un tour complet par saison au maximum — quatre par an, pas davantage. Entre les tours, les écrits nourrissent les autres pratiques de la bibliothèque : les pages de mots alimentent le journal des images, les silences rejoignent la lecture lente, et la page comparée de chaque tour s'archive dans le carnet, un an après l'autre. La valeur du chemin ne se mesure pas à l'intensité d'une soirée : elle s'accumule, saison après saison, en pages que personne d'autre n'aurait pu écrire.</p>
<blockquote>« Second tour, porte 4 : la poignée de la chambre 12. Premier tour : la fenêtre. Deux seuils — le regard est un passage, pas un paysage. »</blockquote>
<p><strong>Le chemin ne se refait pas pour le reproduire : il se refait pour que la comparaison des deux passages vous montre votre propre déplacement.</strong></p>`,
};

const ADD102_A = `<p>La porte 1 continue de travailler après la soirée : le mot choisi réapparaît le lendemain, dans un mail, une conversation, un panneau — trois fois en moyenne pour un mot bien tenu. Léa a croisé « biseau » dès le lendemain dans une revue de graphisme, puis dans la bouche d'un client qui parlait de « faire biseau » sur une maquette. La consigne est de noter ces retours en une ligne sous le titre du mot, avec la date : c'est l'effet d'amorçage lexical — l'attention posée quinze minutes sur un mot le rend visible dans le monde, et chaque retour noté prolonge la porte au-delà de ses vingt minutes sans coût. Les retours ne s'interprètent pas le jour même ; ils s'accumulent en bas de page comme un relevé d'exposition du mot au monde.</p>
<p>Au fil des tours, une page supplémentaire se révèle utile : la liste des mots retenus — un par porte 1 traversée, avec la date et le texte. Relise tous les trois mois, ces mots racontent une saison d'attention : les métiers y reviennent par périodes, les lieux, les matières. La lecture de la liste a une seule règle : ne pas chercher un sens unique — la liste est un relevé, pas un diagnostic. Léa relit sa page deux fois par an ; elle y voit « biseau », « drupe », « contre-jour » et une période entière de mots de plomb et d'étain, celle où son atelier changeait de main-d'œuvre. Ce que la page dit, elle ne le dit qu'à qui l'a écrite — c'est le privilège discret des carnets tenus longtemps.</p>`;

const ADD102_B = `<p>La porte 3 se transporte dans une conversation, une fois par jour au plus : trois secondes réelles avant de répondre — comptées, comme au texte. Madeleine l'a essayée au téléphone avec sa petite-fille, la seule personne de la famille qui parle encore assez lentement pour que les silences existent ; le premier soir, elle entendit dans l'intervalle une question qu'elle avait manquée dix ans de suite : l'enfant ne demandait pas conseil, elle demandait à continuer. Le silence de la porte 3, appliqué aux vivants, change la taille de ce qu'on reçoit — et il coûte exactement trois secondes. Le carnet note la version conversationnelle en une ligne à part : heure, personne, ce que le silence a contenu ; une seule par jour, le surplus tuerait l'exercice.</p>
<p>La limite se formule sans détour : le silence transporté n'est pas une technique de séduction ni un pouvoir d'attente — l'interlocuteur sent immédiatement l'attente calculée, et la conversation devient un examen dont il ne sait pas qu'il le passe. La porte 3 se tient pour soi, jamais contre l'autre : si le silence sert à faire mouche, à peser, à rendre l'autre inquiet, il n'appartient plus au chemin des sept portes — il appartient à la stratégie, et le chemin n'y a rien à gagner. Madeleine a résumé la règle dans son carnet : « trois secondes pour entendre, pas pour gagner ». La porte se ferme quand l'usage change de côté.</p>`;

const CH103: Ch = {
  titre: "Atelier — une semaine de lecture mesurée",
  html: `<h4>Sept soirées pour régler le frein</h4>
<p>Les chapitres précédents donnent chaque réglage séparément — respiration 4-6, posture, voix basse, protocole d'arrêt, mesure au pouls. Cet atelier les assemble en une semaine unique, sept soirées, un réglage testé par soir, avec des mesures honnêtes. Le matériel tient dans une main : un carnet, un chronomètre ou une montre qui compte le pouls, la lampe, et un texte court déjà connu — la semaine d'atelier ne découvre pas de textes, elle règle le corps qui les lit. La consigne d'ensemble : une seule mesure par soirée, jamais deux — la mesure n'est pas un score, c'est un repère.</p>
<h3>Le déroulé des sept soirées</h3>
<ul>
<li>Jour 1 — la donnée de départ : lecture normale, aucun réglage, pouls avant et après, tension globale 0-10 avant et après ; cette soirée ne s'améliore pas, elle sert de témoin.</li>
<li>Jour 2 — la posture seule : les trois réglages de la chaise, rien d'autre ; mesures identiques au jour 1.</li>
<li>Jour 3 — la respiration 4-6 seule : six minutes de réglage du souffle avant la lecture, puis lecture posturale ordinaire.</li>
<li>Jour 4 — la voix basse seule : dix minutes murmurées, posture ordinaire — le frein vocal se teste isolé.</li>
<li>Jour 5 — la combinaison : posture, souffle et voix basse ensemble, le texte du jour 1 à nouveau — c'est la soirée la plus instructive de la semaine.</li>
<li>Jour 6 — le texte qui accélère : un texte court réputé agaçant, protocole d'arrêt appliqué dès le premier signe ; l'objectif n'est pas de finir le texte.</li>
<li>Jour 7 — la lecture allongée du soir : le réglage du lit, dix à vingt minutes, sans mesure du pouls — la dernière soirée mesure le sommeil, pas la fréquence.</li>
</ul>
<h3>La grille de la semaine</h3>
<p>La grille tient sur une page : sept lignes, cinq colonnes — jour, réglage testé, pouls avant, pouls après, tension 0-10. Un résultat honnête ressemble à ceci : des écarts de trois à huit battements entre avant et après les soirées réglées, pas trente ; la lecture n'est pas une manœuvre de descente d'urgence, c'est un frein doux, et un frein doux se voit peu par soir et beaucoup par semaine. La tension 0-10 bouge souvent avant le pouls : une soirée peut finir au même pouls avec deux points de tension en moins — c'est un résultat, pas un échec de mesure.</p>
<h3>Les pièges et le cadre de sécurité</h3>
<ul>
<li>mesurer toute la semaine entière, plusieurs fois par soir — la mesure répétée transforme l'atelier en examen et relance l'alerte qu'il est censé freiner ;</li>
<li>viser la descente parfaite — un soir où le pouls monte en lisant est une donnée précieuse, pas une faute ; le jour 6 existe précisément pour l'observer ;</li>
<li>continuer malgré un malaise — vertige, douleur, palpitation inhabituelle : la soirée s'arrête, et ces signaux appellent un avis médical avant toute reprise.</li>
</ul>
<p>Ce livre accompagne un suivi médical et ne le remplace pas : les mesures de l'atelier éclairent des soirées ordinaires, elles ne diagnostiquent rien et ne traitent rien. Un pouls qui reste haut plusieurs soirs de suite, des palpitations régulières ou une anxiété qui ne descend plus se portent d'abord à un médecin — le frein de lecture prend le relais ensuite, pas avant.</p>
<p>Brigitte, la caissière du premier chapitre, a tenu sa semaine en janvier. Son jour 1 : 82 puis 78, tension 6. Son jour 5, la combinaison : 84 puis 71, tension 3 — « la même page que le jour 1, et le corps n'était pas dans la même pièce », écrit-elle dans la grille. Le jour 6 s'est arrêté à la deuxième phrase du texte agaçant, comme prévu. Elle a gardé de la semaine deux soirées réglées par semaine et une mesure le dimanche : la dose d'entretien, et rien de plus.</p>
<blockquote>« Jour 5 — posture + 4-6 + voix basse — pouls 84 puis 71 — tension 6 puis 3. La même page, un autre corps. »</blockquote>
<p><strong>Une semaine pour régler le frein, deux soirées par semaine pour l'entretenir : la mesure ne fait pas la descente — elle la rend visible.</strong></p>`,
};

const ADD103_A = `<p>Le réglage de trente secondes se transporte dans la journée, sur les tâches d'écran longues — c'est son meilleur rendement caché. Françoise l'applique depuis au tri du courrier associatif qu'elle traitait voûtée sur la table du salon : assise sur les ischions, courrier surélevé contre le dossier d'une chaise renversée, pieds à plat — la même séance posturale qu'à la lecture, trente secondes avant de commencer. La nuque raide du soir a perdu la moitié de ses causes en une semaine, et la lecture n'est plus la seule heure de la journée où le corps se tient droit. La règle du transfert tient en une ligne : un réglage par jour, choisi la veille, sur la tâche la plus longue — le corps apprend la posture sur les usages réels, pas sur les principes.</p>
<p>Les accessoires se choisissent après la semaine d'essai, jamais avant — le besoin réel se voit dans la grille, pas dans le catalogue. Ce qui revient utile et coûte presque rien : deux ou trois coussins durs pour surélever le texte, un plan incliné fait maison — une planche solide appuyée sur un gros livre —, la couverture lourde de Françoise sur les jambes. Ce qui sert rarement : le fauteuil de lecture neuf acheté avant les réglages, la lampe de luxe, l'application de posture qui sonne — le corps n'a besoin que de trois appuis et d'une respiration libre, et l'accessoire qui remplace les réglages n'a jamais remplacé les réglages. L'ordre est sans exception : réglages une semaine, grille remplie, puis l'accessoire que la grille réclame — et s'il n'en réclame aucun, la chaise ordinaire suffisait depuis le début.</p>`;

const ADD103_B = `<p>Le frein vocal se transporte dans la journée avec le même rendement que la posture : parler plus bas et plus lent là où la voix monte. Julien l'a testé en comité technique — la réunion qu'il quittait toujours avec la mâchoire serrée : voix descendue d'un ton, débit coupé de moitié sur la première intervention, et un phénomène qu'il n'avait pas prévu, la réunion s'est réglée sur lui — deux collègues ont parlé plus lentement à leur tour. La voix basse est contagieuse dans les deux sens ; la vitesse aussi. Celui qui règle sa voix le matin a souvent moins besoin de frein le soir. Un transfert par jour, choisi la veille : une intervention, un message vocal enregistré murmuré, une consigne donnée à voix basse ; le carnet note la ligne en bas de page, sans analyse.</p>
<p>La limite du frein vocal se formule au texte difficile : la voix ne sert pas à passer à côté. Si le texte serre la gorge — un passage qui touche, une lettre qui rouvre —, murmuré encore plus bas ne fait qu'avaler le texte en silence : c'est le signal du protocole d'arrêt du chapitre 5, pas une invitation à descendre le volume. La distinction est simple et se vérifie au corps : le frein travaille quand la voix ralentit un corps disponible ; il se retourne quand la voix cache ce qu'un texte a soulevé. Julien a rencontré le cas sur la lettre d'un ancien collègue décédé : murmurée, la lettre glissait ; arrêtée à la deuxième phrase, posée sur la table, reprise le lendemain à voix haute — elle a été lue. La voix freine la vitesse ; elle ne freine pas ce que le texte a le droit de faire.</p>`;

const CH104: Ch = {
  titre: "La semaine qui suit — le carnet d'après",
  html: `<h4>Les jours 41 à 60 — quitter le protocole sans le perdre</h4>
<p>Le quarantième jour arrive toujours de façon surprenante : le protocole tient, les jalons sont passés, et la question qui suit n'est pas « comment continuer » mais « comment quitter sans tout perdre ». Cette semaine qui suit ne prolonge pas le protocole de quarante jours — elle le transforme. La règle générale : tout ce qui portait la reconstruction se réduit d'un tiers, et ce qui n'a pas servi repose. La tentation opposée — tout arrêter net, ranger le carnet, reprendre la vie d'avant — se paie régulièrement : trois à six semaines plus tard, les jours perdent de nouveau leur forme, sans raison apparente et sans réserve où puiser.</p>
<h3>La semaine des jours 41 à 47</h3>
<ul>
<li>jour 41 — trier la bibliothèque des dix-huit textes en deux piles : six textes gardés à portée de main (ceux qui ont le plus travaillé, vérifiable au journal), douze en repos dans une chemise fermée ;</li>
<li>jour 42 — réduire la dose : deux séances par semaine au lieu de trois, dix minutes au lieu de quinze ; le geste réduit se maintient des années, la dose pleine n'a jamais été un état permanent ;</li>
<li>jour 43 — écrire la lettre des quarante jours : une page datée, à soi, sur ce qui a bougé depuis le jour 1 ; elle se relit aux jours penchés, elle ne s'envoie à personne ;</li>
<li>jour 45 — fixer le rendez-vous mensuel : une date fixe par mois, vingt minutes, inscrite à l'agenda de l'année comme un rendez-vous de travail ;</li>
<li>jour 47 — une ligne dans le journal : « le protocole passe en mode entretien » — la ligne ferme la phase et ouvre la suivante, sans cérémonie.</li>
</ul>
<h3>Le rendez-vous mensuel</h3>
<p>Le rendez-vous tient en vingt minutes, toujours le même jour du mois : relire un seul texte de la pile des six, écrire la ligne datée du jour, et décider d'une seule chose — ramener un texte de la pile de repos, ou pas. La pile des six se renouvelle lentement : un texte qui ne touche plus deux mois de suite s'échange contre un des douze, et l'échange se note. Le rendez-vous mensuel n'est pas une obligation morale : c'est la pompe du dispositif — sans lui, la bibliothèque de reconstruction devient un rayon poussiéreux, et la réserve des soirs penchés se vide sans prévenir.</p>
<p>Élodie, la comptable du premier chapitre, a fait sa semaine qui suit en avril-mai. Sa lettre des quarante jours tient en une page et demie ; sa phrase la plus honnête : « les jours ont repris une forme avant que je comprenne que c'étaient les textes qui la donnaient ». Sa pile des six compte trois poèmes, une lettre de sa grand-mère et deux pages d'essai ; le rendez-vous mensuel s'est posé le premier samedi, 11 heures, dans le café où elle ne pouvait pas entrer au jour 3 — le détail n'est pas anodin : les lieux aussi se reconstruisent, et le journal le note quand ça arrive.</p>
<h3>Les signaux d'un retour de vague</h3>
<ul>
<li>deux semaines consécutives sans aucune séance — le geste réduit a sauté, et le journal ne le dit pas encore ;</li>
<li>la relecture d'un texte ramène l'épreuve à chaque fois, sans passer par le présent ;</li>
<li>les journées perdent de nouveau leur squelette — réveils qui glissent, repas debout, soirées évaporées.</li>
</ul>
<p>Deux signaux sur trois : on repasse temporairement en protocole complet — trois séances par semaine, les dix-huit textes rouverts, quatre semaines — et le retour en entretien se refait par la même semaine qui suit. Une précision de cadre, dite simplement : ce livre accompagne une reconstruction ordinaire et ne remplace pas un accompagnement. Un deuil qui ne passe pas, des pensées noires qui s'installent, une impossibilité de fonctionner qui dure : ces signaux appellent un accompagnement professionnel, et la bibliothèque de reconstruction continue à côté, jamais à la place.</p>
<blockquote>« 3 mai, 11 h, café de la gare — relu la lettre de Mamie — ligne du jour : je suis entrée en me disant que c'était un autre lieu. Il ne l'était plus. »</blockquote>
<p><strong>La reconstruction se termine par un protocole réduit, pas par un arrêt : six textes, un rendez-vous mensuel, une lettre datée — la réserve reste ouverte.</strong></p>`,
};

const CH105: Ch = {
  titre: "Cahier d'exercices — trente jours d'images",
  html: `<h4>Un mois pour laisser la mémoire se former</h4>
<p>Les chapitres précédents ont installé le geste — prélever, décrire, relier, relire. Ce cahier l'étire sur trente jours, une compétence par semaine, avec la même règle de dosage du début : une image par jour, cinq à sept minutes, jamais plus. Le mois ne rend pas le journal plus fort : il rend le lecteur plus précis. À la fin des trente jours, le carnet contient environ vingt-cinq images datées, une banque relue une fois, et trois fiches-refuge choisies — l'équipement minimum qu'appelait le chapitre final.</p>
<h3>Les quatre semaines du mois</h3>
<ul>
<li>Semaine 1 — prélever seulement : l'image et deux lignes, la date ; aucune interprétation, même si elle vient : elle se note d'une croix en marge et se laisse là — l'ordre du journal est sa seule loi ferme.</li>
<li>Semaine 2 — décrire en précisant : chaque description remplace un adjectif général par un mot de matière, de lumière ou de position — « belle lampe » devient « laiton terni, abat-jour décentré » ; le nombre de mots ne monte pas : leur précision, si.</li>
<li>Semaine 3 — relier : la question du lien arrive — à quel moment de ma journée cette image répond-elle ? ; la réponse peut être « à aucun » : notée telle quelle, elle garde le journal honnête.</li>
<li>Semaine 4 — relire : la première banque d'images le dimanche (trente minutes), le choix de trois fiches-refuge — les images où le corps se détend en les relisant —, et leur recopie sur trois pages marquées d'un signe.</li>
</ul>
<h3>La grille du mois</h3>
<p>Une page en tête du carnet porte la grille des trente jours : quatre colonnes — la date, l'image résumée en trois mots, le mot précis ajouté cette semaine, le moment relié ou « aucun ». La grille ne se remplit pas tous les soirs : deux fois par semaine, cinq minutes, elle se met à jour depuis le carnet lui-même — la grille est un index, pas une seconde écriture. Les cases vides se laissent vides : un mois honnête compte des soirs sans image, et une grille qui maquillerait les soirs ratés ferait perdre au journal sa seule richesse, la datation vraie.</p>
<h3>Les trois pièges du mois</h3>
<ul>
<li>interpréter dès la semaine 1 — le lien trop tôt fabrique des images-obéissance qui disent ce qu'on voulait entendre ;</li>
<li>collectionner les images esthétiques — le critère du prélèvement est la trace, pas la beauté ; une image banale qui marque vaut trois beaux paysages oubliés ;</li>
<li>transformer la description en poème — la semaine 2 précise les mots, elle ne les ornemente : le style appartient aux textes lus, la précision au carnet.</li>
</ul>
<p>Le mois de Juliette, l'assistante vétérinaire du premier chapitre, s'est passé en octobre. Sa semaine 2 a remplacé « jolie lampe-tempête » par « laiton terni, reflet coupé en deux par la rondeur du verre » — et c'est en précisant ce reflet qu'elle a reconnu, semaine 3, le bistrot où son père l'attendait le jeudi. La fiche-refuge qu'elle a recopiée en semaine 4 porte cette image-là, datée du 14 octobre, reliée « au bar du Lion, jeudis 18 h ». Elle la relit depuis quand les gardes de nuit pèsent : l'image travaille, sans qu'aucune séance ne soit nécessaire.</p>
<blockquote>« 14 octobre — lampe-tempête, laiton terni, reflet coupé en deux — reliée : le bar du Lion, les jeudis de mon père. »</blockquote>
<p>Après le mois, la dose d'entretien : trois lignes d'image par semaine au lieu de sept, la banque relue le premier dimanche de chaque mois, et les fiches-refuge à leur place — la réserve des soirs lourds décrite au chapitre 7. Le mois se refait une fois par an, quand les descriptions redeviennent générales : la précision s'use plus vite que le geste, et trente jours suffisent toujours à la repolir.</p>
<p><strong>Trente jours, une compétence par semaine, une image par soir : la mémoire qui reste ne se force pas — elle se date.</strong></p>`,
};

const ADD105_A = `<p>L'image se prélève aussi hors de la lecture, quand la journée laisse plus de trace que la page : le couloir de la clinique à 23 heures, la buée sur la vitre du terminus, la lumière d'un escalier de parking. La règle du journal reste la même — une image par jour, deux lignes, la date — avec une nuance : l'image lue se préfère quand il y en a une, parce qu'elle arrive préparée par le texte et se revoit avec lui ; l'image du jour remplit la ligne quand la lecture n'a rien laissé. Le carnet reste un journal de lecteur à un détail près : il admet que certaines soirées, la seule lecture honnête soit celle du monde. Hervé a rempli trois lignes d'octobre ainsi — le dos du chien au feu rouge compte, écrit-il, « comme une page ».</p>
<p>La mémoire datée finit par mesurer autre chose que des lectures : à un an de tenue, relire le carnet raconte l'année mieux qu'un agenda, parce que les images datées marquent des états, pas des événements. On y voit l'automne où toutes les images étaient des fenêtres fermées, le printemps où elles rouvrirent, la saison des cuisines, celle des gares. Ce relevé d'états a un usage pratique : le relire avant les périodes lourdes — un déménagement, un hiver connu difficile, une charge de travail annoncée — rappelle que les époques d'images se sont toujours succédé, et que la présente ne durera pas au rythme où elle pèse. Le journal des images ne prédit rien : il prouve, par dates, que ça a bougé chaque fois.</p>`;

const ADD105_B = `<p>Les images en surnombre — celles notées en demi-ligne entre parenthèses — demandent un traitement fixe : dix minutes le dimanche, relire les parenthèses de la semaine, promouvoir au plus une image à la ligne pleine, laisser les autres s'effacer sans regret. L'effacement est ce qui rend le journal infini : le stock d'images à venir ne s'épuise jamais, donc une image laissée en parenthèses n'est pas une perte — c'est une image à qui on a donné une adresse et la liberté de revenir. Hervé a promu ainsi, un dimanche de novembre, l'image de la buée autour de la truffe, prélevée au jour 4 : passée en ligne pleine, elle est devenue deux semaines plus tard la première image reliée de son carnet — la banquette arrière, les feux, le chien qui attendait. Les parenthèses servent de vivier ; elles ne servent jamais de devoir.</p>
<p>Les soirs sans lecture ont leur protocole : le soir où la journée a été lourde et la lecture absente, l'image de la journée elle-même remplit la ligne — « le couloir du service, 23 h 10, la porte de la chambre 12 entrouverte ». La règle « rien ce soir » reste valable les autres soirs ; mais le soir lourd a souvent laissé une image plus forte qu'un livre, et la noter garde la continuité du geste là où elle compte le plus. Le carnet observe, il ne soigne pas : la ligne du soir lourd ne sera pas reliée, interprétée, relue — elle sera là, datée, et c'est déjà son travail. Juliette a noté ainsi trois images de garde en octobre ; aucune n'est devenue fiche-refuge, et le carnet s'en porte très bien : toutes les images ne sont pas destinées à revenir — certaines servent juste à ce que le soir ait un point de dépôt.</p>`;

const CH106: Ch = {
  titre: "Passage à la pratique — le carnet relié",
  html: `<h4>Un carnet qui se tient en quinze minutes</h4>
<p>Les chapitres précédents ont établi les quatre questions, leur ordre et leur cadence. Ce passage à la pratique installe leur contenant : le carnet relié, une double page par soir, la même mise en page pendant des mois. Le choix du contenant n'est pas décoratif — l'examen écrit vit ou meurt par sa logistique : un carnet éparpillé dans trois supports ne tient pas trois semaines, un carnet unique relié tient des années. Format conseillé : un cahier relié de petit format, une double page par soir — à gauche les questions 1 et 2, à droite les questions 3 et 4, la date en tête de page. La mise en page se fixe une fois et ne se repense plus : la constance du cadre est ce qui laisse l'esprit travailler sur le fond.</p>
<h3>La page type, remplie</h3>
<p>La page de Nadia, un mercredi de janvier, montre le gabarit complet. Question 1, l'état daté — trois lignes, pas davantage : « 22 h 10 — fatigue de service, mais le corps est calme ; la nuit d'hier a compté. » Question 2, le texte comme témoin — une phrase : « le passage relu parlait de veilles partagées ; c'est la partie que je rends mal ce mois-ci. » Question 3, le changement nommé — une phrase : « l'état du soir est moins alarmé qu'au 3 janvier — la mesure du chapitre 2 le dit aussi. » Question 4, l'écrit du lendemain — une ligne datée : « demain 12 h 40 : cinq minutes dehors avant le service de nuit. » Quinze minutes au total, quatre blocs, aucune page étoilée : le gabarit est fait pour les soirs ordinaires, c'est lui qui tient l'année.</p>
<h3>La revue du dimanche</h3>
<p>Le dimanche soir, quinze minutes supplémentaires : relire les sept doubles pages de la semaine, entourer ce qui revient — un état, un texte témoin, une écrit du lendemain jamais faite — et écrire une ligne de synthèse en bas de la dernière page. La revue ne cherche pas des causes : elle relève des récurrences. Un état entouré trois fois dans la semaine devient un objet observable la semaine suivante ; une écrit du lendemain jamais honorée dit un engagement chronique au-dessus des forces réelles — la revue le rend visible, la semaine suivante en décide ou le réduit. La ligne de synthèse, elle, s'accumule : au bout d'un trimestre, relire treize lignes de dimanche raconte mieux le trimestre que treize semaines de nuits.</p>
<h3>Les trois pièges du carnet relié</h3>
<ul>
<li>faire les quatre questions de tête — l'écrit est la méthode, pas la trace de la méthode : le point de tête tourne en rond, c'est exactement ce que le chapitre 1 a démontré ;</li>
<li>déplacer l'ordre des questions — l'état avant le texte, le changement avant l'état : chaque inversion remet le tribunal intérieur à la place du dépôt ;</li>
<li>transformer la question 1 en catharsis — trois lignes, daté : l'état s'écrit, il ne s'étale ; le reste du soir appartient aux questions suivantes.</li>
</ul>
<p>La version courte existe pour les soirs pressés : six minutes, deux questions — l'état daté et l'écrit du lendemain. Elle se pratique au maximum deux soirs par semaine, jamais en série : une semaine entière en version courte perdrait la question 2, et avec elle le texte comme témoin — le cœur du dispositif. Après un mois de carnet tenu, l'examen partagé du dernier chapitre peut entrer en jeu : une séance lue à voix haute devant un témoin qui ne conseille pas. Le carnet relié devient alors ce qu'il était déjà : une pratique tenue, datée, vérifiable — par soi, puis à deux.</p>
<blockquote>« Semaine du 15 janvier — récurrence entourée : "cinq minutes dehors" honorée 2 soirs sur 5. Synthèse : l'engagement est bon, l'horaire ne l'est pas. »</blockquote>
<p><strong>Quatre questions, une double page, quinze minutes, un dimanche de revue : l'examen ne demande pas de la force — il demande un carnet qui ne change pas.</strong></p>`,
};

const CH108: Ch = {
  titre: "Atelier — monter l'échelle sans se précipiter",
  html: `<h4>Une échelle qui se travaille, pas qui se subit</h4>
<p>Le livre a posé la boucle de la peur, l'échelle des dix situations, le frein respiratoire et la règle des trois répétitions. Cet atelier les assemble autour d'une seule échelle, la vôtre, et la fait monter cran par cran à un rythme dicté par les faits, jamais par l'impatience ni par la peur. Le principe du travail : une situation à la fois, deux ateliers par semaine, une mesure avant chaque marche et une après — l'exposition douce est une expérience vérifiée, et une expérience ne se vérifie qu'avec des données écrites. Le matériel : le journal d'exposition du chapitre 5, l'échelle sur une page, le protocole 4-6 sous la main.</p>
<h3>L'échelle de Marc, remplie</h3>
<p>L'échelle de Marc — le chargé de clientèle du premier chapitre, la visite à Dijon — montre un gabarit concret. Dix situations notées de 0 à 100, du plus soutenable au plus redouté : regarder des photos du tunnel de la ligne (10) ; regarder une vidéo de trajet complet en accéléré (20) ; écouter l'annonce d'un train en gare sans le prendre (30) ; faire un trajet court sans tunnel (40) ; entrer dans un train à quai et en sortir avant le départ (50) ; traverser un tunnel court en voiture (60) ; faire deux stations sous le tunnel de nuit (70) ; traverser le tunnel en train de jour, coupure à mi-parcours prévue (80) ; traverser le tunnel sans coupure (90) ; faire le trajet Dijon complet, aller-retour (100). Les cotes sont les siennes : une échelle se remplit à la main, en une heure, et les chiffres ne se négocient pas ensuite — ils se corrigent seulement au retour de l'expérience.</p>
<h3>La séance d'atelier, minute par minute</h3>
<ul>
<li>dix minutes de revue du journal — la dernière marche faite, sa cote avant/après, l'état du jour ;</li>
<li>vingt-cinq minutes de répétitions — la marche en cours, deux à trois fois, protocole 4-6 en entrée, sans jamais se rassurer autrement que par la mesure ;</li>
<li>dix minutes de mesure — tension 0-10 et pouls avant la première répétition, après la dernière ; les deux chiffres s'écrivent sur place, pas de mémoire ;</li>
<li>cinq minutes de décision — trois répétitions sous le seuil personnel (tension 4 ou moins en fin de marche) : cran suivant prévu ; sinon : même cran au prochain atelier ;</li>
<li>dix minutes de journal — la ligne datée de la marche, ses chiffres, une phrase.</li>
</ul>
<h3>Les trois pièges de l'atelier</h3>
<ul>
<li>l'évitement subtil dans la marche — le téléphone en main « pour vérifier l'horaire », la personne-sécurité non déclarée, la fenêtre regardée en boucle : la marche se fait, mais l'expérience n'est plus vérifiée ; le piège se note tel quel dans le journal, il ne se pénalise pas ;</li>
<li>monter un cran avant trois répétitions — la règle des trois est ce qui distingue l'exposition de la bravoure ; le courage qui devance la règle paie sa vitesse en rechute ;</li>
<li>vivre la rechute comme un échec — la courbe réelle descend en escaliers et remonte parfois ; un cran repris deux semaines plus tard est le cours normal du travail, pas sa faillite.</li>
</ul>
<p>Le cadre de sécurité se dit d'une phrase : ce livre accompagne un travail d'exposition ordinaire et ne remplace pas un accompagnement. Quand la peur organise plus de trois domaines de la vie, quand une marche reste infranchissable six semaines durant, quand des crises de souffle ou de palpitations surviennent hors des situations travaillées — un accompagnement professionnel passe devant l'échelle, et l'atelier continue à côté s'il est utile, jamais à la place.</p>
<p>Le rituel ensuite : quand le cran 100 est fait et vérifié — deux répétitions supplémentaires à une semaine d'écart —, l'entretien prend le relais : une exposition par mois dans la situation travaillée, la mesure qui continue, et la règle de reprise connue. Marc a fini son échelle fin mai ; le trajet Dijon du 28 mars s'était fait à la cote 80 puis 100, coupure prévue puis sans coupure. Sa ligne du journal final : « le tunnel fait quatre kilomètres — il m'a repris trois ans et me rend six ateliers. Le calcul me va. »</p>
<blockquote>« 21 mars, 3e répétition, tunnel de jour — tension avant 7/10, après 3/10 — le wagon roulait et je suis resté sur la même phrase du protocole. »</blockquote>
<p><strong>L'échelle ne se subit pas, elle se monte — trois répétitions par cran, deux ateliers par semaine, des chiffres écrits sur place : la peur démonte aussi vite qu'elle se vérifie.</strong></p>`,
};

const CH109: Ch = {
  titre: "La semaine qui suit — l'entretien du creux",
  html: `<h4>Après la vague — entretenir sans surveiller</h4>
<p>Les chapitres précédents ont appris à habiter le creux : la vague chronométrée, l'activation douce, le journal, l'hygiène, la phrase aux proches. Cette semaine qui suit ne prolonge pas la convalescence — elle l'entretient. La nuance est importante : surveiller le creux, c'est le scanner plusieurs fois par jour et relancer l'inquiétude ; l'entretenir, c'est deux gestes par jour choisis à froid et un dimanche de revue, et rien entre les deux. Le creux a le droit de continuer son travail sans être observé en continu ; les outils restent posés à leur place, prêts, non déclenchés.</p>
<h3>La semaine d'entretien</h3>
<ul>
<li>programmer les cinq gestes d'activation à froid — dans l'agenda du dimanche soir, deux gestes par jour choisis à froid, jamais le matin dans l'humeur du jour ;</li>
<li>tenir le journal de la vague — une ligne par jour : heure, intensité 0-10, déclencheur s'il y en a un ;</li>
<li>répéter la phrase aux proches une fois, à voix basse, seule — la phrase honnête s'use si elle n'est pas dite ; elle se répare en répétition ;</li>
<li>choisir une seule correction d'hygiène du creux pour la semaine — le coucher, les écrans du soir ou l'alcool : une à la fois, les trois ensemble ne tiennent pas trois jours ;</li>
<li>poser la revue du dimanche — vingt minutes, datées, comme un rendez-vous de travail.</li>
</ul>
<h3>La revue du dimanche, vingt minutes</h3>
<p>La revue relit les sept lignes de la vague et calcule une seule chose : l'intensité moyenne de la semaine, comparée à celle d'avant. Elle fait ensuite une décision écrite : continuer l'entretien — deux gestes par jour, la ligne du soir — ou repasser quelques jours en activation renforcée si la moyenne a monté de deux points ou plus. La revue ne cherche pas les causes : elle règle la dose. C'est la même logique que le journal de la vague, transposée au rythme d'une semaine — le creux se suit à la semaine, pas à l'humeur du matin.</p>
<p>Élise, la bibliothécaire du premier chapitre, a tenu sa première semaine d'entretien au début mars, un mois après la signature. Sa moyenne est passée de 7 à 5 sur la semaine ; son geste le plus utile, écrit-elle, fut le moins spectaculaire — le coucher ramené à 23 heures, sa correction d'hygiène unique. Sa ligne du dimanche : « le creux travaille encore, mais je ne le surveille plus : je l'entretiens. » La phrase aux proches, répétée le lundi à voix basse dans la cuisine, a servi le jeudi à sa sœur, presque telle quelle.</p>
<h3>Le seuil qui ne se négocie pas</h3>
<p>Le rappel du dernier chapitre garde sa place ici, parce que l'entretien est justement le moment où l'on oublie les seuils : trois semaines de creux sans aucune fenêtre, des pensées noires qui s'installent, un corps qui décroche — ces signaux passent devant tout entretien, et l'appel à un accompagnement professionnel est le geste compétent, pas la capitulation. Ce livre accompagne le suivi quand il existe et ne le remplace jamais : l'entretien entretient une tristesse qui travaille ; il n'entretient pas un creux qui s'installe sans fenêtre — les deux se distinguent précisément par les seuils, et les seuils s'écrivent.</p>
<blockquote>« Dimanche, revue de semaine — moyenne 5 (7 la semaine passée) — décision : entretien maintenu, correction d'hygiène : coucher à 23 h. »</blockquote>
<p><strong>L'entretien du creux tient en deux gestes par jour, une ligne par soir et vingt minutes le dimanche : la vague se laisse travailler quand on cesse de la scanner.</strong></p>`,
};

const CH113: Ch = {
  titre: "Passage à la pratique — le plan de tenue sur une page",
  html: `<h4>Une page, quatre rubriques, un rendez-vous mensuel</h4>
<p>Le livre a posé l'économie de la charge : les trois seuils, le cycle 90/20, les recharges qui rechargent vraiment, le binôme. Ce passage à la pratique réduit le tout à une page — la page de tenue, rédigée en quarante minutes, affichée à un endroit vu chaque jour. Le format impose la méthode : ce qui ne tient pas sur la page n'est pas un plan, c'est une bibliothèque d'intentions. La page se rédige à froid, un dimanche calme, et se révise une fois par mois en vingt minutes ; entre les deux, elle n'a même pas besoin d'être relue — elle se voit, et le corps connaît la suite.</p>
<h3>Les quatre rubriques de la page</h3>
<ul>
<li>les trois seuils, personnalisés — confort, effort, usure, chacun avec deux exemples tirés de votre propre mois : ce qui se voit dans votre corps quand vous y êtes ;</li>
<li>la semaine type — les blocs d'effort de 90 minutes placés sur les jours réels, les pauses de 20 minutes intercalées, deux créneaux de récupération active par semaine ;</li>
<li>les recharges classées — trois à cinq gestes qui rechargent vraiment (vérifiés au journal des seuils, pas pressentis), du plus court au plus coûteux, avec leur durée ;</li>
<li>le binôme — un nom, un jour, un format : dix minutes par semaine à date fixe, et la règle du signal : chaque seuil d'usure annoncé au binôme est suivi d'une recharge inscrite.</li>
</ul>
<h3>La page remplie de Denis</h3>
<p>La page de Denis — le technicien de maintenance du premier chapitre, trois ans d'accompagnement de son père — tient en vingt-deux lignes. Seuils : confort « fin de journée sans prolonge nocturne » ; effort « deux dépannages et un dossier » ; usure « réveil à 3 h, agacement avant réflexion ». Semaine type : deux matinées lourdes identifiées, pause de 20 minutes à 11 heures le mardi, atelier du garage mercredi 21 h. Recharges : l'atelier du garage (25 minutes, le plus sûr), la marche du canal (40 minutes), l'interdiction du repas mangé debout. Binôme : Serge, le mardi 12 h 30, au téléphone ; la règle du signal, appliquée deux fois en avril — deux recharges inscrites, zéro nuit à trois heures cette semaine-là.</p>
<h3>La révision mensuelle, vingt minutes</h3>
<p>Le premier dimanche du mois, la page se confronte au mois réel : les seuils ont-ils bougé, les recharges se démodent-elles, le binôme a-t-il tenu ses rendez-vous ? Une rubrique se modifie par mois au maximum — réviser tout à la fois revient à rédiger un nouveau plan, et le nouveau plan n'a jamais l'autorité de la page relue six mois. La révision anticipée existe pour deux signaux seulement : l'usure notée 8 ou plus deux semaines de suite, ou deux contacts de binôme ratés sans reprogrammation. Dans les deux cas, la règle est la même : réduire la semaine type avant d'augmenter la volonté.</p>
<p>Un cadrage de sécurité, dit simplement : quand le corps coupe avant l'esprit — l'arrêt prescrit du dernier chapitre —, l'arrêt passe devant la page, et la page se révise à la reprise, pas avant. Ce livre accompagne les périodes lourdes et ne remplace pas un accompagnement : un proche malade, un traitement, un épuisement qui s'installe appellent aussi les soutiens médicaux et sociaux qui leur répondent — la page de tenue se tient à côté, jamais à la place.</p>
<blockquote>« Page de tenue, avril — usure signalée mardi, recharge inscrite : garage mercredi 21 h. Serge a rappelé jeudi. La page a tenu la semaine. »</blockquote>
<p><strong>Tenir se décide à froid, sur une page, une fois par mois : l'endurance n'est pas dans la volonté de la journée — elle est dans la rubrique qu'on a écrite quand tout allait.</strong></p>`,
};

// ─────────────────────────────────────────────────────────────────────────────
// PLAN D'APPLICATION
// ─────────────────────────────────────────────────────────────────────────────

type Add = { titreChapitre: string; paragraphs: string; marker: string };
type Cfg = { id: number; chapter: Ch | null; adds: Add[] };

const eq = (a: string, b: string) =>
  a.replace(/[’]/g, "'") === b.replace(/[’]/g, "'");

const PLAN: Cfg[] = [
  {
    id: 101,
    chapter: CH101,
    adds: [
      {
        titreChapitre: "Que dit le texte ?",
        paragraphs: ADD101_A,
        marker: "se transporte aussi hors des textes choisis",
      },
      {
        titreChapitre: "Où me touche-t-il ?",
        paragraphs: ADD101_B,
        marker: "s'entraîne aussi hors de la lecture",
      },
    ],
  },
  {
    id: 102,
    chapter: CH102,
    adds: [
      {
        titreChapitre: "Porte 1 — le mot",
        paragraphs: ADD102_A,
        marker: "continue de travailler après la soirée",
      },
      {
        titreChapitre: "Porte 3 — le silence entre les phrases",
        paragraphs: ADD102_B,
        marker: "se transporte dans une conversation",
      },
    ],
  },
  {
    id: 103,
    chapter: CH103,
    adds: [
      {
        titreChapitre: "La posture du lecteur apaisé",
        paragraphs: ADD103_A,
        marker: "sur les tâches d'écran longues",
      },
      {
        titreChapitre: "Lire à voix basse — la voix comme frein",
        paragraphs: ADD103_B,
        marker: "avec le même rendement que la posture",
      },
    ],
  },
  { id: 104, chapter: CH104, adds: [] },
  {
    id: 105,
    chapter: CH105,
    adds: [
      {
        titreChapitre: "Pourquoi l'image reste quand le discours s'efface",
        paragraphs: ADD105_A,
        marker: "se prélève aussi hors de la lecture",
      },
      {
        titreChapitre: "Prélever l'image — le geste de 3 minutes",
        paragraphs: ADD105_B,
        marker: "demandent un traitement fixe",
      },
    ],
  },
  { id: 106, chapter: CH106, adds: [] },
  { id: 108, chapter: CH108, adds: [] },
  { id: 109, chapter: CH109, adds: [] },
  { id: 113, chapter: CH113, adds: [] },
];

// ─────────────────────────────────────────────────────────────────────────────
// EXÉCUTION
// ─────────────────────────────────────────────────────────────────────────────

const LOT = [101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113];

async function main() {
  const initial: Record<number, number> = {};
  for (const id of LOT) {
    const l = await db.livre.findUniqueOrThrow({ where: { id } });
    const chaps = JSON.parse(l.chapitres) as Ch[];
    initial[id] = chaps.reduce((s, c) => s + c.html.length, 0);
  }
  console.log("Tailles initiales du lot A :", initial);

  let ok = true;
  for (const cfg of PLAN) {
    const l = await db.livre.findUniqueOrThrow({ where: { id: cfg.id } });
    const chaps = JSON.parse(l.chapitres) as Ch[];

    // 1) chapitre final
    if (cfg.chapter && !chaps.some((c) => eq(c.titre, cfg.chapter!.titre))) {
      chaps.push(cfg.chapter);
    }

    // 2) paragraphes additionnels
    for (const add of cfg.adds) {
      const ch = chaps.find((c) => eq(c.titre, add.titreChapitre));
      if (!ch)
        throw new Error(
          `id ${cfg.id} : chapitre introuvable pour ajout : ${add.titreChapitre}`,
        );
      if (!ch.html.includes(add.marker)) {
        ch.html = insertBeforeFinalStrong(ch.html, add.paragraphs);
      }
    }

    const after = chaps.reduce((s, c) => s + c.html.length, 0);
    const addLen = after - initial[cfg.id];
    const search = norm(
      l.titre +
        " " +
        l.resume +
        " " +
        chaps.map((c) => c.titre + " " + c.html).join(" "),
    );
    const inRange = after >= 29500 && after <= 33000;
    if (!inRange) ok = false;
    const newChapLen = cfg.chapter ? cfg.chapter.html.length : 0;
    console.log(
      `id=${cfg.id} avant=${initial[cfg.id]} nouveauChapitre=${newChapLen} additions=${addLen - newChapLen} après=${after} ${inRange ? "OK" : "** HORS SEUIL **"}`,
    );
    if (DRY) continue;

    if (search !== l.search) {
      await updateWithRetry(cfg.id, {
        chapitres: JSON.stringify(chaps),
        search,
      });
      console.log(`  -> écrit (chapitres + search ${l.search.length} -> ${search.length} car)`);
    } else {
      console.log("  -> inchangé");
    }
  }

  // 3) vérification finale sur les 13 livres (relecture fraîche)
  console.log("\n══ VÉRIFICATION FINALE — lot A (13 livres) ══");
  let allOk = true;
  for (const id of LOT) {
    const l = await db.livre.findUniqueOrThrow({ where: { id } });
    const chaps = JSON.parse(l.chapitres) as Ch[];
    const taille = chaps.reduce((s, c) => s + c.html.length, 0);
    // Conforme si dans [29500 ; 33000], ou si inchangé (livre non sous le seuil au départ : 107, 110, 111, 112 — hors périmètre, jamais touchés).
    const inRange =
      (taille >= 29500 && taille <= 33000) || taille === initial[id];
    if (!inRange) allOk = false;
    console.log(
      `${id} | avant ${initial[id]} | après ${taille} | ${inRange ? (taille === initial[id] ? "OK (inchangé, hors périmètre)" : "OK") : "** HORS SEUIL **"}`,
    );
  }
  console.log(
    allOk && ok
      ? "\n13/13 : tous les livres enrichis sont entre 29 500 et 33 000 caractères ; les livres déjà conformes restent intacts."
      : "\nATTENTION : au moins un livre reste hors seuil.",
  );
  await db.$disconnect();
  if ((!allOk || !ok) && !DRY) process.exitCode = 2;
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
