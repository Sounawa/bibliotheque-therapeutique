const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
async function main() {
  let fail = 0;
  for (const id of [19, 20, 21, 22, 23, 24, 25, 26]) {
    const l = await db.livre.findUnique({ where: { id } });
    if (!l) { console.log("livre", id, "ABSENT"); fail++; continue; }
    let chaps = [];
    try { chaps = JSON.parse(l.chapitres || "[]"); } catch (e) { console.log("livre", id, "JSON invalide"); fail++; continue; }
    const lens = chaps.map(c => c.html.length);
    const okN = chaps.length >= 4 && chaps.length <= 7;
    const okL = lens.every(n => n >= 1000);
    const okS = l.statut === "livré";
    const strongs = chaps.map(c => (c.html.match(/<strong>/g) || []).length);
    const okSt = strongs.every(n => n === 1);
    const total = lens.reduce((a, b) => a + b, 0);
    console.log(`livre ${id} [${l.titre}] chapitres=${chaps.length} min=${lens.length ? Math.min(...lens) : 0}c max=${lens.length ? Math.max(...lens) : 0}c total=${total}c statut=${l.statut} strong1parCh=${okSt ? "ok" : "NON"} -> ${okN && okL && okS && okSt ? "OK" : "ECHEC"}`);
    if (!(okN && okL && okS && okSt)) fail++;
  }
  console.log(fail === 0 ? "CONTRÔLE FINAL : 8/8 OK" : "CONTRÔLE FINAL : " + fail + " échec(s)");
  process.exitCode = fail === 0 ? 0 : 1;
}
main().then(() => process.exit(process.exitCode || 0)).catch(e => { console.error("ERR:", e.message || e); process.exit(1); });
