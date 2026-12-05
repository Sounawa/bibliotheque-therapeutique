/**
 * Import des livrables universels (validés et relus) dans la DB :
 * 1. 27 mécanismes universels → Maladie (voie: 'universel', jumelles des maladies musulmanes)
 * 2. 3 articles universels → Article
 * 3. 12 épisodes E1.1→E4.3 → PodcastEpisode du show « Le Port Intérieur »
 * Idempotent : upsert sur (num, voie), (slug) et (showId, code).
 */
import { PrismaClient } from "@prisma/client";
import fs from "fs";
import path from "path";

const db = new PrismaClient({ log: ["warn", "error"] });
const DIR = path.join("prisma", "audit-fix", "universel");

async function importMecanismes() {
  const arr = JSON.parse(fs.readFileSync(path.join(DIR, "mecanismes.json"), "utf8"));
  for (const m of arr) {
    const existing = await db.maladie.findFirst({ where: { num: m.num, voie: "universel" } });
    const data = {
      num: m.num,
      categorie: m.categorie,
      arabe: "",
      nom: m.nom,
      description: m.description,
      remede: m.remede,
      voie: "universel",
      search: (m.nom + " " + m.categorie + " " + m.description + " " + m.remede).replace(/<[^>]+>/g, " ").toLowerCase(),
    };
    if (existing) await db.maladie.update({ where: { id: existing.id }, data });
    else await db.maladie.create({ data });
  }
  console.log(`Mécanismes universels : ${arr.length}`);
}

async function importArticles() {
  const arr = JSON.parse(fs.readFileSync(path.join(DIR, "articles.json"), "utf8"));
  let order = 105;
  for (const a of arr) {
    const data = {
      slug: a.slug,
      section: a.section,
      title: a.title,
      lede: a.lede,
      html: a.html,
      search: (a.title + " " + a.lede + " " + a.html).replace(/<[^>]+>/g, " ").toLowerCase(),
      order: order++,
    };
    const existing = await db.article.findUnique({ where: { slug: a.slug } });
    if (existing) await db.article.update({ where: { slug: a.slug }, data });
    else await db.article.create({ data });
  }
  console.log(`Articles universels : ${arr.length}`);
}

async function importEpisodes() {
  const show = await db.podcastShow.findUnique({ where: { slug: "le-port-interieur-podcast" } });
  if (!show) throw new Error("show le-port-interieur-podcast introuvable — exécuter seed-show-port-interieur.ts d'abord");
  const files = fs.readdirSync(DIR).filter((f) => /^episode-E.*\.json$/.test(f)).sort();
  for (const f of files) {
    const ep = JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8"));
    const order = Math.round(parseFloat(ep.num) * 10) + 10; // 0→10, 1.1→21, 3.2→42, 4.3→53 (>= E0 order 0)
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
  }
  console.log(`Épisodes importés : ${files.length}`);
}

(async () => {
  await importMecanismes();
  await importArticles();
  await importEpisodes();
  // bilan final
  const [mc, ar, eps, showEps] = await Promise.all([
    db.maladie.count({ where: { voie: "universel" } }),
    db.article.count(),
    db.podcastEpisode.count(),
    db.podcastEpisode.count({ where: { showId: (await db.podcastShow.findUnique({ where: { slug: "le-port-interieur-podcast" } })).id } }),
  ]);
  console.log(`BILAN : maladies universelles ${mc} · articles ${ar} · épisodes total ${eps} · Port Intérieur ${showEps}`);
  await db.$disconnect();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
