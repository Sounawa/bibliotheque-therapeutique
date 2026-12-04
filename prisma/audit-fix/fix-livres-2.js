const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
const norm = (s) => s.replace(/<[^>]+>/g, " ").replace(/&#x27;|&#39;|&quot;|&amp;/g, " ").toLowerCase().replace(/['’]/g, " ").replace(/[^a-zà-öø-ÿ0-9]+/g, " ").replace(/\s+/g, " ").trim();

async function main() {
  const chapitres = [
    {
      titre: "Réciter sans réciter — la lecture lente en prière",
      html: `<h4>Dix-sept fois par jour</h4>
<p>Sofiane, 35 ans, ingénieur en télécoms, a fait le calcul : dix-sept rak'at obligatoires par jour, deux récitations de la Fatiha à chaque rak'ah — la sourate passe plus de trente fois par jour dans sa bouche. Et il n'en garde rien. Pas parce qu'il ne l'aime pas : parce qu'elle roule. La récitation à vitesse d'habitude produit un son plein et un sens vide ; la langue sait, le cœur n'est pas prévenu.</p>
<p>La lecture lente n'est pas un ralentissement décoratif. C'est une règle mécanique : on ne passe au mot suivant que lorsque le sens du mot courant est revenu. En prière, cela donne un rythme en deux temps — le mot prononcé, puis le sens rattrapé, puis le mot suivant. Au début, la prière s'allonge et l'ego proteste ; au bout de quelques jours, la lenteur devient plus facile que le vide, parce qu'elle occupe au lieu de laisser courir.</p>
<p>Le contrat qui rend la méthode possible est volontairement petit : une seule rak'ah lente par jour. Laquelle importe peu — la première du soir est un bon choix, l'esprit y est encore chaud. Dans cette rak'ah, la Fatiha seule est lente ; le reste continue au rythme normal. Sofiane la choisit dans la deuxième prière, avant la réunion de 9 heures, et constate que la réunion change de teinture les jours où la rak'ah a été tenue — même phrase récitée, autre phrase reçue.</p>
<p>Les six chapitres qui suivent rouvrent la sourate porte par porte, une par semaine. Mais aucune porte ne s'ouvre tant que la vitesse d'habitude règne : tout le reste du livre suppose cette lecture tenue, et c'est la première semaine qui la pose. On ne comprend pas la Fatiha en la récitant plus ; on la comprend en la récitant moins vite.</p>
<p><strong>Une seule rak'ah lente chaque jour rouvre plus de portes que mille récitées à la vitesse de l'habitude.</strong></p>`
    },
    {
      titre: "La louange qui rouvre les yeux",
      html: `<h4>Al-hamdu li-LLah, pris au mot</h4>
<p>Aïcha, 47 ans, sage-femme, récite « Al-hamdu li-LLahi Rabbi l-'alamine » — la louange est à Dieu, Seigneur des mondes — plus de trente fois par jour sans jamais rien louer. La deuxième porte remet la phrase debout : la louange n'est pas une politesse d'entrée, c'est un acte. Nommer la source déplace le poids : la nuit passée debout n'appartient pas au seul corps de la sage-femme, l'enfant qui arrive n'est pas produit par ses mains. Mais la phrase ne rouvre les yeux que si elle est accrochée à un objet précis ; détachée de tout, elle glisse sur tout et ne voit rien.</p>
<p>L'exercice est daté et mesuré : deux louanges spécifiques par jour, notées avec l'heure. Pas « merci pour ma santé » — trop large, rien ne se voit. Mais : « pour la main de Hafsa qui a tenu » à 3 heures du matin ; « pour le taxi arrivé avant la pluie » à 19 heures. La spécificité entraîne l'attention. Au bout de dix jours, Aïcha repère des moments à louer avant même de les noter ; au bout d'un mois, la phrase sonne différemment dans la rak'ah lente du soir : elle n'est plus un carton d'entrée, c'est un bilan vrai, revu et signé.</p>
<p>Le mécanisme tient dans une boucle : celui qui louange peu voit peu, et celui qui voit peu louange peu. La boucle ne se relance pas par une résolution ; elle se relance par le carnet, chaque soir, deux lignes. La louange redevient ce qu'elle était dans la bouche du premier récitant : un œil exercé qui trouve ce qu'il cherche, parce qu'il cherche tous les jours.</p>
<p><strong>La louange rouvre les yeux quand elle porte un nom, une heure, une scène — le reste est de l'air.</strong></p>`
    },
    {
      titre: "La miséricorde qui renomme",
      html: `<h4>Deux fois le même nom</h4>
<p>Mounir, 41 ans, boulanger au fournil depuis vingt ans, arrive à 2 heures du matin dans une ville noire. Dans sa tête, un dossier ancien : des dettes de jeunesse, des années sans prière, une famille éloignée. Il récite « Ar-Rahmani r-Rahim » sans jamais entendre ce que le nom fait à son dossier. La troisième porte renomme : avant chaque acte, la sourate dépose un attribut de miséricorde — et vous entrez dans la louange et la demande non plus comme votre dossier, mais sous ce nom.</p>
<p>Le mécanisme du renommage tient dans la répétition : la miséricorde est citée deux fois, comme si l'oreille devait être frappée deux fois pour l'entendre. Le verset ne dit pas que vous êtes digne ; il dit de qui vous venez. Mounir commence à prononcer le nom en poussant la porte du fournil, avec un souvenir précis de miséricorde reçue — le prêt que son frère a effacé sans un mot, l'hiver 2019. Un nom accroché à un souvenir arrête de glisser ; un nom flottant glisse encore pendant trente ans.</p>
<p>L'exercice : une fois par jour, à un seuil — porte, voiture, écran — dire « Ar-Rahmani r-Rahim » à voix basse, puis nommer en une phrase une miséricorde datée de sa propre vie. Quinze jours suffisent pour que le dossier ancien cesse de présider chaque entrée en prière. On ne se renomme pas soi-même ; on se laisse renommer, deux fois par jour, au début de la sourate la plus récitée du monde. C'est là que la miséricorde travaille le mieux : en tête, avant que les comptes n'aient parlé.</p>
<p><strong>Vous n'entrez pas en prière avec votre passé à la main ; vous entrez sous un nom qui dit autre chose de vous.</strong></p>`
    },
    {
      titre: "Le Jour du compte qui remet droit",
      html: `<h4>Maliki yawmi d-din</h4>
<p>Fatiha, 56 ans, contrôleuse de gestion, passe ses journées à tout vérifier : budgets, heures, écarts. Le quatrième verset lui apprend qui tient le vrai compte — « Maliki yawmi d-din », le Royaume du Jour du compte. La phrase remet les échelles à l'endroit : il y a un jour où tout se règle, et ce jour n'est pas sous votre gestion. Ce n'est pas une pensée consolante pour fin de réunion ; c'est un redressement d'axes, et il se joue au moment précis où l'on compte.</p>
<p>Chaque fois que la journée se réduit à des chiffres qui décident de votre humeur — le virement refusé, l'écart de budget, la note du directeur — le verset remet le compte final à sa place. Ce que vous contrôlez est petit et confié ; ce qu'Il tient est total et juste. Fatiha n'arrête pas de compter ; elle cesse de compter comme si tout se jouait à sa table. La nuance paraît fine ; elle change l'insomnie du 30 du mois en travail veillé, et le tableau de bord en outil au lieu d'un juge.</p>
<p>L'exercice du soir dure trois lignes : ce que j'ai reçu aujourd'hui ; ce que j'ai triché — nommé précisément, le ton du mardi 11 heures, le ticket arrangeé, la phrase qui a déplacé la faute sur le stagiaire ; et ce que je rends demain. Cette muhasabah à trois lignes prépare le Jour du compte au lieu de le fuir. On se compte avant d'être compté, et la peur du compte descend d'un cran, mécaniquement — comme un inventaire qui devient service quand il devient quotidien.</p>
<p><strong>Le Jour du compte n'écrase pas celui qui s'est habitué à se compter chaque soir avant d'être compté.</strong></p>`
    },
    {
      titre: "La demande d'aide comme reconnaissance",
      html: `<h4>Iyyaka — Toi seul</h4>
<p>Omar, 33 ans, analyste de données, demande de l'aide cent fois par jour : aux forums, aux moteurs, aux collègues, aux tutos. Mais la phrase « Iyyaka na'budu wa iyyaka nasta'in » — nous t'adorons, Toi seul, et c'est Toi seul dont nous demandons l'aide — reste pour lui une formule de passage. La cinquième porte la charge : demander est un acte de reconnaissance. Celui qui demande reconnaît la dépendance, et le verset la dit deux fois avec le même mot : Toi seul dans l'adoration, Toi seul dans la demande.</p>
<p>Le mécanisme se voit dans l'ordre : l'adoration d'abord, la demande ensuite. La demande qui précède l'adoration devient un distributeur — on va chez Celui qui donne quand il manque quelque chose. La demande qui la suit devient une relation — on demande parce qu'on s'est déjà placé devant. Omar ne prie pas pour obtenir ; il demande parce qu'il a d'abord dit où il se tient. La distinction change le ton des dix-sept passages quotidiens : moins de factures, plus d'adresse.</p>
<p>L'exercice de la semaine : chaque fois que vous demandez de l'aide à voix haute à quelqu'un — collègue, voisin, famille — ajoutez dans le souffle qui suit, sans que personne l'entende : « Iyyaka nasta'in ». Puis observez la phrase d'après : elle descend d'un cran d'urgence. Le geste enseigne l'ordre du verset mieux qu'un discours : toutes les aides passent par des gens, toutes viennent d'Un. Le corps l'apprend avant la mémoire — dix-sept fois par jour, si nécessaire.</p>
<p><strong>Demandez dix-sept fois par jour et c'est votre corps qui apprend d'où vient l'aide, pas votre mémoire.</strong></p>`
    },
    {
      titre: "Porter une porte par jour",
      html: `<h4>Sept semaines, un rituel</h4>
<p>Lila, 29 ans, graphiste, a lu des commentaires entiers sur la Fatiha et n'en a rien retenu au moment de prier. Le savoir d'avant-prière ne traverse pas le seuil de la prière. La sixième porte installe donc un pont : chaque semaine a sa porte — la lenteur, la louange, la miséricorde, le compte, la demande — et chaque jour, la porte de la semaine se porte une fois en dehors de la prière, dans la vie qui frotte.</p>
<p>Le rituel du matin tient en deux minutes, avant tout écran : debout, la porte de la semaine dite à voix basse une fois, avec la phrase d'exercice qui va avec — les deux louanges datées, le nom au seuil, les trois lignes du compte, le souffle « iyyaka ». La répétition hors prière réinjecte le sens en prière : c'est mécanique, comme une couleur vue toute la journée qui réapparaît dans le rêve. Lila découvre à la troisième semaine que son silence en rak'ah s'est rempli sans qu'elle le décide — les versets travaillés dehors se sont retournés vers elle dedans.</p>
<p>La règle de progression est inchangée : une porte par semaine, jamais deux à la fois, même si l'envie presse. Si une semaine a mal tourné, on la reprend au lieu d'empiler — la Fatiha ne se finit pas, elle se rouvre. Après la sixième porte, la septième semaine n'ajoute rien : elle parcourt la sourate entière à la vitesse apprise, porte après porte, pour vérifier ce qui tient debout sans le carnet.</p>
<p>Dans le parcours : ceci est la porte Entrer, en pendant du manuel d'écoute d'Al-Fatiha à l'oreille — à la septième semaine, la sourate vous précède : elle parle avant même que vous l'ouvriez.</p>
<p><strong>Sept semaines pour sept versets : c'est lent, et c'est la seule vitesse à laquelle un verset entre en permanence.</strong></p>`
    }
  ];
  const old = await db.livre.findUnique({ where: { id: 2 } });
  if (!old) throw new Error("livre 2 introuvable");
  const search = norm(chapitres.map(c => c.titre + " " + c.html).join(" ")) + " " + old.search;
  await db.livre.update({ where: { id: 2 }, data: { chapitres: JSON.stringify(chapitres), statut: "livré", search } });
  console.log("livre 2 ok,", chapitres.length, "chapitres,", chapitres.reduce((a, c) => a + c.html.length, 0), "c,", chapitres.map(c => c.html.length).join("/"));
}
main().finally(() => process.exit(0));
