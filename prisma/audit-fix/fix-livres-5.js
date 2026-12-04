const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
const norm = (s) => s.replace(/<[^>]+>/g, " ").replace(/&#x27;|&#39;|&quot;|&amp;/g, " ").toLowerCase().replace(/['’]/g, " ").replace(/[^a-zà-öø-ÿ0-9]+/g, " ").replace(/\s+/g, " ").trim();

async function main() {
  const chapitres = [
    {
      titre: "Le cycle de vingt et un jours — installer le geste",
      html: `<h4>Une ligne vaut un jour</h4>
<p>Idriss, 37 ans, conducteur de train, avait commencé trois carnets en trois ans : dix pages brillantes, puis le silence. Le journal de tadabbur ne demande pas des pages. Le cycle de vingt et un jours pose une seule règle : une ligne datée chaque soir compte comme jour fait. Une ligne — le verset touché et la chose exacte, ou « rien ce soir » si rien. Le carnet vit tant qu'une ligne arrive ; il meurt de perfectionnisme, jamais de paresse.</p>
<p>Le cycle se prépare en cinq minutes : une date de début, une date de fin écrite en première page, le carnet posé là où le soir se termine — table de nuit, pas tiroir. Les vingt et un jours ont une mécanique connue : la première semaine, le geste s'installe et l'on écrit mal ; la deuxième semaine, le geste tient tout seul aux heures prévues ; la troisième semaine, une ligne manque en moyenne — elle ne rattrape pas, elle continue. Le jour manqué s'écrit le lendemain matin d'un trait : « hier : rien ». C'est une entrée honnête, pas une faute.</p>
<p>Ce que le cycle installe dépasse l'habitude d'écrire : ce qui est daté ne se réécrit pas sans cesse. La mémoire reconfigure chaque soir la semaine passée — le verset marquant d'hier devient celui de la semaine, le progrès se brouille, la pente s'invente. Le carnet, non. Idriss relit sa deuxième semaine et découvre que le verset qui l'a le plus tenu n'est pas celui dont il se souvenait : la mémoire avait réécrit, la date n'avait pas bougé. À la fin du cycle, la règle s'étend d'elle-même : le cycle suivant commence sans décision nouvelle, la table de nuit tient le carnet, la ligne arrive.</p>
<p><strong>Une ligne datée chaque soir construit plus qu'une page sublime écrite trois fois par mois et perdue le reste du temps.</strong></p>`
    },
    {
      titre: "Ce qui a touché, ce qui a résisté — la plus féconde des deux",
      html: `<h4>La colonne des croix</h4>
<p>Sandrine, 49 ans, restauratrice, ne notait que les soirées où le verset avait « fonctionné » : son journal était un album de réussites, et un mensonge — parce que les autres soirs existaient et ne disaient rien. La règle du journal de tadabbur tient en deux colonnes, chaque soir : ce qui a touché, et ce qui a résisté. La deuxième est la plus féconde des deux — elle dit où vous en êtes, quand l'autre dit seulement où vous avez été touché.</p>
<p>L'entrée « résisté » s'écrit sans effort d'analyse : le verset du soir qui n'a rien fait, avec l'heure et l'état du jour — 23h10, sortie de service, pieds gonflés. Une croix en marge suffit comme marque. Au bout de dix jours, les croix parlent : celles de Sandrine tombent presque toutes après 22h30, aucune avant le déjeuner. Le motif n'est pas spirituel, il est mécanique — et une fois vu, il se corrige : le créneau glisse à 20 heures, avant le service du soir, et les croix se dispersent. Sans la colonne des croix, Sandrine aurait conclu qu'elle « n'avait plus le goût » — phrase creuse derrière laquelle des mois entiers disparaissent sans avoir été examinés.</p>
<p>Les deux colonnes se lisent ensemble à la fin du cycle : ce qui a touché vous encourage, ce qui a résisté vous situe. Un journal sans croix est un journal de vitrine. Les entrées les plus honnêtes sont souvent les plus courtes : « rien. fatiguée. garde le verset pour demain. » — et cette ligne vaut plus qu'une page d'élégance, parce qu'elle dit vrai et que le vrai, le lendemain soir, reprend.</p>
<p><strong>Ce qui a touché vous encourage ; ce qui a résisté vous situe — et seul le situé avance.</strong></p>`
    },
    {
      titre: "Le pas minuscule avant demain",
      html: `<h4>La ligne qui oblige</h4>
<p>Walid, 23 ans, livreur, écrivait des pages d'intentions magnifiques et ne changeait rien : le carnet devenait un musée de bonnes résolutions, visité le soir avec respect et jamais suivi le matin. La troisième règle du journal coupe court : chaque soir, sous les colonnes du touché et du résisté, un pas minuscule avant demain. Minuscule a un sens précis — observable par un tiers, faisable en moins de dix minutes, rattaché au verset du soir.</p>
<p>Les pas minuscules de Walid : poser le verre d'eau sur la table de nuit avant l'écran ; envoyer le message différé au frère, daté du soir même ; écouter le verset du matin une fois dans la camionnette avant le premier colis. Chacun tient en une ligne et se coche le lendemain, avant d'ouvrir le nouveau verset. Si aucun pas ne vient — et cela arrive un soir sur cinq — on écrit « pas trouvé ». Cette entrée compte comme les autres et se relit en fin de cycle : cinq « pas trouvé » d'affilée disent quelque chose que le perfectionnisme cachait — un pas trop grand déjà écrit, un verset pas encore descendu, une semaine qui déborde.</p>
<p>Le mécanisme tient dans l'échelle : le pas minuscule échappe à la résolution qui tue. Une résolution redessine une vie ; un pas minuscule se fait ce soir, puis se refait, et le carnet garde la trace des deux. Au bout d'un cycle, Walid compte vingt-six pas notés, dix-huit faits : le chiffre ne juge pas, il montre — et montré, le chiffre monte seul au cycle suivant. La réécriture perpétuelle de soi s'arrête là où l'écriture commence.</p>
<p><strong>Un pas minuscule écrit, fait et coché pèse plus qu'une intention magnifiquement rédigée et remise à demain.</strong></p>`
    },
    {
      titre: "Le cycle de quarante — l'épreuve des jours lourds",
      html: `<h4>Quand la semaine ne veut pas passer</h4>
<p>Dominique, 58 ans, cadre hospitalier, traversait une saison lourde — la mère en maison de retraite, le service en sous-effectif — et son journal de vingt et un jours s'était arrêté au neuvième jour, sans drame, sans décision : juste des soirs qui n'avaient plus rien à dire. Le cycle de quarante existe pour ces saisons. Il change une seule règle : le seuil descend. Une ligne tous les deux jours est encore un cycle vivant ; le compteur ne compte pas les jours brillants, il compte les vérités courtes.</p>
<p>Les jours lourds se marquent d'un cercle en marge : la nuit à l'hôpital, le diagnostic du cousin, la réunion de censure. Le journal devient un baromètre : compter les cercles chaque semaine — trois cercles la première semaine, cinq la deuxième — révèle la pente avant la chute. Une entrée sur la pente vaut mieux qu'une absence surprise : on ajuste le seuil, on déplace le créneau de 21 heures à 7 heures, on demande du relais. Les pages blanches font partie du cycle : elles sont prévues, marquées d'un trait horizontal, jamais lissées. Un journal qui n'a pas de pages blanches est un journal de vitrine — le vrai en a, et il le dit.</p>
<p>Ce que le cycle de quarante prouve n'est pas une force morale : c'est qu'un geste d'une ligne survit aux semaines où tout le reste plie. Dominique termine son cycle avec dix-sept pages blanches ; il garde le carnet comme preuve qu'il est resté présent dans sa propre vie pendant la saison la plus dense — et le cycle suivant repart du dernier cercle, pas de zéro.</p>
<p><strong>Quarante jours n'exigent pas d'aller bien ; ils exigent de continuer à dire la vérité courte, même tous les deux jours.</strong></p>`
    },
    {
      titre: "La relecture de fin de cycle",
      html: `<h4>Trente minutes qui font l'histoire</h4>
<p>Amine, 34 ans, professeur des écoles, remplissait des carnets et ne les rouvrait jamais : ce qui n'est pas relu se réécrit sans cesse. La relecture de fin de cycle dure trente minutes, une fois par cycle — le jour 21 ou le jour 40, notée en première page dès le début — et suit trois questions, dans l'ordre, carnet fermé au début des unes et ouvert pour les autres.</p>
<p>Quel motif revient ? Les croix, les heures, les lieux : tous les « résisté » après 23 heures, tous les « touché » dans le tramway du matin. Le motif est la découverte du cycle — il se note en tête du nouveau cycle, une ligne. Quel pas a tenu ? Parmi les pas minuscules cochés, les trois qui sont devenus des gestes installés ; ils sortent du carnet, ils ne demandent plus d'être notés — le verre d'eau posé, le message envoyé, l'heure de rappel tenue. Quelle entrée garde la boussole ? Une seule, recopiée en première page du cycle suivant — la phrase du verset qui a le plus porté, avec sa date. Amine recopie l'entrée du 14 mars : elle pilote son nouveau cycle mieux qu'aucune résolution de rentrée.</p>
<p>La relecture transforme des notes en trajectoire. Sans elle, le journal reste une pile de soirées ; avec elle, chaque cycle part de la preuve du précédent — on n'y écrit pas bien, on y écrit vrai, et le vrai relu une fois devient une histoire qu'on reconnaît comme la sienne. On ne finit pas un journal de tadabbur ; on enchaîne les cycles, et la pile des carnets finit par raconter ce qu'aucune mémoire n'aurait gardé droit.</p>
<p>Dans le parcours : ceci est la porte Maintenir — la trace honnête nourrit la muhasabah ; on n'y écrit pas bien, on y écrit vrai, et les pages blanches, prévues, en font partie.</p>
<p><strong>Ce que l'on ne note pas se réécrit sans cesse ; ce qui est relu une fois devient votre histoire — datée, comparable, réelle.</strong></p>`
    }
  ];
  const old = await db.livre.findUnique({ where: { id: 5 } });
  if (!old) throw new Error("livre 5 introuvable");
  const search = norm(chapitres.map(c => c.titre + " " + c.html).join(" ")) + " " + old.search;
  await db.livre.update({ where: { id: 5 }, data: { chapitres: JSON.stringify(chapitres), statut: "livré", search } });
  console.log("livre 5 ok,", chapitres.length, "chapitres,", chapitres.reduce((a, c) => a + c.html.length, 0), "c,", chapitres.map(c => c.html.length).join("/"));
}
main().finally(() => process.exit(0));
