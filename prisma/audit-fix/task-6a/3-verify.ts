/**
 * TASK 6-a — Étape 3 : VÉRIFICATION de la taxonomie consolidée et du champ search.
 *
 * Contrôles :
 *   A. total = 111
 *   B. distribution : les 14 thèmes attendus tous peuplés (aucun vide), aucun thème hors
 *      taxonomie, aucun thème monstre (> 20), somme = 111
 *   C. search non vide partout
 *   D. search commence par le thème normalisé (format thème en tête)
 *   E. search contient le thème normalisé + la référence normalisée (ex. « 13:28 » → « 13 28 »)
 *   F. search reconstruit à la norme du seed : plus aucun harakat/tatweel arabe, pas de
 *      ponctuation résiduelle
 *   G. search contient le début du texte français et de l'arabe normalisés
 *   H. sondes LIKE /api/search : tawakkul, waswas, dua, anxiété, arabe sans harakat « بسم الله »
 *
 * Run : bun prisma/audit-fix/task-6a/3-verify.ts
 */
import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

const TAXONOMIE = [
  "anxiété et peur",
  "tristesse et patience",
  "colère et orgueil",
  "gratitude et bienfaisance",
  "repentance et pardon",
  "confiance et tawakkul",
  "épreuve et endurance",
  "argent et travail",
  "famille et couple",
  "intention et sincérité",
  "mémoire de Dieu (dhikr)",
  "sagesse et connaissance",
  "invocation et duʿā",
  "corps et dignité",
];

/** Norme du seed (copie conforme de scripts/seed.ts) pour recalculer les attendus. */
function norm(s: string): string {
  return (s ?? "")
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/[ۀه]/g, "ه")
    .replace(/[ىي]/g, "ي")
    .replace(/<[^>]+>/g, " ")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 4000);
}

let failures = 0;
const ok = (cond: boolean, label: string, detail = "") => {
  console.log(`${cond ? "✓" : "✗"} ${label}${detail ? ` — ${detail}` : ""}`);
  if (!cond) failures++;
};

async function main() {
  const versets = await db.verset.findMany({ orderBy: { id: "asc" } });

  /* A. total */
  ok(versets.length === 111, `A. total = 111`, `trouvé : ${versets.length}`);

  /* B. distribution */
  const counts = new Map<string, number>();
  for (const v of versets) counts.set(v.theme, (counts.get(v.theme) ?? 0) + 1);
  console.log("\n── Distribution finale des thèmes ──");
  for (const t of TAXONOMIE) console.log(`${String(counts.get(t) ?? 0).padStart(3)}\t${t}`);
  const horsTaxo = [...counts.keys()].filter((t) => !TAXONOMIE.includes(t));
  const vides = TAXONOMIE.filter((t) => !counts.has(t));
  const monstres = [...counts.entries()].filter(([t, c]) => c > 20);
  const somme = [...counts.values()].reduce((a, b) => a + b, 0);
  ok(vides.length === 0, "B. aucun thème vide", vides.join(", ") || "14 thèmes tous peuplés");
  ok(horsTaxo.length === 0, "B. aucun thème hors taxonomie", horsTaxo.join(", ") || "—");
  ok(monstres.length === 0, "B. aucun thème > 20 versets", monstres.map(([t, c]) => `${t}=${c}`).join(", ") || "max " + Math.max(...counts.values()));
  ok(somme === 111 && counts.size === 14, `B. somme = 111 sur 14 thèmes`, `somme : ${somme}, thèmes : ${counts.size}`);

  /* C-F. search par verset */
  const badEmpty: number[] = [];
  const badThemeHead: number[] = [];
  const badRef: number[] = [];
  const badHarakat: number[] = [];
  const badPunct: number[] = [];
  const badFrench: number[] = [];
  const badArabic: number[] = [];
  for (const v of versets) {
    if (!v.search || !v.search.trim()) { badEmpty.push(v.id); continue; }
    const nt = norm(v.theme);
    if (!v.search.startsWith(nt)) badThemeHead.push(v.id);
    if (!v.search.includes(nt)) badThemeHead.push(v.id);
    if (!v.search.includes(norm(v.ref))) badRef.push(v.id);
    if (/[\u064B-\u065F\u0670\u0640]/.test(v.search)) badHarakat.push(v.id);
    if (/[:.,;!?«»"'()\[\]…]/.test(v.search)) badPunct.push(v.id);
    if (!v.search.includes(norm(v.french.slice(0, 60)))) badFrench.push(v.id);
    if (!v.search.includes(norm(v.arabic.slice(0, 40)))) badArabic.push(v.id);
  }
  ok(badEmpty.length === 0, "C. search non vide partout", badEmpty.join(", ") || "111/111");
  ok(badThemeHead.length === 0, "D+E. search en tête = thème normalisé (et contient le thème)", badThemeHead.join(", ") || "111/111");
  ok(badRef.length === 0, "E. search contient la référence normalisée", badRef.join(", ") || "111/111");
  ok(badHarakat.length === 0, "F. plus aucun harakat/tatweel dans search (norme du seed)", badHarakat.join(", ") || "111/111");
  ok(badPunct.length === 0, "F. aucune ponctuation résiduelle dans search", badPunct.join(", ") || "111/111");
  ok(badFrench.length === 0, "G. search contient le début du texte français", badFrench.join(", ") || "111/111");
  ok(badArabic.length === 0, "G. search contient le début de l'arabe normalisé", badArabic.join(", ") || "111/111");

  /* H. sondes LIKE (comme /api/search : contains sur search) */
  const probe = async (q: string) => db.verset.count({ where: { search: { contains: q } } });
  const nTawakkul = await probe("tawakkul");
  const nWaswas = await probe("waswas");
  const nDua = await probe("dua");
  const nAnxiete = await probe("anxiété");
  const nBism = await probe("بسم الله"); // arabe SANS harakat → doit matcher grâce à la norme du seed
  const nRizq = await probe("rizq");
  ok(nTawakkul === 5, "H. LIKE « tawakkul » → 5 versets", `${nTawakkul}`);
  ok(nWaswas === 1, "H. LIKE « waswas » → 1 verset (114:4)", `${nWaswas}`);
  ok(nDua === 7, "H. LIKE « dua » (ASCII) → 7 versets d'invocation", `${nDua}`);
  ok(nAnxiete === 9, "H. LIKE « anxiété » → 9 versets", `${nAnxiete}`);
  ok(nRizq === 1, "H. LIKE « rizq » → 1 verset (11:6)", `${nRizq}`);
  ok(nBism >= 1, "H. LIKE arabe sans harakat « بسم الله » → ≥ 1 verset (correction fonctionnelle)", `${nBism}`);

  console.log(`\n${failures === 0 ? "✓ VÉRIFICATION COMPLÈTE : TOUT OK" : `✗ ${failures} contrôle(s) en échec`}`);
  if (failures > 0) process.exit(1);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
