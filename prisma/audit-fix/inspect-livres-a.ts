import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();

function strip(html: string): string {
  return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

const livres = await db.livre.findMany({
  where: { voie: "universel" },
  orderBy: { id: "asc" },
});
const lot = livres.slice(0, 13);
console.log(`Total universels: ${livres.length}, lot A = ids: ${lot.map(l => l.id).join(", ")}\n`);

for (const l of lot) {
  const chaps = JSON.parse(l.chapitres || "[]") as { titre: string; html: string }[];
  const total = chaps.reduce((s, c) => s + c.html.length, 0);
  console.log(`=== id=${l.id} | cat=${l.cat} | "${l.titre}" | taille=${total} | chapitres=${chaps.length} | paire=${l.paire}`);
  console.log(`   resume: ${l.resume.slice(0, 150)}`);
  chaps.forEach((c, i) => console.log(`   [${i}] (${c.html.length}) ${c.titre}`));
  console.log(`   chap1 début: ${strip(chaps[0]?.html || "").slice(0, 500)}`);
  console.log(`   search (300): ${l.search.slice(0, 300)}`);
  console.log(`   search fin (200): ${l.search.slice(-200)}`);
  console.log("");
}
await db.$disconnect();
