/**
 * seed-mc-jumelles.ts — TASK 3 : création des 2 jumelles manquantes + croisement des pairSlug.
 *
 * État avant : 52 masterclass (26 musulman + 26 universel), 2 singles :
 *   - mc-ramadan-preparer-son-coeur   (musulman, coeur, pairSlug null)
 *   - mc-stress-au-travail-sakina     (universel, public, pairSlug null)
 * État après : 54 masterclass (27 + 27), paires 27/27 réciproques.
 *
 * Créations :
 *   - mc-stress-travail-tawakkul      (musulman, pro)      jumelle de mc-stress-au-travail-sakina
 *   - mc-jeune-trente-jours-clarte    (universel, public)  jumelle de mc-ramadan-preparer-son-coeur
 *
 * Conventions copiées de seed-masterclass.ts : norm + deaccent pour le champ search,
 * tarifs 120/990 pour 2h, order à la fin (max order +1, +2).
 * Idempotent : relançable, les upserts réécrivent les mêmes données.
 */
import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

const P = (...paras: string[]) => paras.join("<br><br>");

/* ───────── Copie exacte des fonctions de seed-masterclass.ts ───────── */

function norm(s: string): string {
  return s
    .replace(/<[^>]+>/g, " ")
    .replace(/&apos;|&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

function deaccent(s: string): string {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim();
}

/* ───────────────────────── Contrat de données ───────────────────────── */

interface Segment {
  t: string;
  title: string;
  objective: string;
  content: string;
}

interface Jumelle {
  slug: string;
  title: string;
  tagline: string;
  pillar: "pro" | "public";
  voie: "musulman" | "universel";
  pairSlug: string;
  audience: string;
  duration: 2;
  price: number;
  priceGroupe: number;
  method: string;
  promise: string;
  outcomes: string[];
  forWho: string;
  segments: Segment[];
  bonus: string[];
  upsellFormation: string;
  upsellNote: string;
}

function buildSearch(m: Jumelle): string {
  const base = [
    m.title, m.tagline, m.method, m.promise, m.forWho, m.audience,
    m.outcomes.join(" "), m.bonus.join(" "),
    m.segments.map((s) => `${s.title} ${s.objective} ${s.content}`).join(" "),
  ].join(" ");
  return norm(base) + " " + deaccent(norm(base));
}

/** Contrôle du timing : continu de 00:00 à 02:00, sans trou ni chevauchement. */
function checkTiming(slug: string, segments: Segment[]): void {
  const toMin = (tc: string): number => {
    const [h, m] = tc.split(":").map((x) => parseInt(x, 10));
    return h * 60 + m;
  };
  let prevEnd = 0;
  for (const [i, s] of segments.entries()) {
    const parts = s.t.split("—").map((x) => x.trim());
    if (parts.length !== 2) throw new Error(slug + " seg" + i + " : timecode malformé — " + s.t);
    const start = toMin(parts[0]);
    const end = toMin(parts[1]);
    if (start !== prevEnd) {
      throw new Error(slug + " seg" + i + " : rupture de continuité — début " + parts[0] + ", fin précédente " + Math.floor(prevEnd / 60) + ":" + String(prevEnd % 60).padStart(2, "0"));
    }
    if (end <= start) throw new Error(slug + " seg" + i + " : fin avant début");
    prevEnd = end;
  }
  if (prevEnd !== 120) throw new Error(slug + " : fin à " + prevEnd + " min au lieu de 120");
}

const wordCount = (m: Jumelle): number =>
  m.segments.reduce(
    (acc, s) => acc + s.content.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length,
    0,
  );

/* ════════════════════ 1. mc-stress-travail-tawakkul (musulman) ════════════════════ */

const STRESS_TAWAKKUL: Jumelle = {
  slug: "mc-stress-travail-tawakkul",
  title: "Stress au travail : agir, puis confier",
  tagline:
    "Deux heures pour installer la journée à deux étages — la main agit à fond, puis le cœur dépose : duʿā du matin, dhikr discret au bureau, pauses de la prière comme régulation, dépôt du soir.",
  pillar: "pro",
  voie: "musulman",
  pairSlug: "mc-stress-au-travail-sakina",
  audience: "Actifs musulmans sous charge — salariés, indépendants, managers",
  duration: 2,
  price: 120,
  priceGroupe: 990,
  method: "Attache puis confie — duʿā du matin, dhikr discret, fenêtres de la prière, muḥāsaba du soir",
  promise:
    "Deux heures pour comprendre ce que la charge fait à votre corps et installer une journée de travail à deux étages : l'action menée à fond, puis le dépôt explicite du résultat. Vous repartez avec un duʿā du matin réglé, un rescue invisible pour les pics, les pauses de la prière réutilisées comme régulation physiologique, et un plan de vingt et un jours collé sur votre agenda réel. Le tawakkul y est traité comme un protocole après l'action, jamais comme un discours sur l'action.",
  outcomes: [
    "diagnostiquez votre carte de charge : ce que la journée porte réellement, ce que l'anticipation porte à sa place ;",
    "expliquez la mécanique du « attache, puis confie » : pourquoi le dépôt ne remplace pas l'action, et pourquoi l'action sans dépôt épuise ;",
    "utilisez le dhikr discret comme rescue invisible entre deux réunions — respiration longue et formule courte, sans quitter votre bureau ;",
    "réutilisez les pauses de la prière comme fenêtres de régulation : ablution, déplacement, récitation posée à l'expiration ;",
    "avez écrit votre plan de 21 jours : duʿā du matin, rescues prévus, fenêtres de prière, muḥāsaba du soir en trois lignes.",
  ],
  forWho:
    "Actifs musulmans dont la journée s'organise autour de l'urgence : réunions en série, messages permanents, échéances qui se chevauchent. Aucun prérequis de langue : les formules sont translittérées et traduites, les pratiques guidées pas à pas. Ce n'est pas pour vous si vous cherchez une formation de communication d'entreprise, ou un traitement d'un épuisement installé — sommeil cassé malgré le repos, démotivation constante, corps douloureux — : un médecin d'abord, puis cette méthode en soutien. Ce n'est pas non plus pour vous si vous attendez que le tawakkul remplace le travail : ici, la main agit d'abord, à fond — c'est le cadre même du protocole.",
  segments: [
    {
      t: "00:00 — 00:12",
      title: "Ouverture — la journée consommée avant neuf heures",
      objective:
        "À la fin de ce bloc, votre carte de charge est écrite : deux instants datés, et le tri action réelle / scénario anticipé.",
      content: P(
        "Notez tout de suite, avant la théorie : dans votre journée d'hier, à quels deux instants la tension est-elle montée le plus haut — et qu'est-ce qui l'a déclenchée ? Un événement — le message, le ton, l'échéance — ou une pensée qui courait devant lui ? Gardez-la : on ne travaille pas « le stress » en général — on travaille des instants datés, réels, les vôtres. <strong>Le stress au travail ne se gère pas en général : il se traverse, instant après instant.</strong>",
        "Le mécanisme d'abord. Face à une menace — et un courriel agressif est traité comme une menace — le corps libère adrénaline et cortisol, le souffle raccourcit, la pensée se rétrécit. Mais la particularité du stress au travail n'est pas le pic : c'est l'anticipation. Le pic dure trois minutes ; le scénario qui le précède dure trois heures. <strong>La moitié de la charge d'une journée n'existe pas encore : elle est anticipée.</strong>",
        "Le Coran donne à cette répartition un cadre étonnamment technique. <blockquote>« Allah n'impose à une âme que ce qu'elle peut supporter. » (2:286)</blockquote> La charge prescrite est bornée : celle du jour, celle de votre main, celle qui peut être portée. Le scénario anticipé n'entre pas dans la borne — c'est une charge volée, ajoutée par l'imagination à un jour qui ne la demande pas. Le verset fonctionne ici comme un test : chaque fois que la tension monte, demandez — est-ce que je porte une action réelle, ou un scénario ? La réponse oriente tout le protocole : l'action réelle se traite par l'action ; le scénario, par le dépôt.",
        "Un ingénieur réseau de 31 ans, en session de février dernier, notait deux instants : le message client lu au lit à sept heures quatre, et la réunion de neuf heures anticipée depuis le métro. Son énergie était consommée avant d'être au bureau. Après trois semaines de protocole, son constat : « les urgences sont les mêmes, ma journée commence maintenant à l'heure ». Limite posée d'emblée : si la tension est installée et persistante — sommeil cassé, humeur effondrée — un avis médical vient d'abord ; ce protocole s'ajoute au soin, il ne le remplace pas. <em>Micro-instruction : écrivez vos deux instants datés, et à côté de chacun, une ligne — action réelle ou scénario anticipé.</em> Ce tri sera le moteur de la pratique guidée.",
      ),
    },
    {
      t: "00:12 — 00:30",
      title: "Le mécanisme — la charge prescrite, la charge volée",
      objective:
        "À la fin de ce bloc, vous séparez la charge du jour de la charge anticipée, et vous savez laquelle se traite par l'action, laquelle par le dépôt.",
      content: P(
        "La charge d'un professionnel se divise en deux colonnes qui ne se traitent pas pareil. La charge prescrite : les dossiers du jour, les réunions, les réponses attendues — réelle, bornée, traitable par l'action : planning, délégation, un dossier à la fois. La charge volée : les scénarios qui tournent en dehors de toute action — la réaction qu'ils pourraient avoir, la panne qui pourrait tomber vendredi. La première se porte ; la seconde se rêve. Et le corps ne fait pas la différence : il libère la même alerte pour les deux — sauf que rien ne la décharge, puisqu'aucune action n'achève jamais un scénario. <strong>Un scénario ne peut pas être terminé : c'est pour cela qu'il tourne.</strong>",
        "La borne du verset 2:286 devient ici un outil de tri. Ce que votre journée porte — le dossier, la réunion, la relance — entre dans ce qu'une âme peut supporter, et il existe des moyens permis pour l'alléger : dire non, déléguer, repousser. Ce que votre imagination ajoute — le verdict des autres, la catastrophe de vendredi — sort de la borne prescrite ; il ne se combat pas par plus d'effort, il se dépose. C'est la thèse de toute la masterclass : <strong>la charge prescrite appelle l'action ; la charge volée appelle le dépôt.</strong> Confondre les colonnes coûte cher : celui qui dépose sa charge prescrite devient passif, celui qui agit sa charge volée devient insomniaque.",
        "Une chef de produit de 36 ans, en session de janvier dernier, portait en tête trois sprints simultanés, quatre recrutements en cours et la sortie du trimestre. À l'écrit, son dossier réel tenait en deux pages ; le reste vivait en boucle. Le tri lui a rendu un constat net : son agenda tenait la charge prescrite, sa tête portait le reste — près de quatre-vingts pour cent de sa fatigue ne figurait sur aucun planning. Chaque soir, la colonne volée a été recopiée sur papier et déposée explicitement — la tête cesse de garder un dossier qui a une adresse écrite. <strong>La tête garde mal ce que le papier garde bien.</strong>",
        "Une nuance honnête : les colonnes se mélangent dans la vraie vie — une relance est une action, l'imaginaire du silence qu'elle provoquera est un scénario ; le tri se refait chaque soir. Et une objection : « et si le scénario était juste ? » — parfois il l'est ; alors il rejoint la colonne prescrite sous forme d'action écrite : un plan B d'une ligne, daté. Ce qui n'a pas de ligne n'a pas de place dans la tête. <em>Micro-instruction : écrivez vos deux colonnes — à gauche la charge du jour, à droite ce qui tourne sans action.</em> Vous les relirez après la pratique guidée.",
      ),
    },
    {
      t: "00:30 — 00:48",
      title: "L'enseignement — attache, puis confie",
      objective:
        "À la fin de ce bloc, vous expliquez le tawakkul après action — pourquoi l'ordre des deux verbes est la méthode, et ce que le dépôt fait à la boucle ouverte.",
      content: P(
        "L'enseignement central tient dans un hadith court. Un homme demande au Prophète ﷺ s'il doit atteler sa chamelle ou la laisser libre ; la réponse est rapportée par at-Tirmidhī : <blockquote>Selon le sens du hadith rapporté par at-Tirmidhī : « Attache ta chamelle, puis confie-toi à Allah. »</blockquote> L'ordre n'a rien de décoratif : l'attache vient avant le dépôt, et le dépôt ne remplace jamais l'attache. Le tawakkul se pratique après l'attache — c'est la seconde moitié d'un geste achevé, la moitié que beaucoup de professionnels sautent, et c'est justement elle qui épuise. <strong>La main agit à fond, puis le cœur dépose : l'ordre des deux verbes est la méthode.</strong>",
        "Pourquoi le dépôt est-il physiologique ? Parce que l'action laisse des boucles ouvertes — l'effet Zeigarnik, mesuré depuis longtemps : une tâche inachevée continue de tourner en mémoire bien après la fin de la journée. Le dépôt explicite ferme la boucle : une phrase dite ou écrite à la fin du geste — « ma part est faite ; le résultat n'est pas mon dossier ce soir » — donne à l'esprit la permission d'arrêter. Un acte, donc — bref, daté, répétable. Le Coran l'écrit à sa manière : <blockquote>« Avec la difficulté vient, certes, une facilité ; avec cette difficulté vient, certes, une autre facilité. » (94:5-6)</blockquote> La difficulté reste traversée — c'est l'attache, l'action menée ; la facilité vient à côté, jamais à sa place — c'est le dépôt. Attendre que la facilité arrive avant d'agir, c'est lire le verset à l'envers.",
        "Un comptable indépendant de 42 ans, en session de mai dernier, avait compris le tawakkul comme une horloge : relancer un client, pour lui, revenait à ne pas se fier à Allah. Ses impayés s'accumulaient — et son tawakkul avec eux, car on ne dépose pas sereinement ce qu'on n'a pas attaché. Nous avons inversé l'ordre : relancer le jour même, puis fermer la boucle à voix basse — « le paiement appartient à Allah ; ma relance est faite ». Trois semaines plus tard, les relances étaient payées plus vite, et son sommeil n'était plus entrecoupé de calculs. Le dépôt ne rend pas passif — il rend juste achevé. <strong>On ne confie bien que ce qu'on a bien attaché.</strong>",
        "Deux précisions pour tenir l'équilibre. Première : le dépôt n'exige pas l'absence d'émotion — l'inquiétude peut monter au retour du geste ; elle se compte, elle ne se juge pas. Deuxième : l'attache a ses limites réelles — un dossier urgent se traite avec les moyens donnés, y compris le refus ; déposer, c'est les faire tourner à fond puis lâcher le verdict. <em>Micro-instruction : écrivez votre phrase de dépôt — une ligne, à la première personne, prononçable à la fin d'un geste : « j'ai fait ma part, … »</em> C'est elle qui bouclera chaque journée du plan de vingt et un jours.",
      ),
    },
    {
      t: "00:48 — 01:06",
      title: "Pratique guidée — la journée type, du seuil du matin au dépôt du soir",
      objective:
        "À la fin de ce bloc, vous avez traversé les cinq temps du protocole sur votre situation réelle : duʿā du matin, rescue du pic, trois lignes, fenêtre de prière, muḥāsaba.",
      content: P(
        "Nous traversons maintenant la journée type du protocole, dix-huit minutes, sur votre situation réelle. Cinq temps, le même chaque jour : seuil du matin, rescue du pic, trois lignes, fenêtre de prière, muḥāsaba du soir. Les silences font partie du déroulé : ne les comblez pas. <strong>Quatre gestes et une écriture : c'est toute la journée.</strong>",
        "<strong>1.</strong> Le seuil du matin (trois minutes). Debout, avant d'ouvrir quoi que ce soit. La formule du seuil, translittérée : « Bismillāhi tawakkaltu ʿalallāh, lā ḥawla wa lā quwwata illā billāh » — <blockquote>Selon le sens du hadith rapporté par Abū Dāwud et at-Tirmidhī : « Au nom d'Allah, je me remets à Allah ; il n'y a de force ni de puissance que par Allah. »</blockquote> Le même hadith rapporte la réponse promise à celui qui la dit en quittant sa maison : « Tu es guidé, pourvu et protégé. » Une phrase courte à heure fixe, posée sur un geste déjà là — la clé dans la porte, la poignée du bureau — qui arrime la journée avant les urgences des autres. Suivent deux minutes de respiration quatre-six : le niveau de départ baisse avant la première alerte.",
        "<strong>2.</strong> Le rescue du pic (quatre minutes). Six cycles de respiration, puis la formule courte « subḥānallāh wa-bi-ḥamdih » — « gloire à Allah et louange à Lui » — au fil de l'expiration, les yeux ouverts — personne autour ne voit rien. <strong>3.</strong> Les trois lignes avant la réponse tendue (quatre minutes) : les faits sans adjectifs, la réaction nommée honnêtement, la question qui rouvre — puis la phrase de dépôt écrite au bas de la feuille, avant d'appuyer sur « envoyer ». <strong>4.</strong> La fenêtre de la prière (quatre minutes) : l'ablution comme sortie sensorielle — l'eau sur les mains et le visage interrompt dix-huit minutes d'écran ; le déplacement jusqu'au lieu de prière rompt la posture ; la récitation posée à l'expiration fait ce que fait un exercice de respiration guidée. Ici, la prière fait double emploi avec le protocole : c'est la fenêtre de régulation déjà planifiée dans votre agenda — cinq fois par jour, à heures fixes. <strong>Cinq fenêtres de régulation planifiées avant tout plan : l'agenda du croyant les contient déjà.</strong> <strong>5.</strong> La muḥāsaba du soir (trois minutes) : trois lignes — la part faite, ce qui a tourné, le dépôt du jour.",
        "Rejouez maintenant le pic de votre carte d'ouverture, du début à la fin — scène, rescue, lignes, fenêtre la plus proche, dépôt. Ce n'est pas de la rumination : c'est de la répétition avec un outil. <em>Micro-instruction : notez les deux prières qui serviront de fenêtres de régulation — la plus proche du pic habituel, et celle du soir avant la muḥāsaba.</em>",
      ),
    },
    {
      t: "01:06 — 01:16",
      title: "Pause — dix minutes, sans écran, sans agenda",
      objective:
        "À la fin de ce bloc, le corps a redescendu un niveau et vous savez réutiliser la micro-sortie d'eau entre deux réunions.",
      content: P(
        "Dix minutes réelles. Vous venez de traverser un pic simulé : le corps a besoin d'un couloir de sortie, et il le trouvera seul si vous ne le remplissez pas de signaux nouveaux. Pas de téléphone, pas d'agenda, pas de conversation de travail — marcher, boire, regarder au loin.",
        "Si la salle le permet, passez par l'eau : se rincer les mains, mouiller le visage — c'est la version réduite de l'ablution, et la sortie sensorielle la plus rapide de la journée : dix-huit minutes d'écran s'interrompent en cinq secondes d'eau. Au fil de la marche, une passe de dhikr léger, sans compter : la formule du matin ou celle du rescue, posée sur la respiration. C'est exactement la structure de la fenêtre de prière, en version courte — vous venez de l'apprendre par le corps, pas par les diapositives. <strong>La micro-sortie d'eau est le rescue le moins cher de la journée.</strong>",
        "Une question qui monte souvent pendant la marche — « est-ce que cela marchera pour moi ? » — attend la séance de questions : elle mérite une réponse précise, pas un vague encouragement. Si une situation réelle remonte avec une idée, notez-la en trois lignes : c'est le protocole qui commence à fonctionner hors de la salle. Au retour, une seule notation : où était votre attention pendant les dix minutes — dans la pièce, ou déjà dans la suite du programme ?",
      ),
    },
    {
      t: "01:16 — 01:34",
      title: "Obstacles — les trois dérapes classiques",
      objective:
        "À la fin de ce bloc, vous savez traiter le dépôt qui semble inopérant, la prière comprimée et la culpabilité du râlement.",
      content: P(
        "Trois dérapes reviennent dans presque toutes les sessions, chacun avec sa parade. Le premier : « je fais le duʿā et je m'inquiète de même ». La mesure est mal prise — le dépôt agit d'abord sur le temps de récupération, pas sur la disparition des échéances : de vingt minutes de rumination après un message tendu à deux, voilà l'effet visible la première semaine. Si l'inquiétude revient, comptez les retours — chaque retour à la respiration est une répétition d'entraînement, jamais un échec de foi. <strong>Le dépôt se juge au retour, pas à l'absence d'inquiétude.</strong>",
        "Le deuxième : la prière comprimée en pleine course. Le sprint presse, la récitation s'accélère, la prière devient une parenthèse de deux minutes avalée — c'est le frein qu'on débranche dans la côte. Une développeuse de 28 ans, en session d'octobre dernier, priait « au ralenti » depuis des sprints entiers. Son réglage a tenu trois semaines : récitation courte mais posée — une sourate brève à l'expiration plutôt qu'une longue précipitée — et la fenêtre complète aux deux prières choisies. <strong>Une récitation courte mais expirée régule mieux qu'une longue avalée.</strong>",
        "Le troisième : la culpabilité du râlement. La journée a pesé, les mots ont dépassé, et le soir se dit : un croyant ne devrait pas râler. Le verset ferme autre chose : <blockquote>« Ne désespérez pas de la miséricorde d'Allah : Allah pardonne tous les péchés. » (39:53)</blockquote> Le désespoir est fermé ; la plainte, elle, a une adresse — Yaʿqūb en nommait une : <blockquote>« Je ne me plaint de mon chagrin et de ma tristesse qu'auprès d'Allah. » (12:86)</blockquote> La plainte nommée devant Celui qui entend cesse de se déverser sur l'équipe ou sur les enfants. La muḥāsaba du soir reçoit la ligne du jour — écrite, adressée, fermée. Un râlement adressé se dépose ; un râlement diffus s'installe.",
        "Et un cas de limite, dit une fois : si la charge est structurellement au-dessus de la borne — des semaines de soixante heures imposées, un cadre qui broie — le protocole ne répare pas le cadre ; il prépare l'entretien qui le changera. Déposer le verdict, pas le droit : la demande écrite, l'entretien demandé, la limite posée sont des attaches avant d'être des dépôts. <em>Micro-instruction : écrivez la plainte de votre semaine en une ligne adressée — puis la première action d'attache qu'elle appelle.</em>",
      ),
    },
    {
      t: "01:34 — 01:50",
      title: "Plan 21 jours — coller le protocole sur l'agenda réel",
      objective:
        "À la fin de ce bloc, vos trois semaines sont réglées : seuil du matin, fenêtres de prière, muḥāsaba du soir — avec les règles de survie.",
      content: P(
        "Le plan ne demande pas plus de sept minutes par jour, réparties — et il ne commence pas par ajouter : il commence par nommer des poteaux existants. Semaine un — le matin : le seuil avec la formule à la porte, deux minutes de souffle après, la messagerie ouverte ensuite ; et le soir, la muḥāsaba en trois lignes. Rien entre les deux : comptez les pics sans les juger, la donnée d'abord. Semaine deux — les fenêtres : les deux prières choisies deviennent régulation complète — ablution lente, récitation posée à l'expiration, deux minutes de dhikr après le salām —, et le rescue invisible à chaque pic. Semaine trois — le tri : gardez ce qui a prouvé, abandonnez un ancrage qui en doublait un autre — <strong>abandonner un ancrage doublé est une réussite, pas un échec</strong> — et la phrase de dépôt devient automatique : chaque geste fini par un dépôt dit ou écrit.",
        "Les règles de survie, éprouvées. Les ancrages se collent à des événements fixes — la porte du matin, l'ablution, l'extinction de l'ordinateur — jamais à des heures flottantes. Un jour manqué se passe : le plan reprend aujourd'hui, jamais de rattrapage ni de dette. La case du soir est binaire : fait / pas fait ; la qualité vient de la répétition, jamais avant. Un commercial de 34 ans, en session d'avril dernier, a tenu dès la première semaine : la formule à la voiture le matin, la fenêtre complète du dhuhr et du ʿishāʾ, trois lignes avant le dîner — « le plan ne me demande pas d'être meilleur, il me demande d'exister quatre fois par jour ».",
        "Le critère du jour 21 est sobre : moins de réponses envoyées sous tension — vous les comptez dans la muḥāsaba —, et un temps de redressement raccourci après les pics. Pas d'absence de stress : dans un métier à charge, l'absence de stress est un mensonge de manuel ; ce qui se mesure, c'est la descente du pic et la vitesse du retour. Et la limite, rappelée une fois : si après trois semaines le sommeil reste cassé et l'humeur effondrée, un médecin d'abord — la méthode vient après le diagnostic, jamais à sa place. <em>Micro-instruction : écrivez les heures exactes — la porte du matin, les deux fenêtres de prière, la muḥāsaba du soir — et l'événement fixe auquel chacune se colle.</em>",
      ),
    },
    {
      t: "01:50 — 02:00",
      title: "Questions-réponses et clôture",
      objective:
        "À la fin de ce bloc, vos questions urgentes ont une réponse actionnable et vous savez exactement où commencer demain matin.",
      content: P(
        "Trois questions reviennent à chaque session. « Open space, impossible de faire du dhikr à voix haute » — version muette : la langue ne bouge pas, la répétition se fait en dedans, posée sur l'expiration longue ; personne ne voit rien, le rescue invisible reste un rescue. « Mon agenda change de fuseau chaque semaine » — le seuil suit la porte, pas l'heure : la formule se dit à la clé de l'hôtel comme à celle de la maison. « Le tawakkul ne rend-il pas passif face à l'injustice au travail ? » — l'ordre du hadith répond : attache d'abord — le dossier documenté, la relance écrite, l'entretien demandé sont des attaches ; le dépôt concerne le verdict, pas le droit. Déposer, c'est agir à fond, puis laisser le résultat hors de votre poche.",
        "Clôture. Vous repartez avec trois choses : une carte de charge en deux colonnes, une journée à deux étages — l'action menée à fond, puis le dépôt explicite —, et un plan de vingt et un jours daté, collé sur des poteaux qui existent déjà. Demain matin, une seule chose : la formule à la porte, deux minutes de souffle, la messagerie ouverte après. Le reste suit ; c'est toujours le reste qui suit. Pour porter ce travail dans la durée, la formation F2 prolonge la méthode sur vingt-quatre épisodes orientés métier ; et si un collègue préfère une entrée séculière, la jumelle universelle enseigne les mêmes mécanismes sans vocabulaire religieux. <strong>La main a fait sa part ; le cœur sait où déposer : la journée tient dans cet ordre.</strong>",
      ),
    },
  ],
  bonus: [
    "Le livret participant : le protocole « attache, puis confie » en une page — les cinq temps de la journée type, les formules translittérées et traduites.",
    "La fiche du rescue invisible : dhikr discret et respiration, version visible et version muette selon le lieu.",
    "Le plan de 21 jours : trois semaines réglées, cases du soir binaires, règle de reprise sans dette.",
    "La fiche de muḥāsaba : les trois lignes du soir et les questions du tri hebdomadaire.",
  ],
  upsellFormation: "formation-2-musulman-professionnel",
  upsellNote:
    "La formation F2 prolonge ce cadre sur 24 épisodes, à un rythme compatible avec une semaine de 60 heures de travail — la même méthode de méditation coranique, orientée vers les enjeux du métier : charge, tensions, décisions. La masterclass jumelle universelle, « Stress au travail : le protocole Sakīna », enseigne les mêmes mécanismes en entrée séculière — utile pour partager la méthode avec un collègue ou un proche.",
};

/* ════════════════════ 2. mc-jeune-trente-jours-clarte (universel) ════════════════════ */

const JEUNE_CLARTE: Jumelle = {
  slug: "mc-jeune-trente-jours-clarte",
  title: "Jeûne : trente jours de clarté",
  tagline:
    "Trente jours pour reprendre la main : une fenêtre de jeûne quotidienne, un repas de rupture réparé, un jeûne des doigts et un examen du soir écrit — la mécanique derrière chaque règle. Deux heures, quatre semaines, zéro doctrine.",
  pillar: "public",
  voie: "universel",
  pairSlug: "mc-ramadan-preparer-son-coeur",
  audience: "Adultes de toute culture et conviction, sans prérequis religieux",
  duration: 2,
  price: 120,
  priceGroupe: 990,
  method: "Trente jours guidés — fenêtre de jeûne, repas de rupture, jeûne des doigts, examen du soir",
  promise:
    "Deux heures pour construire votre programme de trente jours : une fenêtre de jeûne qui respecte votre vie réelle, un repas de rupture qui décide de la qualité du jour, deux fenêtres sans téléphone et un examen du soir écrit. Vous repartez avec les quatre semaines réglées et la mécanique derrière chaque règle — vous saurez pourquoi chaque geste agit, et comment décaler sans casser le mois.",
  outcomes: [
    "expliquez la mécanique de la faim : la ghréline s'entraîne à l'horaire, la faim monte en vague et repasse — ce qui change la stratégie du jour ;",
    "fixez votre fenêtre de jeûne quotidienne — début, fin, durée — et la règle de décalage des jours pleins ;",
    "réparez le repas qui rompt le jeûne : composition, heure bornée, sans écran, table dressée ;",
    "tenez le jeûne des doigts : deux fenêtres quotidiennes sans téléphone qui desserrent l'agitation ;",
    "tenez l'examen du soir : trois lignes écrites qui ferment la journée et réparent une habitude par semaine.",
  ],
  forWho:
    "Adultes en bonne santé qui veulent reprendre la main sur trois fuites : l'assiette par réflexe, l'écran par défaut, la journée qui se termine sans clôture. Aucun prérequis religieux : ce programme travaille la physiologie, l'attention et l'écrit — si une tradition vous accompagne, chaque mécanisme s'y raccorde volontiers. Il n'est pas pour vous si vous êtes enceinte ou allaitante, diabétique ou sous traitement qui commande les repas, en trouble du comportement alimentaire actif ou récent — votre médecin décide du terrain, avant le premier jour, sans exception. Ce n'est pas non plus un programme d'amaigrissement : la balance n'est pas la mesure de ces trente jours, la clarté l'est. Le jeûne se pratique sur un corps déclaré apte — le protocole s'ajoute au suivi médical, il ne le remplace jamais.",
  segments: [
    {
      t: "00:00 — 00:12",
      title: "Ouverture — trente jours pour un seul réglage",
      objective:
        "À la fin de ce bloc, vous avez écrit l'heure où votre tête se brouille et la fenêtre de départ que votre semaine réelle autorise.",
      content: P(
        "Premier relevé, tout de suite : à quelle heure votre tête est-elle la plus brouillée ? Pas la pire journée — l'heure précise. La réponse tombe, pour la plupart, entre onze heures et midi : la brume de fin de matinée, le café supplémentaire qui ne la lève pas, la décision reportée à l'après-déjeuner. Cette brume est le symptôme le plus visible d'une journée qui mange par réflexe et s'arrête par épuisement. Trente jours suffisent à la réparer — à condition de viser un seul réglage et de tout pendre à lui. <strong>Le programme ne demande pas trente résolutions : il demande une fenêtre, tenue trente fois.</strong>",
        "La fenêtre, définie sans lyrisme : une plage quotidienne sans apport alimentaire — eau permise, toujours : l'hydratation ne se négocie pas. Le matin ou le soir, selon votre vie réelle ; la durée se règle, elle ne se performe pas. Tout le reste du programme pend à cette fenêtre : le repas qui la rompt, les heures de téléphone qui s'y ajoutent, l'écrit qui ferme la journée. Pourquoi trente jours ? Parce que le corps met une dizaine de jours à re-régler son horloge de faim, et que le reste du mois consolide : la première quinzaine s'entraîne, la seconde s'installe. L'esprit du mois reste le réglage — la fenêtre décalée reste une fenêtre tenue — et la mesure du programme n'est jamais la balance.",
        "L'ancre du mois : <blockquote>« La faim est une vague : elle monte, elle repasse. »</blockquote> Une consultante de 38 ans, en session de septembre dernier, disait « je perds la tête à midi et je mange mal jusqu'au soir » ; son relevé de la première semaine a montré la vérité : la faim réelle durait quinze minutes, la brume durait trois heures — la vague ne faisait pas le dégât, c'est sa mauvaise gestion qui le faisait. Le programme lui a rendu une phrase simple : « la vague passe pendant que je marche ».",
        "La limite, posée d'emblée et sans exception : ce programme ne se pratique pas en grossesse, en allaitement, avec un diabète ou un traitement qui commande les repas, ni avec un trouble du comportement alimentaire actif ou récent — votre médecin décide du terrain, avant le premier jour. <em>Micro-instruction : écrivez l'heure où votre tête se brouille, et la fenêtre de départ que votre semaine réelle autorise — pas celle d'un programme idéal.</em>",
      ),
    },
    {
      t: "00:12 — 00:32",
      title: "La mécanique — ghréline, vagues et attention",
      objective:
        "À la fin de ce bloc, vous connaissez les trois mécanismes de la fenêtre — l'horloge de faim entraînée, la vague qui repasse, la clarté de l'après-rebond.",
      content: P(
        "Trois mécanismes gouvernent votre fenêtre, et les connaître change la stratégie de chaque jour. Le premier : la ghréline, l'hormone qui ouvre l'appétit. Elle ne se sécrète pas au hasard : elle se cale sur vos horaires de repas habituels — c'est pourquoi la faim « tape » à midi précises même après un petit-déjeuner copieux. Le corps réclame à l'heure parce qu'il mangeait à l'heure. La bonne nouvelle : l'horloge se ré-entraîne — une dizaine de jours de fenêtre régulière suffisent à déplacer le créneau de sécrétion. Un développeur de 29 ans, en session d'avril dernier, avait une faim féroce à onze heures trente la première semaine ; au neuvième jour, elle s'était déplacée d'une heure et demie. <strong>La faim suit votre horaire : c'est une habitude physiologique, pas un besoin imminent.</strong>",
        "Le deuxième : la vague. La faim ne monte pas en pente régulière — elle arrive par vagues de vingt à trente minutes, puis repasse si on ne la nourrit pas tout de suite. La stratégie n'est pas de la combattre en ruminant l'assiette à venir : c'est de l'occuper — de l'eau, trois minutes de marche, une tâche courte. Ce qui tourne le plus mal, c'est la vague surveillée : celui qui regarde l'horloge en pensant au déjeuner prolonge sa propre vague d'une heure. <strong>On ne gagne pas contre une vague en la fixant : on la traverse en marchant.</strong>",
        "Le troisième : la clarté. Le petit-déjeuner sucré fait monter la glycémie puis la faire redescendre — la brume de onze heures est en partie un rebond ; le cortisol du matin mobilise déjà les réserves et met beaucoup de corps en alerte douce à jeun. Rien d'universel ici : certains pensent mieux le matin à jeun, d'autres seulement après la deuxième semaine d'adaptation — c'est exactement ce que votre relevé de vagues établira, par écrit, sans théorie. Et un mot sur la science grand public : les périodes sans apport amorcent le nettoyage cellulaire que la vulgarisation appelle autophagie — le corps bascule du mode récolte au mode tri. Le programme ne promet rien sur la santé long terme : son but est la clarté des matinées et la réparation des habitudes ; le reste, si le terrain le permet, s'encadre chez votre médecin. <em>Micro-instruction : trois jours de relevé — à chaque vague, l'heure, l'intensité sur dix, la durée, ce que vous avez fait pendant.</em>",
        "Une objection honnête : « ma faim devient de l'irritabilité ». Prévu : la première semaine, l'humeur peut descendre avec la glycémie — le relevé le montrera ; le réglage n'est pas d'endurer plus, mais de décaler la fenêtre à votre meilleur créneau et d'ouvrir avant les réunions qui demandent votre douceur. La fenêtre se règle sur la vie ; jamais l'inverse.",
      ),
    },
    {
      t: "00:32 — 00:50",
      title: "La rupture — le repas qui décide du jour",
      objective:
        "À la fin de ce bloc, vous savez construire le repas de rupture : composition, heure bornée, sans écran — et le repas du soir comme clôture.",
      content: P(
        "Le mot « petit-déjeuner » se lit littéralement : la petite rupture du jeûne — et le vôtre, quel que soit le moment où tombe la fenêtre, mérite le même soin. La règle la plus contre-intuitive du programme est ici : <strong>le jeûne ne se juge pas à sa durée, il se juge à sa rupture.</strong> Une fenêtre parfaite qui se rompt sur un biscuit avalé debout devant un écran reconstruit en une demi-heure tout ce que la fenêtre a désamorcé : pic, chute, brume, grignotage jusqu'au soir.",
        "Trois règles de rupture, une fois pour toutes. La composition : des protéines et du volume réel — une assiette qui contient une matière à digérer — parce que la satiété longue se construit sur la digestion, pas sur la sensation de la première bouchée. L'heure bornée : la fenêtre a une fin, et le repas qui la termine ferme — manger ouvert jusqu'au coucher annule le réglage et reconstruit la ghréline du soir. Le sans-écran : le repas mangé sans attention ne laisse pas de souvenir de satiété — le corps a mangé, la tête n'a pas suivi, et la faim de vingt-deux heures est une faim de mémoire. Brillat-Savarin l'écrivait avant la physiologie moderne : <blockquote>« Dis-moi ce que tu manges, je te dirai ce que tu es. » (Jean Anthelme Brillat-Savarin, Physiologie du goût, 1825)</blockquote> Le repas de rupture raconte exactement le jeûne qui le précède : un mois de ruptures réglées transforme un mois de fenêtres.",
        "Le repas du soir, quand la fenêtre s'y termine, porte un rôle de plus : la clôture de la journée. Table dressée, téléphone hors de la pièce, assiette débarrassée — la journée se ferme par un geste qui ne passe pas par la tête. Une directrice financière de 45 ans, en session de février dernier, dînait devant un journal télévisé puis « recommençait » à vingt-deux heures trente ; le réglage — table à vingt heures, plateau dressé, écran éteint — a fait disparaître le redîner en une semaine : le repas de clôture laisse moins de fenêtre au second acte. <strong>Un repas qui ferme la journée ferme aussi la cuisine.</strong>",
        "Une nuance honnête : le repas de rupture n'est pas un repas de récompense — la fenêtre n'est pas un mérite à honorer par l'excès ; c'est le même équilibre tous les jours, un peu plus soigné les jours difficiles, pas plus chargé les jours triomphants. Et une objection : « je n'ai pas le temps de m'asseoir » — le repas assis de douze minutes coûte moins que le grignotage diffus de trois heures qu'il remplace. <em>Micro-instruction : écrivez votre menu de rupture type et l'heure exacte de clôture — l'heure compte autant que le menu.</em>",
      ),
    },
    {
      t: "00:50 — 01:08",
      title: "Pratique guidée — la journée type des trente jours",
      objective:
        "À la fin de ce bloc, vous avez traversé les cinq temps du programme : relevé du matin, traversée de vague, repas de rupture, jeûne des doigts, examen du soir.",
      content: P(
        "Nous traversons maintenant la journée type du programme, dix-huit minutes, en la jouant sur vos heures réelles — celles de votre relevé. Cinq temps : le relevé du matin, la traversée de vague, le repas de rupture, le jeûne des doigts, l'examen du soir. Le même déroulé chaque jour : <strong>le programme ne se réinvente pas — il se rejoue.</strong>",
        "<strong>1.</strong> Le relevé du matin (trois minutes) : trois lignes au réveil — la nuit sur dix, l'envie d'écran sur dix, la vague prévue de la journée avec son heure. L'écrit du matin ne commente rien : il relève. <strong>2.</strong> La traversée de vague (cinq minutes) : on rejoue votre vague réelle — l'eau, trois minutes de marche, puis la vague suivie par écrit : heure de montée, pic, chute. Écrire la vague la traverse mieux que la fixer : le relevé de la semaine remplace la théorie de la semaine. <strong>3.</strong> Le repas de rupture (cinq minutes) : dresser en imagination votre table réelle — la composition du menu écrit à l'ouverture, l'heure de clôture posée, le téléphone hors de la pièce, la première bouchée avec attention. Ce qui se répète en imagination s'exécute plus vite le soir : c'est la répétition des entraîneurs.",
        "<strong>4.</strong> Le jeûne des doigts (trois minutes) : deux fenêtres quotidiennes sans téléphone — la première heure du matin, avant d'ouvrir la journée des autres, et la dernière heure du soir, après la clôture de la vôtre ; le téléphone hors de la chambre est la moitié du travail, la charge hors de la chambre est l'autre. Le jeûne des doigts ne remplace pas la fenêtre alimentaire : il l'étend au geste le plus répété du jour — et c'est souvent lui qui rend les matinées claires. <strong>5.</strong> L'examen du soir (deux minutes) : trois lignes — ce qui a tenu, la vague du jour, l'habitude réparée de la semaine. L'examen ne juge pas : il ferme — la journée qui se termine par un écrit ne se rouvre pas à vingt-trois heures.",
        "Une règle de reprise : un jour manqué ne se rattrape pas — le jour suivant reprend au jour présent, sans dette ni procès. Et une précaution : si la pratique fait monter une tension autour de la nourriture plutôt que la baisser — compter, vérifier, craindre l'heure qui approche — raccourcissez la fenêtre et parlez-en à un professionnel ; le programme s'ajuste au corps réel, jamais l'inverse. <em>Micro-instruction : écrivez vos deux fenêtres de doigts et l'heure de votre examen du soir — avec l'événement fixe auquel chacune se colle.</em>",
      ),
    },
    {
      t: "01:08 — 01:18",
      title: "Pause — dix minutes sans écran, sans assiette",
      objective:
        "À la fin de ce bloc, vous avez tenu une coupure double — ni apport, ni écran — et repéré où votre attention fuit en premier.",
      content: P(
        "Dix minutes réelles — et la pause de ce soir est une mini-fenêtre double : ni apport, ni écran. Levez-vous, marchez, buvez, regardez au loin ; ne relisez ni vos colonnes ni vos menus. Votre corps vient de faire l'expérience exacte du programme : une coupure courte et volontaire, qui se termine bien. C'est la seule démonstration dont il ait besoin.",
        "Pascal a écrit la difficulté du vide mieux que personne : <blockquote>« Tout le malheur des hommes vient d'une seule chose : de ne savoir pas demeurer en repos dans une chambre. » (Blaise Pascal, Pensées)</blockquote> Le programme des trente jours travaille exactement ce point : le vrai adversaire du mois est le vide à habiter — la faim repasse en vingt minutes, le vide réclame d'être comblé à la seconde. Les écrans le comblent ; les fenêtres l'entraînent. Une pause tenue sans téléphone est une répétition du jeûne des doigts ; une pause tenue sans grignotage est une répétition de la fenêtre — les deux se renforcent, par le corps.",
        "Au retour, une seule notation sur le carnet : où votre attention a-t-elle fui pendant les dix minutes — vers l'assiette, vers le téléphone, vers le sommeil ? Cette réponse vaut mieux qu'un diagnostic général : c'est votre obstacle réel du mois, et le plan des quatre semaines commence par lui. Si une question se bloque — « et le café ? », « et les jours d'affaires ? » — notez-la : la séance de questions la traite.",
      ),
    },
    {
      t: "01:18 — 01:36",
      title: "Obstacles — soirées, famille, sport et la faim qui gronde",
      objective:
        "À la fin de ce bloc, vous savez décaler sans casser : jour d'affaires, table familiale, séance de sport — et vous reconnaissez les signaux qui imposent d'ouvrir.",
      content: P(
        "Quatre situations décrochent plus de programmes que la volonté n'en décroche de vagues. La première : le déjeuner d'affaires imposé. La règle : la fenêtre se décale, elle ne se casse pas — fin plus tôt le lendemain, ou fenêtre du matin ce jour-là. Ce qui ne se fait jamais : compresser deux jours en un. Une sortie décalée reste un jour tenu ; deux jeûnes rattrapés sont un jour ruiné. Un chef de projet de 31 ans, en session de mai dernier, avait quatre réunions-sandwich par semaine — sa fenêtre décalée à quinze heures les jours d'affaires a tenu tout le mois. <strong>La fenêtre suit votre agenda ; elle ne lui résiste pas.</strong>",
        "La deuxième : la famille à table. Le programme ne s'impose pas au foyer — un programme qui divise la table échoue à coup sûr. Le réglage : le repas familial reste un repas de rupture réglé — heure bornée, écran éteint, assiette composée — même si la fenêtre s'élargit ce jour-là. La régularité de la clôture fait plus d'effet que la longueur de l'abstinence : c'est le cas le plus courant de mois réussi avec six fenêtres élargies.",
        "La troisième : le sport. Une séance intense commande un apport avant et après — c'est le plan, pas une faute. Le jeûne conscient n'a rien d'une compétition d'abstinence : le corps qui s'entraîne mange, et son repas de rupture compte double. Les jours de séance, la fenêtre s'ouvre autour de l'entraînement. La quatrième : la faim qui gronde avec signaux — vertiges, nausées, tremblements, vision qui floute. Là, on ouvre, tout de suite, sans débat : <strong>le corps qui dit non n'est pas un adversaire : c'est un témoin.</strong> Un signal répété est une consultation, pas un échec de protocole ; et rappelez la limite du premier bloc — diabète, grossesse, trouble du comportement alimentaire : le programme attend, il n'excède pas.",
        "Une objection honnête pour finir : « et si je dérape un soir entier ? ». C'est arrivé à presque tous ceux qui ont tenu le mois : la règle reste la même — pas de rattrapage, pas de double fenêtre, le lendemain reprend au réglage normal. La dette est l'ennemie du mois, pas le trou. <em>Micro-instruction : écrivez vos deux situations difficiles de la semaine à venir et leur réglage de décalage — chaque situation a son plan écrit avant qu'elle arrive.</em>",
      ),
    },
    {
      t: "01:36 — 01:50",
      title: "Le plan — quatre semaines, une montée",
      objective:
        "À la fin de ce bloc, vos quatre semaines sont réglées : une règle par semaine, les règles de survie et le jalon du jour 30.",
      content: P(
        "Le plan des trente jours ajoute une règle par semaine — jamais deux. <strong>Une règle par semaine : la fidélité prime sur le volume, encore et toujours.</strong> Semaine un — la fenêtre douce : douze à treize heures d'abstinence à l'heure que votre relevé autorise, hydratation tenue, relevé de vagues chaque jour, et l'examen du soir installé dès le premier jour — c'est lui qui tiendra la maison. Semaine deux — la rupture réglée : composition écrite, heure de clôture posée, repas sans écran ; la fenêtre peut s'étendre à quatorze heures si les vagues sont tombées — jamais si elles persistent.",
        "Semaine trois — le jeûne des doigts : les deux fenêtres de téléphone, matin et soir, avec le téléphone hors de la chambre ; l'examen du soir note l'agitation desserrée, souvent avant la faim. Semaine quatre — la consolidation : relire les examens des trois semaines, choisir la seule règle du mois qui devient quotidienne permanente, et poser le jalon du jour 30 : trois lignes honnêtes — ce qui a rendu les matinées claires, ce qui n'a rien fait, ce qui reste. La règle choisie se garde ; les autres se reposent — un programme qui ne finit jamais est un programme qui s'abandonne.",
        "Les règles de survie du mois, éprouvées. Un jour manqué se passe : le jour suivant reprend, jamais de dette. Une règle par semaine : si la semaine deux échoue, on la refait — le calendrier s'allonge, le programme ne se brûle pas. La mesure est l'écrit, jamais la balance : le poids peut bouger ou pas — ce n'est pas la donnée du mois ; la donnée, c'est la brume de onze heures et le dîner de vingt-deux heures trente. Et la règle de relance des jours durs : la version courte — fenêtre réduite, examen d'une ligne — plie, elle ne casse pas. <em>Micro-instruction : écrivez les quatre semaines sur une page — une règle par semaine, l'heure exacte de la fenêtre, l'heure de clôture, la date du jour 30.</em> Un mois qui tient sur une page se tient ; un mois qui déborde s'oublie au jour neuf.",
      ),
    },
    {
      t: "01:50 — 02:00",
      title: "Questions-réponses et clôture",
      objective: "À la fin de ce bloc, vos questions ont une réponse actionnable et le premier jour du programme est daté.",
      content: P(
        "Trois questions reviennent à chaque session. « Le café à jeun, oui ou non ? » — oui : l'eau, le café et le thé sans sucre restent dans l'esprit de la fenêtre ; ce qui l'ouvre, c'est l'apport calorique réel — et le relevé des vagues dira si le café à jeun vous rend nerveux, mieux que n'importe quelle doctrine. « Je déjeune en réunion tous les jours » — alors la fenêtre se prend le soir : le programme tient par la régularité de la clôture plus que par la longueur de l'abstinence ; un déjeuner réglé et un dîner borné valent une fenêtre. « Et si je tombe malade en route ? » — le programme s'ouvre : maladie veut dire alimentation normale et médecin, pas endurance ; le jour suivant reprend au réglage du jour présent, sans dette.",
        "Clôture. Vous repartez avec trois choses : une fenêtre quotidienne qui respecte votre agenda réel, un repas de rupture réglé qui décide de la qualité du jour, et un examen du soir qui ferme la journée par écrit. Le premier jour est daté ce soir — choisissez-le : le jour où votre semaine est la plus ordinaire, jamais le plus ambitieux. Trente jours plus tard, la relire à voix haute : trois lignes suffisent. La formation F3 prolonge ce protocole sur vingt-quatre épisodes — attention, émotions, sommeil, relations — sans exigence de foi ; le livret du programme reste dans votre espace, avec les fiches de rupture et de jeûne des doigts. <strong>La fenêtre passe, la clarté reste : trente jours suffisent pour que le corps s'en souvienne.</strong>",
      ),
    },
  ],
  bonus: [
    "Le livret du programme : les trente jours en quatre semaines, une règle par semaine, les critères de réussite.",
    "La fiche du repas de rupture : trois modèles réglés — journée calme, journée d'affaires, jour de sport.",
    "Le carnet d'examen du soir : le format trois lignes pour trente soirs, avec le jalon du jour 30.",
    "La fiche du jeûne des doigts : les deux fenêtres quotidiennes, les gestes de remplacement et la règle de reprise.",
    "La fiche des vagues de faim : le relevé de trois jours et la façon de lire vos propres courbes.",
  ],
  upsellFormation: "formation-3-tout-public",
  upsellNote:
    "La formation F3 prolonge ce protocole sur 24 épisodes — attention, émotions, sommeil, relations — sans exigence de foi : les références spirituelles y sont proposées, jamais imposées. Elle installe semaine après semaine l'attention travaillée ce soir, avec les mêmes outils et le même ton séculier.",
};

/* ───────────────────────────── Écriture ───────────────────────────── */

const A_CREATE: { mc: Jumelle; order: number }[] = [];

async function main(): Promise<void> {
  // 1. Contrôles de continuité AVANT toute écriture.
  checkTiming(STRESS_TAWAKKUL.slug, STRESS_TAWAKKUL.segments);
  checkTiming(JEUNE_CLARTE.slug, JEUNE_CLARTE.segments);
  console.log("Timing OK — 2 × 120 min continus, sans trou ni chevauchement.");
  console.log(
    "Volume : stress-tawakkul ≈ " + wordCount(STRESS_TAWAKKUL) + " mots · jeune-clarte ≈ " + wordCount(JEUNE_CLARTE) + " mots.",
  );

  // 2. Order à la fin : max des order EXCLUANT les deux jumelles elles-mêmes, puis +1 et +2.
  const NEW_SLUGS = [STRESS_TAWAKKUL.slug, JEUNE_CLARTE.slug];
  const othersAgg = await db.masterclass.aggregate({
    _max: { order: true },
    where: { slug: { notIn: NEW_SLUGS } },
  });
  const baseOrder = othersAgg._max.order ?? 0;
  A_CREATE.push({ mc: STRESS_TAWAKKUL, order: baseOrder + 1 });
  A_CREATE.push({ mc: JEUNE_CLARTE, order: baseOrder + 2 });

  // 3. Upsert des deux jumelles.
  for (const { mc, order } of A_CREATE) {
    const search = buildSearch(mc);
    await db.masterclass.upsert({
      where: { slug: mc.slug },
      update: {
        title: mc.title, tagline: mc.tagline, pillar: mc.pillar, voie: mc.voie, pairSlug: mc.pairSlug,
        audience: mc.audience, duration: mc.duration, price: mc.price, priceGroupe: mc.priceGroupe,
        method: mc.method, promise: mc.promise, outcomes: JSON.stringify(mc.outcomes),
        forWho: mc.forWho, segments: JSON.stringify(mc.segments), bonus: JSON.stringify(mc.bonus),
        upsellFormation: mc.upsellFormation, upsellNote: mc.upsellNote, search, order,
      },
      create: {
        slug: mc.slug, title: mc.title, tagline: mc.tagline, pillar: mc.pillar, voie: mc.voie,
        pairSlug: mc.pairSlug, audience: mc.audience, duration: mc.duration, price: mc.price,
        priceGroupe: mc.priceGroupe, method: mc.method, promise: mc.promise,
        outcomes: JSON.stringify(mc.outcomes), forWho: mc.forWho, segments: JSON.stringify(mc.segments),
        bonus: JSON.stringify(mc.bonus), upsellFormation: mc.upsellFormation, upsellNote: mc.upsellNote,
        search, order,
      },
    });
    console.log("Upsert " + mc.slug + " — order " + order + ", pairSlug " + mc.pairSlug);
  }

  // 4. Croisement des pairSlug des deux singles existants.
  await db.masterclass.update({
    where: { slug: "mc-stress-au-travail-sakina" },
    data: { pairSlug: "mc-stress-travail-tawakkul" },
  });
  await db.masterclass.update({
    where: { slug: "mc-ramadan-preparer-son-coeur" },
    data: { pairSlug: "mc-jeune-trente-jours-clarte" },
  });
  console.log("PairSlug croisés : mc-stress-au-travail-sakina ↔ mc-stress-travail-tawakkul · mc-ramadan-preparer-son-coeur ↔ mc-jeune-trente-jours-clarte");

  // 5. Résumé.
  const total = await db.masterclass.count();
  const mus = await db.masterclass.count({ where: { voie: "musulman" } });
  const uni = await db.masterclass.count({ where: { voie: "universel" } });
  console.log("Total : " + total + " masterclass — " + mus + " musulmanes / " + uni + " universelles.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
