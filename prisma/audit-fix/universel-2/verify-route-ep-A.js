// Vérification finale — Route des Étapes, épisodes adultes A1-A12
const fs = require("fs");
const allowed = [
  "Nous souffrons plus souvent dans l'imagination que dans la réalité.",
  "Ne demande pas que les événements arrivent comme tu le souhaites, mais souhaite qu'ils arrivent comme ils arrivent — et tu seras paisible.",
  "Tu as pouvoir sur ton esprit — pas sur les événements extérieurs.",
  "La patience est amère, mais son fruit est doux.",
  "Être homme, c'est précisément être responsable.",
  "Le succès, comme le bonheur, ne peut être poursuivi ; il doit suivre.",
  "Ils n'oublieront jamais ce que tu leur as fait ressentir."
];
const letterRe = /[\p{L}\p{N}]/u;
let allOk = true;
for (let i = 1; i <= 12; i++) {
  const code = "A" + i;
  const f = "route-ep-" + code + ".json";
  let o;
  try {
    o = JSON.parse(fs.readFileSync(f, "utf8"));
  } catch (e) {
    console.log(code + "\tJSON INVALIDE: " + e.message);
    allOk = false;
    continue;
  }
  const s = o.script;
  const len = s.length;
  // tutoiement hors citations : mot "tu/tes/ta/ton/toi" non inclus dans un mot plus long
  const stripped = s.replace(/[«][^»]*[»]/g, "");
  const words = stripped.split(/[^A-Za-zÀ-ÿ']+/).filter(Boolean);
  const tu = words.find(w => /^(tu|tes|ta|ton|toi|ton)$/i.test(w.replace(/^'|'$/g, "")));
  // citations longues hors liste blanche
  const longQuotes = (s.match(/[«]([^»]{30,})[»]/g) || []).map(q => q.slice(1, -1));
  const badQuote = longQuotes.find(q => !allowed.some(a => q.includes(a) || a.includes(q.trim())));
  const citeCount = allowed.filter(a => s.includes(a)).length;
  const checks = {
    len3600_4400: len >= 3600 && len <= 4400,
    oneLine: !s.includes("\n"),
    keys: JSON.stringify(Object.keys(o)) === JSON.stringify(["code", "num", "title", "audience", "meta", "script"]),
    audience: o.audience === "adultes",
    codeNum: o.code === code && o.num === code,
    metaSeance: o.meta.includes("séance " + i),
    stageNote: s.startsWith("<p><span class=\"stage-note\">[") && s.includes("]</span></p>"),
    strong: s.includes("<strong>") && s.includes("</strong>"),
    phrase: s.includes("La phrase à emporter :"),
    teaser: /La semaine prochaine, nous parlerons d/.test(s),
    signature: s.includes("Ici, la Route des Étapes — une étape, une pratique, une semaine."),
    disclaimer: s.includes("<em>La Route des Étapes est un podcast de psychoéducation. Il ne remplace ni avis médical ni psychothérapie.</em>"),
    prepSeance: s.includes("Le podcast prépare ; la séance installe.") && s.includes("la séance " + i + ","),
    vouvoiement: !tu,
    quotesBlanches: !badQuote,
    max1Citation: citeCount <= 1,
    apostrophesDroites: !s.includes("\u2019")
  };
  const bad = Object.entries(checks).filter(([, v]) => !v).map(([k]) => k);
  if (bad.length) allOk = false;
  console.log(code + "\tlen=" + len + "\tcites=" + citeCount + "\t" + (bad.length ? "FAIL:" + bad.join(",") + (tu ? "\t[=" + tu + "]" : "") + (badQuote ? "\tQ=" + badQuote.slice(0, 50) : "") : "OK"));
}
console.log(allOk ? "== TOUT OK ==" : "== CORRIGER ==");
