/**
 * Task 3-L2 — Livre 12 : « Gratitude — le muscle » (Thèmes).
 * 5 chapitres = sommaire exact (14:7, trois lignes du soir, inventaire,
 * gratitude à étages, semaine sans plainte). Renvoi final : porte Maintenir.
 */
const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
const norm = (s) => s.replace(/<[^>]+>/g, " ").replace(/&#x27;|&#39;|&quot;|&amp;/g, " ").toLowerCase().replace(/['’]/g, " ").replace(/[^a-zà-öø-ÿ0-9]+/g, " ").replace(/\s+/g, " ").trim();

async function main() {
  const chapitres = [
    {
      titre: "« Si vous êtes reconnaissants, Je vous donnerai davantage » (14:7)",
      html: `<h4>La promesse qui rend visible</h4>
<p>Léa, 31 ans, aide-soignante, vivait dans l'inventaire du manquant : le planning qui pèse, le genou qui gonfle, le collègue qui démissionne. Le verset 14:7 promet l'inverse : « Si vous êtes reconnaissants, Je vous donnerai davantage. » Elle a d'abord lu la promesse comme une course : être reconnaissante pour obtenir. Elle l'a relue autrement après un mois d'exercice : le « davantage » commence par les yeux.</p>
<p>Le mécanisme est observable. Un cerveau filtre en permanence : ce qui manque est saillant, ce qui est là devient invisible — l'eau du robinet, la voiture qui démarre, la personne qui reste. La gratitude réentraîne le filtre. Ce n'est pas le stock qui change les premiers jours ; c'est la vue. Et la vue changée change le stock : on protège ce qu'on voit, on gaspille ce qui ne se voit pas.</p>
<p>Léa a fait le test un matin de garde : elle a nommé à voix haute trois biens avant de toucher son téléphone — l'eau chaude qui a tenu, le café de l'interne, ses deux mains. Rien d'extraordinaire dans la liste. Tout le reste de la journée s'est déplacé d'un cran.</p>
<p><strong>Le « davantage » promis ne tombe pas du ciel : il s'ouvre dans un regard qui apprend à voir ce qui est déjà là.</strong></p>
<p>Exercice de la semaine : chaque matin, avant le téléphone, trois biens nommés à voix haute. Précis, datés du jour. Sept matins de suite, sans rattrapage.</p>`
    },
    {
      titre: "Les trois lignes du soir, avant de dormir",
      html: `<h4>Un carnet au chevet, trois lignes, rien de plus</h4>
<p>Marc, 56 ans, conducteur de bus, a commencé avec un carnet acheté trois euros et une règle sévère : trois lignes par soir, pas une de plus. Après une journée où un passager l'a insulté et un feu rouge a coûté dix minutes de retard, il a écrit : « le frein a tenu toute la journée », « la dame du 14h10 m'a souhaité bonne soirée », « le repas chaud en rentrant ». Trois lignes qui n'ont rien d'extraordinaire. C'est exactement le but.</p>
<p>Les règles du geste : précis — pas « ma santé », mais « mes genoux ont tenu l'escalier du troisième ce soir » ; variés — pas deux fois le même bienfait dans la même semaine, la répétition endort l'attention ; datés — la date fait la preuve. Trente secondes au maximum, avant de dormir, dans le même carnet toujours au même endroit : le rituel doit coûter moins que l'oubli.</p>
<p>Le mécanisme : la dernière pensée d'une journée en occupe la fermeture. Fermer sur le manquant, et le lendemain commence en dette. Fermer sur l'acquis, et le lendemain commence en compte courant. Marc relit ses pages le dimanche : trois semaines de lignes ont changé sa manière de conduire, pas seulement sa manière de dormir.</p>
<p><strong>Ce qui est noté se voit ; ce qui se voit progresse.</strong></p>
<p>Exercice de ce soir : choisis le carnet, pose-le sur la table de nuit, écris tes trois premières lignes maintenant — avant que le rituel ne reste une bonne intention.</p>`
    },
    {
      titre: "L'inventaire des bienfaits invisibles",
      html: `<h4>Ce qui ne fait pas d'histoire</h4>
<p>Sophie, 38 ans, professeure des écoles, a fait l'exercice un soir de novembre : lister les bienfaits qui ne font pas d'histoire parce qu'ils sont toujours là. L'eau potable en tournant un poignet. Un corps qui dort et se relève. La sœur qui décroche chaque dimanche à dix-neuf heures depuis onze ans. Les binettes de la cafétéria. L'inventaire a rempli deux pages avant d'atteindre le moindre « événement ». C'était le point : l'invisible ne raconte rien, il tient tout.</p>
<p>La méthode tient en cinq rubriques, dix minutes, une fois par mois : le corps (ce qui fonctionne sans te prévenir), les gens (ceux qui restent), les moyens (ce qui roule, chauffe, s'ouvre), les moments (les dix-neuf heures de dimanche), les liens invisibles (la retraite qui se verse, la rue qui s'éclaire). Chaque rubrique exige cinq lignes. Les rubriques qui résistent à l'écriture sont celles qui manquent le plus d'attention — c'est là que le travail se trouve.</p>
<p>Et le prolongement qui scelle l'inventaire : choisir un bienfait invisible qui a un visage humain derrière lui, et remercier ce visage. Sophie a appelé sa sœur un mardi, hors du rendez-vous du dimanche, juste pour le dire. La sœur a cru à une blague. Onze ans de fidélité n'avaient jamais été remerciées une fois.</p>
<p><strong>Un bienfait invisible a un défaut : personne ne le remercie jamais — commence par toi.</strong></p>
<p>Exercice de la semaine : fais l'inventaire des cinq rubriques, puis appelle la personne humaine derrière un bienfait de ta liste et remercie-la nommément, avec un exemple daté.</p>`
    },
    {
      titre: "La gratitude à étages, même dans l'épreuve",
      html: `<h4>Remercier autour de la plaie</h4>
<p>Ibrahim, 66 ans, ancien boulanger, accompagne sa femme malade depuis quatre ans. Quand un voisin lui a dit de « tout remercier », il a failli fermer la porte. Ce chapitre ne demande pas ça. La gratitude à étages remercie autour de la plaie, jamais la plaie elle-même — et elle monte par paliers, du plus simple au plus profond.</p>
<ol>
<li>Premier étage — ce qui tient malgré l'épreuve : le fauteuil qui roule encore, les deux bras qui la soulèvent, le fils qui vient le jeudi. Concret, datable, indéniable.</li>
<li>Deuxième étage — ce que l'épreuve a révélé : la voisine qui a existé dès la première semaine, la prière redevenue précise, la vanité des disputes d'hier. L'épreuve déblaye ; on remercie ce qu'elle a dégagé.</li>
<li>Troisième étage — ce qui reste et ne s'effondre pas : la présence de Dieu dans la saison, le lien qui ne dépend pas de la santé, la facilité promise qui vit dans la difficulté.</li>
</ol>
<p>Ibrahim a commencé par l'étage un, une ligne par soir. Le premier soir, il n'a écrit que « elle a mangé un demi-yaourt et demandé du sucre ». C'était peu. C'était beaucoup : la demande de sucre prouvait un appétit, l'appétit prouvait un matin qui continue.</p>
<p><strong>On ne remercie pas la blessure ; on remercie autour d'elle, et la maison tient debout.</strong></p>
<p>Exercice : choisis ton étage — le plus bas est le bon — et écris trois lignes d'étage ce soir. Ne monte pas avant d'avoir tenu trois soirées.</p>`
    },
    {
      titre: "La semaine sans plainte — révélatrice",
      html: `<h4>Sept jours pour entendre ta langue par défaut</h4>
<p>Chloé, 26 ans, étudiante en kinésithérapie, a tenté l'exercice par défi : sept jours sans plainte à voix haute, une pièce de monnaie dans un bocal à chaque fois que la langue a glissé. Premier jour : onze pièces. Elle croyait ne pas se plaindre. La plainte était sa langue par défaut — sur la météo, la voisine, le professorat, son genou. L'exercice n'a pas rendu Chloé docile : il l'a rendue entendable.</p>
<p>La règle qui change tout : chaque plainte se traduit en demande précise. « Il fait froid » devient « je ferme la fenêtre ». « Je suis crevée » devient « je me couche trente minutes plus tôt ». « Ce cours m'ennuie » devient « je demande un exercice supplémentaire sur la partie que je rate ». La plainte formulée en demande devient action ou disparaît — dans les deux cas, le bocal se vide. Ce qui reste au fond, après traduction, c'est la plainte qui ne demande rien : celle-là ne cherche pas de solution, elle cherche un public.</p>
<p>Le septième jour, Chloé comptait deux pièces, puis zéro pendant trois jours. Le bocal, qui servait à la pénalité, a servi de cendrier : ce qui brûlait sa journée, éteint.</p>
<p><strong>Une plainte qui devient une demande t'avance ; une plainte qui reste une plainte te recrute.</strong></p>
<p>Exercice : sept jours, le bocal, la traduction. Le huitième jour, relis la liste des plaintes traduites : c'est ton plan d'action du mois — et dix minutes le dimanche suffisent à l'inscrire dans le registre de la porte Maintenir, où ce livre travaille. Ce qui est noté se voit, ce qui se voit progresse.</p>`
    }
  ];
  const before = await db.livre.findUnique({ where: { id: 12 } });
  if (!before) throw new Error("livre 12 introuvable");
  const search = norm(chapitres.map(c => c.titre + " " + c.html).join(" ")) + " " + (before.search || "");
  await db.livre.update({ where: { id: 12 }, data: { chapitres: JSON.stringify(chapitres), statut: "livré", search } });
  chapitres.forEach((c, i) => console.log("  ch" + (i + 1), c.html.length, "c"));
  console.log("livre 12 ok,", chapitres.length, "chapitres,", chapitres.reduce((a, c) => a + c.html.length, 0), "c");
}
main().finally(() => process.exit(0));
