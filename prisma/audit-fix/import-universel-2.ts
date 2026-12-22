/**
 * Import du complément universel (parité totale des voies) :
 * 1. 3 shows universels : La Route des Étapes (30 eps), Le Journal de Bord (30 eps),
 *    Le Cap Long (39 eps) — jumeaux de Qalb Salim, Comptabilité du Cœur, Alchimie du Miroir
 * 2. 9 épisodes « Long Cours » → extension du Port Intérieur (13 → 22 épisodes)
 * 3. 33 ancrages universels supplémentaires (60 → 93)
 * 4. Patches de cohérence : format/sections/intro/E0 du Port, articles (60→93, 13→22)
 * 5. 3 articles de présentation des nouveaux shows
 * Idempotent : upsert sur (slug) pour les shows, (showId, code) pour les épisodes,
 * (theme, texte) pour les ancrages, (slug) pour les articles.
 */
import { PrismaClient } from "@prisma/client";
import fs from "fs";
import path from "path";

const db = new PrismaClient({ log: ["warn", "error"] });
const DIR = path.join("prisma", "audit-fix", "universel-2");

type Ep = {
  code: string; num: string; title: string; audience: string; meta: string;
  script: string; order?: number;
};

const SHOWS = [
  {
    slug: "route-des-etapes-podcast",
    arabic: "",
    product: "route-des-etapes",
    title: "La Route des Étapes — podcast universel",
    tagline: "Le podcast qui accompagne les douze séances du cycle universel — comprendre, franchir, installer, sans prérequis de croyance.",
    motto: "On ne franchit pas douze étapes d'un coup. On les franchit une à une.",
    format: "30 épisodes · un épisode par séance du cycle universel · une pratique par semaine",
    cover: "/images/cover-route-des-etapes.png",
    sections: JSON.stringify([
      "Version Adultes & Parents — 12 épisodes · SCRIPTS INTÉGRAUX (9-13 min de voix réelle)",
      "Version Ados 12-17 — 10 épisodes intégraux (scène, mécanisme, pratique, phrase à emporter)",
      "Version Enfants 7-11 — 8 épisodes intégraux (métaphore tactile, avec un adulte)",
    ]),
    introHtml: `<h3>Concept</h3>
<p>Le podcast compagnon du cycle universel : douze séances, douze étapes, une pratique par semaine. L'auditeur ne « suit pas un cours » : il franchit les étapes une à une — chaque épisode prépare la séance de la semaine, la séance installe ce que l'épisode a expliqué.</p>
<h3>Trois versions, une même route</h3>
<p><strong>Adultes &amp; parents</strong> : scènes réelles de vie ordinaire, mécanismes vérifiables, une pratique mesurable. <strong>Ados 12-17</strong> : les mêmes étapes, en langage vrai — le scroll, les notes, le groupe. <strong>Enfants 7-11</strong> : des métaphores tactiles à écouter avec un adulte.</p>
<h3>La règle</h3>
<p>Le podcast prépare ; la séance installe. Une étape par semaine, sans sauter celle qui semble trop simple — c'est presque toujours la bonne.</p>`,
    order: 5,
  },
  {
    slug: "journal-de-bord-podcast",
    arabic: "",
    product: "journal-de-bord",
    title: "Le Journal de Bord — podcast universel",
    tagline: "La méthode des Trois Moments — matin, jour, soir — en audio : trois lignes par jour, pas plus.",
    motto: "Le relevé n'est pas un jugement. C'est un cap.",
    format: "30 épisodes · la méthode des Trois Moments · une ligne à la fois",
    cover: "/images/cover-journal-de-bord.png",
    sections: JSON.stringify([
      "Version Adultes & Parents — 12 épisodes intégraux (9-13 min de voix réelle)",
      "Version Ados 12-17 — 10 épisodes intégraux (le carnet qui ne juge pas)",
      "Version Enfants 7-11 — 8 épisodes intégraux (les trois cailloux, avec un adulte)",
    ]),
    introHtml: `<h3>Concept</h3>
<p>La méthode journalière de la voie universelle, en audio : la Préparation du Matin (préméditer trois obstacles réels), le Relevé du Jour (une ligne objective, sans récit), la Revue du Soir (un fait, un ressenti, un cap). Trois lignes par jour, pas plus.</p>
<h3>Le carnet relevé, pas le cahier de reproches</h3>
<p>Le Journal de Bord n'accumule ni rattrapage ni culpabilité : la chaîne fait pause, elle ne se casse pas. Une ligne suffit les jours sans. L'inspection du vendredi regarde les tendances, jamais les épisodes.</p>
<h3>La règle</h3>
<p>Trois moments par jour. Une ligne chacun. Et quand trois mois tiennent : la passerelle vers le Cap Long.</p>`,
    order: 6,
  },
  {
    slug: "cap-long-podcast",
    arabic: "",
    product: "cap-long",
    title: "Le Cap Long — podcast universel",
    tagline: "Les vingt-et-un protocoles universels et la voie longue, en audio — la même rigueur clinique, portée par la science et la sagesse universelle.",
    motto: "Le cap long ne demande pas la force. Il demande la direction.",
    format: "39 épisodes · les 21 protocoles universels, puis les versions ados et enfants · une pratique par épisode",
    cover: "/images/cover-cap-long.png",
    sections: JSON.stringify([
      "Version Adultes — 21 épisodes intégraux (12-15 min de voix réelle) · protocoles A-A à A-U",
      "Version Ados 12-17 — 10 épisodes intégraux (8-10 min)",
      "Version Enfants 7-11 — 8 épisodes intégraux (5-7 min, avec un adulte)",
    ]),
    introHtml: `<h3>Concept</h3>
<p>La voie longue universelle, en audio : vingt-et-un protocoles — trauma, anxiété, dépression, colère, estime, deuil, peur, solitude, addictions, burnout, culpabilité, puis les pratiques d'assise (cohérence, lecture lente, relevé, pause sans mots, gratitude, veille calme, pardon de soi, journal du soir, trois cercles, point unique).</p>
<h3>Le podcast prépare ; la séance installe</h3>
<p>Chaque épisode adulte présente un protocole complet — ce qu'il soigne, son mécanisme vérifiable, ses étapes — et renvoie à la séance clinique universelle correspondante (S13 à S24). Les versions ados et enfants transposent les mêmes mécanismes en langage vrai.</p>
<h3>La règle</h3>
<p>Un protocole à la fois. On n'ouvre pas le suivant tant que celui-ci n'est pas installé — la direction avant la force.</p>`,
    order: 7,
  },
];

