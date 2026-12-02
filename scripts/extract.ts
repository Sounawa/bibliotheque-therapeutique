/**
 * Extractor — Bibliothèque Thérapeutique Sounawa v3.0
 * Converts the static HTML archive into structured JSON for the Next.js app.
 * Run: bun run scripts/extract.ts
 */
import fs from "fs";
import path from "path";

const SRC = "/home/z/my-project/upload/extracted_bibliotheque";
const OUT = "/home/z/my-project/data-source";

function ensureOut() {
  fs.mkdirSync(OUT, { recursive: true });
  fs.mkdirSync(path.join(OUT, "articles"), { recursive: true });
}
ensureOut();

const read = (p: string) => fs.readFileSync(path.join(SRC, p), "utf8");
const save = (name: string, data: unknown) => {
  fs.writeFileSync(path.join(OUT, name), JSON.stringify(data, null, 1), "utf8");
  console.log(`  saved ${name}`);
};

function decodeEntities(s: string): string {
  return s
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&#x2019;/g, "’")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&");
}

/** Extract the wrap content: body of `<div class="wrap">`, minus header nav block and footer. */
function extractWrap(html: string): string {
  const start = html.indexOf('<div class="wrap">');
  const end = html.lastIndexOf("<footer");
  let body = start >= 0 ? html.slice(start + '<div class="wrap">'.length, end >= 0 ? end : html.length) : "";
  // remove top header (contains kicker/h1/nav) — h1 and lede are stored separately
  body = body.replace(/<header class="top">[\s\S]*?<\/header>/, "");
  // remove doc-tabs nav and pill navs
  body = body.replace(/<nav class="pill doc-tabs">[\s\S]*?<\/nav>/g, "");
  body = body.replace(/<nav class="pill">[\s\S]*?<\/nav>/g, "");
  // remove scripts
  body = body.replace(/<script[\s\S]*?<\/script>/g, "");
  return body.trim();
}

/** Extract h1 inner text, lede text, and title from a page. */
function extractHead(html: string): { title: string; lede: string } {
  const t = html.match(/<title>([^<]+)<\/title>/)?.[1] ?? "";
  const lede = html.match(/<p class="lede">(.*?)<\/p>/s)?.[1] ?? "";
  return { title: decodeEntities(t), lede: lede.trim() };
}

/* ================================================================
   1. PODCASTS — 4 shows, 121 episodes
   ================================================================ */

interface RawEpisode {
  code: string;
  num: string;
  title: string;
  audience: string;
  meta: string;
  script: string; // html or plain paragraphs joined
}

function cleanText(s: string) {
  return decodeEntities(s.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim());
}

