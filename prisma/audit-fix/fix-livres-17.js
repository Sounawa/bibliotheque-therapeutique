/**
 * Task 3-L2 — Livre 17 : « Soufisme sobre » (Paroles de lumière).
 * 6 chapitres = Ouverture + 4 du sommaire exact + Clôture.
 * Maîtres cités comme promis dans le résumé : Al-Ghazālī (Iḥyāʾ ʿUlūm al-Dīn,
 * vices/remèdes du cœur), Ibn al-Qayyim (Madārij al-Sālikīn, stations),
 * Ibn ʿArabī (amour, béance) — paraphrase fidèle, aucune citation inventée,
 * aucune référence de verset nouvelle. Renvoi final : porte Approfondir.
 */
const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
const norm = (s) => s.replace(/<[^>]+>/g, " ").replace(/&#x27;|&#39;|&quot;|&amp;/g, " ").toLowerCase().replace(/['’]/g, " ").replace(/[^a-zà-öø-ÿ0-9]+/g, " ").replace(/\s+/g, " ").trim();

async function main() {
  const chapitres = [
    {
      titre: "Ouverture — boire à la source, sans l'ornement",
      html: `<h4>La voie étroite entre la dévotion d'opérette et le soupçon</h4>
<p>Adrien, 46 ans, ingénieur systèmes, a fuyé deux pièges pendant vingt ans. Le premier : le derviche d'opérette — le tournoiement en spectacle, les états réclamés comme preuve, l'exotisme vendu en sachet. Le second : le soupçon — « tout cela est de l'ésotérisme », et le cœur reste sec avec ses seules listes de règles. Entre les deux passe une voie étroite : trois maîtres, des méthodes vérifiables, des fruits observables. C'est la voie sobre.</p>
<p>Sobre ne veut pas dire tiède. La sobriété de ce livre est une règle du goût autant que de doctrine : ce qui reste quand on retire l'effet, le décor, la légende. Al-Ghazālī traite le cœur comme un organe qui a ses maladies et ses remèdes méthodiques. Ibn al-Qayyim décrit la voie comme un escalier de stations, chacune avec ses travaux. Ibn ʿArabī parle de l'amour comme du moteur du monde — et prévient lui-même ses lecteurs des contresens. Trois voix différentes, un critère commun : ce qui pousse à la prière, à l'honnêteté, au bien envers les gens.</p>
<p>La méthode du livre est simple : un texte par semaine, lu deux fois — la première pour le sens, la seconde pour se laisser toucher. Une page de notes, pas plus. Et un test de fin de mois : les fruits sont-ils visibles, ou seulement les mots ?</p>
<p><strong>La sobriété n'est pas l'absence de feu : c'est un feu qui n'a plus besoin de décor pour chauffer.</strong></p>
<p>Exercice d'ouverture : choisis ton cahier des sept semaines, écris la phrase qui t'a fait ouvrir ce livre, et date-la. Tu la reliras à la clôture, les mots et les fruits à côté.</p>`
    },
    {
      titre: "La purification du cœur — vices et remèdes méthodiques (Al-Ghazālī)",
      html: `<h4>Le médecin des cœurs et son protocole</h4>
<p>Dans l'Iḥyāʾ ʿUlūm al-Dīn, la grande revue des sciences de la religion, Al-Ghazālī traite le cœur comme le médecin traite le corps : il dresse la liste des maladies, décrit leurs symptômes observables, puis prescrit des remèdes par l'acte contraire. Pas de mystique du flou : un protocole. Salima, 50 ans, notaire, a suivi le protocole sur une maladie précise pendant un mois.</p>
<p>Le diagnostic d'abord. Chaque vice a son symptôme mesurable : l'ostentation se repère quand l'effort diminue dès que personne ne regarde — Salima a noté que sa participation aux actions de la mosquée doublait les soirs où l'on publiait les listes de donateurs. L'envie se repère à la joie furtive quand l'autre essuie un tort. L'amour de l'argent se repère à la main qui se ferme au moment exact où la dépense ne rapporte rien.</p>
<p>Le remède ensuite : l'acte contraire, dosé, répété. Contre l'ostentation : faire une action bonne et la taire — Salima a donné sans passer par la liste publique, un montant arrondi, le mois entier. Contre l'envie : louer nommément la personne enviée, en public, jusqu'à ce que la louange cesse de coûter. Contre la fermeture : donner le premier jour du mois, avant que le calcul ne se réveille.</p>
<p>Le pronostic enfin : aucune de ces maladies ne se guérit en une cure ; elles reviennent avec la saison. Le médecin des cœurs ne promet pas la santé définitive — il apprend à reconnaître la rechute à son premier symptôme.</p>
<p><strong>Une maladie du cœur se soigne par l'acte contraire répété, jamais par l'intention répétée.</strong></p>
<p>Exercice : choisis UNE maladie — ostentation, envie ou fermeture. Écris son symptôme observable chez toi, puis l'acte contraire de la semaine, dosé. Un vice par mois ; les trois attendent leur tour.</p>`
    },
    {
      titre: "Les stations — repentir, patience, confiance, amour (Ibn al-Qayyim)",
      html: `<h4>L'escalier qui ne décerne aucun diplôme</h4>
<p>Ibn al-Qayyim a donné à son grand ouvrage de voie un titre d'escalier : Madārij al-Sālikīn, les degrés des marcheurs. La vie intérieure s'y décrit comme une suite de stations — des étages où l'on travaille, où l'on peut stationner des années, et d'où l'on peut redescendre. Aucun diplôme n'est décerné ; la station se reconnaît à ses travaux, pas à ses souvenirs. Éric, 55 ans, bibliothécaire, a relu sa propre vie sur cet escalier et y a trouvé une explication honnête à ses hauts et ses bas : il descendait quand les travaux cessaient.</p>
<p>La station du repentir : un retour datable, qui cesse, regrette et répare — pour travaux, la vérité sur soi ; pour fruit, l'effacement du dossier. La station de la patience : trois espèces bien distinctes — patienter dans l'obéissance quand elle coûte, patienter dans l'abstention quand la tentation appelle, patienter dans l'épreuve quand rien ne bouge ; chacune a ses jours de travail, aucune ne se remplace par une autre. La station de la confiance : remettre à Dieu le provisionnement après avoir fait le travail du jour — elle se distingue de la démission par les mains occupées. La station de l'amour : le sommet qui entraîne les autres — quand l'amour est là, le repentir devient doux, la patience légère, la confiance naturelle.</p>
<p>Éric a choisi sa station du trimestre : la patience dans l'abstention, la plus silencieuse. Ses travaux tenaient en une ligne affichée : « ce que je ne fais pas ce soir compte autant que ce que je fais ».</p>
<p><strong>On ne progresse pas dans la voie en grimpant vite : on progresse en faisant les travaux de la station où l'on est.</strong></p>
<p>Exercice : identifie ta station actuelle — repentir, patience, confiance ou amour — sans flatterie. Écris les travaux de la semaine propres à cette station, une ligne chacun.</p>`
    },
    {
      titre: "L'amour et la béance, prévenant les contresens (Ibn ʿArabī)",
      html: `<h4>Le moteur et la béance — avec les garde-fous du maître lui-même</h4>
<p>Zoé, 29 ans, plasticienne, a abordé Ibn ʿArabī par des citations hors-sol qu'on lui avait servies en soirée littéraire : « tout est Dieu », « l'amour libère de la Loi ». Le maître d'Andalousie dit autre chose, et plus précis. Chez lui, l'amour n'est pas un ornement de la création : il en est le moteur — le monde existe parce que le Divin veut être connu, et toute créature est une oreille tournée vers ce désir d'être connu. L'homme qui aime remonte donc le courant jusqu'à sa source : son amour pour quoi que ce soit finit toujours par pointer vers l'Unique qui se cache dans chaque aimé.</p>
<p>La béance — ce que la tradition nomme fanāʾ, l'effacement — est le moment où le moi se tait : les prétentions, les calculs, la personne qui défend sa marque tombent un instant, et il ne reste que la conscience du seul Réel. Ce n'est ni une disparition de la personne ni un souvenir de frisson : c'est une pauvreté — on ne le provoque pas, on ne l'achète pas, il arrive à qui travaille sobrement et ne s'y attache pas.</p>
<p>Ici se placent les garde-fous, et ils viennent du maître lui-même, qui n'a jamais cessé de pratiquer et d'exiger la Loi. Premier contresens : « tout est Dieu, donc tout est permis » — non : la Loi reste la règle du chemin, le garde-corps de l'escalier. Deuxième contresens : chercher la béance pour le frisson — l'état réclamé fuit, et celui qui l'exhibe le perd. Troisième contresens : se croire parvenu — un effacement qui laisse un ego flatté d'être effacé n'était pas un effacement.</p>
<p><strong>La béance ne se fabrique pas : elle arrive à ceux qui travaillent, et elle ne décerne aucun diplôme.</strong></p>
<p>Exercice : lis un texte court d'Ibn ʿArabī deux fois cette semaine — la première pour le sens, la seconde lentement. Après la seconde, écris une ligne : ce qui est tombé en toi, ou rien. Rien est une réponse recevable.</p>`
    },
    {
      titre: "Le critère de prudence — fondements et fruits visibles",
      html: `<h4>Deux tamis et quatre signaux rouges</h4>
<p>Hassan, 61 ans, professeur de mathématiques retraité, a vu son cousin perdre deux ans dans un cercle qui exigeait l'exclusivité, l'argent et le silence sur la famille. Le cousin n'était pas crédule — il manquait d'un critère. La tradition en offre un, sobre : tout enseignement passe par deux tamis, les fondements et les fruits visibles.</p>
<p>Premier tamis, les fondements : ce qui est enseigné contredit-il les piliers ? La prière reste-t-elle réelle, le jeûne tenu, l'honnêteté exigée, l'équité envers les gens — parents, épouse, associés — préservée ? Un enseignement qui desserre les piliers au nom d'un « au-delà des formes » a déjà échoué au premier tamis, quelle que soit la beauté de son langage. La forme peut se dilater ; le fondement ne se négocie pas.</p>
<p>Deuxième tamis, les fruits visibles : chez les élèves, plus de prière ou moins ? plus de charité ou moins ? plus d'humilité ou plus d'exclusivité — « nous, les vrais connaisseurs » ? Les fruits se vérifient dans la vie : les factures payées, les familles visitées, les paroles tenues. Un enseignement qui produit des états le soir et des dettes le matin a échoué au second tamis.</p>
<p>Les quatre signaux rouges, appris au prix du cousin : l'argent exigé pour accéder au « secret » ; le maître qui ne se soumet à rien au-dessus de lui ; la coupure d'avec la famille présentée comme un progrès ; les états réclamés comme preuve de rang. Un seul de ces quatre suffit pour se retirer — poliment, sans procès, et vite.</p>
<p><strong>La beauté d'un discours ne passe aucun tamis : seuls les fondements et les fruits visibles y répondent.</strong></p>
<p>Exercice : applique les deux tamis à ce que tu lis ou fréquentes en ce moment — livre, cercle, vidéos. Écris en deux colonnes : fondements tenus ou non ; fruits observables ou absents. Décide en conséquence.</p>`
    },
    {
      titre: "Clôture — la sobriété comme règle du goût",
      html: `<h4>Un texte par semaine, lu deux fois</h4>
<p>Marguerite, 68 ans, ancienne documentaliste, a terminé les semaines selon la méthode promise : un texte par semaine, lu deux fois. Première lecture le lundi, pour le sens — qui parle, de quoi, avec quel protocole. Seconde lecture le jeudi, plus lente, la même page — pour se laisser toucher, ce que la première lecture préparait sans le dire. Entre les deux, la page restait ouverte sur sa table de nuit, et le cahier notait une seule phrase par semaine. Sept phrases à la clôture : c'est tout le rendement du livre, et c'est déjà beaucoup.</p>
<p>La relecture du mois porte sur le test du chapitre d'ouverture : les mots ou les fruits ? Marguerite a comparé ses phrases avec ses semaines vécues — la semaine de l'ostentation où elle a donné sans témoin, la semaine des stations où elle a nommé sa patience sans la flatter, la semaine du critère où elle a retiré une vidéo d'un cercle suspect. Les fruits n'étaient pas spectaculaires. Ils étaient visibles, ce qui est le seul standard sobre.</p>
<p>La sobriété, apprise ici, n'est pas la tiédeur : c'est le goût qui n'a plus besoin de décor. Elle ne promet pas des états ; elle promet une méthode — et une phrase de Marguerite, notée à la clôture : « je sais maintenant ce qui reste quand l'effet s'éteint ».</p>
<p><strong>La voie sobre n'entasse pas les états : elle entasse les semaines où les travaux ont eu lieu.</strong></p>
<p>Ce livre se tient à la porte Approfondir : un texte par semaine, lu deux fois — la sobriété y est règle du goût autant que de doctrine, et elle prépare la lecture des autres ouvrages de la porte sans les remplacer.</p>`
    }
  ];
  const before = await db.livre.findUnique({ where: { id: 17 } });
  if (!before) throw new Error("livre 17 introuvable");
  const search = norm(chapitres.map(c => c.titre + " " + c.html).join(" ")) + " " + (before.search || "");
  await db.livre.update({ where: { id: 17 }, data: { chapitres: JSON.stringify(chapitres), statut: "livré", search } });
  chapitres.forEach((c, i) => console.log("  ch" + (i + 1), c.html.length, "c"));
  console.log("livre 17 ok,", chapitres.length, "chapitres,", chapitres.reduce((a, c) => a + c.html.length, 0), "c");
}
main().finally(() => process.exit(0));
