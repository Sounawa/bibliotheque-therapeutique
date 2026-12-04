/**
 * Task 3-L2 — Livre 10 : « Colère — la lumière de la bouche » (Thèmes).
 * 5 chapitres = sommaire exact. Voix maison : concret, personne réelle par chapitre,
 * un exercice, une phrase forte. Renvoi final : porte Assainir / muhasabah.
 * Rappel final : accompagne un suivi, ne le remplace pas.
 */
const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
const norm = (s) => s.replace(/<[^>]+>/g, " ").replace(/&#x27;|&#39;|&quot;|&amp;/g, " ").toLowerCase().replace(/['’]/g, " ").replace(/[^a-zà-öø-ÿ0-9]+/g, " ").replace(/\s+/g, " ").trim();

async function main() {
  const chapitres = [
    {
      titre: "La montée — corps, sentence, escalade",
      html: `<h4>Le corps parle avant la phrase</h4>
<p>Karim, 42 ans, chef d'atelier, a revécu la même scène trois fois en une semaine : un intérimaire se trompe de palette, il crie, douze ouvriers se taisent, l'après-midi devient lourd comme du béton. Le soir, dans sa voiture, il a noté ce qui s'était passé avant le cri. Toujours le même ordre : le corps d'abord, la sentence ensuite, l'escalade enfin.</p>
<p>Le corps : mâchoires serrées, chaleur qui grimpe à la nuque, mains qui cherchent quelque chose à frapper. La sentence : une phrase interne qui condamne — il le fait exprès, ils me méprisent, plus personne ne respecte rien. L'escalade : on monte le ton pour être cru, on crie parce que parler ne suffit plus. Chaque étage nourrit le suivant. Celui qui reconnaît le premier étage peut descendre l'escalier avant de hurler.</p>
<p>Une mesure utile : la vague chimique d'une colère non nourrie retombe en moins de deux minutes. Deux minutes, pas plus. Ce ne sont pas ces deux minutes qui abîment les maisons, c'est ce qu'on leur donne à faire : le ton monté, la porte claquée, la phrase qu'on ne peut jamais reprendre.</p>
<p><strong>La colère ne choisit pas ses mots ; c'est à toi de lui retirer la bouche.</strong></p>
<p>Exercice de la semaine : chaque soir, note le premier signal de ton corps du jour — mâchoire, nuque, poing — avec l'heure exacte. Ne corrige rien encore. Repère. Une montée qu'on sait nommer descend plus vite qu'une montée qu'on subit.</p>`
    },
    {
      titre: "« Ceux qui répriment leur colère et pardonnent aux gens » (3:134) ; le fort se maîtrise",
      html: `<h4>Étouffer, puis pardonner — l'ordre du verset</h4>
<p>Le verset 3:134 décrit les gens que Dieu aime par ce qu'ils font de leur colère : « Ceux qui répriment leur colère et pardonnent aux gens. » Deux verbes, deux gestes, dans cet ordre. Le premier, kafara dans son sens d'étouffer, désigne le geste de celui qui couvre l'embouchure d'une outre : réprimer, c'est fermer le robinet. Le second, l'afw, c'est laisser passer, pardonner. Fermer d'abord, laisser passer ensuite. Celui qui inverse la marche obtient une rancune : la colère fermée sans pardon fermente.</p>
<p>Awa, 35 ans, infirmière de nuit, avait déjà l'étape une sans l'étape deux. Elle avalait tout pendant les gardes, puis déversait des semaines de colère froide sur une collègue qui la laissait seule avec deux patients confus. La bouche fermée, la dette gonflait. Ce qu'elle a changé : dire la chose qui fâche le jour même, à voix posée, puis ne plus la recharger. Réprimer n'est pas enterrer — c'est couvrir la flamme pour qu'elle n'embrase rien, puis l'éteindre au pardon.</p>
<p>Une parole transmise dit du fort qu'il n'est pas celui qui renverse les gens, mais celui qui se maîtrise au moment où il est en colère. Le verset et la parole disent la même chose : la force se juge au moment le plus faible du jour, pas au record de sport.</p>
<p><strong>Ton niveau réel de force se lit là où tu es le plus en colère, pas là où tu es le plus fort.</strong></p>
<p>Exercice de la semaine : mémorise le verset 3:134 en traduction. Deux fois par jour, trois répétitions lentes. Objectif : que le verset arrive dans la tête avant que la phrase du conflit arrive dans la bouche.</p>`
    },
    {
      titre: "Les gestes transmis — rester assis, l'ablution, le silence",
      html: `<h4>Trois gestes qui coupent la vague</h4>
<p>Des gestes simples sont transmis par le Prophète pour le moment précis où la colère monte : rester assis si l'on était debout, faire l'ablution, se taire. Aucun n'est un conseil de douceur. Chacun est une manipulation physique du conflit.</p>
<p>Malika, 44 ans, mère de trois enfants, les a testés pendant un mois. Premier geste : rester assise. Debout, le corps est prêt à charger ; assis, il ne peut plus. La moitié de ses crises au dîner s'arrêtait là, par la seule chaise. Deuxième geste : l'ablution. L'eau froide sur le visage et les mains occupe la peau, coupe la respiration courte, et déplace le conflit du salon vers la salle d'eau — quarante secondes de déplacement valent mieux qu'une phrase de trop. Troisième geste : le silence. Une bouche occupée à se taire ne promet rien, n'insulte personne, ne lance pas de « divorce », de « démission », de « comme ta mère ». Les phrases qui restent des années sont toujours lancées quand la bouche était libre.</p>
<p>Le mécanisme est le même pour les trois : la colère veut une action immédiate. On lui donne une action — s'asseoir, laver, se taire — qui ne détruit rien. La vague passe en faisant un geste inoffensif au lieu d'un geste lourd.</p>
<p><strong>Donne une action inoffensive à ta colère, sinon elle s'en choisira une lourde.</strong></p>
<p>Exercice de la semaine : affiche trois mots sur le frigo — assis, eau, silence. Chaque fois que tu les appliques, coche la case du jour. Objectif : trois cases cochées d'ici dimanche.</p>`
    },
    {
      titre: "Le désamorçage en cinq étapes, répété à froid",
      html: `<h4>Cinq étapes à répéter quand tout va bien</h4>
<p>Souleymane, 39 ans, enseignant, s'est entraîné comme un pompier : hors incendie. Il a écrit les cinq étapes sur une fiche glissée dans son cartable et les a répétées deux fois par jour, seul, calme, pendant dix jours. Le jour où un élève a jeté son sac et l'a insulté devant la classe, sa main est allée vers la fiche avant que sa bouche ne parte.</p>
<ol>
<li>Nommer, à voix basse : « je suis en colère ». La phrase nomme l'état, elle ne le justifie pas.</li>
<li>Taire la réponse pendant quatre-vingt-dix secondes : expiration longue, aucun mot. La vague chimique retombe à moitié.</li>
<li>Changer de position : s'asseoir si debout, faire l'ablution si possible. Le corps change, la tête suit.</li>
<li>Reformuler la demande sans la sentence : « j'ai besoin que le sac reste sous le banc » au lieu de « tu es un insupportable ».</li>
<li>Décider du report : si la charge reste, fixer une heure — « on reprend à dix-huit heures » — et tenir l'heure.</li>
</ol>
<p>La clé est la répétition à froid. Personne n'apprend à nager au milieu du fleuve. Dix minutes par jour, dix jours : le protocole devient un réflexe de corps, pas une idée lue. Ceux qui échouent ont lu les cinq étapes ; ceux qui réussissent les ont répétées.</p>
<p><strong>Le désamorçage s'apprend quand tu n'en as pas besoin, comme toutes les choses qui sauvent.</strong></p>
<p>Exercice : copie les cinq étapes de ta main sur une fiche. Répète-les deux fois par jour pendant dix jours — à froid, sans conflit — et garde la fiche dans une poche pendant six mois.</p>`
    },
    {
      titre: "Le registre des déclencheurs — heure, fatigue, faim",
      html: `<h4>La colère a des horaires</h4>
<p>Farah, 47 ans, pharmacienne, a tenu deux semaines un registre de ses crises : heure, lieu, fatigue estimée sur dix, dernière prise de nourriture, phrase qui a débordé. Les faits ont parlé : sept de ses huit crises sur la période tombaient entre dix-huit heures et dix-neuf heures trente, à jeun depuis cinq heures, après une journée debout. Sa colère n'était pas un caractère. C'était un créneau horaire avec une famine.</p>
<p>Le registre transforme une accusation (« je suis une personne violente ») en carte (« je suis dangereuse entre dix-huit et dix-neuf heures trente, les jours sans déjeuner »). La carte se gère : un déjeuner à seize heures, une conversation difficile déplacée au matin, un arrêt de dix minutes avant de rentrer chez soi. La moitié des montées disparaît en amont, sans aucun héroïsme.</p>
<ul>
<li>Heure : la plupart des crises tiennent dans un ou deux créneaux fixes.</li>
<li>Fatigue : au-delà de sept sur dix, aucune décision ni conversation importante.</li>
<li>Faim : une collation à seize heures coûte moins cher qu'un dîner détruit.</li>
</ul>
<p>Rappel nécessaire : ce livre accompagne un suivi, il ne le remplace pas. Si la colère fait peur à ta famille, si tu as cassé quelque chose ou levé la main, si tu redoutes certains jours de toi-même : un médecin ou un clinicien d'abord, ce livre ensuite, jamais l'inverse.</p>
<p><strong>La moitié de ta colère ne demande pas du courage : elle demande un déjeuner.</strong></p>
<p>Voilà pourquoi ce livre se tient à la porte Assainir, reliée à la muhasabah : chaque soir, une ligne honnête sur la journée. On n'y devient pas doux en le lisant ; on y gagne la première minute — et la première minute sauve les dix suivantes.</p>`
    }
  ];
  const before = await db.livre.findUnique({ where: { id: 10 } });
  if (!before) throw new Error("livre 10 introuvable");
  const search = norm(chapitres.map(c => c.titre + " " + c.html).join(" ")) + " " + (before.search || "");
  await db.livre.update({ where: { id: 10 }, data: { chapitres: JSON.stringify(chapitres), statut: "livré", search } });
  chapitres.forEach((c, i) => console.log("  ch" + (i + 1), c.html.length, "c"));
  console.log("livre 10 ok,", chapitres.length, "chapitres,", chapitres.reduce((a, c) => a + c.html.length, 0), "c");
}
main().finally(() => process.exit(0));
