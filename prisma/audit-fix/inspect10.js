/** inspect10.js — mesure des sections de chaque séance 13-24 */
const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
async function main() {
  const all = await db.seance.findMany({ where: { voie: "musulman", num: { gt: 12 } }, orderBy: { num: "asc" } });
  for (const s of all) {
    const h = s.html;
    const parts = h.split(/(?=<h4>|<div class="verse">)/);
    const labels = [];
    let total = 0;
    for (const p of parts) {
      total += p.length;
      const head = (p.match(/<h4>([^<]*)<\/h4>/) || ["", p.slice(0, 24)])[1];
      labels.push(`${(head || "début").slice(0, 38)}=${p.length}`);
    }
    console.log(`num=${s.num} total=${h.length} · ${labels.join(" · ")}`);
  }
}
main().finally(() => process.exit(0));
