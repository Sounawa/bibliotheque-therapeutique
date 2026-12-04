const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
const norm = (s) => s.replace(/<[^>]+>/g, " ").replace(/&#x27;|&#39;|&quot;|&amp;/g, " ").toLowerCase().replace(/['’]/g, " ").replace(/[^a-zà-öø-ÿ0-9]+/g, " ").replace(/\s+/g, " ").trim();

async function main() {
  const chapitres = [
    {
      titre: "Que dit le texte ?",
      html: `<h4>La question du banc</h4>
<p>Julien, 31 ans, menuisier, bloquait devant chaque verset : il ne savait pas quoi faire, alors il ne faisait rien — et le renoncement prenait des allures de défaut de foi. La première question enlève le blocage parce qu'elle ne demande rien de personnel : elle demande le texte. Ce que dit le passage, ni plus ni moins, avant toute prise de position — c'est un travail d'atelier, pas un examen de conscience.</p>
<p>La méthode du banc : le texte est maintenu pendant qu'on travaille, comme une planche serrée dans l'étau. On lit le passage deux fois, calmement. On le reformule en une phrase, avec ses mots à soi. On contrôle mot à mot — ajouté ? enlevé ? retourné ? Dans un récit, on note qui fait quoi : les actes et les états, dans l'ordre où le texte les donne. Dans un verset de loi, on note ce qui est prescrit et à qui il s'adresse. Julien travaille un récit de voyage de prophète sans se demander encore ce qu'il « pense » du texte : il note trois actes, un silence du texte qui l'accroche — ce que le texte ne raconte pas et qu'il avait toujours comblé de lui-même, à sa manière, sans jamais l'avouer.</p>
<p>La première question est sans péril et sans sermon : nul n'interprète, nul ne tranche. Elle fait surtout une chose — elle empêche les habitudes mentales de vingt ans de se déguiser en lecture. Le blocage de Julien tombait devant l'exigence vague de « comprendre » ; il tombe devant la tâche précise de noter, qui ne s'interdit à personne et qui se coche : passage lu deux fois, phrase de reformulation, contrôle comparé. Trois lignes au journal, et la question suivante trouve un terrain préparé.</p>
<p><strong>La première question est un étau : tant que le texte y est serré, rien ne peut le déformer pendant qu'on travaille.</strong></p>`
    },
    {
      titre: "Qu'est-ce qui me déclenche ?",
      html: `<h4>La question du thermomètre</h4>
<p>Nawel, 45 ans, pharmacienne, sautait toujours le même type de passage sans savoir pourquoi : un zapping silencieux, passé pour de la fatigue. La deuxième question fait de la réaction un renseignement. Qu'est-ce qui me déclenche dans ce texte — pas ce qu'il dit, ce qu'il fait à moi, maintenant : l'envie de passer, l'agacement, la blessure, l'ennui plat, la gêne qui ferme le livre.</p>
<p>La réponse s'écrit en dix mots maximum, avec l'heure. Trois familles de déclencheurs reviennent d'un lecteur à l'autre : le passage qui blesse — il touche une plaie ouverte ; le passage qui ennuie — il n'a pas de prise sur la semaine réelle ; le passage qui accuse — il semble pointer exactement la faute de la semaine. Nawel écrit « agacement, 21h40 » devant un verset qui commande le pardon, et comprend en dix mots ce que trois années d'entourage n'avaient pas dit : le frère à qui pardonner n'est pas passé depuis le partage de la maison. La réaction nommée devient un chantier daté ; la réaction non nommée devient une habitude de zapping.</p>
<p>La règle de la grille est stricte : la réaction n'est jamais une interprétation du texte. Elle ne dit rien du verset ; elle dit beaucoup de votre semaine. C'est pourquoi elle se note avant la troisième question et ne se discute pas en cercle : chacun répond de sa réaction, personne ne la commente. Le zapping de Nawel était un indice de travail, pas une impolitesse envers le texte — et dix mots écrits valent toutes les analyses non commencées.</p>
<p><strong>Ce qui vous déclenche ne dit rien du verset ; il dit beaucoup de votre semaine — et c'est exactement ce que la grille venait chercher.</strong></p>`
    },
    {
      titre: "À quoi cela croise-t-il ma vie ?",
      html: `<h4>Le mardi précis</h4>
<p>Paul, 61 ans, ancien gendarme, veuf depuis deux ans, répondait à cette question par des catégories : « ma vie », « ma famille », « le travail ». Les catégories ne croisent rien ; elles remplissent la case et ferment la question. Le croisement demande un événement daté — un mardi à une heure, une scène avec des mots, un nom si possible. Le verset parle du soutien dans l'épreuve ? La question devient : où, cette semaine, cela a-t-il touché le sol ?</p>
<p>Paul cherche et ne trouve pas — il écrit « rien cette semaine », et cette réponse honnête compte comme une réponse. La semaine suivante, le croisement surgit sans qu'on le cherche : le rendez-vous chez le notaire, la signature qui rejoue le deuil, la phrase dite trop sèche au fils avant qu'il reprenne le train. Le verset travaillé depuis dix jours se trouve déjà là, comme un outil posé sur l'établi avant que la réparation ne commence. C'est le mécanisme du croisement : il ne se fabrique pas au moment de la question, il arrive quand la question a été posée assez longtemps — la grille prépare le sol, la semaine y dépose la scène.</p>
<p>La règle reste : un croisement daté vaut dix réflexions générales. Si rien ne croise après plusieurs semaines, la question se reformule — pas « ma vie » mais « mes mardis » : la scène la plus répétée de la semaine, celle qui revient sans décision. Le croisement se cache presque toujours dans la routine, jamais dans les grandes occasions ; et quand il arrive, il se note avec son heure, parce qu'un croisement non daté redevient une catégorie dès le lendemain.</p>
<p><strong>Le croisement n'est pas une catégorie ; c'est un mardi à 14 heures — et si rien ne croise, l'écrire ainsi est déjà une réponse honnête.</strong></p>`
    },
    {
      titre: "Que puis-je demander ?",
      html: `<h4>La question qui ouvre les mains</h4>
<p>Amel, 27 ans, doctorante, terminait ses séances sur un constat sec : elle avait compris, elle ne savait pas conclure — ni agir, ni prier, ni fermer le carnet proprement. La quatrième question conclut par une demande, non par un programme. Que puis-je demander, à partir de ce que le texte vient de montrer ? La demande transforme le lecteur en demandeur, et nul ne quitte la séance les mains vides, même quand l'action n'est pas encore possible.</p>
<p>La demande se rédige en une phrase, précise comme une adresse : « Seigneur, apprends-moi à tenir la parole donnée dans la fatigue », « Seigneur, rends possible la rencontre avec le cousin avant la fin du mois ». Elle est dite à voix basse, puis notée dans le journal — la même ligne, datée. Le mécanisme tient dans la précision : une demande vague ne se reconnaît pas accomplie ; une demande datée se reconnaît, et son accomplissement, même partiel, nourrit la séance suivante. Amel relit quatre demandes d'un mois et voit la première exaucée à moitié — la moitié compte, elle se note aussi : le dossier avancé, la rencontre non fixée. La demande garde le verset vivant pendant les semaines où rien d'autre ne bouge : on peut être bloqué devant l'action et droit devant la demande.</p>
<p>Elle prépare le pas minuscule sans le remplacer : la question du pas viendra quand la semaine le permettra, et la demande déjà déposée ne laisse pas le verset dormir au fond du carnet. La séance se termine là — texte lu, réaction nommée, croisement attendu, demande déposée — et rien ne s'oublie, parce que tout est écrit.</p>
<p><strong>La quatrième question change le lecteur en demandeur : à partir de là, nul ne quitte la séance les mains vides.</strong></p>`
    },
    {
      titre: "La grille en cercle — règle d'or : personne n'interprète la méditation de personne",
      html: `<h4>La règle d'or</h4>
<p>Hakim, 50 ans, éducateur spécialisé, a vu mourir des groupes de lecture pour deux raisons : le sermon et le débat. Le cercle de la grille les interdit par construction. Cinq à huit personnes, une heure, la grille des quatre questions posée à plat — la même que celle collée au journal, pour que le travail en cercle et le travail seul soient le même travail.</p>
<p>Le déroulé est tenu : dix minutes sur ce que dit le texte, dix sur les déclencheurs, vingt sur les croisements, vingt sur les demandes. Chacun a son passage ou le cercle partage un passage commun — peu importe, la règle d'or ne change pas : personne n'interprète la méditation de personne. On partage des réponses, jamais des verdicts. Les interdits sont explicites, dits au premier tour : corriger la lecture d'un autre (« tu as mal compris »), dévier vers un cours (« en réalité, le verset veut dire »), régler un désaccord (« non, ce n'est pas cela »). Le rôle du tour est de recevoir, pas de trancher. Hakim tient le chronomètre sans y être invité : le temps protège la règle mieux que la vigilance, et la cloison des minutes interdit les discours qui s'installent.</p>
<p>La question bloquée dit où vous en êtes : celui qui reste muet à la deuxième question ne manque pas de volonté — il est devant un déclencheur encore brûlant. Le cercle ne le force pas ; il lui laisse le silence comme une réponse recevable. Dans le parcours : ceci est la porte Assainir — le manuel des séances accompagnées ; la grille tient sur une page, collée au journal, et le seul critère de réussite du cercle est que chacun reparte avec sa demande, pas avec une leçon.</p>
<p><strong>Dans le cercle, la seule autorité est la question : chacun répond de son verset, et personne ne répond pour l'autre.</strong></p>`
    }
  ];
  const old = await db.livre.findUnique({ where: { id: 6 } });
  if (!old) throw new Error("livre 6 introuvable");
  const search = norm(chapitres.map(c => c.titre + " " + c.html).join(" ")) + " " + old.search;
  await db.livre.update({ where: { id: 6 }, data: { chapitres: JSON.stringify(chapitres), statut: "livré", search } });
  console.log("livre 6 ok,", chapitres.length, "chapitres,", chapitres.reduce((a, c) => a + c.html.length, 0), "c,", chapitres.map(c => c.html.length).join("/"));
}
main().finally(() => process.exit(0));
