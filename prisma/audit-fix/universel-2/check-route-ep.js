// Vérification des 30 épisodes Route des Étapes
const fs = require("fs");
const path = "/home/z/my-project/prisma/audit-fix/universel-2/";
const codes = [
  "A1","A2","A3","A4","A5","A6","A7","A8","A9","A10","A11","A12",
  "B1","B2","B3","B4","B5","B6","B7","B8","B9","B10",
  "E1","E2","E3","E4","E5","E6","E7","E8"
];
const kidsForbidden = [
  "Sénèque","Epictète","Épictète","Kabat","Marc Aurèle","Rousseau","Angelou",
  "Saint-Exupéry","Frankl","Lettres à Lucilius","Manuel","Émile","Pensées",
  "Terre des hommes","Homme en quête de sens","MBSR"
];
const results = [];
let problems = 0;
for (const c of codes) {
  const p = path + "route-ep-" + c + ".json";
  try {
    const j = JSON.parse(fs.readFileSync(p, "utf8"));
    const L = j.script.length;
    const issues = [];
    if (L < 3600 || L > 4400) issues.push("LONGUEUR " + L);
    if (j.script.includes("\u2019")) issues.push("apostrophe courbe");
    if (!j.code || !j.num || !j.title || !j.audience || !j.meta) issues.push("champ manquant");
    if (j.code !== c) issues.push("code!=");
    if (!j.script.startsWith('<p><span class="stage-note">')) issues.push("didascalie absente");
    if (!j.script.includes("La phrase à emporter :")) issues.push("phrase à emporter absente");
    if (!j.script.includes("La semaine prochaine")) issues.push("teaser absent");
    if (!j.script.includes("une étape, une pratique, une semaine")) issues.push("signature absente");
    if (!j.script.includes("Il ne remplace ni avis médical ni psychothérapie")) issues.push("disclaimer absent");
    if (j.audience === "enfants") {
      for (const q of kidsForbidden) {
        if (j.script.includes(q)) { issues.push("citation enfant: " + q); }
      }
    }
    if (issues.length) { problems++; results.push(c.padEnd(4) + " " + String(L).padStart(4) + "  [" + j.audience + "]  ISSUES: " + issues.join(" | ")); }
    else { results.push(c.padEnd(4) + " " + String(L).padStart(4) + "  [" + j.audience + "]  ok  " + j.title); }
  } catch (e) {
    problems++;
    results.push(c.padEnd(4) + " INVALID JSON: " + e.message);
  }
}
console.log(results.join("\n"));
console.log("\nTotal fichiers valides: " + (30 - problems) + "/30 — problèmes: " + problems);
