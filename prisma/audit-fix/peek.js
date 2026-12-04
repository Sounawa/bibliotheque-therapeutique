const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
(async () => {
  const s = await db.seance.findFirst({ where: { num: 2, voie: "universel" } });
  console.log("has typographic apostrophe U+2019:", s.html.includes("\u2019"));
  console.log("has straight apostrophe:", s.html.includes("'"));
  console.log("search sample:", s.search.slice(0, 120));
  console.log("search len:", s.search.length, "html len:", s.html.length);
  await db.$disconnect();
})().catch(e => { console.error(e); process.exit(1); });
