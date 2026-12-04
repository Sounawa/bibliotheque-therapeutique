const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
const norm = (s) => s.replace(/<[^>]+>/g, " ").replace(/&#x27;|&#39;|&quot;|&amp;/g, " ").toLowerCase().replace(/['’]/g, " ").replace(/[^a-zà-öø-ÿ0-9]+/g, " ").replace(/\s+/g, " ").trim();

async function main() {
  const chapitres = [
    {
      titre: "« Ce sont ceux qui croient et dont les cœurs s'apaisent au rappel » (13:28)",
      html: `<h4>Là où le cœur revient</h4>
<p>Amina, 36 ans, aide à domicile, monte l'escalier de madame Léonie, 88 ans, respiration courte derrière la porte, et son propre cœur s'accélère avant même d'entrer. Le verset 13:28 décrit exactement ce point : « Ce sont ceux qui croient et dont les cœurs s'apaisent au rappel d'Allah. N'est-ce pas par le rappel d'Allah que les cœurs s'apaisent ? » La suite du verset parle d'œuvres et d'un retour, mais le cœur de la phrase est ici : l'apaisement est attaché au rappel, pas à la résolution du problème.</p>
<p>Le mécanisme du verset tient dans son ordre : la foi d'abord, l'apaisement ensuite — l'apaisement est décrit comme une conséquence, pas comme une performance. Le rappel n'explique pas la peur ; il la recentre. La peur d'Amina n'est pas la respiration de Léonie — c'est son propre corps qui anticipe depuis le rez-de-chaussée. Le rappel ne supprime pas le risque ; il déplace le cœur du risque vers Celui qui tient l'issue, et le corps suit cette décision comme il suivrait un ordre de baisse des feux. C'est pourquoi le verset ne demande ni force ni calme : il demande un rappel — ce que l'on sait déjà faire.</p>
<p>L'exercice du seuil : avant d'entrer — chez la patiente, dans la salle d'attente, devant le téléphone qui sonne — trois expirations longues, puis le rappel énoncé à voix basse, en vos mots, qui nomme Celui dont vous vous rappelez. Amina dit : « Toi qui tiens cet escalier, je monte. » La phrase est modeste et fait son travail : le cœur, trois fois sur quatre, descend d'un cran avant la poignée de porte. Le soir, la scène se note en une ligne avec l'heure : ce qui est noté se voit, et ce qui se voit se répète plus facilement la semaine suivante.</p>
<p><strong>Le verset ne promet pas l'absence de peur ; il indique l'endroit où le cœur revient — et le retour, répété, devient une adresse.</strong></p>`
    },
    {
      titre: "La promesse de l'issue et de la provision (65:2-3) — ce qu'elle dit et tait",
      html: `<h4>Ce qu'elle dit, ce qu'elle tait</h4>
<p>Farid, 43 ans, gérant d'une petite épicerie, relit la même annonce depuis huit mois : boutique à céder, prix qui baisse, crédit qui ronge. La promesse de la sourate 65, versets 2 et 3, est pour lui : « Quiconque craint Allah, Il lui fait une issue, et le pourvoit de là d'où il ne comptait pas. » Il faut la prendre dans ses deux moitiés : ce qu'elle dit, et ce qu'elle tait — les deux moitiés tiennent le calme.</p>
<p>Ce qu'elle dit : une issue existe, et une provision au-delà de tout calcul — « de là d'où il ne comptait pas » : la provision viendra d'un endroit que votre tableau ne contient pas. Ce qu'elle tait est tout aussi précis : ni le délai, ni la forme, ni la date. Elle ne dit pas que l'issue sera celle que vous avez dessinée. Farid attendait l'acheteur de l'annonce ; l'issue est arrivée par un appel d'un ancien apprenti parti à Lyon, qui cherchait un associé — ni le canal, ni la forme prévus. La promesse s'est tenue en contournant son scénario, et c'est le fonctionnement normal d'une promesse qui promet l'issue sans promettre la porte.</p>
<p>L'exercice sépare la confiance du scénario. Sur une feuille : écrire la sortie attendue — l'acheteur, la date, le montant. Puis barrer la forme et garder le fond : « je demande l'issue, pas son décor ». La crainte de Dieu dont parle le verset n'est pas la passivité : Farid continue d'appeler, d'afficher, de tenir les comptes — mais le tableau cesse de présider, et l'insomnie descend d'un cran la semaine où il cesse de rafraîchir l'annonce à 1 heure du matin. La crainte travaille dans le silence de la promesse ; le scénario, lui, ne travaille jamais — il attend et il pèse.</p>
<p><strong>La promesse donne l'issue et garde le silence sur la porte : c'est dans ce silence que la crainte travaille et que le scénario se lâche.</strong></p>`
    },
    {
      titre: "« Ne t'afflige pas : Allah est avec nous » (9:40), dite dans une cachette",
      html: `<h4>La phrase de la cachette</h4>
<p>Salma, 22 ans, BTS commerce, passe la veille de son jury de rattrapage dans les toilettes du lycée, le ventre noué, à relire ses fiches sans les voir. Le verset 9:40 a été prononcé dans une cachette plus étroite encore : la grotte, pendant l'Hégire, deux hommes poursuivis, les traqueurs à l'entrée. Le Prophète dit à son compagnon : « Ne t'afflige pas : Allah est avec nous. » Le mot tombe au moment où tout manque — pas de village derrière, pas d'issue devant, l'entrée presque fermée.</p>
<p>C'est la place exacte de la phrase : elle se dit au plus bas, pas après la sortie. La certitude se prononce avant les preuves — et le verset se termine par le dénouement envoyé d'en haut, la tranquillité descendue sur les deux hommes et l'aide invisible qui n'avait pas demandé à être visible. Salma prononce la phrase trois fois, à voix basse, dans la pièce la plus étroite du lycée : « Ne t'afflige pas : Allah est avec nous. » Le jury ne s'est pas transformé ; le corps a cessé de se serrer, et la fiche relue ensuite a enfin eu un sens. La phrase ne fabrique pas le résultat — elle ouvre le corps pour que le travail en ait la place.</p>
<p>L'exercice de la montée : identifier votre cachette — la salle d'attente avant l'appel, la voiture avant d'entrer chez les beaux-parents, le couloir avant la réunion de licenciement. La phrase se dit là, trois fois, voix basse, avant l'événement — pas pendant les lamentations d'après. Puis la peur se nomme par écrit, une ligne, une fois sortie : la phrase tient la cachette, la ligne prend la peur au piège du papier. Trois semaines de cela, et les cachettes se repèrent avant d'être habitées.</p>
<p><strong>La phrase a été dite dans la cachette, pas sur la colline : c'est une parole pour les entrées étroites, à prononcer avant que la porte ne s'ouvre.</strong></p>`
    },
    {
      titre: "Les exercices du soir ; quand consulter s'impose",
      html: `<h4>Le soir qui tient, et le moment où consulter s'impose</h4>
<p>Philippe, 60 ans, technicien de maintenance, rentre avec des tournées qui tournent dans sa tête jusqu'à minuit. Trois exercices du soir tiennent la nuit ; le second sujet du chapitre est plus grave : le moment où consulter s'impose — parce que ce livre accompagne un suivi, il ne le remplace jamais.</p>
<ul>
<li>La revue des peurs, chiffrée : chaque peur du jour notée avec son chiffre réel — la facture exacte, la date exacte, le nom exact. Une peur chiffrée rétrécit ; une peur floue grossit toute la nuit. Dix minutes, dix lignes, pas d'analyse.</li>
<li>Le rappel écouté : dix minutes de récitation lente ou d'écoute posée, lumière basse, assis — la même heure que les exercices, pour que le corps reconnaisse le créneau et commence à descendre avant la fin.</li>
<li>La phrase de remise : une ligne écrite avant de dormir — « je remets la nuit à Celui qui ne dort pas » — puis la lumière éteinte, sans deuxième ronde de téléphone : la nuit a été confiée, elle ne se reprend pas.</li>
</ul>
<p>Quand consulter s'impose : la foi accompagne un suivi, elle ne le remplace pas. Trois signaux concrets, sans appel. Des insomnies qui durent plus de trois semaines malgré les exercices. L'impossibilité de tenir le travail ou la maison plusieurs jours d'affilée — les tâches simples ne se font plus. Des pensées de mort ou de se faire du mal qui reviennent — celui-ci s'impose dans la journée même. Dans ces trois cas, le médecin ou le clinicien passe en premier, et les versets continuent à côté, pas à la place. Philippe a appelé son généraliste au signal des trois semaines ; les deux aides se sont tenues ensemble, et la nuit a recommencé à passer.</p>
<p>Dans le parcours : ceci est la porte Assainir, couplée au protocole d'apaisement — la foi n'y remplace pas les soignants ; elle change la manière de porter.</p>
<p><strong>Les versets tiennent à trois heures du matin ; le médecin tient la maladie — il n'y a pas de honte à tenir les deux, ensemble, à leur place.</strong></p>`
    }
  ];
  const old = await db.livre.findUnique({ where: { id: 8 } });
  if (!old) throw new Error("livre 8 introuvable");
  const search = norm(chapitres.map(c => c.titre + " " + c.html).join(" ")) + " " + old.search;
  await db.livre.update({ where: { id: 8 }, data: { chapitres: JSON.stringify(chapitres), statut: "livré", search } });
  console.log("livre 8 ok,", chapitres.length, "chapitres,", chapitres.reduce((a, c) => a + c.html.length, 0), "c,", chapitres.map(c => c.html.length).join("/"));
}
main().finally(() => process.exit(0));
