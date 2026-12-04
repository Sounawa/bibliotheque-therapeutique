const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
const norm = (s) => s.replace(/<[^>]+>/g, " ").replace(/&#x27;|&#39;|&quot;|&amp;/g, " ").toLowerCase().replace(/['’]/g, " ").replace(/[^a-zà-öø-ÿ0-9]+/g, " ").replace(/\s+/g, " ").trim();

async function main() {
  const chapitres = [
    {
      titre: "Préparer la séance — créneau bloqué, téléphone loin",
      html: `<h4>La séance se gagne la veille</h4>
<p>Bruno, 57 ans, enseignant, décidait chaque week-end d'une « longue séance » qui n'arrivait jamais : pas de créneau, pas de lieu, le téléphone à portée de main. Une séance profonde n'est pas un temps trouvé ; c'est un temps pris, et elle se gagne la veille. Trois préparations suffisent, aucune n'est spirituelle — toutes rendent le spirituel possible.</p>
<p>Le créneau d'abord : une heure par semaine, bloquée dans l'agenda comme un rendez-vous médical — même jour, même heure, sans négociation interne. Le matin du week-end, avant que la maisonnée ne s'éveille, est le créneau qui résiste le mieux ; l'après-dîner résiste le moins, la volonté y est usée et la chaise appelle la télévision. Le téléphone ensuite : pas en silencieux, pas en mode avion — dans une autre pièce. La distance physique est la seule qui marche ; la volonté face à une machine à portée de main perd depuis vingt ans, et elle perdra encore. Le matériel enfin, prêt la veille : la traduction posée, le carnet ouvert à plat, le crayon déjà taillé, une chaise à une table — jamais un lit, le lit réclame un sommeil et le corps le rendra.</p>
<p>L'intention se dit avant d'entrer, une phrase : une heure, un passage, rien d'autre à produire que ce qui viendra. Bruno fixe son créneau au samedi 7h30, pose le téléphone dans la cuisine à 7h15, et sa première séance vaut mieux que tous ses essais d'improvisation des deux dernières années. Le passage se choisit le vendredi soir, une fois pour toutes : celui qui attend, celui qui a accroché dans la semaine, ou celui que la lecture du soir a traversé sans descendre. On n'entre pas dans une séance profonde pour lire beaucoup — on y entre pour lire un seul passage jusqu'au fond.</p>
<p><strong>Ce qui n'est pas préparé la veille n'existe pas le matin : la séance profonde est un rendez-vous, pas une envie.</strong></p>`
    },
    {
      titre: "Les quatre mouvements — écoute, mots retenus, grille, réponse",
      html: `<h4>Une heure, quatre temps</h4>
<p>Myriam, 42 ans, avocate, lisait vite et interprétait plus vite encore : en dix minutes, tout était plaidé, rien n'était entendu. La séance profonde tient son efficacité de son ordre : quatre mouvements, dans cet ordre, parce que chacun protège du défaut du suivant.</p>
<p>Premier mouvement, l'écoute — dix minutes. Le passage choisi la veille, entendu deux fois à voix haute ou écouté, sans livre ouvert : l'oreille prend la forme du texte avant que l'œil n'en dispute le sens. Deuxième mouvement, les mots retenus — dix minutes. Recopier à la main les mots qui accrochent, sans expliquer, sans justifier : cinq mots, huit mots, peu importe. Le geste paraît enfantin ; il garde la trace du choc avant que l'analyse ne la recouvre — ce sont ces mots recopiés qui rouvriront la séance la semaine suivante. Troisième mouvement, la grille — vingt minutes. Le passage passe dans les questions de la grille posées à plat sur la table, celle des séances accompagnées, collée au journal : qui parle, qui agit, ce que le texte dit et ce qu'il tait. On écrit les réponses, on ne les débat pas. Quatrième mouvement, la réponse — vingt minutes. La réponse honnête au passage, puis un pas concret avant la semaine prochaine, daté d'une heure.</p>
<p>L'ordre fait le travail : écouter avant de noter garde le choc, noter avant d'interroger garde l'honnêteté, interroger avant de répondre garde la fidélité au texte. Inverser un seul mouvement suffit à transformer la séance en plaidoirie ou en fiches. Myriam, qui plaidait depuis vingt ans, découvre qu'un passage tenu une heure dit plus qu'un dossier lu dix fois vite — et qu'elle n'a rien résumé : elle a descendu.</p>
<p><strong>Les quatre mouvements ne sont pas une méthode pour briller ; c'est une rampe pour descendre, et l'on ne descend pas dans le désordre.</strong></p>`
    },
    {
      titre: "Le milieu de séance — fatigue, distraction, émotion",
      html: `<h4>Ce qui arrive à la vingtième minute</h4>
<p>Yanis, 26 ans, préparateur en pharmacie, perdait toutes ses séances au milieu : la fatigue à quinze minutes, le téléphone fantasmé à vingt, une émotion imprévue à trente. Le milieu de séance est le vrai lieu du travail — le début est de l'élan, la fin est de la récolte ; trois réponses courtes suffisent pour traverser le milieu.</p>
<p>La fatigue : réduire le terrain, pas la séance. Si le passage entier dépasse les forces du jour, on continue sur le seul verset qui retenait, vingt minutes au lieu de quarante — le temps se réduit, la séance reste. Une séance raccourcie et terminée garde le sillon ; une séance interrompue l'efface, et la suivante repart de zéro. La distraction : une feuille à part, posée à gauche du carnet. Chaque pensée parasite — le rendez-vous de mardi, la fuite du robinet, la réponse qu'on prépare à un message d'hier — s'y note en trois mots et la séance continue au mot où elle s'était arrêtée. La feuille reçoit, l'esprit se vide, la page principale reste propre. Yanis appelle cette feuille son « parking » : les pensées y attendent, rien ne se perd, et le cerveau cesse de répéter pour ne pas oublier.</p>
<p>L'émotion enfin : quand un passage ouvre une douleur réelle — un nom, une date, une dette — on reste. On nomme la douleur par écrit, une phrase, avec son objet précis. Et on ne transforme pas la séance en examination improvisée : elle se termine comme prévue, aux quatre mouvements. La douleur nommée se retrouve au prochain créneau, déjà ouverte ; la séance abandonnée ne retrouve rien — elle laisse la douleur seule avec le plafond.</p>
<p><strong>Une séance embrouillée et terminée vaut mieux qu'une séance parfaite abandonnée à la vingtième minute.</strong></p>`
    },
    {
      titre: "Les dépannages des jours plats",
      html: `<h4>Le plus petit geste garde le sillon</h4>
<p>Esther, 66 ans, retraitée de la Poste, avait des samedias magnifiques et des semaines plates où rien ne venait : le passage lu restait mort, le carnet blanc, et la séance sautée appelait la suivante. Les jours plats ne se réparent pas par un effort plus grand, mais par des dépannages plus petits — quatre gestes, à essayer dans l'ordre, chacun en moins de dix minutes.</p>
<ol>
<li>Se lever et lire le passage debout, à voix haute, à la vitesse lente. Le corps debout traverse la platitude plus souvent que le corps assis.</li>
<li>Recopier à la main un seul verset du passage, le plus court. La main travaille quand l'esprit refuse, et la main laisse rarement le papier sans rien.</li>
<li>Changer de lieu : la table contre le seuil de la porte, la fenêtre, l'escalier de l'immeuble. Le texte mort est parfois un texte mal assis.</li>
<li>Assumer une séance de quinze minutes : les deux premiers mouvements seulement — écoute et mots retenus. C'est une vraie séance, pas une chute.</li>
</ol>
<p>La règle du jeu est unique : ne pas rater le créneau. Un jour plat traité par le plus petit dépannage garde le rythme tenu ; trois jours plats sautés le cassent, et le mois se perd à le remonter. Le rythme tenu fait plus que l'intensité — la profondeur se voit après quelques mois, jamais après une bonne séance. Esther note après quatre mois qu'elle ne sait pas dire ce qui a changé ; elle sait seulement que le passage du samedi l'attend désormais comme un lieu attend, pas comme une tâche — et que les jours plats n'ont plus le pouvoir de tout décider.</p>
<p>Dans le parcours : ceci est la porte Assainir — les séances nourrissent les séances guidées et ouvrent sur la murāqaba ; le rythme tenu fait plus que l'intensité, et la profondeur se voit après quelques mois.</p>
<p><strong>Les jours plats ne cassent pas une pratique ; c'est l'absence de plus petit geste qui la casse.</strong></p>`
    }
  ];
  const old = await db.livre.findUnique({ where: { id: 4 } });
  if (!old) throw new Error("livre 4 introuvable");
  const search = norm(chapitres.map(c => c.titre + " " + c.html).join(" ")) + " " + old.search;
  await db.livre.update({ where: { id: 4 }, data: { chapitres: JSON.stringify(chapitres), statut: "livré", search } });
  console.log("livre 4 ok,", chapitres.length, "chapitres,", chapitres.reduce((a, c) => a + c.html.length, 0), "c,", chapitres.map(c => c.html.length).join("/"));
}
main().finally(() => process.exit(0));
