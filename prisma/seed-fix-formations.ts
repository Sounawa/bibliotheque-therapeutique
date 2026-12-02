/**
 * Correctifs de contenu formations :
 * 1. F9 (enfants MUSULMANS 9-12) : rédaction différenciée avec ancrage islamique
 *    adapté aux enfants — la version était un double exact de F10 (tout public).
 * 2. F3 N2-3 : épisode tronqué en milieu de phrase — rédaction complète.
 * 3. F8 (parents tout public 7-11) : contenu enrichi (moyenne 383c → ~600c),
 *    fautes de français corrigées.
 * Idempotent : upsert par id stable.
 */
import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

const norm = (s: string) =>
  s
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x27;|&#39;|&quot;|&amp;/g, " ")
    .toLowerCase()
    .replace(/['’"]/g, " ")
    .replace(/[^a-zà-öø-ÿ0-9]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const P = (...paras: string[]) => paras.join("<br><br>");

/* ═══════════════ F9 · Enfants musulmans 9-12 — les petits miroirs ═══════════════ */

const F9: { num: number; title: string; html: string }[] = [
  {
    num: 1,
    title: "01 — Ton château intérieur",
    html: P(
      "Imagine que ton cœur est un château, et que le Roi du château est Allah — Il le voit toujours, même quand les rideaux sont tirés. Tout ce que tu vis entre par la porte : les moments doux s&apos;y posent comme des invités aimables, les moments durs cognent fort. Un château bien gardé, c&apos;est un château qu&apos;on connaît bien — et c&apos;est ta première aventure.",
      "Les invités, ce sont tes pensées et tes émotions : la joie qui danse, la peur qui chuchote, la jalousie qui tente de voler les clés. Tu n&apos;es pas obligé de suivre chaque invité — tu es le gardien. Et quand tu dis <em>bismillah</em> avant d&apos;entrer quelque part, tu rappelles à ton château qui le protège.",
      "<strong>Le jeu :</strong> dessine ton château — ses tours, sa porte, ses pièces — et note au-dessus de la porte la plus belle chose qu&apos;Allah a mise en toi. <strong>Avec Allah :</strong> avant de dormir, dis une petite duʿā : « Yā Raḥmān, garde mon château cette nuit. » <strong>Journal du cœur :</strong> un mot sur l&apos;invité qui a occupé ta journée."
    ),
  },
  {
    num: 2,
    title: "02 — Les messagers de ton corps",
    html: P(
      "Ton corps t&apos;envoie des messages, comme des messagers qui frappent : le ventre qui grogne dit « mange », les paupières lourdes disent « dors », les mains qui tremblent disent « tu as peur ». Ces messagers sont un cadeau d&apos;Allah — c&apos;est grâce à eux que tu prends soin de l&apos;amānah qu&apos;Il t&apos;a confiée.",
      "Le Prophète ﷺ disait : « Ton corps a un droit sur toi. » Prendre soin, c&apos;est écouter le messager avant qu&apos;il se mette à crier : boire quand tu as soif, te coucher quand tes yeux piquent, respirer quand ton cœur s&apos;emballe. Un messager ignoré revient toujours plus fort — un messager écouté repart content.",
      "<strong>Le jeu :</strong> trois fois par jour, pose la main sur ton ventre et demande : « messager, tu dis quoi ? » puis réponds-lui par un geste de soin. <strong>Avec Allah :</strong> après le wuḍū&apos;, remercie pour deux messagers qui t&apos;ont parlé aujourd&apos;hui. <strong>Journal du cœur :</strong> le messager écouté et ce que tu as fait pour lui."
    ),
  },
  {
    num: 3,
    title: "03 — Quand le volcan éclate (la colère)",
    html: P(
      "La colère est un volcan : elle monte en silence, puis elle crache des paroles qui brûlent. Même le Prophète ﷺ a connu la colère — mais il ne se mettait jamais en colère pour lui-même, seulement pour Allah, et il a promis le Paradis à celui qui la retient. Tu peux apprendre son secret.",
      "La sunna du volcan, en trois gestes que tu peux faire à ton âge : si tu es debout, assieds-toi ; si tu es en colère quand tu parles, garde le silence un instant ; dis <em>aʿūdhu billāh</em> — demande refuge à Allah contre le shayṭān qui souffle sur le feu. Le volcan refroidit toujours, si tu ne lui donnes pas de vent.",
      "<strong>Le jeu anti-volcan :</strong> quand la chaleur monte (joues rouges, poings serrés), trois souffles + une phrase : « je suis en colère » — puis <em>aʿūdhu billāh</em>. <strong>Avec Allah :</strong> le soir, dis où le volcan du jour a failli cracher et comment tu l&apos;as refroidi. <strong>Journal du cœur :</strong> le geste qui a marché."
    ),
  },
  {
    num: 4,
    title: "04 — Les amis-miroirs",
    html: P(
      "Un ami est un miroir : avec lui, tu regardes qui tu deviens. Si ton miroir te pousse à tricher, à mépriser, à gaspiller — chaque jour tu deviens un peu quelqu&apos;un d&apos;autre. Le Prophète ﷺ a comparé le bon ami à un porteur de musc : même sans le toucher, son parfum te gagne.",
      "Choisir ses amis, c&apos;est choisir son parfum. Demande-toi après chaque journée passée avec un ami : « est-ce que je me sens plus proche d&apos;Allah, ou plus loin ? » Pas besoin de juger l&apos;ami — écoute simplement ton cœur après l&apos;avoir fréquenté : c&apos;est ton miroir intérieur qui parle.",
      "<strong>Le jeu :</strong> nomme trois amis, et pour chacun écris une chose belle qu&apos;il t&apos;a transmise et une chose qui te freine. <strong>Avec Allah :</strong> une duʿā courte : « Yā Allah, entoure-moi d&apos;amis qui me rappellent Toi. » <strong>Journal du cœur :</strong> l&apos;ami-miroir du jour et ce qu&apos;il a reflété."
    ),
  },
  {
    num: 5,
    title: "05 — Le muscle de la gratitude",
    html: P(
      "La gratitude est un muscle : plus tu l&apos;entraînes, plus elle devient forte — et un cœur fort en gratitude ne peut pas rester triste longtemps. Le Coran pose la question la plus douce du monde : « lequel des bienfaits de votre Seigneur nierez-vous ? » — c&apos;est une invitation à jouer : compter.",
      "L&apos;entraînement est simple : chaque soir, trouve trois bienfaits du jour que personne d&apos;autre que toi n&apos;aurait remarqué — pas les grands cadeaux, les petits : l&apos;odeur du dîner, la chaise qui t&apos;a tenu, l&apos;amie qui a ri de ton blague nulle. Puis un seul mot : <em>alḥamdulillāh</em>, trois fois — le muscle grandit à chaque répétition.",
      "<strong>Le jeu :</strong> le bocal à alḥamdulillāh — un papier par bienfait, trois par soir, à relire le vendredi. <strong>Avec Allah :</strong> prononce <em>alḥamdulillāh</em> après chaque repas, même rapide. <strong>Journal du cœur :</strong> tes trois bienfaits du jour — les plus petits, donc les plus précieux."
    ),
  },
  {
    num: 6,
    title: "06 — La petite lumière des bons gestes",
    html: P(
      "Chaque bon geste, même tout petit, allume une lumière dans ton château — et ces lumières ne s&apos;éteignent pas quand tu tournes le dos : c&apos;est cela, la ṣadaqa jāriya. Sourire à quelqu&apos;un est une ṣadaqa, a dit le Prophète ﷺ ; ramasser un verre qui casse aussi ; aider sans qu&apos;on te le demande, encore.",
      "Tu n&apos;as pas besoin d&apos;argent pour être généreux : ta patience avec le petit frère, ta politesse au voisin, ta discrétion quand un ami est gêné — tout cela dépose de la lumière. Et personne ne voit ces lumières grandir de jour en jour, sauf Celui qui garde ton château.",
      "<strong>Le jeu :</strong> une lumière par jour, cachée — un bon geste dont tu ne parles à personne. <strong>Avec Allah :</strong> avant de dormir, dis à Allah ta lumière du jour, tout bas, comme un secret partagé. <strong>Journal du cœur :</strong> la lumière secrète du jour, en un mot."
    ),
  },
  {
    num: 7,
    title: "07 — Mon premier journal de cœur",
    html: P(
      "Un journal de cœur n&apos;est pas une rédaction : pas de note, pas de fautes à corriger — juste trois lignes sincères, au moment où tu choisis. Tu y écris ce qui a fait vibrer ta journée : une colère, une joie, une duʿā exaucée, un bienfait compté. Le Prophète ﷺ enseignait des duʿās courtes et vraies : ton journal s&apos;écrit de la même façon.",
      "Ce journal devient ta carte intérieure : au bout d&apos;un mois, tu relis et tu vois tes motifs — ce qui te met en colère revient toujours pareil, ce qui te console aussi. Connaître ses motifs, c&apos;est être le gardien de son château au lieu d&apos;en être le spectateur.",
      "<strong>Le jeu :</strong> trois lignes par soir — « aujourd&apos;hui mon cœur a… / le bienfait que j&apos;ai compté… / ma duʿā de demain… ». <strong>Avec Allah :</strong> commence le journal par <em>bismillah</em> en haut de la première page. <strong>Journal du cœur :</strong> le journal lui-même — tu es en train de le créer."
    ),
  },
  {
    num: 8,
    title: "08 — La carte au trésor de la constance",
    html: P(
      "Le trésor du chemin se nomme constance : le Prophète ﷺ a dit que les actes les plus aimés d&apos;Allah sont les plus réguliers, même petits. Pas besoin de tout changer d&apos;un coup — un seul acte, tenus tous les jours, pèse plus que dix actes d&apos;une semaine d&apos;enthousiasme puis plus rien.",
      "Ton secret : accrocher de petits actes aux prières — après al-Fajr, un verset relu ; après al-Maghrib, trois <em>alḥamdulillāh</em> ; avant de dormir, ton journal de cœur. Chaque prière devient un arrêt de tram : tu montes, tu poses ton acte, tu continues ta journée — et sans t&apos;en rendre compte, tu viens de tracer ta carte au trésor.",
      "<strong>Le jeu :</strong> dessine ta carte — une case par prière, avec l&apos;acte mini dedans — et coche chaque soir pendant deux semaines. <strong>Avec Allah :</strong> une duʿā : « Yā Allah, rends constant ce que j&apos;ai commencé. » <strong>Journal du cœur :</strong> les cases cochées du jour — le trésor se remplit en silence."
    ),
  },
];

/* ═══════════════ F3 N2-3 — épisode tronqué, rédaction complète ═══════════════ */

const F3_N2_3 = {
  num: 3,
  title: "03 — Trésors universels de la Parole",
  html: P(
    "Les textes qui tiennent les hommes depuis des siècles partagent trois trésors, et le Coran les porte à leur degré le plus net. Premier trésor : la consolation par l&apos;épreuve — « après la difficulté vient la facilité » (94:5-6) : la promesse n&apos;est pas que tout devienne facile, mais que la difficulté n&apos;aura pas le dernier mot. Deuxième trésor : le retour sans désespoir — « ne désespérez pas de la miséricorde d&apos;Allah » (39:53), la porte ne se verrouille jamais.",
    "Troisième trésor : la mesure humaine — « Allah ne charge une âme que selon sa capacité » (2:286) : la règle du jeu est écrite, tu n&apos;es pas demandé au-delà de tes forces réelles. Cherchez ces trois trésors dans toute sagesse que tu croises — livres, proverbes, paroles d&apos;anciens — et tu verras : ce qui console vraiment y ressemble toujours.",
    "<strong>Pratique :</strong> pendant une semaine, quand une phrase te console, note-la dans le carnet et cherche son écho coranique — l&apos;écho existe presque toujours. <strong>Journal :</strong> la phrase du jour et son verset-écho ; si aucun écho ne vient, note-le aussi — l&apos;honnêteté fait partie de la méthode."
  ),
};

/* ═══════════════ F8 · Parents tout public d&apos;enfants 7-11 — rédaction enrichie ═══════════════ */

const F8: { num: number; title: string; html: string }[] = [
  {
    num: 1,
    title: "01 — Le lieu tranquille choisi ensemble",
    html: P(
      "Le co-rituel commence par un endroit, pas par un discours : un lieu mis à part, choisi ensemble — un fauteuil, un coin de tapis, un angle sans écran — et préparé ensemble, avec une lampe douce et un carnet commun. Ce que l&apos;enfant choisit, il l&apos;habite ; ce qu&apos;on lui impose, il le quitte dès qu&apos;il peut.",
      "Deux règles font tout le succès du lieu : il reste réservé (pas de jeux, pas de devoirs, rien d&apos;autre à cet endroit) et il reste court (cinq minutes valent mieux que vingt interminables). La constance du lieu fait le reste : au bout de deux semaines, l&apos;enfant y arrive déjà plus calme que dans le salon.",
      "<strong>Pratique :</strong> désigner le lieu avec lui, préparer le coin ensemble ce week-end, l&apos;utiliser chaque soir à heure fixe. <strong>Journal :</strong> qui a choisi quoi — et la première soirée où il s&apos;y est installé sans qu&apos;on lui rappelle."
    ),
  },
  {
    num: 2,
    title: "02 — Le sablier du soir",
    html: P(
      "Le sablier donne au silence une forme que l&apos;enfant peut tenir : trois minutes visibles, pas une éternité abstraite. Tourner le sablier devient le signal du rituel — l&apos;enfant le tourne lui-même, c&apos;est son rôle, et pendant que le sable tombe, vous restez côte à côte sans téléphone, sans consigne, sans histoire à écouter.",
      "Les premières soirées semblent longues pour lui, courtes pour vous : c&apos;est le signe que chacun a besoin de cet arrêt. Au bout d&apos;une semaine, la question « on tourne le sablier ? » viendra de lui plus souvent que de vous — la ritualisation a travaillé en silence.",
      "<strong>Pratique :</strong> trois minutes au sablier, quatre soirs sur sept — la régularité compte plus que la perfection. <strong>Journal :</strong> noter chaque soir qui a demandé le sablier : la bascule se voit dans la colonne."
    ),
  },
  {
    num: 3,
    title: "03 — Le texte-duo",
    html: P(
      "Le texte-duo est une lecture partagée : vous lisez un passage court, puis lui, puis vous encore — à voix haute, chacun son tour, sans commentaire pédagogique pendant la lecture. Le texte peut être une belle histoire, un poème, un passage de sagesse universelle : l&apos;essentiel est la alternance — deux voix qui se répondent.",
      "Ce que le duo construit dépasse le contenu : l&apos;enfant entend votre voix calme, vous entendez la sienne se poser, et le texte tient l&apos;espace entre vous sans que personne n&apos;ait à « animer ». Après la lecture, une seule question, toujours la même : « qu&apos;est-ce qui t&apos;a le plus retenu ? » — sa réponse vous étonnera plus souvent qu&apos;en une longue conversation.",
      "<strong>Pratique :</strong> deux soirées par semaine en texte-duo, passages courts (une minute de lecture chacun). <strong>Journal :</strong> sa réponse à la question unique — les motifs qui reviennent disent ce qui l&apos;occupe vraiment."
    ),
  },
  {
    num: 4,
    title: "04 — La minute de confiance",
    html: P(
      "La minute de confiance est un échange à voix basses, le soir : chacun dit une chose qui l&apos;a rendu fier et une chose qui a été difficile — vous aussi, à parts égales. L&apos;enfant qui entend un parent dire « aujourd&apos;hui j&apos;ai raté X » apprend le plus rare : que l&apos;imperfection se dit en famille sans danger.",
      "La règle unique : rien de ce qui est dit dans la minute ne ressort ensuite — ni pour reprocher, ni pour plaisanter. La confiance se construit exactement là : dans le secret tenu. Si l&apos;enfant ne dit rien les premiers soirs, laissez le silence tenir — la parole arrive quand la confiance est prouvée, pas avant.",
      "<strong>Pratique :</strong> une minute après le sablier, fier/difficile, les deux parties. <strong>Journal :</strong> votre propre fier/difficile du jour d&apos;abord — c&apos;est votre exemplarité qui ouvre la sienne."
    ),
  },
  {
    num: 5,
    title: "05 — Rester deux près",
    html: P(
      "Il existe un silence à deux qui n&apos;exige rien : côte à côte sur le canapé ou dos à dos contre le lit, respirer ensemble au même tempo. L&apos;enfant qui tient trois minutes de ce silence apprend la chose la plus difficile de son âge — être calme sans être occupé — et il l&apos;apprend parce que vous êtes là, pas parce qu&apos;on le lui demande.",
      "Ce moment vaut surtout les jours d&apos;orage : après une dispute, un mauvais bulletin, une peur du soir, proposez le dos à dos avant les mots. Le corps apaise le corps plus vite que le discours ; les mots nécessaires viennent ensuite, plus justes des deux côtés.",
      "<strong>Pratique :</strong> trois minutes de silence à deux, quatre soirs sur sept — et après chaque orage du jour. <strong>Journal :</strong> la température de l&apos;enfant mesurée au fil des soirs : le calme s&apos;installe par colonnes."
    ),
  },
  {
    num: 6,
    title: "06 — Le stock des histoires",
    html: P(
      "Un stock d&apos;histoires courtes préparées d&apos;avance sauve les soirs fatigués : cinq récits vrais ou inventés, prêts à raconter sans écran ni recherche — l&apos;enfance d&apos;un grand-parent, un métier du passé, un animal qui a résolu un problème, une erreur que vous avez commise à son âge. Le stock s&apos;écrit une fois, dans le carnet commun.",
      "L&apos;histoire du soir n&apos;a pas besoin d&apos;être parfaite : elle a besoin d&apos;être vraie et de finir. Les enfants de 7-11 ans retiennent des récits une chose — comment un problème a été traversé — c&apos;est pour cela que vos erreurs passées, racontées simplement, valent plus que tous les manuels de vertu.",
      "<strong>Pratique :</strong> écrire cinq histoires dans le carnet ce week-end — une par soir de la semaine suivante. <strong>Journal :</strong> l&apos;histoire racontée et la question qu&apos;elle a déclenchée chez lui."
    ),
  },
  {
    num: 7,
    title: "07 — 14 jours co-accomplis",
    html: P(
      "Deux semaines pour installer le tout : le lieu réservé (N1), le sablier de trois minutes (N1), le texte-duo deux fois par semaine (N1), la minute de confiance chaque soir (N1), le silence à deux après les orages (N1), le stock d&apos;histoires qui dépanne (N1). Le calendrier se dessine ensemble dès aujourd&apos;hui — l&apos;enfant coche ses cases, vous cochez les vôtres.",
      "La règle du 14 jours est claire : une case manquée ne se rattrape pas, elle se reprend le soir même au point suivant. Au jour 14, relisez le carnet à deux voix : les motifs qui ressortent — le soir préféré, l&apos;histoire retenue, la confiance qui a grandi — dessinent votre rituel de famille, le vôtre, ni copié ni imposé.",
      "<strong>Pratique :</strong> tracer le calendrier des 14 jours dans le carnet, une case par rituel par soir, deux colonnes : lui et vous. <strong>Journal :</strong> au jour 7 et au jour 14, une ligne chacun sur ce qui a le plus tenu."
    ),
  },
  {
    num: 8,
    title: "08 — La récompense du maintien",
    html: P(
      "La vraie récompense du co-rituel n&apos;est pas un cadeau : c&apos;est le moment où l&apos;enfant le réclame. Avant cela, la règle du maintien tient en deux lignes : ne jamais remplacer le rituel par un bonus matériel (il deviendrait une monnaie d&apos;échange), et ne jamais le retirer en punition (il deviendrait un hostage). Le rituel reste un droit, jamais une monnaie.",
      "Célébrez plutôt en famille ce qui ne s&apos;achète pas : relire le carnet du 14 jours à voix haute, choisir ensemble la prochaine histoire à ajouter au stock, laisser à l&apos;enfant le privilège de tourner le sablier pour les invités. Au bout du compte, ce qu&apos;il gardera de ces soirées, c&apos;est la preuve quotidienne qu&apos;être ensemble sans rien faire de spécial était possible chez vous.",
      "<strong>Pratique :</strong> fixer par écrit la règle d&apos;or — rituel jamais monnayé, jamais retiré — et l&apos;afficher dans le coin du rituel. <strong>Journal :</strong> la première fois qu&apos;il réclame le sablier lui-même : c&apos;est la vraie date de fondation."
    ),
  },
];

/* ═══════════════ Exécution ═══════════════ */

async function upsertEpisodes(code: string, level: string, levelTitle: string, eps: { num: number; title: string; html: string }[]) {
  for (const ep of eps) {
    const id = `${code}-${level.toLowerCase()}-${String(ep.num).padStart(2, "0")}`;
    const search = norm(`${ep.title} ${ep.html}`);
    await db.formationEpisode.upsert({
      where: { id },
      update: { title: ep.title, html: ep.html, search, levelTitle },
      create: { id, formationCode: code, level, levelTitle, num: ep.num, title: ep.title, html: ep.html, search },
    });
  }
}

async function main() {
  await upsertEpisodes("formation-9-enfants-musulmans-9-12", "N1", "Les petits miroirs", F9);
  console.log("F9 : 8 épisodes réécrits (version musulmans différenciée)");

  await upsertEpisodes("formation-3-tout-public", "N2", "Approfondissement", [F3_N2_3]);
  console.log("F3 N2-3 : épisode tronqué réparé");

  await upsertEpisodes("formation-8-parents-tout-public-7-11", "N1", "Le co-rituel", F8);
  console.log("F8 : 8 épisodes enrichis et corrigés");

  const f9 = await db.formationEpisode.count({ where: { formationCode: "formation-9-enfants-musulmans-9-12" } });
  const f3 = await db.formationEpisode.findFirst({ where: { formationCode: "formation-3-tout-public", level: "N2", num: 3 } });
  const f8 = await db.formationEpisode.findMany({ where: { formationCode: "formation-8-parents-tout-public-7-11" } });
  const f8avg = Math.round(f8.reduce((a, b) => a + b.html.length, 0) / f8.length);
  console.log(`\nVérifications : F9=${f9} ép | F3-N2-3=${f3?.html.length}c | F8 moyenne=${f8avg}c`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
