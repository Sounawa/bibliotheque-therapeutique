/**
 * TASK 6-a (articles) — Contenu détaillé des 10 articles sans lede
 * (1400 premiers car. du html strippé + dernière portion) pour rédiger les ledes.
 *
 * Run : bun prisma/audit-fix/task-6a/dump-targets.ts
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
    .replace(/&#x27;|&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

const TARGETS = [
  "alchimie-intro",
  "alchimie-therapie",
  "alchimie-niveau-1",
  "alchimie-niveau-2",
  "alchimie-niveau-3",
  "cartographie-aiguillage",
  "cartographie-protocoles",
  "cartographie-produits",
  "cartographie-combinaisons",
  "cartographie-ethique",
];

async function main() {
  const articles = await db.article.findMany({ orderBy: { order: "asc" } });
  for (const slug of TARGETS) {
    const a = articles.find((x) => x.slug === slug)!;
    const t = strip(a.html);
    console.log(`\n╔══ ${slug} — ${a.title} (strippé : ${t.length} car.)`);
    console.log(`║ DÉBUT : ${t.slice(0, 1400)}`);
    console.log(`║ FIN   : …${t.slice(-500)}`);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