/** madarij: plain <p> lines with ÉPISODE markers */
function extractMadarij(): { intro: string; episodes: RawEpisode[]; sections: string[] } {
  const html = read("madarij/podcast.html");
  const wrap = extractWrap(html);
  // intro (bible) = raw html between the Bible h2 and the first "Niveau 1" h2
  const bibleStart = wrap.search(/<h2[^>]*>Bible du podcast/);
  const niveau1 = wrap.search(/<h2[^>]*>Niveau 1/);
  let intro = "";
  if (bibleStart >= 0 && niveau1 > bibleStart) {
    intro = wrap.slice(bibleStart, niveau1)
      .replace(/<h2[^>]*>[\s\S]*?<\/h2>/g, "")
      .trim();
  }
  // episodes: walk <h2> and <p> in order
  const tokens = wrap.match(/<h2[^>]*>[\s\S]*?<\/h2>|<p>[\s\S]*?<\/p>/g) ?? [];
  const episodes: RawEpisode[] = [];
  const sections: string[] = [];
  let current: RawEpisode | null = null;
  let inIntro = false;

  for (const tk of tokens) {
    if (tk.startsWith("<h2")) {
      const txt = cleanText(tk.replace(/<h2[^>]*>|<\/h2>/g, ""));
      if (/^Niveau \d/i.test(txt)) {
        sections.push(txt);
        inIntro = false;
        continue;
      } else if (txt.startsWith("Bible du podcast")) {
        inIntro = true;
        continue;
      } else {
        continue; // meta h2s (density notes) — skipped
      }
    }
    // <p>
    const inner = tk.replace(/^<p>/, "").replace(/<\/p>$/, "");
    const text = decodeEntities(inner.replace(/<[^>]+>/g, "").trim());
    const m = text.match(/^ÉPISODE\s+([\d.]+)\s*[—–]\s*(.+)$/);
    if (m) {
      let title = m[2];
      let duration = "";
      const dur = title.match(/\(≈\s*([\d\-]+\s*min[^)]*)\)/);
      if (dur) duration = dur[1];
      current = { code: `E${m[1]}`, num: m[1], title: title.replace(/\(≈[^)]*\)/, "").trim(), audience: "", meta: duration, script: "" };
      episodes.push(current);
      continue;
    }
    if (/^═+\s*$/.test(text)) continue;
    if (inIntro) continue; // bible handled by raw slice above
    else if (current) {
      // format content paragraphs: keep [silences] highlighted
      const fmt = inner
        .replace(/\[(\d+ secondes? de silence|OUVERTURE[^\]]*|RAPPEL[^\]]*|ACCROCHE[^\]]*|INTENTION[^\]]*|FOND[^\]]*|PRATIQUE[^\]]*|CLÔTURE[^\]]*)\]/gi, "<span class=\"stage-note\">[$1]</span>");
      current.script += `<p>${fmt}</p>`;
    }
  }
  // assign audience by episode code prefix: 0/1.x → N1, 2.x → N2, 3.x → N3
  const sectNames: Record<string, string> = {
    "0": "Niveau 1 — L'Assise",
    "1": "Niveau 1 — L'Assise",
    "2": "Niveau 2 — La Contemplation",
    "3": "Niveau 3 — La Transmission",
  };
  for (const ep of episodes) {
    ep.audience = sectNames[ep.num.split(".")[0]] ?? "Niveau 1 — L'Assise";
  }
  return { intro, episodes, sections };
}

/** h3-based shows (qalb-salim, comptabilite, alchimie) */
function extractH3Show(file: string, showId: string): { intro: string; episodes: RawEpisode[]; sections: { title: string; audience: string }[] } {
  const html = read(file);
  const wrap = extractWrap(html);
  const tokens = wrap.match(/<h2[^>]*>[\s\S]*?<\/h2>|<h3[^>]*>[\s\S]*?<\/h3>[\s\S]*?(?=<h3|<h2|$)/g) ?? [];
  const episodes: RawEpisode[] = [];
  const sections: { title: string; audience: string }[] = [];
  let introParts: string[] = [];
  let currentSection = "";
  let currentAudience = "";
  let inIntro = true;

  for (const tk of tokens) {
    if (tk.startsWith("<h2")) {
      const rawTitle = tk.replace(/<h2[^>]*>/, "").replace(/<\/h2>/, "").trim();
      const txt = cleanText(rawTitle);
      currentSection = txt;
      // determine audience from section title
      if (/Adultes?\b|Parents?\b/i.test(txt) && !/Ados|Enfants/i.test(txt)) currentAudience = "adultes";
      else if (/Ados/i.test(txt)) currentAudience = "ados";
      else if (/Enfants/i.test(txt)) currentAudience = "enfants";
      else currentAudience = "";
      sections.push({ title: txt, audience: currentAudience });
      inIntro = false;
      continue;
    }
    // h3 block with content
    const h3m = tk.match(/<h3[^>]*>([\s\S]*?)<\/h3>([\s\S]*)$/);
    if (!h3m) continue;
    const h3raw = h3m[1];
    const content = h3m[2].trim();
    const h3text = cleanText(h3raw);
    const em = h3text.match(/^ÉPISODE\s+([A-Z]{1,2}-?[A-Z]?\d*|\d+)\s*[—–:]\s*(.+)$/);
    if (!em) {
      if (inIntro) introParts.push(`<h3>${h3raw}</h3>${content}`);
      continue;
    }
    inIntro = false;
    let rest = em[2];
    let meta = "";
    const paren = rest.match(/\(([^)]+)\)\s*$/);
    if (paren) {
      meta = paren[1];
      rest = rest.replace(/\([^)]+\)\s*$/, "").trim();
    }
    // For qalb shows, meta like "séance 2 · At-Talaq 65:3 · Hasbunallahu wa ni'mal wakil 100×"
    let aud = currentAudience;
    if (showId === "qalb-salim") aud = em[1].startsWith("A") ? "adultes" : em[1].startsWith("B") ? "ados" : "enfants";
    if (showId === "alchimie") aud = em[1].startsWith("A") && em[1].includes("-") ? "adultes" : em[1].startsWith("C") ? "ados" : em[1].startsWith("D") ? "enfants" : currentAudience;
    if (showId === "comptabilite") aud = em[1].startsWith("E") ? "enfants" : currentAudience;
    episodes.push({
      code: em[1],
      num: em[1],
      title: rest,
      audience: aud,
      meta,
      script: content,
    });
  }
  return { intro: introParts.join("\n"), episodes, sections };
}

