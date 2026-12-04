/**
 * TASK 6-a — Rédaction des 10 ledes manquants de la table Article
 * + régénération du champ `search` selon le format canonique du seed.
 *
 * Problème (audit F2) : 10/16 articles sans lede (pages Alchimie visibles depuis
 * les formations + 5 pages de cartographie).
 *
 * Format lede (identique aux 6 articles existants) :
 *   1 à 2 phrases, 25 à 45 mots (badge « livré » compris), français,
 *   ton thérapeutique soutenant, terminé par <span class="statut">livré</span>.
 *
 * Format search (EXACTEMENT celui de scripts/seed.ts l.107, vérifié en base :
 * 9/10 cibles + madarij-manuel, comptabilite-manuel, qalb-salim-ethique le suivent) :
 *   search = norm(`${title} ${lede} ${html}`)
 *   norm : minuscule, diacritiques arabes normalisés, balises HTML → espace,
 *          ponctuation/non-lettres → espace, espaces réduits, tronqué à 4000.
 *
 * Run : bun prisma/audit-fix/fix-articles-ledes.ts
 */
import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

/* ── norm() : copie EXACTE de scripts/seed.ts (l.14-27) ─────────────── */
function norm(s: string): string {
  return (s ?? "")
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "") // arabic diacritics + tatweel
    .replace(/[أإآ]/g, "ا")
    .replace(/[ۀه]/g, "ه")
    .replace(/[ىي]/g, "ي")
    .replace(/<[^>]+>/g, " ")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 4000);
}

/* ── Les 10 ledes rédigés ───────────────────────────────────────────── */
const LEDES: Record<string, string> = {
  "alchimie-intro":
    "Le portail du parcours de méditation coranique : quatre phases de contemplation traversées en trois niveaux, de l’initiation à la transmission du soin, avec son manuel thérapeutique et ses protocoles. <span class=\"statut\">livré</span>",

  "alchimie-therapie":
    "Un manuel clinique fondé sur le tadabbur, croisant sagesse contemplative islamique et pratiques psychothérapeutiques : régulation émotionnelle, restructuration, résilience. La ligne rouge tient en une phrase — cette voie accompagne le soin professionnel, elle ne le remplace jamais. <span class=\"statut\">livré</span>",

  "alchimie-niveau-1":
    "Votre lecture se termine vite, mais laisse l’âme sur sa faim ? Les fondations de la méditation coranique : l’intention, les quatre phases guidées, et un programme d’immersion de 21 jours pour retrouver la présence. <span class=\"statut\">livré</span>",

  "alchimie-niveau-2":
    "Passer de la lecture au dialogue : la Fatiha et ses sept portes, les versets-pivots du quotidien, les sept niveaux de l’écoute — un guide progressif en huit semaines, jusqu’au taḥqīq. <span class=\"statut\">livré</span>",

  "alchimie-niveau-3":
    "Le palier avancé, à ne franchir qu’avec des fondations solides : niveaux 1 et 2 complétés, discipline établie, accompagnement d’un guide. Fana intensif, Noms divins, qiyām al-layl — un programme de 40 jours, sans précipitation. <span class=\"statut\">livré</span>",

  "cartographie-aiguillage":
    "Un arbre de décision pour choisir sa porte d’entrée : la sécurité d’abord, la nature du trouble ensuite, le tempo de l’âme en dernier. Trois questions, une orientation claire vers la formation adaptée. <span class=\"statut\">livré</span>",

  "cartographie-protocoles":
    "Tous les rituels et protocoles des quatre formations réunis en une bibliothèque paginée : chaque fiche rappelle sa source et se lit entière avant de se pratiquer. <span class=\"statut\">livré</span>",

  "cartographie-produits":
    "Qui fait quoi dans l’écosystème : Madārij ouvre, Qalb Salim assainit, la Comptabilité entretient, l’Alchimie approfondit. Chaque carte d’identité précise le rôle de la formation, sa porte d’entrée et sa sortie. <span class=\"statut\">livré</span>",

  "cartographie-combinaisons":
    "Une seule formation de construction à la fois, la clinique en première ligne des cas marqués : la matrice qui dit quelles pratiques se combinent, dans quel ordre et à quel dosage selon l’âge. <span class=\"statut\">livré</span>",

  "cartographie-ethique":
    "Les bornes partagées par les quatre formations : accompagner sans remplacer un soin, orienter vers le clinicien quand la détresse dépasse le spirituel, garder le registre secret, ne rien promettre. La foi n’est jamais l’ennemie du soin. <span class=\"statut\">livré</span>",
};

