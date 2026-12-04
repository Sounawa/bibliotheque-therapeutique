/**
 * verify-seances-uni.js — contrôle final des 24 séances (12 musulmanes + 12 universelles)
 * Échoue (exit 1) si un seul point ne passe pas.
 */
const { PrismaClient } = require('@prisma/client');
const db = new PrismaClient();

const FORBIDDEN = [
  "Allah", "sourate", "verset", "Coran", "prière", "hadith", "prophète",
  "mosquée", "imam", "ramadan", "salat", "dhikr", "duʿā", "du'â", "dua",
  "islam", "musulman", "juif", "chrétien",
];
const ARABIC = /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/;
const SECTIONS = [
  "<h4>Objectif de la séance</h4>",
  "<h4>Le rôle du praticien</h4>",
  "<h4>Déroulé de la séance accompagnée</h4>",
  "<h4>Matériel du praticien",
  "<h4>Entre les deux séances</h4>",
  "<h4>Critère de passage</h4>",
];

async function main() {
  let fail = 0;
  const all = await db.seance.findMany({ orderBy: { num: "asc" } });
  const total = all.length;
  const mus = all.filter((s) => s.voie === "musulman");
  const uni = all.filter((s) => s.voie === "universel");
  console.log(`TOTAL séances : ${total} (musulmanes=${mus.length}, universelles=${uni.length})`);
  if (total !== 24 || mus.length !== 12 || uni.length !== 12) {
    console.error("!! nombre de séances incorrect");
    fail++;
  }

  // paires croisées
  for (const m of mus) {
    const u = uni.find((x) => x.num === m.num);
    if (!u) { console.error(`!! musulmane num=${m.num} sans jumelle universelle`); fail++; continue; }
    if (m.paire == null) { console.error(`!! musulmane num=${m.num} (id=${m.id}) paire NULL`); fail++; }
    else if (m.paire !== u.id) { console.error(`!! musulmane num=${m.num} paire=${m.paire} != universelle id=${u.id}`); fail++; }
    if (u.paire == null) { console.error(`!! universelle num=${u.num} (id=${u.id}) paire NULL`); fail++; }
    else if (u.paire !== m.id) { console.error(`!! universelle num=${u.num} paire=${u.paire} != musulmane id=${m.id}`); fail++; }
    if (u.id === m.id) { console.error(`!! auto-paire sur num=${u.num}`); fail++; }
  }

  // universelles : longueur, arabe, contenus interdits, structure
  for (const u of uni) {
    const label = `num=${u.num} "${u.titre}"`;
    if (u.html.length < 4100 || u.html.length > 4700) {
      console.error(`!! ${label} : html ${u.html.length} c hors plage 4100-4700`); fail++;
    }
    if (u.arabe !== "") { console.error(`!! ${label} : arabe non vide ("${u.arabe}")`); fail++; }
    if (ARABIC.test(u.html) || ARABIC.test(u.titre) || ARABIC.test(u.meta)) {
      console.error(`!! ${label} : caractères arabes détectés`); fail++;
    }
    const hay = (u.html + " " + u.titre + " " + u.meta).toLowerCase();
    for (const w of FORBIDDEN) {
      if (hay.includes(w.toLowerCase())) {
        console.error(`!! ${label} : mot interdit trouvé -> "${w}"`); fail++;
      }
    }
    if (!u.html.startsWith('<div class="meta">Séance')) {
      console.error(`!! ${label} : ne commence pas par la div meta`); fail++;
    }
    if (!u.html.includes('<div class="verse">') || !u.html.includes("Boussole de séance")) {
      console.error(`!! ${label} : boussole de séance absente`); fail++;
    }
    let idx = -1;
    for (const sec of SECTIONS) {
      const at = u.html.indexOf(sec);
      if (at === -1) { console.error(`!! ${label} : section manquante -> ${sec}`); fail++; }
      else if (at < idx) { console.error(`!! ${label} : section hors ordre -> ${sec}`); fail++; }
      else idx = at;
    }
    if (!u.html.includes(JUMELLE_TEXT)) {
      console.error(`!! ${label} : phrase jumelle absente du critère/clôture`); fail++;
    }
    if (!u.search || u.search.length < 100) { console.error(`!! ${label} : search trop courte/absente`); fail++; }
    // les 5 temps minutés
    const temps = u.html.match(/— (10|15) min\./g) || [];
    if (temps.length !== 5) {
      console.error(`!! ${label} : ${temps.length} temps minutés au lieu de 5`); fail++;
    }
    console.log(`OK ${label} · ${u.html.length} c · paire=${u.paire} · search=${u.search.length} c`);
  }

  // musulmanes : html inchangé religieusement parlant reste intact (non vérifié ici), paire seulement
  for (const m of mus) {
    console.log(`OK musulmane num=${m.num} "${m.titre}" · ${m.html.length} c · paire=${m.paire}`);
  }

  if (fail > 0) {
    console.error(`\nÉCHEC : ${fail} problème(s)`);
    process.exit(1);
  }
  console.log("\nSUCCÈS : 24 séances, 12 paires croisées, zéro référence religieuse dans les universelles.");
}

const JUMELLE_TEXT =
  "La jumelle spirituelle de cette séance existe dans le même programme, pour ceux qui pratiquent un chemin religieux.";

main().finally(() => process.exit(0));
