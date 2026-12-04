/**
 * TASK 6-a — Étape 1 : DUMP du corpus Verset.
 * Liste les 111 versets (id, theme, ref, 80 premiers caractères de french)
 * puis la distribution des thèmes, pour calibrer la taxonomie finale.
 *
 * Run : bun prisma/audit-fix/task-6a/1-dump.ts
 */
import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

async function main() {
  const versets = await db.verset.findMany({ orderBy: { id: "asc" } });
  console.log(`TOTAL versets : ${versets.length}`);
  for (const v of versets) {
    const fr = v.french.replace(/\s+/g, " ").slice(0, 80);
    console.log(`${v.id}\t${v.theme}\t${v.ref}\t${fr}`);
  }

  const grouped = await db.verset.groupBy({
    by: ["theme"],
    _count: { _all: true },
    orderBy: { theme: "asc" },
  });
  console.log("\n── Distribution actuelle des thèmes ──");
  for (const g of grouped) console.log(`${g._count._all}\t${g.theme}`);
  console.log(`\nThèmes distincts : ${grouped.length}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
