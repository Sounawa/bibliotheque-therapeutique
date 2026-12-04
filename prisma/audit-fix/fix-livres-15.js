/**
 * Task 3-L2 — Livre 15 : « Le Deuil familial » (Thèmes).
 * 5 chapitres = sommaire exact (premiers jours, mots, retour des autres/enfants,
 * quarante jours, accompagnement professionnel avec 3 signaux concrets).
 * Renvoi final : porte Assainir, complète Tristesse et deuil.
 */
const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
const norm = (s) => s.replace(/<[^>]+>/g, " ").replace(/&#x27;|&#39;|&quot;|&amp;/g, " ").toLowerCase().replace(/['’]/g, " ").replace(/[^a-zà-öø-ÿ0-9]+/g, " ").replace(/\s+/g, " ").trim();

async function main() {
  const chapitres = [
    {
      titre: "Les premiers jours — les rites expliqués pas à pas",
      html: `<h4>Les rites portent quand la tête ne pense plus</h4>
<p>Camille, 36 ans, puéricultrice, a perdu son père un jeudi matin. Le premier soir, elle ne savait ni quoi faire ni quoi dire — et c'est exactement là que les rites ont travaillé pour elle : une liste de gestes, dans l'ordre, qui remplace la décision paralysée par la marche à suivre.</p>
<ol>
<li>Sur le moment : fermer les yeux du défunt avec douceur, couvrir le corps, garder le calme de la maison — l'émotion forte s'exprime au-dehors.</li>
<li>Prévenir et déclarer : la famille proche, puis la déclaration en mairie dans les vingt-quatre heures ; les documents du défunt (pièce d'identité, carnet de santé) se réunissent dans une pochette unique.</li>
<li>Contacter la mosquée ou l'association funéraire : ils orientent vers la toilette funéraire, faite par une équipe — des hommes pour un homme, des femmes pour une femme — et vers l'enveloppement dans le linceul blanc.</li>
<li>La prière funéraire : dite debout, en rangs, brève et collective — elle n'exige pas d'être un savant pour y participer, seulement d'être là.</li>
<li>L'enterrement : rapide, sobre, le plus souvent le jour même ou le lendemain ; la communauté porte les pas quand les jambes refusent.</li>
</ol>
<p>Camille a suivi la liste de la main de son frère, case par case. Le jeudi soir, elle n'avait réfléchi à aucun détail logistique — les rites l'avaient réfléchie. Le deuil pouvait commencer sur un socle tenu : c'est la première fonction des rites, et personne ne doit s'excuser d'être guidé par eux.</p>
<p><strong>Les premiers jours, les rites décident à ta place — et c'est leur grâce, pas ta faiblesse.</strong></p>
<p>Exercice à faire dès maintenant, si tu lis ce chapitre avant l'épreuve : écris sur une feuille les numéros utiles (mosquée, mairie, association funéraire) et garde la feuille avec tes documents. La feuille du jeudi matin se prépare les années calmes.</p>`
    },
    {
      titre: "Les mots qui aident, ceux qui blessent",
      html: `<h4>La parole au bord de la tombe</h4>
<p>Bruno, 49 ans, chef de chantier, a dit à son frère, trois jours après la perte de sa belle-sœur : « Au moins, elle n'a pas souffert. » Il voulait soulager. Son frère n'a plus parlé de sa femme pendant deux semaines. Bruno a appris la dure règle des visites de deuil : les mots qui aident ne sont pas les mots qui réconfortent celui qui parle.</p>
<p>Ceux qui blessent, souvent dits avec les meilleures intentions : « au moins… » — qui impose le bilan positif avant la douleur ; « il est dans un meilleur endroit » — qui clôt trop vite ce qui doit rester ouvert ; « il faut être fort » — qui interdit les larmes et fabrique les silences de deux semaines ; « il faut reprendre le travail vite » — qui décrète une fin de deuil par calendrier. Tous partagent le même mécanisme : ils parlent de la douleur comme d'un dossier à clôturer.</p>
<p>Ceux qui aident, vérifiés : dire le prénom du défunt — « elle aurait ri de ce chantier » — parce que le prénom rouvre sans violence ; proposer un souvenir précis plutôt qu'une philosophie ; offrir un geste daté — « je passe mardi dix-huit heures avec le dîner » — au lieu du « appelle-moi si tu as besoin » qui transfère la charge d'organisation sur celui qui n'a plus la force d'organiser quoi que ce soit.</p>
<p>Bruno est revenu quinze jours plus tard, a dit le prénom de sa belle-sœur, un souvenir du chantier de 2019, et est reparti en laissant un plat. Cette fois, son frère a parlé pendant une heure.</p>
<p><strong>Aux funérailles, on ne clôt pas un dossier : on s'assoit au bord de la plaie, et on ne déplace rien.</strong></p>
<p>Exercice : écris sur ton téléphone trois phrases qui aident — le prénom, un souvenir daté, un geste avec jour et heure. La prochaine visite de deuil n'attendra pas ton improvisation.</p>`
    },
    {
      titre: "Le retour des autres à leur vie ; les questions des enfants",
      html: `<h4>La semaine où les fleurs cessent</h4>
<p>Nadia, 40 ans, professeure, a perdu sa mère en octobre. La semaine des funérailles, la maison débordait de monde ; la deuxième, un bouquet ; la troisième, plus rien — le groupe s'est tu, le travail a repris, les fleurs ont cessé. Elle a découvert la règle silencieuse du deuil : les autres retournent à leur vie, ce qui est sain, mais l'endeuillé reste sur place. Cette semaine-là demande deux aménagements : nommer à l'avance les dates qui reviendront lourdes — l'anniversaire de la disparue, les fêtes, le jour des funérailles — dans l'agenda comme des rendez-vous, et désigner une personne qui appelle le jeudi soir, la même, pendant trois mois.</p>
<p>Les enfants, eux, posent leurs questions au moment le plus fatigué. Nadia, dont le fils a sept ans, a appris trois règles. Répondre court et vrai : « Non, elle ne reviendra pas. Oui, on peut la dessiner, on peut parler d'elle. » Ne jamais déguiser la mort en voyage — l'enfant qui attend le retour développe une angoisse de son propre départ. Et ne pas cacher ses larmes : l'enfant qui voit pleurer apprend que pleurer est permis ; celui qui ne voit jamais pleurer apprend à tout cacher, plus longtemps.</p>
<p>La même question peut revenir quinze fois. C'est normal : le cerveau de l'enfant vérifie un monde qui vient de se déplacer. La même réponse, la même phrase, la quinzième fois que la première.</p>
<p><strong>L'enfant ne teste pas ta patience : il vérifie que le monde tient toujours, avec elle dedans.</strong></p>
<p>Exercice : note cette semaine trois dates lourdes dans ton agenda, et choisis la personne du jeudi soir. Pour les enfants, prépare une phrase simple de deux mots de plus que « non » et « oui », et répète-la sans variation.</p>`
    },
    {
      titre: "Les quarante jours — la mémoire, la charité au nom du défunt",
      html: `<h4>Une borne, pas une frontière magique</h4>
<p>Gérard, 74 ans, veuf depuis huit mois, a entendu toutes les théories sur le jour quarante. La voie sobre : le quarantième jour n'est pas une frontière où le deuil s'arrête par décret — c'est une borne utile, une date qui impose un bilan et une décision. Ce que ces semaines portent tient en deux travaux : la mémoire et la charité.</p>
<p>La mémoire : constituer la boîte. Gérard a rempli « la boîte de Simone » au mois de mars — photos datées, le cahier de recettes, les messages écrits à la main, un pull — en une seule séance de deux heures, avec la petite-fille qui photographiait chaque objet. Fouiller les affaires du défunt est douloureux le premier mois et utile au troisième : la boîte bien faite évite de tout garder par peur et de tout jeter par épuisement.</p>
<p>La charité au nom du défunt : un repas offert, une part dans un puits ou un projet de la mosquée, un don à l'association qu'elle aimait, et la du'a pour elle — la tradition y voit un lien qui reste ouvert : ce que tu offres en son nom, elle en bénéficie. Gérard a pris une règle simple : une action par mois au nom de Simone, notée dans le cahier de la boîte. Douze actions l'an, et le cahier n'est pas à court d'histoires neuves — le deuil qui donne change de direction : il commence à pousser vers l'extérieur.</p>
<p><strong>Le quarantième jour ne ferme pas le deuil : il lui donne un cahier, une boîte et une adresse où porter le lien.</strong></p>
<p>Exercice : fixe ta séance de boîte — deux heures, une personne avec toi — et ta première action mensuelle au nom du défunt, datée dans le cahier.</p>`
    },
    {
      titre: "Quand un accompagnement professionnel devient nécessaire",
      html: `<h4>Le soin est aussi un chemin</h4>
<p>Isabelle, 45 ans, assistante sociale, a orienté une famille un printemps : dix mois après la perte de leur adolescent, la mère dormait trois heures par nuit, le père avait commencé à boire pour « tenir la journée », et personne ne disait rien — la foi couvrait la souffrance du mot « patience ». Isabelle a dit la phrase de ce chapitre : demander de l'aide n'est pas un échec de foi. Ce livre accompagne un suivi — il ne le remplace jamais.</p>
<p>Trois signaux qui imposent un médecin ou un clinicien d'abord. Premier signal : le sommeil ou l'alimentation effondrés au-delà de trois semaines — le corps ne récupère plus, et rien de spirituel ne répare un corps qui ne dort plus. Deuxième signal : l'alcool ou les médicaments devenus outils pour tenir la journée — c'est un appel de détresse, il se traite, il ne se cache pas. Troisième signal : les idées de rejoindre le défunt, ou l'incapacité d'agir pendant des semaines — se lever, se laver, manger. Chacun de ces signaux a une porte : le médecin traitant en premier, la ligne d'écoute en même temps, le groupe de parole de deuil ensuite.</p>
<p>La famille d'Isabelle a accepté le rendez-vous en posant une condition : le même jour qu'une visite à la tombe. Les deux démarches se sont tenu la main pendant un an. La mère dort aujourd'hui six heures ; le père a remplacé les verres du soir par la marche du soir avec un autre père de ce groupe.</p>
<p><strong>Aller consulter ne pèse pas sur la foi : c'est la foi qui pousse la main à appeler.</strong></p>
<p>Exercice : copie les trois signaux sur ton téléphone et colle en dessous le numéro de ton médecin traitant. Ce livre se tient à la porte Assainir, complète Tristesse et deuil, et peut s'offrir avec un chapitre marqué d'un repère : c'est la façon juste de dire « je suis là » sans imposer la présence.</p>`
    }
  ];
  const before = await db.livre.findUnique({ where: { id: 15 } });
  if (!before) throw new Error("livre 15 introuvable");
  const search = norm(chapitres.map(c => c.titre + " " + c.html).join(" ")) + " " + (before.search || "");
  await db.livre.update({ where: { id: 15 }, data: { chapitres: JSON.stringify(chapitres), statut: "livré", search } });
  chapitres.forEach((c, i) => console.log("  ch" + (i + 1), c.html.length, "c"));
  console.log("livre 15 ok,", chapitres.length, "chapitres,", chapitres.reduce((a, c) => a + c.html.length, 0), "c");
}
main().finally(() => process.exit(0));
