import ZAI from 'z-ai-web-dev-sdk';

async function main() {
  const zai = await ZAI.create();
  const queries: [string, string][] = [
    ["structure best practices premium masterclass live workshop 90 minutes 2 hours", "structure"],
    ["how to price a masterclass 150 200 euros high ticket workshop pricing psychology", "pricing"],
    ["masterclass vs webinar vs workshop difference deliverable participant workbook", "format"],
    ["corporate workshop pricing per group 1000 1500 euros facilitation day rate", "groupe"],
    ["presentation slide deck design best practices live workshop minimal premium", "slides"],
    ["what makes a 2 hour paid workshop worth it participant outcomes exercises", "experience"],
    ["vendre une masterclass premium en ligne 2025 individuel groupe entreprise", "marche-fr"],
    ["facilitator guide run of show timing transitions workshop runbook", "facilitation"],
  ];
  const out: string[] = [];
  for (const [q, tag] of queries) {
    try {
      const res = (await zai.functions.invoke('web_search', { query: q, num: 6 })) as { name: string; url: string; snippet: string }[];
      out.push(`\n===== [${tag}] ${q}`);
      for (const r of res) {
        out.push(`- ${r.name}\n  ${r.url}\n  ${r.snippet?.slice(0, 300)}`);
      }
    } catch (e) {
      out.push(`\n===== [${tag}] ${q} — ERREUR: ${String(e)}`);
    }
  }
  const text = out.join('\n');
  await Bun.write('/tmp/research-mc-premium.txt', text);
  console.log(text.slice(0, 8000));
}
main();
