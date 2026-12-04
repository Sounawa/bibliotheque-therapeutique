/**
 * TASK 6-a (articles) — Analyse fine du champ `search`.
 * Pour les 6 articles AVEC lede : le search inclut-il le texte du lede (normalisé) ?
 * Pour les 6 articles AVEC lede : le search inclut-il le html (normalisé) ? pattern : titre + html ?
 *
 * Run : bun prisma/audit-fix/task-6a/check-search.ts
 */
import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

function strip(html: string): string {
  return html
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

// normalisation : minuscule + suppression accents + suppression apostrophes (comme observé)
function norm(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[''`]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

async function main() {
  const articles = await db.article.findMany({ orderBy: { order: "asc" } });

  console.log("══ Pour chaque article AVEC lede : où se trouve le lede dans search ? ══\n");
  for (const a of articles.filter((x) => x.lede.trim().length > 0)) {
    const ledeStripped = strip(a.lede);
    const ledeN = norm(ledeStripped);
    const ledeNNoBadge = norm(strip(a.lede.replace(/<span class="statut">[^<]*<\/span>/, "")));
    const titleN = norm(a.title);
    const htmlN = norm(strip(a.html));
    const sN = norm(a.search);

    const idxLede = sN.indexOf(ledeN);
    const idxLedeNoBadge = sN.indexOf(ledeNNoBadge);
    const idxTitle = sN.indexOf(titleN);
    const idxHtml = sN.indexOf(htmlN.slice(0, 200));

    console.log(`--- ${a.slug} (order=${a.order})`);
    console.log(`  lede (strippé, normalisé) : ${JSON.stringify(ledeN.slice(0, 120))}`);
    console.log(`  search contient lede complet ?   ${idxLede >= 0} (idx=${idxLede})`);
    console.log(`  search contient lede sans badge ? ${idxLedeNoBadge >= 0} (idx=${idxLedeNoBadge})`);
    console.log(`  search contient titre ?          ${idxTitle >= 0} (idx=${idxTitle})`);
    console.log(`  search contient html[0..200] ?   ${idxHtml >= 0} (idx=${idxHtml})`);
    console.log(`  search[0..160] : ${JSON.stringify(a.search.slice(0, 160))}`);
    if (idxTitle >= 0) {
      console.log(`  contexte après titre dans search : ${JSON.stringify(a.search.slice(idxTitle + titleN.length, idxTitle + titleN.length + 120))}`);
      console.log(`  début du html strippé             : ${JSON.stringify(strip(a.html).slice(0, 120))}`);
    }
    console.log();
  }

  // Vérif : le texte du lede existe-t-il ailleurs dans le html des articles avec lede ?
  console.log("══ Le lede est-il aussi présent dans le champ html ? ══");
  for (const a of articles.filter((x) => x.lede.trim().length > 0)) {
    const ledeText = norm(strip(a.lede.replace(/<span class="statut">[^<]*<\/span>/, "")));
    console.log(`${a.slug} : lede dans html ? ${norm(strip(a.html)).includes(ledeText)}`);
  }

  // Et pour les 10 sans lede : le search démarre-t-il par titre + html ?
  console.log("\n══ Articles SANS lede : search = titre + html ? ══");
  for (const a of articles.filter((x) => x.lede.trim().length === 0)) {
    const titleN = norm(a.title);
    const sN = a.search.toLowerCase();
    const idxTitle = sN.indexOf(titleN);
    const htmlStart = strip(a.html).slice(0, 100).toLowerCase();
    const idxHtml = sN.indexOf(htmlStart.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""));
    console.log(`${a.slug} : titre idx=${idxTitle} | html[0..100] idx (déaccenté) : ${idxHtml >= 0} | search len=${a.search.length}`);
    console.log(`   search[0..120] : ${JSON.stringify(a.search.slice(0, 120))}`);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
