const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
const norm = (s) => s.replace(/<[^>]+>/g, " ").replace(/&#x27;|&#39;|&quot;|&amp;/g, " ").toLowerCase().replace(/['’]/g, " ").replace(/[^a-zà-öø-ÿ0-9]+/g, " ").replace(/\s+/g, " ").trim();

async function main() {
  const chapitres = [
    {
      titre: "L'outil — court, mémorisable, sensé, éprouvé",
      html: `<h4>Quatre critères, aucun de plus</h4>
<p>Mehdi, 45 ans, chef de chantier, réveil à 4 heures, quinze ouvriers à répondre, un planning qui dérive chaque jeudi. Ce qu'il lui faut n'est pas un commentaire de plus : c'est un outil qui tient debout quand tout penche. Un verset-pivot est une phrase courte qu'on porte sur soi et qui se déclare aux heures où la journée bascule. Il répond à quatre critères, et le quatrième vaut tous les autres.</p>
<ul>
<li>Court : une phrase, dix mots au plus dans la traduction. Au moment de la pression, personne ne récite un paragraphe.</li>
<li>Mémorisable : retenu sans support, sans téléphone, sans papier. Si vous vérifiez encore, ce n'est pas encore un pivot.</li>
<li>Sensé : vous savez exactement ce qu'il dit. Un son dont on ignore le sens est une sonnerie, pas un outil.</li>
<li>Éprouvé : senti agir au moins une fois — la respiration qui se régule, la phrase suivante qui change de ton. Sans éprouvation, c'est une hypothèse.</li>
</ul>
<p>Le critère d'usage est simple : le pivot ne sert pas quand tout va bien. Il sert au réveil à 4 heures quand la liste des problèmes se déroule avant même la lumière, à la décision qui tarde depuis trois semaines et qui pollue chaque réunion, à la gratitude qui dort sous la charge. Mehdi garde le sien sur une carte pliée dans la poche de veste, à portée de main sans écran — la carte ne remplace pas la mémoire, elle la contrôle le soir.</p>
<p>L'usage vaut dans toute langue et hors de toute foi : le mécanisme est humain avant d'être confessionnel. La phrase qui tient dans la bouche tient dans le corps ; la phrase qui tient dans le corps tient la minute difficile. Tout le livre n'est que cela : quelques phrases qui tiennent, choisies pour votre heure, pas pour le salon.</p>
<p><strong>Un pivot ne se mesure pas à sa beauté ; il se mesure le jour où rien d'autre ne tient et où lui tient encore.</strong></p>`
    },
    {
      titre: "Choisir — candidats par situation, essai d'une semaine",
      html: `<h4>Le banc d'essai</h4>
<p>Sabrina, 39 ans, cadre bancaire, collectionne les versets « qui pourraient servir » et n'en utilise aucun : trop de candidats, aucune situation. La bonne méthode inverse l'ordre. D'abord les situations — trois maximum, écrites avec leur heure réelle : le réveil à 4 heures avec la liste des problèmes qui se déroule ; la décision qui tarde et qui pollue chaque réunion de mardi ; la gratitude qui dort parce que la journée avale tout avant qu'on ait vu.</p>
<p>Ensuite, deux candidats par situation, pas plus. Le choix se fait sur les critères du premier chapitre — court, mémorisable, sensé — sans se disputer sur la beauté. Puis le banc d'essai : une semaine, un seul candidat par situation, dans les conditions réelles et aux heures réelles. Chaque soir, une ligne : « tenu » ou « pas tenu », avec la minute précise — 4h07 dans la salle de bain, 15h30 dans la salle de réunion, 22h40 devant le lit défait. Le critère d'évaluation est corporel : la respiration s'est-elle régulée ? La phrase suivante a-t-elle changé de ton ? Si rien ne bouge en sept jours, le candidat est écarté sans procès.</p>
<p>À la fin de la semaine, chaque situation a son vainqueur — ou aucune, et l'on reprend avec deux nouveaux candidats. Sabrina découvre que son premier choix, retenu pour sa sonorité, perd 4 heures à 7 ; le second, plus simple, tient. Le corpus final est petit par nature : trois situations, trois pivots, rien d'autre. La sobriété n'est pas une privation ; elle est la condition d'usage — un outil qu'on ne porte pas ne sert pas.</p>
<p><strong>On ne choisit pas un pivot pour ce qu'il dit en salon ; on le choisit pour ce qu'il fait à votre 4 heures du matin.</strong></p>`
    },
    {
      titre: "Mémoriser sans violence — rythme, main, oreille",
      html: `<h4>Trois canaux, sept jours</h4>
<p>Antoine, 52 ans, opticien, a appris des textes à coups de relecture forcée et les a perdus au premier stress : la mémoire de révision s'évapore quand le rythme cardiaque monte. La mémorisation d'un pivot suit trois canaux qui ne demandent aucune violence : le rythme, la main, l'oreille.</p>
<p>Le rythme d'abord : le texte se pose sur un pas régulier — une marche, le pendule de la salle de bain, le trajet du matin. Le corps garde les cadences mieux que les listes, et une cadence gardée au repos résiste à la montée du pouls. La main ensuite : écrire le texte à la main, trois fois, sur le même papier — pas le taper ; la main qui trace retient les liaisons que l'écran efface. L'oreille enfin : s'enregistrer une fois à voix lente et poser la lecture comme un morceau de trois minutes, écouté aux moments creux — le lave-vaisselle, la voiture arrêtée, la file d'attente.</p>
<p>Le plan de sept jours : jours 1 et 2, le sens — comprendre chaque mot, reformuler en une phrase à soi ; jours 3 à 5, rythme et main, la marche porte le texte ; jours 6 et 7, sans support — le pivot dit debout le matin et contrôlé le soir sur le papier. Antoine rate le jour 4, reprend sans rattraper d'un coup : on ne compense pas, on continue. Au jour 7, le texte sort sans effort lors du stress testé exprès — un appel difficile simulé devant le miroir. Si le pivot sort là, il sortira au vrai ; s'il ne sort pas, on prolonge deux jours et l'on reteste.</p>
<p><strong>Un verset appris à coups de forçage s'envole au premier stress ; un verset porté par le rythme, la main et l'oreille reste.</strong></p>`
    },
    {
      titre: "La cartographie — quel pivot pour quelle heure",
      html: `<h4>Le plan de la journée</h4>
<p>Sana, 31 ans, aide-soignante de nuit, avait un seul verset pour tout et il ne servait nulle part : à 4 heures du matin il berçait, à 17 heures il ne retenait rien. Un pivot n'est pas universel ; il est calibré sur une heure. La cartographie se dessine sur une semaine : noter chaque soir les deux moments où la journée a basculé mal — et l'heure exacte. Au bout de sept jours, la carte apparaît : les heures à risques ne sont pas celles qu'on croit.</p>
<p>La carte de Sana : 4h20, la passation qui laisse le ventre serré ; 13h, la surcharge du service quand deux appels sonnent en même temps ; 17h45, la descente où tout semble inutile. Trois heures, trois pivots — un par heure, jamais deux pour la même. Le matin, la carte se lit une fois avant le départ ; aux heures fixées, le pivot se déclare avant la bascule, pas après : déclarer à 4h18 évite la minute de 4h20, déclarer à 17h50 arrive trop tard. La carte n'est pas un carcan : elle se corrige chaque semaine d'après les heures notées au soir.</p>
<p>Le chantier dure sept semaines, aux heures fixes, sans exception ni félicité particulière. Puis vient la sobriété totale, la partie la moins évidente : le corpus bien choisi ne vieillit pas, mais l'usage rituel se retire — les pivots restent, les heures s'effacent, et la phrase se déclare seulement quand la journée penche. Un corpus qui n'a pas vieilli ne demande plus de cérémonie. C'est le signe qu'il est devenu un corps : personne ne pense à sa colonne vertébrale en marchant.</p>
<p>Dans le parcours : ceci est la porte Maintenir — sept semaines de chantier, puis sobriété totale ; le plus durable de la bibliothèque, parce qu'un corpus bien choisi ne vieillit pas.</p>
<p><strong>La cartographie tient en trois lignes : trois heures à risques, trois pivots, rien d'autre — et la journée ne penche plus jamais sans retenue.</strong></p>`
    }
  ];
  const old = await db.livre.findUnique({ where: { id: 3 } });
  if (!old) throw new Error("livre 3 introuvable");
  const search = norm(chapitres.map(c => c.titre + " " + c.html).join(" ")) + " " + old.search;
  await db.livre.update({ where: { id: 3 }, data: { chapitres: JSON.stringify(chapitres), statut: "livré", search } });
  console.log("livre 3 ok,", chapitres.length, "chapitres,", chapitres.reduce((a, c) => a + c.html.length, 0), "c,", chapitres.map(c => c.html.length).join("/"));
}
main().finally(() => process.exit(0));
