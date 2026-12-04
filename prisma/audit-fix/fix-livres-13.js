/**
 * Task 3-L2 — Livre 13 : « Endurance — la facilité dans la difficulté » (Thèmes).
 * 5 chapitres = sommaire exact (94:5-6, plainte/patience, régime minimum,
 * Youssouf-Ayyoub-Marie, endurance vs résignation + rappel médical).
 * Renvoi final : porte Maintenir, registre des victoires.
 */
const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
const norm = (s) => s.replace(/<[^>]+>/g, " ").replace(/&#x27;|&#39;|&quot;|&amp;/g, " ").toLowerCase().replace(/['’]/g, " ").replace(/[^a-zà-öø-ÿ0-9]+/g, " ").replace(/\s+/g, " ").trim();

async function main() {
  const chapitres = [
    {
      titre: "« Certes, avec la difficulté vient la facilité » (94:5-6), dite deux fois",
      html: `<h4>La difficulté au singulier, la facilité au pluriel</h4>
<p>Vincent, 45 ans, facteur, a traversé un lymphome et ses deux années de chimiothérapie. Il connaissait le verset 94:5-6 de mémoire, mais le lisait de travers : « après la difficulté, la facilité » — une promesse de fin de tunnel, qu'il attendait comme on attend une sortie d'autoroute. Le texte dit autre chose, et il le dit deux fois pour fermer la porte au malentendu : « Certes, avec la difficulté vient la facilité. » Avec, pas après.</p>
<p>La grammaire confirme ce que la patience a besoin d'entendre : la difficulté est citée au singulier, la facilité au pluriel. Une difficulté, des facilités. Elles ne chassent pas la difficulté — elles vivent dedans : la sœur qui vient le mardi, la nuit où l'on dort cinq heures d'un trait, la prière qui devient précise parce qu'on n'a plus rien à imiter. Chercher la fin du tunnel épuise ; chercher la facilité du jour nourrit.</p>
<p>Vincent a changé sa question du soir. Avant : « quand est-ce que ça s'arrête ? » — question sans adresse. Après : « quelle est la facilité d'aujourd'hui ? » — question avec un objet. Le 4 décembre, sa ligne a été : « la facilité d'aujourd'hui, c'est l'infirmière qui a chauffé mes mains ». Le tunnel durait encore. Le facteur, lui, recommençait à distribuer.</p>
<p><strong>Ne demande pas quand ça finit : demande quelle facilité vit déjà dans la difficulté.</strong></p>
<p>Exercice de la semaine : chaque soir, une ligne — « la facilité d'aujourd'hui est… ». Précise, petite, datée. Sept lignes au bout de sept jours, relues le huitième.</p>`
    },
    {
      titre: "Plainte et patience, compagnes",
      html: `<h4>La plainte adressée ne casse pas la patience</h4>
<p>Aminata, 37 ans, aide à domicile, croyait que la patience imposait le silence. Elle a donc avalé trois ans — un fils en difficulté scolaire, un planning qui casse les familles, une fatigue qui ne se pose jamais le week-end — jusqu'à l'explosion d'un dimanche, pleine et entière, sur tout le monde à la fois. Le silence n'était pas la patience. C'était la pression qui montait.</p>
<p>La tradition distingue deux plaintes qui se ressemblent en apparence et vivent à des adresses différentes. La plainte adressée monte vers Dieu ou vers la personne de confiance désignée : elle décharge, elle demande, elle ne recrute pas. La plainte diffusée s'étale à tous, en boucle, dans le groupe qui « comprend » : elle recrute des témoins, redit l'histoire vingt fois, et chaque répétition gratte la plaie plus qu'elle ne la soigne. La première libère une fois ; la seconde installe la douleur en meuble.</p>
<p>Aminata a choisi une adresse : sa sœur, le dimanche à dix-neuf heures, trente minutes, un appel qui a un jour et une heure. Le reste de la semaine, la charge a une place fixe, refusée aux passants. Elle pleure pendant l'appel, elle rit souvent aussi, puis elle recommence sa semaine. La patience n'a jamais exigé le mutisme — elle exige une adresse, pas une foule.</p>
<p><strong>Dis ta douleur à une adresse ; la foule ne la soulage pas, elle la programme.</strong></p>
<p>Exercice de la semaine : choisis ton adresse — Dieu d'abord, puis une personne, un jour, une heure. Fixe le rendez-vous. Entre deux rendez-vous, la douleur attend son créneau au lieu de coloniser les autres.</p>`
    },
    {
      titre: "Le régime minimum des jours durs",
      html: `<h4>Ce qui tient quand tout penche</h4>
<p>Pierre, 48 ans, cuisinier, accompagne sa femme atteinte d'une sclérose en plaques depuis six ans. Les mauvaises semaines ne l'ont pas vaincu d'un coup : elles ont grignoté son sommeil, puis ses repas, puis sa marche quotidienne, puis sa prière — la charge montait pendant que son socle se vidait. Le régime minimum existe pour ça : quand tout penche, on ne vise pas le maximum, on verrouille le minimum.</p>
<ul>
<li>Dormir à heures fixes, même en saison lourde : une heure de coucher fixe vaut plusieurs points de stabilité sur le lendemain.</li>
<li>Trois repas réels, assis, sans écran : la famine d'un cuisinier qui nourrit tout le monde sauf lui-même est un classique des jours durs.</li>
<li>Une marche de quinze minutes, dehors, quelle que soit la météo : la lumière du jour règle plus que l'humeur.</li>
<li>Une prière du jour tenue même courte : une seule, mais jamais zéro — zéro trois jours de suite et le socle tremble.</li>
<li>Un contact humain réel : une conversation qui n'est pas une gestion de crise.</li>
</ul>
<p>La règle du régime : rien au-dessus pendant la saison dure. Pas de grand projet, pas de remise en forme héroïque, pas de « je vais tout reprendre en main lundi ». Le minimum tenu une semaine entière est déjà une victoire qui se coche. Pierre l'a écrit sur une carte dans sa poche : cinq lignes, cinq cases, une semaine. La carte a fait plus pour lui que toutes ses résolutions de janvier.</p>
<p><strong>En saison dure, le minimum tenu vaut plus que le maximum rêvé.</strong></p>
<p>Exercice : écris tes cinq lignes de minimum sur une carte de la taille d'une poche. Coche chaque soir pendant sept jours. Objectif : pas la perfection — pas plus d'une case vide par semaine.</p>`
    },
    {
      titre: "Les sorties d'impasse — Youssouf, Ayyoub, Marie",
      html: `<h4>Trois histoires, trois formes de sortie</h4>
<p>Louise, 34 ans, sans emploi depuis quatorze mois, avait cessé de croire aux sorties. Le récit coran en garde trois, sobres, sans maquillage, et chacune montre une forme différente de sortie d'impasse.</p>
<p>Youssouf : jeté au puits par ses frères, puis esclave, puis emprisonné des années pour un crime qu'il n'a pas commis. La sortie n'est venue ni au puits ni à la première année de prison : elle a traversé des étages d'impasse, et chaque étage préparait le suivant — l'homme exercé en cellule devenait l'organisateur des greniers du royaume. L'impasse peut durer des années et former ce qu'elle semble détruire.</p>
<p>Ayyoub : la maladie longue, la perte qui a tout pris autour de lui, des années sans verdict. Sa sortie a été double : la fin de l'épreuve, et son appel — il a appelé son Seigneur depuis le fond, et l'appel lui-même était une prise, pas une chute. La maladie longue ne promet pas la guérison le mardi ; elle promet qu'appeler reste possible le mardi.</p>
<p>Marie : retirée, seule, et la douleur de l'accouchement qui la poussait contre le tronc du palmier. La provision est venue sous elle — dattes mûres, ruisseau — exactement là où elle ne pouvait plus rien produire. La sortie d'impasse arrive parfois sous la forme qu'on ne peut pas fabriquer soi-même, au moment où on ne peut plus.</p>
<p><strong>L'impasse qui dure ne prouve pas qu'il n'y a pas de sortie : elle prouve que la sortie ne te doit pas de délai.</strong></p>
<p>Exercice : relis une de ces trois histoires par semaine, une seule, lentement. Après la lecture, écris une ligne : quelle forme de sortie est la mienne ce mois-ci — étage, appel, ou provision ?</p>`
    },
    {
      titre: "Endurance et résignation, la page qui les distingue",
      html: `<h4>La page qui fait la différence</h4>
<p>Rachid, 52 ans, chauffeur de poids lourd, porte des douleurs chroniques au dos depuis un accident de la route. Un collègue lui a dit : « c'est ton lot, patiente ». Le mot « patiente » recouvrait deux destins opposés, et Rachid a appris à les séparer sur une page : l'endurance travaille, la résignation rend les armes — et les deux se disent avec le même visage fatigué.</p>
<p>Le test tient en trois questions, une par semaine. Demande-tu encore ? L'endurance garde des demandes précises — soulagement, force, issue ; la résignation a supprimé la correspondance. Soignes-tu encore ? L'endurance tient les rendez-vous, les exercices, le régime minimum du chapitre précédent ; la résignation a vidé l'agenda au nom de l'acceptation. Remercies-tu encore ? L'endurance trouve une ligne d'ailleurs chaque soir ; la résignation a arrêté la comptabilité de ce qui tient. Trois « oui » : la saison est dure, mais tu es dedans, pas dessous.</p>
<p>Et le rappel qui doit rester gravé : ce livre accompagne un suivi, il ne le remplace pas. Signaux qui imposent un médecin ou un clinicien d'abord : une douleur qui change de nature ou d'intensité ; un sommeil ou un appétit effondrés plus de deux semaines ; des idées noires qui s'installent, ou la sensation de ne plus valoir la peine d'être soigné. Aller voir le clinicien est un acte d'endurance, pas un abandon de la foi.</p>
<p><strong>La résignation dit « c'est mon lot » ; l'endurance dit « c'est ma saison » — et une saison a une adresse, des travaux et une fin possible.</strong></p>
<p>Tenir se pratique : voilà la seule promesse de ce livre, qui se tient à la porte Maintenir — une méditation par semaine, un registre des victoires, et la patience qui ne rend jamais l'agenda.</p>`
    }
  ];
  const before = await db.livre.findUnique({ where: { id: 13 } });
  if (!before) throw new Error("livre 13 introuvable");
  const search = norm(chapitres.map(c => c.titre + " " + c.html).join(" ")) + " " + (before.search || "");
  await db.livre.update({ where: { id: 13 }, data: { chapitres: JSON.stringify(chapitres), statut: "livré", search } });
  chapitres.forEach((c, i) => console.log("  ch" + (i + 1), c.html.length, "c"));
  console.log("livre 13 ok,", chapitres.length, "chapitres,", chapitres.reduce((a, c) => a + c.html.length, 0), "c");
}
main().finally(() => process.exit(0));
