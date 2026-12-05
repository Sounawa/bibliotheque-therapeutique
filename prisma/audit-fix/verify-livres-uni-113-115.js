const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
const strip = (s) => s.replace(/<[^>]+>/g, "");
async function main() {
  for (const id of [113, 114, 115]) {
    const l = await db.livre.findUnique({ where: { id } });
    if (!l) { console.log("livre " + id + " INTROUVABLE"); continue; }
    const chaps = JSON.parse(l.chapitres);
    const lens = chaps.map(c => strip(c.html).length);
    const twin = await db.livre.findUnique({ where: { id: l.paire }, select: { id: true, paire: true, voie: true, titre: true } });
    const tags = new Set();
    chaps.forEach(c => (c.html.match(/<\/?[a-z0-9]+>/gi) || []).forEach(t => tags.add(t.replace(/[\/]/g, "").toLowerCase())));
    console.log("=== id " + l.id + " | voie=" + l.voie + " | cat=" + l.cat + " | statut=" + l.statut + " | paire=" + l.paire);
    console.log("    titre: " + l.titre);
    console.log("    jumeau: id=" + (twin ? twin.id : "AUCUN") + " (voie=" + (twin ? twin.voie : "-") + ", paire=" + (twin ? twin.paire : "-") + ") -> " + (twin && twin.paire === id ? "PAIRE BIDIRECTIONNELLE OK" : "ERREUR PAIRE"));
    console.log("    nb chapitres: " + chaps.length);
    console.log("    chapitres (hors balises): " + lens.join("/"));
    console.log("    min=" + Math.min(...lens) + " max=" + Math.max(...lens) + " total=" + lens.reduce((a, b) => a + b, 0) + " -> " + (Math.min(...lens) >= 2200 && Math.max(...lens) <= 3600 ? "OK (bornes 2200-3600)" : "HORS BORNES") + " ; " + (Math.min(...lens) >= 2400 && Math.max(...lens) <= 3400 ? "OK (cible 2400-3400)" : "hors cible stricte"));
    console.log("    tags utilisés: " + [...tags].join(" "));
    const searchRaw = strip(l.titre + " " + l.resume + " " + chaps.map(c => c.titre + " " + c.html).join(" ")).toLowerCase();
    const interdits = ["coran", "verset", "sourate", "hadith", "allah", "dhikr", "prière", "prophète", "imam", "soufi", "rabbi", "ramadan", "islam"];
    const hits = interdits.filter(m => searchRaw.includes(m));
    console.log("    contrôle religieux: " + (hits.length === 0 ? "aucune référence" : "TROUVÉ: " + hits.join(", ")));
  }
  await db.$disconnect();
}
main().catch(e => { console.error(e); process.exit(1); });