console.log("== PODCASTS ==");
const madarij = extractMadarij();
console.log(`madarij: ${madarij.episodes.length} episodes`);

const qalb = extractH3Show("qalb-salim/podcast.html", "qalb-salim");
console.log(`qalb-salim: ${qalb.episodes.length} episodes`);

const comptab = extractH3Show("comptabilite/podcast.html", "comptabilite");
console.log(`comptabilite: ${comptab.episodes.length} episodes`);

const alchimie = extractH3Show("alchimie/podcast.html", "alchimie");
console.log(`alchimie: ${alchimie.episodes.length} episodes`);

const totalEps = madarij.episodes.length + qalb.episodes.length + comptab.episodes.length + alchimie.episodes.length;
console.log(`TOTAL episodes: ${totalEps}`);

save("podcasts.json", {
  shows: [
    {
      slug: "madarij-podcast",
      product: "madarij",
      title: "Madārij al-Qalb — podcast famille",
      arabic: "الدرجات",
      tagline: "Scripts prêts à enregistrer · voix externe requise",
      motto: "Un degré ne se monte pas en l'écoutant. Il s'habite.",
      episodeCount: madarij.episodes.length,
      format: "9 à 13 minutes · un épisode par semaine · une pratique par épisode",
      sections: madarij.sections,
      introHtml: madarij.intro,
    },
    {
      slug: "qalb-salim-podcast",
      product: "qalb-salim",
      title: "Qalb Salim — podcast de l'assainissement",
      arabic: "القلب السليم",
      tagline: "Le podcast qui accompagne les 12 séances",
      motto: "On n'assainit pas un cœur en l'écoutant. On l'assainit en pratiquant.",
      episodeCount: qalb.episodes.length,
      format: "3 voix : adultes & parents (12), ados 12-17 (10), enfants 7-11 (8)",
      sections: qalb.sections.map((s) => s.title),
      introHtml: qalb.intro,
    },
    {
      slug: "comptabilite-podcast",
      product: "comptabilite",
      title: "La Comptabilité du Cœur — podcast famille",
      arabic: "محاسبة القلب",
      tagline: "La méthode des Trois Registres, en audio",
      motto: "Le carnet météo, pas le cahier de péchés.",
      episodeCount: comptab.episodes.length,
      format: "3 voix : parents & adultes (12), ados (10), enfants (8)",
      sections: comptab.sections.map((s) => s.title),
      introHtml: comptab.intro,
    },
    {
      slug: "alchimie-podcast",
      product: "alchimie",
      title: "L'Alchimie du Miroir — podcast",
      arabic: "خيمياء المرآة",
      tagline: "Les protocoles et la voie longue, en audio",
      motto: "Le miroir ne juge pas. Il montre.",
      episodeCount: alchimie.episodes.length,
      format: "3 voix : adultes (21), ados (10), enfants (8)",
      sections: alchimie.sections.map((s) => s.title),
      introHtml: alchimie.intro,
    },
  ],
  episodes: {
    "madarij-podcast": madarij.episodes.map((e, i) => ({ ...e, order: i })),
    "qalb-salim-podcast": qalb.episodes.map((e, i) => ({ ...e, order: i })),
    "comptabilite-podcast": comptab.episodes.map((e, i) => ({ ...e, order: i })),
    "alchimie-podcast": alchimie.episodes.map((e, i) => ({ ...e, order: i })),
  },
});

/* ================================================================
   2. CARTOGRAPHIE — TREE + DATA via JS eval
   ================================================================ */
