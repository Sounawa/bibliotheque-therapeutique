/**
 * TASK 6-a (articles) — Inspection du corpus Article.
 * 1) Liste les 16 articles : slug, section, title, |lede|, |html|, 300 premiers car. du html strippé
 * 2) Affiche les ledes COMPLETS de 3 articles qui en ont un (format de référence)
 * 3) Affiche le champ `search` COMPLET de 2 articles (avec et sans lede) pour analyser le pattern
 *
 * Run : bun prisma/audit-fix/task-6a/inspect-articles.ts
 */
import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

function strip(html: string): string {
  return html
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&eacute;/g, "é")
    .replace(/&egrave;/g, "è")
    .replace(/&agrave;/g, "à")
    .replace(/&ccedil;/g, "ç")
    .replace(/\s+/g, " ")
    .trim();
}

async function main() {
  const articles = await db.article.findMany({ orderBy: { order: "asc" } });
  console.log(`TOTAL articles : ${articles.length}\n`);

  const noLede: typeof articles = [];
  const withLede: typeof articles = [];

  console.log("── Vue d'ensemble ──");
  for (const a of articles) {
    const head = strip(a.html).slice(0, 300);
    console.log(`\n[${a.order}] slug=${a.slug} | section=${a.section}`);
    console.log(`  title : ${a.title}`);
    console.log(`  lede  : (${a.lede.trim().length} car) ${a.lede.trim() || "« VIDE »"}`);
    console.log(`  html  : ${a.html.length} car`);
    console.log(`  html^ : ${head}`);
    (a.lede.trim().length > 0 ? withLede : noLede).push(a);
  }

  console.log(`\n\n══ RÉSUMÉ : ${withLede.length} avec lede, ${noLede.length} sans lede ══`);
  console.log("SANS lede : " + noLede.map((a) => a.slug).join(", "));
  console.log("AVEC lede : " + withLede.map((a) => a.slug).join(", "));

  // Format de référence : ledes complets des 3 premiers articles qui en ont un
  console.log("\n\n══ LEDES DE RÉFÉRENCE (complets) ══");
  for (const a of withLede.slice(0, 3)) {
    console.log(`\n--- ${a.slug} (${a.section}) — ${a.title}`);
    console.log(a.lede);
    const words = a.lede.trim().split(/\s+/).length;
    console.log(`   [${words} mots]`);
  }

  // Pattern `search` : un article avec lede + un sans lede
  console.log("\n\n══ CHAMP SEARCH (pattern) ══");
  for (const a of [...withLede.slice(0, 1), ...noLede.slice(0, 1)]) {
    console.log(`\n--- ${a.slug} (lede=${a.lede.trim().length ? "oui" : "non"}) search length=${a.search.length}`);
    console.log(`search[0..400]  : ${JSON.stringify(a.search.slice(0, 400))}`);
    console.log(`search[-200..]  : ${JSON.stringify(a.search.slice(-200))}`);
    const ledeNorm = a.lede.replace(/\s+/g, " ").trim();
    console.log(`lede inclus dans search ? ${a.search.includes(ledeNorm)}`);
    console.log(`titre inclus dans search ? ${a.search.includes(a.title)}`);
    const htmlNorm = strip(a.html);
    console.log(`html strippé inclus dans search ? ${a.search.includes(htmlNorm.slice(0, 200))}`);
  }

  // Pour les articles sans lede : 800 premiers car. du html strippé (contenu réel)
  console.log("\n\n══ HTML STRIPPÉ (800 car.) DES ARTICLES SANS LEDE ══");
  for (const a of noLede) {
    console.log(`\n--- [${a.order}] ${a.slug} — ${a.title} (${a.section})`);
    console.log(strip(a.html).slice(0, 800));
    console.log(`search length=${a.search.length} | search[0..200]=${JSON.stringify(a.search.slice(0, 200))}`);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
