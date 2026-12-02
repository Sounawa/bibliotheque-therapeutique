/**
 * Audit data des formations — complétude, longueurs, anomalies de contenu.
 * Read-only : ne modifie rien.
 */
import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

const issues: string[] = [];

async function main() {
  const formations = await db.formation.findMany({ orderBy: { order: "asc" } });

  console.log("════════ AUDIT FORMATIONS ════════\n");

  for (const f of formations) {
    const eps = await db.formationEpisode.findMany({
      where: { formationCode: f.code },
      orderBy: [{ level: "asc" }, { num: "asc" }],
    });

    const lens = eps.map((e) => e.html.length);
    const min = Math.min(...lens);
    const max = Math.max(...lens);
    const avg = Math.round(lens.reduce((a, b) => a + b, 0) / (lens.length || 1));

    // levels JSON : nombre d'épisodes annoncé
    let announced = 0;
    let levelsDirty = 0;
    try {
      const levels = JSON.parse(f.levels) as { id: string; titre: string; episodes: string[] }[];
      for (const lv of levels) {
        announced += lv.episodes.length;
        for (const t of lv.episodes) {
          // détection d'artefacts de doublons dans les titres du sommaire
          const words = t.split(/\s+/);
          const n = words.length;
          for (let k = 4; k <= Math.floor(n / 2); k++) {
            const a = words.slice(0, k).join(" ");
            const b = words.slice(k, 2 * k).join(" ");
            if (a === b) {
              levelsDirty++;
              issues.push(`${f.code}/${lv.id} : titre sommaire dupliqué → « ${t.slice(0, 60)} »`);
              break;
            }
          }
        }
      }
    } catch {
      issues.push(`${f.code} : levels JSON illisible`);
    }

    const flags: string[] = [];
    if (announced !== eps.length)
      flags.push(`sommaire annonce ${announced} vs base ${eps.length}`);
    if (min < 300) flags.push(`épisode trop court (${min}c)`);
    if (avg < 400) flags.push(`moyenne faible (${avg}c)`);

    // champs vides
    const emptySearch = eps.filter((e) => !e.search || e.search.length < 10);
    if (emptySearch.length) flags.push(`${emptySearch.length} search vides`);

    // titres mal formatés
    const badTitles = eps.filter((e) => !/^\d{2} — /.test(e.title));
    if (badTitles.length) flags.push(`${badTitles.length} titres sans « NN — »`);

    // html sans pratique/journal (adultes) — les enfants ont un format différent
    if (!f.code.includes("enfants")) {
      const noPractice = eps.filter((e) => !/<strong>(Pratique|Journal)/i.test(e.html));
      if (noPractice.length) flags.push(`${noPractice.length} sans bloc Pratique/Journal`);
    }

    console.log(
      `${f.name}\n   base: ${eps.length} ép | sommaire: ${announced} | html min/moy/max: ${min}/${avg}/${max} c | statut: ${f.status.slice(0, 42)}\n   ${flags.length ? "⚠ " + flags.join(" · ") : "✓ conforme"}`
    );
  }

  // doublons de titres intra-formation
  console.log("\n════════ DOUBLONS DE TITRES ════════");
  for (const f of formations) {
    const eps = await db.formationEpisode.findMany({ where: { formationCode: f.code } });
    const seen = new Map<string, number>();
    for (const e of eps) {
      const key = e.title.toLowerCase();
      seen.set(key, (seen.get(key) ?? 0) + 1);
    }
    const dups = [...seen.entries()].filter(([, n]) => n > 1);
    if (dups.length) {
      issues.push(`${f.code} : titres dupliqués → ${dups.map(([t, n]) => `${t} ×${n}`).join(", ")}`);
      console.log(`⚠ ${f.name} : ${dups.length} doublon(s)`);
    }
  }
  console.log("✓ check doublons terminé\n");

  console.log("════════ ANOMALIES DÉTECTÉES ════════");
  if (issues.length === 0) console.log("Aucune.");
  else issues.forEach((i) => console.log("⚠ " + i));

  const total = await db.formationEpisode.count();
  console.log(`\nTOTAL épisodes formation en base : ${total}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
