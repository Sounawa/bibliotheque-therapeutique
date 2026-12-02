import ZAI from "z-ai-web-dev-sdk";

const QUERIES: { q: string; n: number }[] = [
  // Marché & tendances
  { q: "online course market trends 2025 Islamic spirituality courses demand growth", n: 8 },
  { q: "masterclass live webinar trends 2025 monetization best format duration", n: 8 },
  { q: "formation en ligne spirituelle islamique marché francophone 2025", n: 8 },
  // Pricing & monétisation
  { q: "how to price an online masterclass 2 hour 3 hour webinar pricing 2025", n: 8 },
  { q: "webinar funnel conversion rate paid masterclass statistics 2025", n: 6 },
  // Format & durée
  { q: "ideal webinar length engagement 60 90 120 minutes completion rate data", n: 8 },
  { q: "cohort based course vs evergreen course revenue 2025", n: 6 },
  // Audiences
  { q: "muslim professional personal development demand mindfulness spirituality workplace", n: 8 },
  { q: "non muslim interest islamic spirituality meditation openness survey", n: 8 },
  { q: "burnout workplace wellness spiritual program companies 2025 demand", n: 6 },
  // Scalabilité
  { q: "scalable digital product ladder tripwire core offer masterclass ladder strategy", n: 6 },
];

async function main() {
  const zai = await ZAI.create();
  for (const { q, n } of QUERIES) {
    try {
      const res = await zai.functions.invoke("web_search", { query: q, num: n });
      console.log("\n====================================================================");
      console.log("QUERY:", q);
      console.log("====================================================================");
      for (const r of res ?? []) {
        console.log(`- [${r.name ?? ""}] ${r.url ?? ""}`);
        console.log(`  ${r.snippet ?? ""}`.slice(0, 400));
      }
    } catch (e) {
      console.log("ERROR for query:", q, String(e));
    }
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
