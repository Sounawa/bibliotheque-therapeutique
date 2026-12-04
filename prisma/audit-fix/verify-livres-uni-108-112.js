const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
const strip = (s) => s.replace(/<[^>]+>/g, " ").replace(/&#x27;|&#39;|&quot;|&amp;/g, " ");
const norm = (s) => s.replace(/<[^>]+>/g, " ").replace(/&#x27;|&#39;|&quot;|&amp;/g, " ").toLowerCase().replace(/['’]/g, " ").replace(/[^a-zà-öø-ÿ0-9]+/g, " ").replace(/\s+/g, " ").trim();

async function main() {
  const ids = [108, 109, 110, 111, 112];
  const paires = [108, 109, 110, 111, 112].map(id => id - 100);
  const interdits = ["coran", "verset", "sourate", "hadith", "allah", "dhikr", "prière", "priere", "prophète", "prophete", "imam", "soufi", "islam", "muslim", "croyant", "ramadan", "mosquée", "mosquee", "rappel d", " Dieu "];
  let toutOk = true;
  for (const id of ids) {
    const l = await db.livre.findUnique({ where: { id } });
    if (!l) { console.log(`LIVRE ${id} : INTRUVABLE`); toutOk = false; continue; }
    const chapitres = JSON.parse(l.chapitres);
    const tailles = chapitres.map(c => strip(c.html).replace(/\s+/g, " ").trim().length);
    const min = Math.min(...tailles), max = Math.max(...tailles);
    const hors = min < 2200 || max > 3600 || chapitres.length !== 9;
    // vérification paire double sens
    const jumeau = await db.livre.findUnique({ where: { id: id - 100 } });
    const paireOk = l.paire === id - 100 && jumeau && jumeau.paire === id;
    // vérification interdits religieux
    const texte = norm(l.titre + " " + l.resume + " " + chapitres.map(c => c.titre + " " + c.html).join(" "));
    const trouves = interdits.filter(w => texte.includes(w));
    const resumeOk = l.resume.includes("<strong>Sommaire :</strong>") && /1\. /.test(l.resume);
    const strongOk = chapitres.every(c => (c.html.match(/<strong>/g) || []).length >= 1 && c.html.trim().endsWith("</strong></p>"));
    console.log(`LIVRE ${id} « ${l.titre} »`);
    console.log(`  voie=${l.voie} cat=${l.cat} statut=${l.statut} chapitres=${chapitres.length}`);
    console.log(`  caractères HORS balises : min=${min} max=${max} total=${tailles.reduce((a, b) => a + b, 0)}`);
    console.log(`  tailles : ${tailles.join("/")}`);
    console.log(`  paire double sens : ${paireOk ? "OK" : "ECHEC"} (108→${l.paire}, ${id - 100}→${jumeau ? jumeau.paire : "n/a"})`);
    console.log(`  interdits religieux : ${trouves.length === 0 ? "aucun" : "!! " + trouves.join(", ")}`);
    console.log(`  resume sommaire : ${resumeOk ? "OK" : "ECHEC"} | strong en dernier p : ${strongOk ? "OK" : "ECHEC"}`);
    if (hors || !paireOk || trouves.length || !resumeOk || !strongOk) toutOk = false;
    console.log(`  VERDICT : ${hors || !paireOk || trouves.length || !resumeOk || !strongOk ? "A CORRIGER" : "OK"}`);
  }
  console.log(toutOk ? "=== TOUS OK ===" : "=== CORRECTIONS NÉCESSAIRES ===");
  await db.$disconnect();
}
main().catch(e => { console.error(e); process.exit(1); });
