const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();

function size(l) {
  let ch = [];
  try { ch = JSON.parse(l.chapitres || "[]"); } catch (e) {}
  return ch.reduce((a, c) => a + (c.html || "").length, 0);
}

async function main() {
  const all = await db.livre.findMany({ orderBy: { id: 'asc' } });
  const uni = all.filter(l => l.voie === 'universel').sort((a, b) => a.id - b.id);
  const mine = uni.slice(Math.floor(uni.length / 2)); // moitié haute par id
  console.log(`Total livres: ${all.length} | universels: ${uni.length} | mon lot (${mine.length}):`);
  const ids = mine.map(l => l.id).join(',');
  console.log("IDS=" + ids);
  console.log("");
  for (const l of mine) {
    const ch = JSON.parse(l.chapitres || "[]");
    const first = (ch[0] ? ch[0].html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 500) : "");
    console.log(`=== id=${l.id} [${l.cat}] « ${l.titre} » — taille=${size(l)} car, ${ch.length} chapitres`);
    console.log(`    resume: ${l.resume.replace(/<[^>]+>/g, ' ').slice(0, 200)}...`);
    console.log(`    chapitres: ${ch.map((c, i) => `${i + 1}.«${c.titre}»(${(c.html || '').length})`).join(' | ')}`);
    console.log(`    debut ch1: ${first}`);
    console.log(`    search len=${l.search.length} search[0..200]=${l.search.slice(0, 200)}`);
    console.log(`    search tail 200: ${l.search.slice(-200)}`);
    console.log("");
  }
  // Pour vérifier le format search: 2 livres existants quelconques (musulmans)
  const deux = all.filter(l => l.voie === 'musulman').slice(0, 2);
  const norm = (s) => s.replace(/<[^>]+>/g, " ").replace(/&#x27;|&#39;|&quot;|&amp;/g, " ").toLowerCase().replace(/['’]/g, " ").replace(/[^a-zà-öø-ÿ0-9]+/g, " ").replace(/\s+/g, " ").trim();
  for (const l of deux) {
    const ch = JSON.parse(l.chapitres || "[]");
    const cand = norm(l.titre + " " + l.resume + " " + ch.map(c => c.titre + " " + c.html).join(" "));
    console.log(`CHECK search id=${l.id}: len db=${l.search.length} len calc=${cand.length} match=${l.search === cand}`);
  }
  await db.$disconnect();
}
main().catch(e => { console.error(e); process.exit(1); });
