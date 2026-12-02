/**
 * Seed — loads data-source/*.json into SQLite via Prisma.
 * Run: bun run scripts/seed.ts
 */
import { PrismaClient } from "@prisma/client";
import fs from "fs";
import path from "path";
import { seedProtocoles } from "./seed-protocoles";

const db = new PrismaClient();
const SRC = "/home/z/my-project/data-source";
const j = (n: string) => JSON.parse(fs.readFileSync(path.join(SRC, n), "utf8"));

/** Normalize a string for search: lowercase, strip Arabic diacritics, strip punctuation. */
function norm(s: string): string {
  return (s ?? "")
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "") // arabic diacritics + tatweel
    .replace(/[أإآ]/g, "ا")
    .replace(/[ۀه]/g, "ه")
    .replace(/[ىي]/g, "ي")
    .replace(/<[^>]+>/g, " ")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 4000);
}

const SHOW_COVERS: Record<string, string> = {
  "madarij-podcast": "/images/cover-madarij.png",
  "qalb-salim-podcast": "/images/cover-qalb.png",
  "comptabilite-podcast": "/images/cover-comptabilite.png",
  "alchimie-podcast": "/images/cover-alchimie.png",
};

const PRODUCT_COVERS: Record<string, string> = {
  madarij: "/images/cover-madarij.png",
  "qalb-salim": "/images/cover-qalb.png",
  comptabilite: "/images/cover-comptabilite.png",
  alchimie: "/images/cover-alchimie.png",
};

