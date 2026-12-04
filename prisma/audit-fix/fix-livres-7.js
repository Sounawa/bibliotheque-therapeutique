const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
const norm = (s) => s.replace(/<[^>]+>/g, " ").replace(/&#x27;|&#39;|&quot;|&amp;/g, " ").toLowerCase().replace(/['’]/g, " ").replace(/[^a-zà-öø-ÿ0-9]+/g, " ").replace(/\s+/g, " ").trim();

async function main() {
  const chapitres = [
    {
      titre: "Le socle — posture, respiration lente, cinq minutes",
      html: `<h4>Cinq minutes, rien d'autre</h4>
<p>Claire, 40 ans, cadre RH, court entre les mots depuis vingt ans : prières récitées, dhikr compté, podcasts enchaînés. La murāqaba commence où les paroles s'arrêtent — dix minutes sans paroles, sans demande, dans le seul fait de demeurer présent sous le regard de Celui qui voit. Le socle tient en trois réglages, et aucun n'est un état d'âme : tout est vérifiable avant la première séance.</p>
<p>La posture d'abord : assis sur une chaise dure, dos droit sans raideur, pieds à plat, mains posées sur les cuisses, yeux clos ou baissés vers le sol. Ni le canapé, ni le lit — le corps doit être à la fois à l'aise et requis ; affaissé, il appelle le sommeil, raide, il appelle la lutte. La respiration ensuite, les deux premières minutes : compter quatre à l'inspiration, six à l'expiration, dix cycles. L'expiration plus longue que l'inspiration est le frein mécanique du système nerveux ; elle se fait sans mystique et prépare les trois minutes restantes. La minuterie enfin : cinq minutes chronométrées, une sonnerie douce, pas une application bavarde. Le téléphone en mode avion, posé hors de la pièce — le même exil que pour la séance profonde.</p>
<p>Ce qui se fait pendant les trois minutes restantes : rien. On demeure. Pas de visualisation, pas de liste, pas de conversation intérieure à organiser — la demande elle-même est reportée après la sonnerie. Claire rate ses trois premiers jours : trop de réglages cherchés, trop de vérifications intérieures. Au quatrième, elle ne règle plus rien et les cinq minutes passent en une coulée. Le socle n'est pas petit parce qu'il serait simplifié : il est petit parce que tout le reste se construit dessus — l'attention, la durée, la familiarité.</p>
<p><strong>Cinq minutes tenues chaque jour bâtissent une salle intérieure que rien ne démonte ; dix minutes cherchées n'en bâtissent aucune.</strong></p>`
    },
    {
      titre: "L'attention — que faire du flux des pensées",
      html: `<h4>Le retour, pas le silence</h4>
<p>Youssef, 55 ans, chauffeur de taxi, abandonnait chaque tentative au bout de deux minutes : le flux des pensées — courses, dettes, discussions refaites — lui semblait une preuve d'échec. C'est l'inverse. Le flux n'est pas l'ennemi de la murāqaba ; il est son terrain. L'exercice n'est pas de vider, il est de revenir — et le retour est le muscle.</p>
<p>La mécanique du retour : à chaque pensée qui emporte, on l'étiquette en un mot — « travail », « famille », « souvenir », « peur » — et on revient à la respiration, au passage de l'air au nez. Sans se réprimander, sans commentaire intérieur : la réprimande est une pensée de plus, et elle prend la place. Le mot d'étiquette décharge la pensée : nommée, elle lâche ; poursuivie, elle emporte la séance entière. Youssef compte ses retours à la fin de la séance — vingt-deux le premier jour — et découvre que le nombre monte avant de descendre. Compter les retours comme des échecs casse l'exercice ; les compter comme des répétitions le construit. Vingt-deux retours, c'est vingt-deux flexions : personne ne juge un haltérophile par le nombre de ses séries.</p>
<p>Une feuille après la séance, trente secondes : le nombre de retours, la thématique dominante du jour. Sur deux semaines, la carte mentale apparaît — les dettes reviennent les lundis, la famille les veilles de jour de repos, le souvenir refait vers la fin de séance quand la vigilance baisse. La veille apprend votre carte, et la carte apprend à prévoir le flux au lieu de le subir : le lundi, Youssef sait d'avance quelles pensées viendront, et elles perdent la moitié de leur poids rien qu'en étant attendues.</p>
<p><strong>La murāqaba ne demande pas l'absence de pensées ; elle entraîne le retour — et vingt retours par séance valent vingt répétitions de l'unique muscle qui compte.</strong></p>`
    },
    {
      titre: "La progression cinq, dix, vingt minutes",
      html: `<h4>Les paliers et leur règle</h4>
<p>Inès, 30 ans, professeure de violon, montait chaque fois trop vite : dix minutes au premier jour, vingt la deuxième semaine, puis rien — la séance devenait un combat, et le combat une démission au bout d'un mois. La progression de la murāqaba suit des paliers avec une règle de montée, comme tout apprentissage long : la vitesse d'acquisition se règle sur la stabilité, pas sur l'enthousiasme du départ.</p>
<p>Cinq minutes d'abord, deux semaines pleines, avec au plus un jour raté par semaine. Si deux jours tombent la même semaine, on reste au palier — sans dramatiser, la règle fait le travail et la semaine suivante repart. À dix minutes ensuite, même épreuve, deux semaines. À vingt minutes enfin. Le signal de montée n'est pas l'envie — l'envie ne sait rien ; c'est la séance qui se termine trop tôt : quand les cinq minutes passent comme trois, le corps demande la suite. Inès reconnaît le signal le douzième jour, presque avec déception : la difficulté avait disparu sans qu'elle l'ait vue partir, et c'est exactement ce qui autorise la montée.</p>
<p>Deux garde-fous. La descente : si un palier se casse — une semaine rate, une agitation qui ne tombe pas — on redescend d'un cran sans procès, une semaine au palier inférieur, et l'on remonte ; la descente est un outil, pas une punition. La borne : à vingt minutes, on s'arrête. La murāqaba ne se mesure pas en durée ; au-delà, le temps mangera la pratique au lieu de la porter. Une musique qui dure trop ne devient pas plus profonde — elle devient longue.</p>
<p><strong>Monter de palier n'est pas un mérite ; c'est une conséquence — la constance décide, la durée suit, et jamais l'inverse.</strong></p>`
    },
    {
      titre: "Sommeil, agitation, sécheresse : les réponses courtes",
      html: `<h4>Trois obstacles, trois réponses</h4>
<p>Georges, 69 ans, retraité, a essayé dix pratiques contemplatives et les a toutes perdues sur les mêmes trois rochers : s'endormir, remuer, ne rien sentir. Les réponses courtes les désamorcent ; chacune tient en une règle, appliquée sans débat intérieur.</p>
<ul>
<li>Le sommeil — on s'endort en séance : quitter le fauteuil pour une chaise dure, ouvrir légèrement les yeux, déplacer la séance loin du coucher. La séance au lit n'existe pas ; c'est un endormissement rituel. Le corps apprend les lieux : même lieu, même heure, il finit par y venir veillé.</li>
<li>L'agitation — le corps veut bouger, gratter, ajuster : on ne rompt pas pour un grattouillage. On nomme (une jambe qui réclame), on attend la prochaine expiration, puis on ajuste une seule fois si le besoin persiste. L'agitation monte en vague et retombe dans les deux minutes ; rompre à la crête apprend au corps que la crête paie, et la crête reviendra chaque soir plus tôt.</li>
<li>La sécheresse — rien ne se passe, des semaines : continuer. La sécheresse est un climat, pas un verdict ; elle traverse les meilleures pratiques. On réduit à cinq minutes plutôt que de rompre, on note la saison dans la feuille des retours, et l'on attend — la pratique ne se juge pas sur le climat, elle se juge sur la présence de la séance au rendez-vous.</li>
</ul>
<p>Ce que la murāqaba ne promet pas : des états. Elle promet une présence qui devient familière — la même salle, revisitée chaque jour, jusqu'à ce qu'on y entre sans forcer, comme chez soi. Georges tient depuis quatre mois ; il ne sait toujours pas décrire ce qui se passe, et c'est le seul de ses essais qui n'a pas été abandonné.</p>
<p>Dans le parcours : ceci est la porte Approfondir — la parole ouvre, le silence suit ; il ne promet pas des états, il promet une présence qui devient familière.</p>
<p><strong>Les mauvaises séances font la discipline ; les bonnes ne font que la montrer — on continue, c'est tout l'art.</strong></p>`
    }
  ];
  const old = await db.livre.findUnique({ where: { id: 7 } });
  if (!old) throw new Error("livre 7 introuvable");
  const search = norm(chapitres.map(c => c.titre + " " + c.html).join(" ")) + " " + old.search;
  await db.livre.update({ where: { id: 7 }, data: { chapitres: JSON.stringify(chapitres), statut: "livré", search } });
  console.log("livre 7 ok,", chapitres.length, "chapitres,", chapitres.reduce((a, c) => a + c.html.length, 0), "c,", chapitres.map(c => c.html.length).join("/"));
}
main().finally(() => process.exit(0));
