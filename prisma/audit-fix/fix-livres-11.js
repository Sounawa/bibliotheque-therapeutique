/**
 * Task 3-L2 — Livre 11 : « Culpabilité et retour » (Thèmes).
 * 5 chapitres = sommaire exact (39:53, 66:8, quatre étapes, réparation, registre).
 * Habitude proposée : suspendre trente jours la phrase « je suis fichu ».
 * Renvoi final : porte Assainir / protocole du retour.
 */
const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
const norm = (s) => s.replace(/<[^>]+>/g, " ").replace(/&#x27;|&#39;|&quot;|&amp;/g, " ").toLowerCase().replace(/['’]/g, " ").replace(/[^a-zà-öø-ÿ0-9]+/g, " ").replace(/\s+/g, " ").trim();

async function main() {
  const chapitres = [
    {
      titre: "« Ne désespérez pas de la grâce d'Allah : Il pardonne tous les péchés » (39:53) — le « tous » pris au sérieux",
      html: `<h4>Le « tous » sans exception</h4>
<p>Yassine, 28 ans, livreur, a arrêté la prière à vingt-quatre ans et rejoue la même faute depuis quatre ans. Sa phrase fixe : « je suis fichu ». Elle revient chaque matin comme une alarme mal réglée. Le verset 39:53 s'adresse exactement à lui : « Ne désespérez pas de la grâce d'Allah : Il pardonne tous les péchés. » Le texte précise même qui est visé : ceux qui ont outragé leur propre âme. Pas les petits défaillants — les grands débordés.</p>
<p>Prends le « tous » au sérieux. Pas « presque tous », pas « tous sauf la tienne ». Le verset ne cite pas de liste. Le désespoir, lui, en cite : il dit que ta faute est plus grande que Sa grâce. C'est une deuxième faute, plus installée que la première, et elle a un mécanisme : si tu es fichu, plus aucun effort n'est exigé. La phrase « je suis fichu » protège l'habitude, elle ne protège pas l'homme.</p>
<p>Le verset ne dit pas que la faute est légère. Il dit qu'après la faute, la porte reste ouverte — et il appelle la grâce «large», sans plafond. Le retour sincère efface ce qui précède : c'est la promesse tenue que le chapitre suivant déplie.</p>
<p><strong>Se croire fichu n'est pas de l'humilité : c'est une sentence rendue trop vite, par un tribunal qui n'est pas le tien.</strong></p>
<p>Exercice de la semaine : écris la faute en dix mots sur un papier, relis le verset 39:53 à voix haute devant ce papier, puis range-le. Trois soirs de suite. Le papier n'a pas d'autre rôle que d'exister devant le verset.</p>`
    },
    {
      titre: "Le retour comme promesse tenue (66:8)",
      html: `<h4>Une promesse datable, pas un sentiment</h4>
<p>Nathalie, 58 ans, sage-femme, a fait son premier sujoud après vingt ans d'abandon un mardi matin, sur un tapis roulé depuis si longtemps qu'il gardait encore des plis. Elle attendait une montagne de formalités. Le verset 66:8 tient en une phrase : « Toi qui crois, retourne vers Allah d'un retour sincère. » Un ordre, pas un examen. Le retour ne demande pas vingt ans d'explications ; il demande la sincérité du moment.</p>
<p>Sincère veut dire deux choses, vérifiables : l'intention de ne pas rejouer la faute, et la décision de la réparer si elle a une victime. Rien sur le papier, tout dans la marche. La promesse derrière le retour est tenue de Son côté : l'effacement. Le côté humain a deux tâches : cesser maintenant — pas après le prochain anniversaire — et regretter vraiment, c'est-à-dire sentir le poids au lieu de le dissoudre dans les justifications.</p>
<p>Nathalie a gardé son pli de tapis. Elle le montre aux jeunes sage-femmes qui croient qu'on rentre chez soi avec un dossier complet : on rentre avec deux gestes — cesser, regretter — et une promesse qui ne dépend pas de nous.</p>
<p><strong>Le retour se fait le jour où tu le décides, jamais le jour où tu te sens digne de le décider.</strong></p>
<p>Exercice : choisis l'heure de ton retour et écris-la. Puis fais ta prière manquée la plus ancienne à cette heure précise. Une date dans un agenda, pas une intention floue.</p>`
    },
    {
      titre: "Les quatre étapes — cesser, regretter, réparer, s'éloigner",
      html: `<h4>Quatre étapes, un chemin sans raccourci</h4>
<p>La méthode du retour tient en quatre étapes : cesser, regretter, réparer, s'éloigner. Bilal, 33 ans, professeur de sport, a appris leur ordre à ses dépens : il regrettait fort, très fort, chaque soir — puis rejouait chaque soir. Le regret sans les trois autres étapes est un hamster dans une roue : beaucoup de mouvement, aucune distance.</p>
<ol>
<li>Cesser : immédiatement. Pas « à la fin du mois », pas « après le mariage de mon cousin ». La faute en cours est la seule sur laquelle tu as un pouvoir total à cette seconde.</li>
<li>Regretter : sans mise en scène. Le regret est un poids qui prouve que le cœur vit. Qui ne sent rien devant sa faute n'a pas un problème de mémoire, il a un problème d'alarme.</li>
<li>Réparer : voir le chapitre suivant. La faute envers un humain ne se règle pas seulement devant Dieu.</li>
<li>S'éloigner : changer de route, supprimer le contact, vider la cave. Une étape manquée annonce la rechute mieux que tout pronostic.</li>
</ol>
<p>Bilal a supprimé le groupe où son ancienne habitude vivait, changé son trajet du soir, et gardé le regret comme un allié qui tire vers le bas au bon moment. Quatre mois plus tard, la roue s'est arrêtée d'elle-même.</p>
<p><strong>Une étape sautée n'est pas un raccourci : c'est la rechute qui se met en place.</strong></p>
<p>Exercice : écris tes quatre étapes pour ta faute précise. La quatrième doit contenir un changement concret de contexte — un numéro supprimé, une route changée, une porte fermée. Signe la feuille, date-la.</p>`
    },
    {
      titre: "La réparation envers les gens, à part la demande à Dieu",
      html: `<h4>Deux dossiers, deux guichets</h4>
<p>Hélène, 41 ans, comptable, a prié pendant des années pour être pardonnée d'une dette envers sa sœur. Elle confondait les dossiers. Dieu pardonne sans médiation quand on lui demande — c'est Son affaire et Sa promesse. Les gens, eux, ont besoin que tu viennes. Deux guichets différents : le premier se ferme avec ta demande sincère, le second ne se ferme qu'avec un acte.</p>
<p>Trois formes de réparation, selon le cas. La réparation déclarée : « j'ai eu tort, pardonne-moi », sans une seule justification — les justifications réouvrent le procès. La réparation du dû : rendre la somme, l'objet, le temps pris ; le dû se calcule, il ne se négocie pas. La réparation anonyme quand l'aveu blesserait plus que le tort : faire du bien à la personne sans dire pourquoi, jusqu'à ce que la balance penche de l'autre côté.</p>
<p>Hélène a rendu la somme avec les intérêts qu'elle avait couchés sur une feuille, puis a réglé un dossier administratif que sa sœur traînait depuis deux ans. Le soir même, le remords qu'elle portait depuis quatre ans avait perdu son adresse.</p>
<p><strong>Le remords qui ne répare pas devient une seconde fatigue ; il ne devient jamais un bienfait.</strong></p>
<p>Exercice : écris dans une colonne ce que tu dois — argent, vérité, temps, excuses — et dans l'autre l'acte qui équilibre chaque ligne. Une ligne, un acte, une date. Puis paie la première ligne cette semaine.</p>`
    },
    {
      titre: "Le registre de retours, aux dates",
      html: `<h4>Les dates tiennent ce que la honte efface</h4>
<p>Oumar, 61 ans, retraité SNCF, a tenu pendant un an un registre privé de ses retours : une colonne de dates, le motif en deux mots, l'étape des quatre manquée le cas échéant. La honte efface l'histoire — « depuis toujours », « sans arrêt », « je n'y arriverai jamais ». Le registre la tient : le 12 mars, rechute au créneau du soir ; le 19, réparation faite ; le 4 avril, premier mois complet sans rejouer. Les dates disent une chose que la honte refuse de dire : le mouvement va vers le mieux.</p>
<p>La relecture mensuelle compte autant que la tenue. Première du mois, dix minutes : compter les lignes du mois passé, comparer à celui d'avant, repérer le créneau des rechutes — souvent un seul, récurrent, gérable. Un registre jamais relu n'est qu'un journal intime ; relu, c'est un dossier de guérison.</p>
<p>Et l'habitude proposée par ce livre : suspendre trente jours la phrase « je suis fichu ». Trente jours, un bracelet ou une pièce de monnaie pour compter les fois où la phrase a voulu sortir, et la remplacer par la seule sentence exacte : « la faute existe, la porte aussi ».</p>
<p><strong>Un compte rendu de tes retours, daté, vaut mieux qu'un discours sur toi.</strong></p>
<p>Ce livre se tient à la porte Assainir, au protocole du retour : un registre honnête nourrit le protocole, et le protocole donne sa place à la miséricorde. À trente jours, relis la colonne des dates : tu ne parlais plus de la même personne.</p>`
    }
  ];
  const before = await db.livre.findUnique({ where: { id: 11 } });
  if (!before) throw new Error("livre 11 introuvable");
  const search = norm(chapitres.map(c => c.titre + " " + c.html).join(" ")) + " " + (before.search || "");
  await db.livre.update({ where: { id: 11 }, data: { chapitres: JSON.stringify(chapitres), statut: "livré", search } });
  chapitres.forEach((c, i) => console.log("  ch" + (i + 1), c.html.length, "c"));
  console.log("livre 11 ok,", chapitres.length, "chapitres,", chapitres.reduce((a, c) => a + c.html.length, 0), "c");
}
main().finally(() => process.exit(0));