const EP_GROUPS: Array<{ prefix: string; showSlug: string; orderOf: (ep: Ep, idx: number) => number }> = [
  { prefix: /^route-ep-(A\d+|B\d+|E\d+)\.json$/, showSlug: "route-des-etapes-podcast",
    orderOf: (ep) => ep.code.startsWith("A") ? parseInt(ep.code.slice(1)) :
      ep.code.startsWith("B") ? 12 + parseInt(ep.code.slice(1)) : 22 + parseInt(ep.code.slice(1)) },
  { prefix: /^journal-ep-(\d+|A\d+|E\d+)\.json$/, showSlug: "journal-de-bord-podcast",
    orderOf: (ep) => ep.code.startsWith("A") ? 12 + parseInt(ep.code.slice(1)) :
      ep.code.startsWith("E") ? 22 + parseInt(ep.code.slice(1)) : parseInt(ep.code) },
  { prefix: /^cap-ep-(A[A-Z]|C\d+|D\d+)\.json$/, showSlug: "cap-long-podcast",
    orderOf: (ep, idx) => idx + 1 },
  { prefix: /^port-ep-L\d+\.json$/, showSlug: "le-port-interieur-podcast",
    orderOf: (ep) => ep.order ?? (parseInt(ep.num) + 48) },
];

async function upsertShows() {
  for (const s of SHOWS) {
    const existing = await db.podcastShow.findUnique({ where: { slug: s.slug } });
    if (existing) {
      await db.podcastShow.update({ where: { slug: s.slug }, data: s });
      console.log(`Show mis à jour : ${s.title}`);
    } else {
      await db.podcastShow.create({ data: s });
      console.log(`Show créé : ${s.title}`);
    }
  }
}

