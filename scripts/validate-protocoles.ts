import { PROTOCOLE_A } from "./protocoles-data/types";
import { PROTOCOLES_P1 } from "./protocoles-data/protocoles-p1";
import { PROTOCOLES_P2 } from "./protocoles-data/protocoles-p2";
import { PROTOCOLES_P3 } from "./protocoles-data/protocoles-p3";
import { PROTOCOLES_P4 } from "./protocoles-data/protocoles-p4";
import { PROTOCOLES_P5 } from "./protocoles-data/protocoles-p5";

const ALL: (typeof PROTOCOLE_A)[] = [
  PROTOCOLE_A,
  ...PROTOCOLES_P1,
  ...PROTOCOLES_P2,
  ...PROTOCOLES_P3,
  ...PROTOCOLES_P4,
  ...PROTOCOLES_P5,
];

console.log("TOTAL:", ALL.length);
const ids = ALL.map((p) => p.id);
console.log("IDs:", ids.join(","));

// duplicates
const dup = ids.filter((i, k) => ids.indexOf(i) !== k);
console.log("DUPLICATES:", dup.length ? dup : "none");

// pair symmetry
const byId = new Map(ALL.map((p) => [p.id, p]));
let pairIssues: string[] = [];
for (const p of ALL) {
  if (p.paire) {
    const twin = byId.get(p.paire);
    if (!twin) pairIssues.push(`${p.id} → ${p.paire} (introuvable)`);
    else if (twin.paire !== p.id) pairIssues.push(`${p.id} ↔ ${p.paire} asymétrique (${twin.paire})`);
    else if (twin.publicCible === p.publicCible) pairIssues.push(`${p.id} ↔ ${p.paire} même voie`);
  }
}
console.log("PAIR ISSUES:", pairIssues.length ? pairIssues : "none");

// public breakdown
const pub = new Map<string, number>();
for (const p of ALL) pub.set(p.publicCible, (pub.get(p.publicCible) ?? 0) + 1);
console.log("PUBLICS:", [...pub.entries()].map(([k, v]) => `${k}=${v}`).join(" "));

// phases + durations + html rules
let badPhases: string[] = [];
for (const p of ALL) {
  if (p.deroule.length < 3 || p.deroule.length > 7) badPhases.push(`${p.id}: ${p.deroule.length} phases`);
  for (const ph of p.deroule) {
    const words = ph.corps.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
    if (words < 55 || words > 175) badPhases.push(`${p.id}/${ph.nom}: ${words} mots`);
    if (/<h[234]|<ul|<ol|<li|<table/i.test(ph.corps)) badPhases.push(`${p.id}/${ph.nom}: HTML interdit`);
    if (!ph.corps.includes("<br><br>") && p.deroule.length >= 4) badPhases.push(`${p.id}/${ph.nom}: pas de <br><br>`);
  }
}
console.log("PHASE ISSUES:", badPhases.length ? badPhases : "none");

// religious leak in universal content
const religious = /(dhikr|munajat|verset|coran|qur'?an|witr|tilāwa|wud[ūu]|'ibāda|tawakkul|tawba|istighf[āa]r|shukr|qiy[āa]m|Allah|bismillah|du'a)/i;
let leaks: string[] = [];
for (const p of ALL) {
  if (p.publicCible === "universel") {
    const blob = `${p.objectif} ${p.materiel} ${p.securite} ${p.consigne} ${p.deroule.map((x) => x.corps).join(" ")}`;
    const m = blob.match(new RegExp(religious, "g"));
    if (m) leaks.push(`${p.id}: ${[...new Set(m)].join(",")}`);
  }
}
console.log("RELIGIOUS LEAKS (universel):", leaks.length ? leaks : "none");

// musulman clinique must reference verse
const missingVerset = ALL.filter((p) => p.publicCible === "musulman" && p.famille === "clinique" && !p.verset).map((p) => p.id);
console.log("MUSULMAN CLINIQUE SANS VERSET:", missingVerset.length ? missingVerset : "none");

// securite non-empty for clinique/pratique
const noSec = ALL.filter((p) => !p.securite || p.securite.length < 40).map((p) => p.id);
console.log("SECURITE MANQUANTE:", noSec.length ? noSec : "none");

// word totals
const totalWords = ALL.reduce(
  (acc, p) => acc + p.deroule.reduce((a, ph) => a + ph.corps.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length, 0),
  0
);
console.log("TOTAL WORDS (deroules):", totalWords);
