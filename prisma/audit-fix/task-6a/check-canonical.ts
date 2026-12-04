/**
 * TASK 6-a (articles) — Vérification : le search stocké correspond-il au norm() canonique du seed ?
 * (scripts/seed.ts l.107 : search = norm(`${title} ${lede} ${html}`))
 *
 * Run : bun prisma/audit-fix/task-6a/check-canonical.ts
 */
import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

/** norm() EXACT de scripts/seed.ts (l.14-27) */
function norm(s: string): string {
  return (s ?? "")
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/[ۀه]/g, "ه")
    .replace(/[ىي]/g, "ي")
    .replace(/<[^>]+>/g, " ")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 4000);
}

async function main() {
  const articles = await db.article.findMany({ orderBy: { order: "asc" } });
  for (const a of articles) {
    const canonical = norm(`${a.title} ${a.lede} ${a.html}`);
    const canonicalNoLede = norm(`${a.title} ${a.html}`);
    const okFull = canonical === a.search;
    const okNoLede = canonicalNoLede === a.search;
    console.log(
      `${a.slug.padEnd(28)} searchLen=${String(a.search.length).padStart(4)}  canonique(avec lede)=${okFull ? "OUI" : "non"}  canonique(sans lede)=${okNoLede ? "OUI" : "non"}`
    );
    if (!okFull && !okNoLede) {
      // trouver le premier caractère divergent
      let i = 0;
      const max = Math.min(canonical.length, a.search.length);
      while (i < max && canonical[i] === a.search[i]) i++;
      console.log(`   → divergence au car. ${i} :`);
      console.log(`     stocké     : ${JSON.stringify(a.search.slice(Math.max(0, i - 40), i + 60))}`);
      console.log(`     canonique  : ${JSON.stringify(canonical.slice(Math.max(0, i - 40), i + 60))}`);
    }
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
