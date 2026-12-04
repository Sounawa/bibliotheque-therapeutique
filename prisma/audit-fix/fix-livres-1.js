const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
const norm = (s) => s.replace(/<[^>]+>/g, " ").replace(/&#x27;|&#39;|&quot;|&amp;/g, " ").toLowerCase().replace(/['’]/g, " ").replace(/[^a-zà-öø-ÿ0-9]+/g, " ").replace(/\s+/g, " ").trim();

async function main() {
  const chapitres = [
    {
      titre: "Installer le geste",
      html: `<h4>Le geste avant l'émotion</h4>
<p>Karima, 44 ans, cadre dans une mutuelle, possède cinq traductions du Coran et aucune n'est finie. Pendant des années elle a cru que le problème était la volonté ; le problème était la taille du geste. Chaque soir elle cherchait une heure libre qui ne venait jamais, et le tadabbur restait un projet de vacances. Il demande dix minutes, un verset, trois questions — rien d'autre.</p>
<p>Le geste s'installe par trois décisions prises une seule fois. L'heure d'abord : après la prière du soir ou après le dernier écran, mais toujours la même — le corps attache le geste à l'horaire, pas à l'envie. Le lieu ensuite : une chaise à table, pas le canapé ; le canapé appelle le sommeil, la table appelle la lecture. La préparation enfin, la veille : traduction posée ouverte sur la chaise, marque-page déjà au verset du lendemain, carnet à plat. Ce qui est préparé la veille se fait le jour ; ce qui se cherche le jour ne se fait pas.</p>
<p>Les dix minutes se découpent ainsi : deux minutes de lecture à voix haute, cinq minutes pour les trois questions, trois minutes pour écrire une ligne dans le carnet. Une ligne suffit. Karima note son premier verset un mardi et n'y ressent rien ; elle l'écrit tel quel — « rien ce soir » — et le lendemain elle revient, parce que rien n'a échoué. C'est tout le mécanisme : un geste si petit qu'il ne peut pas être raté, tenu chaque soir au même endroit. Au bout de la première semaine, la chaise tire plus fort que la télécommande.</p>
<p><strong>Un geste de dix minutes tenu trente soirs déplace plus qu'une résolution d'une heure abandonnée au dixième jour.</strong></p>`
    },
    {
      titre: "Que dit le verset de Dieu ?",
      html: `<h4>La question qui garde le texte intact</h4>
<p>Yassine, 28 ans, étudiant en génie civil, traversait les versets comme des affiches : il en retenait une idée générale, jamais la phrase. Or la deuxième question du miroir — que dit-il de moi ? — ne peut pas travailler si la première n'a pas fait son office. Avant de se demander ce qu'un verset fait à votre vie, il faut savoir ce qu'il dit, mot par mot, débarrassé de ce qu'on a entendu dire sur lui.</p>
<p>La méthode tient en trois temps. On lit le verset deux fois à voix haute, lentement. On le reformule ensuite en une seule phrase, avec ses mots à soi — pas avec des mots de sermon repris sans examen. Puis on contrôle : relire le texte et comparer phrase à phrase. Avez-vous ajouté quelque chose ? Enlevé ? Retourné l'ordre ? Le verset où Dieu agit est-il devenu chez vous un conseil moral ? Celui qui décrit l'homme a-t-il fini mis sur le compte de Dieu ? Cette comparaison est le vrai travail de la première question ; elle prend cinq minutes et sauve des années.</p>
<p>Trois repères guident la lecture : qui agit dans le verset — Dieu, l'homme, ou les deux ; ce que le verset fait — il annonce, il ordonne, il décrit, il promet ; et ce qu'il ne dit pas, ce silence que l'on remplit si vite avec ses propres peurs. Yassine découvre en deux semaines qu'il confondait deux phrases voisines depuis son adolescence, et que sa vie en suivait la mauvaise. Un verset bien lu corrige parfois plus qu'une soirée.</p>
<p><strong>Tant que la première question tient le texte, la deuxième ne peut pas le déformer : l'ordre des trois questions est la seule règle du miroir.</strong></p>`
    },
    {
      titre: "Que dit-il de moi ?",
      html: `<h4>Le miroir se retourne</h4>
<p>Hélène, 51 ans, infirmière de nuit, lisait depuis quinze ans sans jamais se reconnaître : le Coran restait un ciel au-dessus d'elle, jamais un miroir face à elle. La deuxième question force le retournement. Le verset parle de ceux qui pardonnent, de ceux qui se rappellent, de ceux qui dépensent ; la question devient : moi, cette semaine, où me tiens-je dans cette phrase ?</p>
<p>L'outil le plus simple est la substitution. « Ceux qui » devient « moi, ce mardi à 14 heures ». Le verset décrit une qualité ? Chercher la scène exacte de la semaine où elle a joué — ou manqué. Pas une catégorie d'existence (« mon travail », « ma famille ») : une scène datée, avec des gens et des mots. Hélène écrit pour la première fois le nom du collègue qu'elle a écrasé d'un ton pendant le service du 12, et comprend que ce ton a une histoire qu'elle ne regarde jamais — la fatigue de nuit qui n'est jamais dite chez elle, et qui paie les plus faibles d'abord.</p>
<p>Le miroir n'est pas toujours flatteur, et c'est précisément son usage. Un verset qui ne dit rien de vous se garde deux soirs de plus ; il finit souvent par attraper. Quand il dit quelque chose de dur, le tadabbur n'est pas un tribunal : nommer ce qui est est déjà un pas vers ce qui doit être. On écrit ce qui est vrai, pas ce qui ferait bien — la fiche honnête vaut dix fiches pieuses. C'est là que la méditation se distingue d'une simple lecture : l'une passe devant le texte, l'autre s'y reconnaît et y reste.</p>
<p><strong>Le verset ne vous accuse pas ; il vous situe — et être situé est déjà une miséricorde.</strong></p>`
    },
    {
      titre: "Que change-t-il avant demain ?",
      html: `<h4>La question qui regarde demain</h4>
<p>Rachid, 38 ans, chauffeur-livreur, avait des cahiers pleins de belles phrases et une vie intacte. Le tadabbur qui reste dans le carnet n'a pas fini de descendre. La troisième question force la sortie : que change ce verset avant demain — pas l'année prochaine, pas « ma vie en général », mais la journée qui commence dans quelques heures, avec ses tournées, ses clients, ses portes à sonner.</p>
<p>La règle est précise : un pas, un seul, observable par quelqu'un d'autre. Observable veut dire filmable. « Être plus patient » ne passe pas ; « au prochain désaccord du dépôt, je termine ma phrase et je referme la fenêtre avant de répondre » passe. Le verset a parlé de la parole ? Le pas touche une parole datée de demain. Il a parlé du don ? Le montant est fixé avant de quitter le carnet. Il a parlé du rappel ? Une heure de rappel entre dans le téléphone, traitée comme un rendez-vous de travail. Le pas se rattache toujours au verset de la veille, jamais à une résolution ancienne qui attend son tour depuis des années.</p>
<p>Le lendemain soir, avant d'ouvrir le nouveau verset, une ligne : fait, ou non fait. Pas d'explication, pas de procès. Le non-fait se note et se retente — rien n'a échoué tant qu'on revient. Sur un mois, Rachid compte ses pas faits : dix sur trente le premier cycle, dix-sept le suivant, puis la moitié des jours. Le chiffre ne le juge pas ; il l'entraîne, comme le compteur du camion entraîne la conduite souple.</p>
<p><strong>Un verset qui ne touche pas à votre demain n'a pas fini de descendre.</strong></p>`
    },
    {
      titre: "Trente versets progressifs pour tenir un mois",
      html: `<h4>Le mois, pas le hasard</h4>
<p>Nadia, 62 ans, retraitée, ouvrait le Coran au hasard chaque soir et s'étonnait de ne jamais avancer. Trente soirs ne sont pas trente tirages : ils suivent une montée en quatre semaines, chaque semaine préparant la suivante. Le verset du soir se choisit la veille, jamais dans l'instant — c'est la préparation qui fait la série, et la série qui fait le mois.</p>
<p>La progression tient dans quatre paliers :</p>
<ul>
<li>Semaine 1 — les versets qui rassurent : courts, avec la promesse ou le rappel au centre. On installe le geste sur des versets qui reçoivent, pas qui exigent.</li>
<li>Semaine 2 — les versets qui ordonnent : commandements concrets, prière, parole, don, parents. Chacun fournit un pas minuscule avant demain.</li>
<li>Semaine 3 — les versets qui dérangent : ceux qui démasquent l'ostentation, la tiédeur, la langue. Le carnet devient plus honnête.</li>
<li>Semaine 4 — les versets qui promettent : l'issue, la réponse, la fin meilleure. On finit le mois debout, pas épuisé.</li>
</ul>
<p>Le choix se fait dans les sourates que vous récitez déjà dans la prière — la Fatiha et les sourates courtes. L'avantage est mécanique : le verset travaillé le soir se retrouve le lendemain matin dans la récitation, et la boucle se ferme toute seule, sans effort de mémoire. Deux règles de rythme : un verset par soir, jamais deux ; si un verset ne dit rien, on le garde deux soirs au lieu d'en changer — la résistance fait partie du travail.</p>
<p>À la fin du mois, Nadia relit son carnet et marque les quatre versets qui ont le plus tenu. Ces quatre-là deviennent sa réserve des soirs chargés : dix minutes réduites à trois, un verset déjà connu, une ligne écrite quand même. Le mois construit ainsi un réflexe qui survit au mois — et c'est le seul gain qui compte.</p>
<p>Dans le parcours : ceci est la porte Entrer — dès la première semaine, vos trois questions nourrissent le Journal de Tadabbur, et l'on revient ici comme devant un miroir : pour se vérifier, puis pour rester.</p>
<p><strong>Trente soirs bâtissent plus qu'un savoir : ils bâtissent un réflexe qui ne demande plus d'être décidé chaque soir.</strong></p>`
    }
  ];
  const old = await db.livre.findUnique({ where: { id: 1 } });
  if (!old) throw new Error("livre 1 introuvable");
  const search = norm(chapitres.map(c => c.titre + " " + c.html).join(" ")) + " " + old.search;
  await db.livre.update({ where: { id: 1 }, data: { chapitres: JSON.stringify(chapitres), statut: "livré", search } });
  console.log("livre 1 ok,", chapitres.length, "chapitres,", chapitres.reduce((a, c) => a + c.html.length, 0), "c,", chapitres.map(c => c.html.length).join("/"));
}
main().finally(() => process.exit(0));