console.log("== CARTOGRAPHIE ==");
{
  const html = read("cartographie.html");
  const scripts = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const dataScript = scripts.find((s) => s.includes("const DATA"));
  const treeScript = scripts.find((s) => s.includes("TREE.start"));
  let tree: any = {};
  let data: any[] = [];
  let cats: string[] = [];
  const domStub = `
    const elStub = () => ({ innerHTML:'', textContent:'', value:'', style:{}, classList:{ add(){}, remove(){}, toggle(){}, contains(){ return false; } }, setAttribute(){}, getAttribute(){ return ''; }, addEventListener(){}, appendChild(){}, querySelector(){ return elStub(); }, querySelectorAll(){ return { forEach(){}, length:0 } } });
    const document = { addEventListener(){}, querySelectorAll(){ return { forEach(){}, length:0 } }, querySelector(){ return elStub(); }, getElementById(){ return elStub(); }, createElement(){ return elStub(); }, body:{ appendChild(){} }, location:{ hash:'' }, history:{ replaceState(){} } };
    const window = { addEventListener(){}, location:{ hash:'' }, history:{ replaceState(){} } };
    const location = { hash:'' };
    const history = { replaceState(){} };
  `;
  try {
    const fn = new Function(domStub + (treeScript ?? "") + "\nreturn TREE;");
    tree = fn();
  } catch (e) {
    console.error("TREE eval failed", e);
  }
  try {
    const fn2 = new Function(domStub + (dataScript ?? "") + "\nreturn {CATS, DATA};");
    const r = fn2();
    cats = r.CATS;
    data = r.DATA;
  } catch (e) {
    console.error("DATA eval failed", e);
  }
  console.log(`cartes: ${data.length} · arbres: ${Object.keys(tree).length} · familles: ${cats.length}`);
  save("cartographie.json", { cats, tree, cartes: data });
  // static sections as article
  const wrap = extractWrap(html);
  const secs = wrap.split(/<!-- =+ [A-ZÀ-Ü]/);
  // simpler: grab each <section id=...> ... </section>
  const secMatches = [...wrap.matchAll(/<section id="([a-z-]+)"[^>]*>([\s\S]*?)<\/section>/g)];
  const out: Record<string, string> = {};
  for (const s of secMatches) {
    if (s[1] === "catalogue") continue; // JS-rendered — replaced by our UI
    out[s[1]] = s[2].trim();
  }
  save("articles/cartographie-sections.json", out);
  console.log("  cartographie sections:", Object.keys(out).join(", "));
}

/* ================================================================
   3. MALADIES (27) from qalb-salim/maladies.html tables
   ================================================================ */
console.log("== MALADIES ==");
{
  const html = read("qalb-salim/maladies.html");
  const wrap = extractWrap(html);
  const tables = [...wrap.matchAll(/<table[^>]*>([\s\S]*?)<\/table>/g)].map((m) => m[1]);
  const h2s = [...wrap.matchAll(/<h2[^>]*id="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/g)];
  const categories: Record<string, string> = {};
  for (const h of h2s) categories[h[1]] = cleanText(h[2].replace(/<span[^>]*>[\s\S]*?<\/span>/g, ""));
  const maladies: any[] = [];
  const catNames = ["compréhension — shubuhat", "désirs — shahawat"];
  tables.forEach((tb, ti) => {
    const rows = [...tb.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)].map((r) => r[1]);
    rows.forEach((row) => {
      const cells = [...row.matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/g)].map((c) => c[1].trim());
      if (cells.length < 4 || /<th/.test(row)) return;
      const ar = decodeEntities(cells[0].replace(/<[^>]+>/g, "").trim());
      const name = decodeEntities(cells[1].replace(/<[^>]+>/g, "").trim());
      const desc = decodeEntities(cells[2].replace(/<[^>]+>/g, "").trim());
      const remede = decodeEntities(cells[3].replace(/<[^>]+>/g, "").trim());
      if (!name) return;
      maladies.push({ num: maladies.length + 1, categorie: catNames[ti] ?? "", arabe: ar, nom: name, description: desc, remede });
    });
  });
  console.log(`maladies: ${maladies.length}`);
  save("maladies.json", maladies);
}