async function importEpisodes() {
  let total = 0;
  for (const group of EP_GROUPS) {
    const show = await db.podcastShow.findUnique({ where: { slug: group.showSlug } });
    if (!show) throw new Error(`show ${group.showSlug} introuvable`);
    const files = fs.readdirSync(DIR).map((f) => f.match(group.prefix)).filter(Boolean).map((m) => m![0]).sort();
    let idx = 0;
    for (const f of files) {
      const ep: Ep = JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8"));
      const order = group.orderOf(ep, idx);
      const data = {
        showId: show.id,
        code: ep.code,
        num: ep.num,
        title: ep.title,
        audience: ep.audience,
        meta: ep.meta,
        script: ep.script,
        search: `${ep.title} ${ep.audience} ${ep.meta} ${ep.script}`.toLowerCase(),
        order,
      };
      const existing = await db.podcastEpisode.findFirst({ where: { showId: show.id, code: ep.code } });
      if (existing) await db.podcastEpisode.update({ where: { id: existing.id }, data });
      else await db.podcastEpisode.create({ data });
      idx++;
      total++;
    }
    console.log(`${show.title} : ${files.length} épisodes`);
  }
  console.log(`Épisodes importés : ${total}`);
}

async function importAncrages() {
  const arr = JSON.parse(fs.readFileSync(path.join(DIR, "ancrages-2.json"), "utf8"));
  const maxId = await db.ancrage.aggregate({ _max: { id: true } });
  let nextId = (maxId._max.id ?? 0) + 1;
  let created = 0, skipped = 0;
  for (const a of arr) {
    const existing = await db.ancrage.findFirst({ where: { theme: a.theme, texte: a.texte } });
    if (existing) { skipped++; continue; }
    await db.ancrage.create({
      data: {
        id: nextId++,
        theme: a.theme, ref: a.ref, texte: a.texte, usage: a.usage,
        search: `${a.theme} ${a.ref} ${a.texte} ${a.usage}`.toLowerCase(),
      },
    });
    created++;
  }
  console.log(`Ancrages : ${created} créés, ${skipped} déjà présents`);
}

async function patchPortShow() {
  const show = await db.podcastShow.findUnique({ where: { slug: "le-port-interieur-podcast" } });
  if (!show) throw new Error("show le-port-interieur-podcast introuvable");
  const data: Record<string, unknown> = {};
  if (show.format.startsWith("13 épisodes")) {
    data.format = "22 épisodes · un parcours de régulation en 4 étapes, puis le long cours · une pratique par épisode";
  }
  const sections: string[] = JSON.parse(show.sections);
  if (!sections.some((s) => s.includes("Long Cours"))) {
    sections.push("Le Long Cours — épisodes 13 à 21");
    data.sections = JSON.stringify(sections);
  }
  if (show.introHtml.includes("13 épisodes de 9 à 13 minutes")) {
    data.introHtml = show.introHtml.replace(
      "13 épisodes de 9 à 13 minutes, à écouter dans l'ordre",
      "22 épisodes de 9 à 13 minutes, à écouter dans l'ordre — quatre niveaux pour l'essentiel, puis le Long Cours pour tenir"
    );
  }
  if (Object.keys(data).length) {
    await db.podcastShow.update({ where: { slug: show.slug }, data });
    console.log("Port Intérieur : format/sections/intro mis à jour");
  }
  // E0 : la phrase du contrat
  const e0 = await db.podcastEpisode.findFirst({ where: { showId: show.id, code: "E0" } });
  if (e0 && e0.script.includes("treize épisodes, quatre niveaux, une pratique par semaine")) {
    await db.podcastEpisode.update({
      where: { id: e0.id },
      data: {
        script: e0.script.replace(
          "Voici ce que tu tiens : treize épisodes, quatre niveaux, une pratique par semaine.",
          "Voici ce que tu tiens : vingt-deux épisodes, quatre niveaux, une pratique par semaine — puis le Long Cours pour tenir sur la durée."
        ),
        search: e0.search.replace(
          "treize épisodes, quatre niveaux, une pratique par semaine",
          "vingt-deux épisodes, quatre niveaux, une pratique par semaine — puis le long cours pour tenir sur la durée"
        ),
      },
    });
    console.log("Port Intérieur : contrat du E0 mis à jour");
  }
}

