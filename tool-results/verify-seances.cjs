const fs = require("fs");
const data = JSON.parse(fs.readFileSync("/home/z/my-project/data-source/seances.json", "utf8"));
console.log("JSON valide ✔ | séances:", data.length, "| type:", Array.isArray(data) ? "array" : "objet");
const counts = data.map((s) =>
  s.html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().split(" ").filter(Boolean).length
);
const min = Math.min(...counts);
const max = Math.max(...counts);
const avg = (counts.reduce((a, b) => a + b, 0) / counts.length).toFixed(1);
console.log("Mots html — min:", min, "| moyenne:", avg, "| max:", max);
data.forEach((s, i) => console.log("  Séance", s.num, "→", counts[i], "mots", counts[i] < 750 || counts[i] > 950 ? "⚠ HORS BORNE" : "✔"));
const okKeys = data.every(
  (s) => JSON.stringify(Object.keys(s).slice().sort()) === JSON.stringify(["arabe", "html", "meta", "num", "titre"])
);
console.log("Clés uniformes (num,meta,titre,arabe,html):", okKeys ? "✔" : "⚠");
const forbidden = ["thérapeute", "coach", "client", "guidé", "guidée", "guidance"];
let bad = false;
for (const s of data) {
  for (const w of forbidden) {
    if (s.html.toLowerCase().includes(w)) {
      console.log("⚠ INTERDIT:", w, "séance", s.num);
      bad = true;
    }
  }
  if (s.html.includes(String.fromCharCode(34))) {
    console.log("⚠ Guillemet droit dans html séance", s.num);
    bad = true;
  }
}
console.log(bad ? "Contrôles : PROBLÈME" : "Interdits + guillemets droits : aucun problème ✔");
const req = [
  "Où tu en es",
  "Ton équipement",
  "La séance, pas à pas",
  "Après la séance",
  "Pour aller plus loin",
  "<blockquote>",
  "0–3 min",
  "3–8 min",
  "8–13 min",
  "13–15 min",
  "15–20 min",
  "quel que soit ton niveau",
  "dette",
];
let structOk = true;
for (const s of data) {
  const missing = req.filter((r) => !s.html.includes(r));
  if (missing.length) {
    structOk = false;
    console.log("⚠ Séance", s.num, "manque:", missing.join(", "));
  }
}
console.log("Structure imposée :", structOk ? "✔" : "⚠");
console.log("Métadonnées:", data.map((s) => `${s.num}|${s.meta}|${s.titre}|${s.arabe}`).join("\n"));