/* ================================================================
   4. SÉANCES (12) from qalb-salim/seances.html
   ================================================================ */
console.log("== SÉANCES ==");
{
  const html = read("qalb-salim/seances.html");
  const wrap = extractWrap(html);
  const blocks = wrap.split(/(?=<h3)/).slice(1);
  const seances = blocks.map((b, i) => {
    const m = b.match(/<h3[^>]*>([\s\S]*?)<\/h3>([\s\S]*)$/);
    if (!m) return null;
    const h3 = m[1];
    const numMatch = h3.match(/<span class="num">([^<]+)<\/span>/);
    const arMatch = h3.match(/<span class="ar-t">([^<]+)<\/span>/);
    let title = h3.replace(/<span class="num">[\s\S]*?<\/span>/, "").replace(/<span class="ar-t">[\s\S]*?<\/span>/, "").replace(/<[^>]+>/g, "").trim();
    const content = m[2].replace(/<nav[\s\S]*?<\/nav>/g, "").trim();
    return {
      num: i + 1,
      meta: numMatch ? cleanText(numMatch[1]) : "",
      titre: decodeEntities(title),
      arabe: arMatch ? arMatch[1] : "",
      html: content,
    };
  }).filter(Boolean);
  console.log(`séances: ${seances.length}`);
  save("seances.json", seances);
}

/* ================================================================
   5. ARTICLES — rich HTML bodies
   ================================================================ */
console.log("== ARTICLES ==");
const articles: { slug: string; section: string; title: string; lede: string; html: string }[] = [];
function addArticle(slug: string, section: string, file: string, titleOverride?: string) {
  const html = read(file);
  const head = extractHead(html);
  const body = extractWrap(html);
  articles.push({
    slug,
    section,
    title: titleOverride ?? decodeEntities(head.title.split("—")[0].trim()),
    lede: head.lede,
    html: body,
  });
  console.log(`  article: ${slug} (${body.length} chars)`);
}

addArticle("parcours", "parcours", "parcours.html");
addArticle("madarij-manuel", "madarij", "madarij/index.html");
addArticle("comptabilite-manuel", "comptabilite", "comptabilite/index.html");
addArticle("qalb-salim-guide", "qalb-salim", "qalb-salim/index.html");
addArticle("qalb-salim-ethique", "qalb-salim", "qalb-salim/ethique.html");
addArticle("alchimie-intro", "alchimie", "alchimie/index.html");
addArticle("alchimie-therapie", "alchimie", "alchimie/therapie.html");
addArticle("alchimie-seances-protocoles", "alchimie", "alchimie/seances-protocoles.html");
addArticle("alchimie-niveau-1", "alchimie", "alchimie/niveau-1.html");
addArticle("alchimie-niveau-2", "alchimie", "alchimie/niveau-2.html");
addArticle("alchimie-niveau-3", "alchimie", "alchimie/niveau-3.html");
fs.writeFileSync(path.join(OUT, "articles.json"), JSON.stringify(articles, null, 1), "utf8");
console.log(`articles: ${articles.length}`);

/* ================================================================
   6. COPY SOURCE JSONs (versets, protocoles, livres, formations, episodes)
   ================================================================ */
console.log("== SOURCE DATA ==");
for (const f of ["versets.json", "protocoles.json", "livres.json", "formations.json", "episodes.json"]) {
  fs.copyFileSync(path.join(SRC, "alchimie/data", f), path.join(OUT, f));
  console.log(`  copied ${f}`);
}

/* ================================================================
   7. STATS summary
   ================================================================ */
const epCounts: Record<string, number> = {};
{
  const eps = JSON.parse(fs.readFileSync(path.join(OUT, "episodes.json"), "utf8"));
  for (const [k, v] of Object.entries(eps)) {
    let n = 0;
    const count = (o: any): number => (Array.isArray(o) ? o.length : typeof o === "object" && o ? Object.values(o).reduce((a: number, v: any) => a + count(v), 0) : 0);
    epCounts[k] = count(v);
  }
}
const summary = {
  podcastEpisodes: totalEps,
  formationEpisodes: Object.values(epCounts).reduce((a, b) => a + b, 0),
  epCounts,
};
console.log("SUMMARY:", JSON.stringify(summary));
console.log("Done. data-source ready.");