/* ── Contrôle qualité des ledes avant écriture ──────────────────────── */
function ledeWords(lede: string): string[] {
  return lede
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .split(" ");
}
function ledeSentences(lede: string): number {
  return (lede.replace(/<[^>]+>/g, "").match(/[.?!]/g) ?? []).length;
}

function validateLedes(): void {
  let ok = true;
  for (const [slug, lede] of Object.entries(LEDES)) {
    const w = ledeWords(lede).length;
    const s = ledeSentences(lede);
    const badge = lede.includes('<span class="statut">livré</span>');
    if (w < 25 || w > 45 || s < 1 || s > 2 || !badge) ok = false;
    console.log(
      `  ${slug.padEnd(28)} ${String(w).padStart(2)} mots · ${s} phrase(s) · badge ${badge ? "oui" : "NON"} ${w < 25 || w > 45 || s > 2 || !badge ? "← HORS FORMAT" : ""}`
    );
  }
  if (!ok) {
    console.error("\n✗ Un ou plusieurs ledes violent le format (25-45 mots, 1-2 phrases, badge). Arrêt.");
    process.exit(1);
  }
  console.log("  → format validé (25-45 mots, 1-2 phrases, badge statut).\n");
}

/* ── Update avec retry anti-verrou SQLite ───────────────────────────── */
async function updateWithRetry(
  slug: string,
  data: { lede: string; search: string },
  maxRetries = 10
): Promise<void> {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      await db.article.update({ where: { slug }, data });
      return;
    } catch (e: unknown) {
      const msg = String(e instanceof Error ? e.message : e);
      if (/locked|busy/i.test(msg) && attempt < maxRetries) {
        console.log(`  ⚠ base verrouillée (${slug}) — tentative ${attempt}/${maxRetries}, nouvel essai dans 2 s`);
        await new Promise((r) => setTimeout(r, 2000));
        continue;
      }
      throw e;
    }
  }
}

/* ── Main ───────────────────────────────────────────────────────────── */
async function main() {
  console.log("══ Contrôle qualité des ledes ══");
  validateLedes();

  const articles = await db.article.findMany({ orderBy: { order: "asc" } });
  console.log(`══ Écriture en base (${articles.length} articles, ${Object.keys(LEDES).length} ledes) ══`);

  let done = 0;
  for (const a of articles) {
    const lede = LEDES[a.slug];
    if (!lede) continue;
    if (a.lede.trim().length > 0 && a.lede !== lede) {
      console.log(`  ⚠ ${a.slug} avait déjà un lede (${a.lede.length} car.) — remplacé`);
    }
    const search = norm(`${a.title} ${lede} ${a.html}`);
    await updateWithRetry(a.slug, { lede, search });
    done++;
    console.log(`  ✓ ${a.slug.padEnd(28)} lede ${ledeWords(lede).length} mots · search ${a.search.length}→${search.length} car.`);
  }
  console.log(`\n${done} articles mis à jour.\n`);

  /* ── Vérification finale ── */
  console.log("══ Vérification finale ══");
  const after = await db.article.findMany({ orderBy: { order: "asc" } });
  const withLede = after.filter((a) => a.lede.trim().length > 0);
  console.log(`Articles avec lede non vide : ${withLede.length}/${after.length}`);
  for (const a of after) {
    const canonical = norm(`${a.title} ${a.lede} ${a.html}`);
    const okSearch = a.search === canonical;
    console.log(
      `  ${a.slug.padEnd(28)} lede ${String(ledeWords(a.lede).length).padStart(2)} mots · search=canonique(titre+lede+html) : ${okSearch ? "OUI" : "non"}`
    );
  }
  const missing = after.filter((a) => a.lede.trim().length === 0);
  if (withLede.length === after.length && after.length === 16) {
    console.log("\n✅ 16/16 articles avec lede.");
  } else {
    console.error(`\n✗ ÉCHEC — manquants : ${missing.map((m) => m.slug).join(", ") || "aucun"} (total ${after.length})`);
    process.exit(1);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