async function patchArticles() {
  // Article ancrages : soixante → quatre-vingt-treize
  const artA = await db.article.findUnique({ where: { slug: "ancrages-universels" } });
  if (artA && artA.title.includes("soixante")) {
    const html = artA.html
      .replace(/soixante ancrages/g, "quatre-vingt-treize ancrages")
      .replace(/soixante textes/g, "quatre-vingt-treize textes")
      .replace(/soixante citations/g, "quatre-vingt-treize citations");
    await db.article.update({
      where: { slug: "ancrages-universels" },
      data: {
        title: artA.title.replace("soixante textes", "quatre-vingt-treize textes"),
        html,
        search: (artA.title.replace("soixante", "quatre-vingt-treize") + " " + artA.lede + " " + html).replace(/<[^>]+>/g, " ").toLowerCase(),
      },
    });
    console.log("Article ancrages-universels : soixante → quatre-vingt-treize");
  }
  // Article Port Intérieur : treize → vingt-deux
  const artP = await db.article.findUnique({ where: { slug: "le-port-interieur" } });
  if (artP && artP.html.includes("treize épisodes")) {
    const html = artP.html.replace(/treize épisodes/g, "vingt-deux épisodes").replace(/Treize épis/g, "Vingt-deux épis");
    await db.article.update({
      where: { slug: "le-port-interieur" },
      data: { html, search: (artP.title + " " + artP.lede + " " + html).replace(/<[^>]+>/g, " ").toLowerCase() },
    });
    console.log("Article le-port-interieur : treize → vingt-deux");
  }
}

