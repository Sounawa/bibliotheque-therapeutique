const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
const norm = (s) => s.replace(/<[^>]+>/g, " ").replace(/&#x27;|&#39;|&quot;|&amp;/g, " ").toLowerCase().replace(/['’]/g, " ").replace(/[^a-zà-öø-ÿ0-9]+/g, " ").replace(/\s+/g, " ").trim();

async function main() {
  const ids = [114,115,116,117,118,119,120,121,122,123,124,125,126];
  for (const id of ids) {
    const l = await db.livre.findUnique({ where: { id } });
    const ch = JSON.parse(l.chapitres || "[]");
    const cand1 = norm(l.titre + " " + l.resume + " " + ch.map(c => c.titre + " " + c.html).join(" "));
    const cand2 = norm(l.titre + " " + l.resume + " " + ch.map(c => c.html).join(" ")); // sans titres de chapitres
    console.log(`id=${id}: db=${l.search.length} cand1(avec titres)=${cand1.length} match=${l.search === cand1} | cand2=${cand2.length} match=${l.search === cand2}`);
    if (l.search !== cand1) {
      // trouve le premier index de divergence
      let i = 0; const a = l.search, b = cand1;
      while (i < Math.min(a.length, b.length) && a[i] === b[i]) i++;
      console.log(`   divergence@${i}: db=[${a.slice(Math.max(0,i-60), i+80)}] calc=[${b.slice(Math.max(0,i-60), i+80)}]`);
    }
  }
  await db.$disconnect();
}
main().catch(e => { console.error(e); process.exit(1); });
