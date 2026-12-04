const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
const norm = (s) => s.replace(/<[^>]+>/g, " ").replace(/&#x27;|&#39;|&quot;|&amp;/g, " ").toLowerCase().replace(/['’]/g, " ").replace(/[^a-zà-öø-ÿ0-9]+/g, " ").replace(/\s+/g, " ").trim();

function taille(ch) { return ch.reduce((a, c) => a + (c.html || "").length, 0); }

async function main() {
  const ids = [114, 115, 116, 117, 118, 119, 120, 121, 122, 123, 124, 125, 126];
  const AVANT = { 114: 29049, 115: 30713, 116: 25985, 117: 25140, 118: 28812, 119: 27180, 120: 27394, 121: 29875, 122: 24945, 123: 21460, 124: 22019, 125: 23366, 126: 25217 };
  let ok = 0, fail = 0;
  console.log('id | avant | après | statut | search OK | dernier chapitre | chapitres');
  for (const id of ids) {
    const l = await db.livre.findUnique({ where: { id } });
    const ch = JSON.parse(l.chapitres);
    const t = taille(ch);
    const searchCalc = norm(l.titre + " " + l.resume + " " + ch.map(c => c.titre + " " + c.html).join(" "));
    const searchOK = l.search === searchCalc;
    const inRange = t >= 29500 && t <= 33000;
    if (inRange && searchOK) ok++; else fail++;
    const last = ch[ch.length - 1];
    console.log(`${id} | ${AVANT[id]} | ${t} | ${inRange ? 'OK' : 'HORS PLAGE'} | ${searchOK ? 'oui' : 'NON'} | «${last.titre}»(${last.html.length}) | ${ch.length}`);
  }
  console.log(`\n${ok}/13 conformes (taille + search).`);
  // Extraits de contrôle des nouveaux chapitres (300 premiers caractères strippés)
  for (const id of [122, 123, 126]) {
    const l = await db.livre.findUnique({ where: { id } });
    const ch = JSON.parse(l.chapitres);
    const last = ch[ch.length - 1];
    console.log(`\n--- id=${id} «${last.titre}» : ${last.html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 300)}`);
  }
  // Contrôle : aucun autre livre modifié (tailles des 39 restants stables via comptage rapide)
  const all = await db.livre.findMany();
  const autres = all.filter(l => !ids.includes(l.id) && l.voie === 'universel');
  console.log('\nAutres universels (0-113) non touchés :', autres.map(l => `${l.id}:${taille(JSON.parse(l.chapitres))}`).join(' '));
  await db.$disconnect();
}
main().catch(e => { console.error(e); process.exit(1); });