async function importNewArticles() {
  const ARTICLES = [
    {
      slug: "route-des-etapes",
      section: "route-des-etapes",
      title: "La Route des Étapes — douze étapes, sans prérequis",
      lede: "Le podcast compagnon du cycle universel : chaque épisode prépare la séance de la semaine, la séance installe ce que l'épisode a expliqué.",
      html: `<h3>L'idée</h3>
<p>Douze séances, douze étapes, trente épisodes. La Route des Étapes accompagne le cycle universel de la bibliothèque — la sortie de l'automatisme jusqu'à l'entretien du fond — pour les adultes, les ados et les enfants, sans aucun prérequis de croyance.</p>
<h3>Comment l'écouter</h3>
<p><strong>Une étape par semaine.</strong> Avant la séance : l'épisode prépare — la scène d'ouverture, le mécanisme vérifiable, la pratique. Pendant la séance : l'accompagnateur installe. Après : la pratique de la semaine tourne toute seule, mesurable en trois lignes.</p>
<h3>Trois versions</h3>
<p>Adultes et parents : scènes de vie ordinaire, vouvoiement, science précise. Ados 12-17 : le même parcours en langage vrai — le scroll, les notes, le groupe, le masque. Enfants 7-11 : des métaphores tactiles à écouter avec un adulte — le pilote automatique du vélo, la valise qu'on pose, les cailloux du merci.</p>
<h3>La règle</h3>
<p>On ne franchit pas douze étapes d'un coup. On les franchit une à une — et l'étape qui semble trop simple est presque toujours la bonne.</p>`,
      order: 108,
    },
    {
      slug: "journal-de-bord",
      section: "journal-de-bord",
      title: "Le Journal de Bord — trois moments, trois lignes",
      lede: "La méthode journalière de la voie universelle, en audio : la préparation du matin, le relevé du jour, la revue du soir. Trois lignes par jour, pas plus.",
      html: `<h3>L'idée</h3>
<p>La Comptabilité du Cœur a les Trois Registres côté musulman ; la voie universelle a les Trois Moments : la Préparation du Matin (préméditer trois obstacles réels), le Relevé du Jour (une ligne objective, sans récit), la Revue du Soir (un fait, un ressenti, un cap).</p>
<h3>Le carnet relevé, pas le cahier de reproches</h3>
<p>Le Journal de Bord n'accumule ni rattrapage ni culpabilité. La chaîne fait pause, elle ne se casse pas — les trois jours manqués se rattrapent par le seul moment du soir. Une ligne suffit les jours sans. L'inspection du vendredi regarde les tendances, jamais les épisodes.</p>
<h3>Pour qui</h3>
<p>Adultes et parents : la méthode complète en douze épisodes, avec la science derrière chaque geste — labellisation affective, effet Zeigarnik, intentions « si-alors ». Ados 12-17 : le carnet qui ne juge pas, dans le téléphone ou sur un post-it. Enfants 7-11 : les trois cailloux, l'étoile du soir, la chaîne d'étoiles.</p>
<h3>La règle</h3>
<p>Trois moments par jour. Une ligne chacun. Et quand trois mois tiennent : la passerelle vers le Cap Long.</p>`,
      order: 109,
    },
    {
      slug: "cap-long",
      section: "cap-long",
      title: "Le Cap Long — les vingt-et-un protocoles, en audio",
      lede: "La voie longue universelle : chaque protocole présenté en entier — ce qu'il soigne, son mécanisme vérifiable, ses étapes — puis installé en séance.",
      html: `<h3>L'idée</h3>
<p>L'Alchimie du Miroir porte la voie longue musulmane ; Le Cap Long porte la voie longue universelle : vingt-et-un protocoles — trauma, anxiété, dépression, colère, estime, deuil, peur, solitude, addictions, burnout, culpabilité, puis les dix pratiques d'assise (cohérence cardiaque, lecture lente, relevé, pause sans mots, carnet de gratitude, veille calme, pardon de soi, journal du soir, trois cercles, point unique).</p>
<h3>Le podcast prépare ; la séance installe</h3>
<p>Chaque épisode adulte présente un protocole complet et renvoie à la séance clinique universelle correspondante — de S13 (Trauma, l'amarrage sécurisé) à S24 (La honte, la dignité). Les versions ados et enfants transposent les mêmes mécanismes : la météo du corps, la brume, la tempête qui passe, le souffle du ballon.</p>
<h3>Le disclaimer qui compte</h3>
<p>Le Cap Long est un podcast de psychoéducation. Il ne remplace ni avis médical ni psychothérapie : les situations cliniques graves renvoient au médecin d'abord, et l'accompagnateur reste sous supervision.</p>
<h3>La règle</h3>
<p>Un protocole à la fois. On n'ouvre pas le suivant tant que celui-ci n'est pas installé — la direction avant la force.</p>`,
      order: 110,
    },
  ];
  for (const a of ARTICLES) {
    const data = {
      slug: a.slug, section: a.section, title: a.title, lede: a.lede, html: a.html,
      search: (a.title + " " + a.lede + " " + a.html).replace(/<[^>]+>/g, " ").toLowerCase(),
      order: a.order,
    };
    const existing = await db.article.findUnique({ where: { slug: a.slug } });
    if (existing) await db.article.update({ where: { slug: a.slug }, data });
    else await db.article.create({ data });
  }
  console.log(`Articles de présentation : ${ARTICLES.length}`);
}

(async () => {
  await upsertShows();
  await importEpisodes();
  await importAncrages();
  await patchPortShow();
  await patchArticles();
  await importNewArticles();
  // Bilan final
  const shows = await db.podcastShow.findMany({ include: { _count: { select: { episodes: true } } }, orderBy: { order: "asc" } });
  let uni = 0, mus = 0;
  for (const s of shows) {
    const isUni = s.slug.includes("port-interieur") || s.slug.includes("route") || s.slug.includes("journal") || s.slug.includes("cap-long");
    if (isUni) uni += s._count.episodes; else mus += s._count.episodes;
    console.log(`  ${s.slug} : ${s._count.episodes} eps`);
  }
  const ancrages = await db.ancrage.count();
  const articles = await db.article.count();
  console.log(`BILAN : épisodes musulmans ${mus} · épisodes universels ${uni} · ancrages ${ancrages} · articles ${articles}`);
  await db.$disconnect();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
