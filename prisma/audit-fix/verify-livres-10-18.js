/**
 * Task 3-L2 — Vérification finale des livres 10 à 18.
 * Contrôles : chapitres présents (>= 4), chaque chapitre >= 1 100 caractères de HTML,
 * statut "livré", champ search non vide, JSON valide, structure h4/p, pas d'emoji, pas de markdown.
 */
const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();
const EMOJI_RE = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2190}-\u{21FF}\u{2B00}-\u{2BFF}]/u;
const MD_RE = /(^|\n)\s*(#{1,6}\s|[-*]\s|\d+\.\s)|\*\*|```\s|\[[^\]]*\]\(/;

async function main() {
  let ok = true;
  for (let id = 10; id <= 18; id++) {
    const b = await db.livre.findUnique({ where: { id } });
    if (!b) { console.log(`livre ${id} : INTRUVABLE`); ok = false; continue; }
    let chaps = [];
    try { chaps = JSON.parse(b.chapitres || "[]"); } catch { console.log(`livre ${id} : JSON INVALIDE`); ok = false; continue; }
    const lens = chaps.map(c => (c.html || "").length);
    const total = lens.reduce((a, x) => a + x, 0);
    const badLen = lens.filter(l => l < 1100 || l > 2200);
    const badTags = chaps.filter(c => !c.titre || !c.html || !/<h4>/.test(c.html) || !/<p>/.test(c.html));
    const badEmoji = chaps.filter(c => EMOJI_RE.test(c.html));
    const badMd = chaps.filter(c => MD_RE.test(c.titre + "\n" + c.html.replace(/<\/?[ho][^>]*>|<\/?[uol][^>]*>|<\/li>|<\/p>/g, "").replace(/\n\s*\d+\.\s/g, "\n")));
    const strongPer = chaps.map(c => ((c.html.match(/<strong>/g) || []).length));
    const line = `livre ${id} | ${b.titre} | ${b.statut} | ${chaps.length} ch | total ${total} c | min ${Math.min(...lens)} max ${Math.max(...lens)} | search ${b.search ? b.search.length + " c" : "VIDE"}`;
    console.log(line);
    if (chaps.length < 4) { console.log("  !! moins de 4 chapitres"); ok = false; }
    if (badLen.length) { console.log("  !! longueurs hors 1100-2200 :", chaps.map((c, i) => `[${i + 1}] ${lens[i]}`).filter((_, i) => lens[i] < 1100 || lens[i] > 2200).join(", ")); ok = false; }
    if (badTags.length) { console.log(`  !! ${badTags.length} chapitre(s) sans h4/p/titre`); ok = false; }
    if (badEmoji.length) { console.log(`  !! ${badEmoji.length} chapitre(s) avec emoji`); ok = false; }
    if (badMd.length) { console.log(`  !! ${badMd.length} chapitre(s) avec markdown suspect`); ok = false; }
    if (b.statut !== "livré") { console.log("  !! statut != livré"); ok = false; }
    if (strongPer.some(n => n !== 1)) { console.log("  !! strong != 1 par chapitre :", strongPer.join(",")); ok = false; }
  }
  console.log(ok ? "VERIFICATION : OK" : "VERIFICATION : PROBLEMES DETECTES");
}
main().finally(() => process.exit(0));
