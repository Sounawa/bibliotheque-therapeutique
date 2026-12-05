const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
const strip = (s) => s.replace(/<[^>]+>/g, "");
const interdits = ["coran","sourate","verset","hadith","allah","dhikr","pri\u00e8re","proph\u00e8te","imam","soufi","r\u00e9citation","ayat","bismillah","ramadan","mosqu\u00e9e","fatiha","tadabbur","\u00e9glise","temple","sacr\u00e9","b\u00e9n\u00e9diction","paume pos\u00e9e sur le c\u0153ur du ciel","dieu"];
async function main() {
  let ok = true;
  for (const id of [122,123,124,125,126]) {
    const l = await db.livre.findUnique({ where: { id } });
    if (!l) { console.log(id, "INTROUVABLE"); ok = false; continue; }
    const chaps = JSON.parse(l.chapitres);
    const lens = chaps.map(c => strip(c.html).length);
    const total = lens.reduce((a,b)=>a+b,0);
    const jumeau = await db.livre.findUnique({ where: { id: l.paire } });
    const paireOk = jumeau && jumeau.paire === id;
    const body = (l.titre + " " + l.resume + " " + chaps.map(c => c.titre + " " + strip(c.html)).join(" ")).toLowerCase();
    const hits = interdits.filter(w => body.includes(w));
    const horsBornes = lens.filter(x => x < 2200 || x > 3600);
    const horsStrict = lens.filter(x => x < 2400 || x > 3400);
    const tags = new Set((l.chapitres.match(/<\/?[a-zA-Z][^>]*>/g)||[]).map(t=>t.replace(/[^a-zA-Z\/]/g,"")));
    console.log(`id ${id} | ${l.titre}`);
    console.log(`  voie=${l.voie} cat=${l.cat} statut=${l.statut} chapitres=${chaps.length} min=${Math.min(...lens)} max=${Math.max(...lens)} total=${total}`);
    console.log(`  lens: ${lens.join("/")}`);
    console.log(`  paire=${l.paire} (${jumeau ? jumeau.titre : "?"} -> paire=${jumeau ? jumeau.paire : "?"}) double-sens=${paireOk ? "OK" : "ECHEC"}`);
    console.log(`  interdits: ${hits.length ? hits.join(",") : "aucun"} | hors bornes [2200-3600]: ${horsBornes.length ? horsBornes.join("/") : "aucun"} | hors strict [2400-3400]: ${horsStrict.length ? horsStrict.join("/") : "aucun"} | balises: ${[...tags].join(",")}`);
    if (hits.length || horsBornes.length || !paireOk) ok = false;
  }
  console.log(ok ? "VERIFICATION GLOBALE : OK" : "VERIFICATION GLOBALE : ECHEC");
}
main().finally(() => process.exit(0));
