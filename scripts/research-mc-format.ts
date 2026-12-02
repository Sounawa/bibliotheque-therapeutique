/* Recherche web : comprendre le format MASTERCLASS (vendre en direct, kit, slides) */
import ZAI from "z-ai-web-dev-sdk";

const QUERIES: { k: string; q: string }[] = [
  { k: "DEF", q: "qu'est-ce qu'une masterclass définition format durée animation expert" },
  { k: "ANIM", q: "comment animer une masterclass en direct guide animateur déroulé" },
  { k: "DIFF", q: "différence masterclass workshop conférence séminaire atelier" },
  { k: "SELL", q: "vendre des masterclass en direct tarif individuel groupe session privée" },
  { k: "SLIDES", q: "design présentation formation projection salle meilleures pratiques slides" },
  { k: "KIT", q: "kit animateur formation livret participant support projection script" },
  { k: "BIZ", q: "business model masterclass live revenus coach formateur 2025" },
];

const zai = await ZAI.create();
const out: string[] = [];
for (const { k, q } of QUERIES) {
  try {
    const res = (await zai.functions.invoke("web_search", { query: q, num: 5 })) as { name: string; url: string; snippet: string }[];
    out.push(`\n=== [${k}] ${q}`);
    for (const r of res) out.push(`- ${r.name}\n  ${r.snippet?.slice(0, 320)}`);
  } catch (e) {
    out.push(`\n=== [${k}] ERREUR: ${String(e)}`);
  }
}
await Bun.write("/tmp/research-mc-format.txt", out.join("\n"));
console.log("OK -> /tmp/research-mc-format.txt");
