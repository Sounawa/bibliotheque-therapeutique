/** inspect7.js — voix des séances musulmanes existantes + protocoles A-K */
const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();

async function main() {
  const all = await db.seance.findMany({ where: { voie: "musulman" }, orderBy: { num: "asc" } });
  console.log("musulmanes:", all.length);
  for (const s of all) {
    console.log(`num=${s.num} id=${s.id} titre="${s.titre}" arabe="${s.arabe}" html=${s.html.length}c paire=${s.paire}`);
    console.log(`  meta: ${s.meta}`);
    const verses = s.html.match(/<div class="verse">[\s\S]*?<\/div>/g) || [];
    console.log(`  verse divs: ${verses.length}`);
    const h4s = s.html.match(/<h4>[^<]*<\/h4>/g) || [];
    console.log(`  h4: ${h4s.join(" | ")}`);
  }
  // full html d'une séance à deux versets si elle existe
  const two = all.find((s) => (s.html.match(/<div class="verse">/g) || []).length >= 2);
  if (two) { console.log("\n--- EXEMPLE A DEUX VERSETS (num=" + two.num + ") ---\n" + two.html); }
  const s3 = all.find((s) => s.num === 3);
  if (s3) { console.log("\n--- NUM 3 COMPLET ---\n" + s3.html); }
  console.log("\n=== PROTOCOLES ===");
  for (const id of ["A","B","C","D","E","F","G","H","I","J","K"]) {
    const p = await db.protocole.findUnique({ where: { id } });
    if (!p) { console.log(`${id}: ABSENT`); continue; }
    console.log(`${id}: titre="${p.titre}" | cle="${p.cle || ""}" | html=${(p.html || "").length}c`);
  }
}
main().finally(() => process.exit(0));