async function main() {
  console.log("Seeding…");
  await db.podcastEpisode.deleteMany();
  await db.podcastShow.deleteMany();
  await db.article.deleteMany();
  await db.formationEpisode.deleteMany();
  await db.formation.deleteMany();
  await db.verset.deleteMany();
  await db.protocole.deleteMany();
  await db.livre.deleteMany();
  await db.carte.deleteMany();
  await db.maladie.deleteMany();
  await db.seance.deleteMany();

  /* Podcasts */
  const pods = j("podcasts.json");
  for (let i = 0; i < pods.shows.length; i++) {
    const s = pods.shows[i];
    await db.podcastShow.create({
      data: {
        id: s.slug,
        slug: s.slug,
        product: s.product,
        title: s.title,
        arabic: s.arabic,
        tagline: s.tagline,
        motto: s.motto,
        format: s.format,
        cover: SHOW_COVERS[s.slug] ?? "",
        sections: JSON.stringify(s.sections),
        introHtml: s.introHtml ?? "",
        order: i,
      },
    });
    const eps = pods.episodes[s.slug] ?? [];
    for (const e of eps) {
      await db.podcastEpisode.create({
        data: {
          showId: s.slug,
          code: e.code,
          num: String(e.num),
          title: e.title,
          audience: e.audience ?? "",
          meta: e.meta ?? "",
          script: e.script,
          search: norm(`${e.code} ${e.title} ${e.audience} ${e.meta} ${e.script}`),
          order: e.order ?? 0,
        },
      });
    }
    console.log(`  show ${s.slug}: ${eps.length} episodes`);
  }

  /* Articles */
  const articles = j("articles.json");
  for (let i = 0; i < articles.length; i++) {
    const a = articles[i];
    await db.article.create({
      data: {
        slug: a.slug,
        section: a.section,
        title: a.title,
        lede: a.lede ?? "",
        html: a.html,
        search: norm(`${a.title} ${a.lede} ${a.html}`),
        order: i,
      },
    });
  }
  console.log(`  articles: ${articles.length}`);

  /* Cartographie sections as articles */
  const cartoSecs = j("articles/cartographie-sections.json");
  const secTitles: Record<string, string> = {
    aiguillage: "Aiguillage — l'arbre de sécurité",
    protocoles: "Cartographie — Bibliothèque des protocoles",
    produits: "Cartographie — Les quatre formations, cartes d'identité",
    combinaisons: "Cartographie — Combinaisons canoniques & dosages",
    ethique: "Cartographie — Éthique & limites",
  };
  const secOrder = ["aiguillage", "protocoles", "produits", "combinaisons", "ethique"];
  for (const key of secOrder) {
    if (!cartoSecs[key]) continue;
    await db.article.create({
      data: {
        slug: `cartographie-${key}`,
        section: "cartographie",
        title: secTitles[key] ?? key,
        lede: "",
        html: cartoSecs[key],
        search: norm(`${secTitles[key]} ${cartoSecs[key]}`),
        order: 100 + secOrder.indexOf(key),
      },
    });
  }
  console.log(`  cartographie sections: ${Object.keys(cartoSecs).length}`);

  /* Formations + épisodes */
  const fo = j("formations.json");
  const epsJson = j("episodes.json");
  for (let i = 0; i < fo.formations.length; i++) {
    const f = fo.formations[i];
    await db.formation.create({
      data: {
        code: f.id,
        name: f.nom,
        audience: f.public ?? "",
        status: f.statut ?? "",
        promise: f.promesse ?? "",
        levels: JSON.stringify(f.niveaux ?? []),
        order: i,
      },
    });
    const src = epsJson[f.id];
    if (src) {
      let count = 0;
      for (const [lvl, lvlData] of Object.entries<any>(src)) {
        const epsArr = lvlData.eps ?? [];
        for (let k = 0; k < epsArr.length; k++) {
          const [title, html] = epsArr[k];
          await db.formationEpisode.create({
            data: {
              formationCode: f.id,
              level: lvl,
              levelTitle: lvlData.titre ?? lvl,
              num: k + 1,
              title: String(title ?? `Épisode ${k + 1}`),
              html: typeof html === "string" ? html : String(html ?? ""),
              search: norm(`${title} ${html}`),
            },
          });
          count++;
        }
      }
      console.log(`  formation ${f.id}: ${count} episodes`);
    }
  }

  /* Versets */
  const versets = j("versets.json");
  for (const v of versets.versets) {
    await db.verset.create({
      data: {
        id: v.id,
        theme: v.theme ?? "",
        ref: v.ref ?? "",
        arabic: v.ar ?? "",
        french: v.fr ?? "",
        search: norm(`${v.ref} ${v.theme} ${v.fr} ${v.ar}`),
      },
    });
  }
  console.log(`  versets: ${versets.versets.length}`);

  /* Protocoles — 48 protocoles avec déroulés (source : scripts/protocoles-data) */
  await seedProtocoles(db, norm);

  /* Livres */
  const livres = j("livres.json");
  for (const l of livres.livres) {
    await db.livre.create({
      data: {
        id: l.id,
        cat: l.cat ?? "",
        titre: l.titre ?? "",
        resume: l.resume ?? "",
        statut: l.statut ?? "",
        search: norm(`${l.titre} ${l.resume} ${l.cat}`),
      },
    });
  }
  console.log(`  livres: ${livres.livres.length}`);

  /* Cartes */
  const carto = j("cartographie.json");
  for (const c of carto.cartes) {
    await db.carte.create({
      data: {
        cat: c.cat ?? "",
        arabe: c.ar ?? "",
        nom: c.n ?? "",
        desc: c.d ?? "",
        combo: c.combo ?? "",
        garde: c.garde ?? "",
        versets: JSON.stringify(c.v ?? []),
        search: norm(`${c.n} ${c.ar} ${c.d} ${c.combo} ${c.garde} ${JSON.stringify(c.v ?? [])}`),
      },
    });
  }
  console.log(`  cartes: ${carto.cartes.length}`);

  /* Maladies */
  const maladies = j("maladies.json");
  for (const m of maladies) {
    await db.maladie.create({
      data: {
        num: m.num,
        categorie: m.categorie ?? "",
        arabe: m.arabe ?? "",
        nom: m.nom ?? "",
        description: m.description ?? "",
        remede: m.remede ?? "",
        search: norm(`${m.nom} ${m.arabe} ${m.description} ${m.remede}`),
      },
    });
  }
  console.log(`  maladies: ${maladies.length}`);

  /* Séances */
  const seances = j("seances.json");
  for (const s of seances) {
    await db.seance.create({
      data: {
        num: s.num,
        meta: s.meta ?? "",
        titre: s.titre ?? "",
        arabe: s.arabe ?? "",
        html: s.html ?? "",
        search: norm(`${s.titre} ${s.arabe} ${s.html}`),
      },
    });
  }
  console.log(`  seances: ${seances.length}`);

  const totals = {
    shows: await db.podcastShow.count(),
    episodes: await db.podcastEpisode.count(),
    articles: await db.article.count(),
    formations: await db.formation.count(),
    formationEpisodes: await db.formationEpisode.count(),
    versets: await db.verset.count(),
    protocoles: await db.protocole.count(),
    livres: await db.livre.count(),
    cartes: await db.carte.count(),
    maladies: await db.maladie.count(),
    seances: await db.seance.count(),
  };
  console.log("SEED TOTALS:", JSON.stringify(totals, null, 1));
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
