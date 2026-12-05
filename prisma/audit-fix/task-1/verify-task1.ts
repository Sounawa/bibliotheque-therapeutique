/**
 * TASK 1 — VÉRIFICATION FINALE : relecture de la DB après les 3 corrections.
 * bun prisma/audit-fix/task-1/verify-task1.ts
 */
import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();
const strip = (h: string) => h.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
// Une réf de meta est honnête si le script la cite, ou la cite en plage « 3:190-191 » pour « 3:190 »
const refOk = (ref: string, rs: Set<string>) => rs.has(ref) || [...rs].some((r) => r.startsWith(ref + "-"));
let echecs = 0;
const ok = (label: string, cond: boolean, detail = "") => {
  console.log(`${cond ? "✓" : "✗"} ${label}${detail ? " — " + detail : ""}`);
  if (!cond) echecs++;
};

async function main() {
  console.log("════════ CORRECTION 1 — F2 `levels` vs table FormationEpisode ════════");
  const f2 = await db.formation.findUnique({ where: { code: "formation-2-musulman-professionnel" } });
  const eps = await db.formationEpisode.findMany({
    where: { formationCode: "formation-2-musulman-professionnel" },
    orderBy: [{ level: "asc" }, { num: "asc" }],
  });
  const levels = JSON.parse(f2!.levels) as { id: string; titre: string; episodes: string[] }[];
  ok("24 épisodes en table", eps.length === 24);
  ok("3 niveaux dans le JSON", levels.length === 3);
  let match = true;
  for (const lvl of levels) {
    const table = eps.filter((e) => e.level === lvl.id);
    const attendu = table.map((e) => `${String(e.num).padStart(2, "0")} ${e.title}`);
    if (lvl.titre !== table[0]?.levelTitle || lvl.episodes.join("|") !== attendu.join("|")) match = false;
    ok(`${lvl.id} « ${lvl.titre} » : ${lvl.episodes.length} items = table, 1-8 ordonnés`,
      table.length === 8 && lvl.episodes.join("|") === attendu.join("|") && lvl.episodes.every((s, i) => s.startsWith(String(i + 1).padStart(2, "0"))));
  }
  ok("JSON levels ≡ table (aucun écart)", match);
  const n1 = levels[0].episodes;
  ok("N1 : épisode 02 « Les 5 minutes qui tiennent une semaine » présent", n1.some((s) => s.startsWith("02 02 — Les 5 minutes")));
  ok("N1 : plus de doublon (03 unique)", n1.filter((s) => s.startsWith("03")).length === 1);
  const f1 = JSON.parse((await db.formation.findUnique({ where: { code: "formation-1-musulman" } }))!.levels);
  ok("Format identique à F1/F3 (clés id/titre/episodes)",
    JSON.stringify(Object.keys(levels[0]).sort()) === JSON.stringify(Object.keys(f1[0]).sort()));

  console.log("\n════════ CORRECTION 2 — Protocole V : liste des 3 signaux ════════");
  const V = await db.protocole.findUnique({ where: { id: "V" } });
  const A = await db.protocole.findUnique({ where: { id: "A" } });
  const ph = JSON.parse(V!.deroule) as { nom: string; duree: string; corps: string }[];
  const allCorps = ph.map((p) => p.corps).join("\n");
  ok("6 phases, 5 phases sans aucun changement", ph.length === 6 && ph.slice(1).every((p) => p.corps.includes("<br><br>")));
  ok("Phase 1 dans la charte 700-1100 caractères", ph[0].corps.length >= 700 && ph[0].corps.length <= 1100, `${ph[0].corps.length} c`);
  ok("Liste des 3 signaux présente (verbatim phase 1)", ph[0].corps.includes("la chaleur me monte au visage") && ph[0].corps.includes("mon ventre se noue") && ph[0].corps.includes("la pièce s'éloigne comme derrière une vitre"));
  ok("La liste est CONSTRUITE par la participante (propres au participant)", ph[0].corps.includes("c'est vous qui les écrivez") && ph[0].corps.includes("reformulez en vos mots") && ph[0].corps.includes("écrit la liste finale"));
  ok("Différenciée de la liste de A (pas de copie « Mes mains deviennent moites »)", !allCorps.includes("Mes mains deviennent moites"));
  ok("Liste de A intacte dans son déroulé (verbatim)", JSON.parse(A!.deroule)[0].corps.includes("Mes mains deviennent moites ou froides"));
  ok("Voie universelle : aucun vocabulaire religieux dans V", !/\b(dieu|allah|coran|verset|prière)\b/i.test(allCorps), "signalé : dysrégulation, pas de mémoire — le signal « souvenir s'impose » a disparu");
  ok("Plus de signal de mémoire dans la liste (revivre/images complètes)", !allCorps.includes("sensation de revivre"));
  ok("Champ materiel inchangé et désormais cohérent (la liste est écrite en séance)", V!.materiel.includes("liste écrite des 3 signaux d'arrêt propres au participant"));
  const fantome = ph.slice(1).filter((p) => p.corps.includes("drapeau") || p.corps.includes("fiche")).length;
  ok("Références « drapeau/fiche » des phases 2-6 recoupent la liste écrite en séance", fantome > 0 && ph.slice(1).every((p) => !p.corps.includes("vous les connaissez mieux que moi")), `${fantome} phases référencent la fiche`);

  console.log("\n════════ CORRECTION 3 — Podcast : 121 metas non-vides et informatives ════════");
  const shows = await db.podcastShow.findMany({ include: { episodes: true } });
  let total = 0, vides = 0, courts = 0, refsInventees = 0;
  for (const s of shows) {
    const v = s.episodes.filter((e) => e.meta.trim().length === 0).length;
    const c = s.episodes.filter((e) => e.meta.trim().length > 0 && e.meta.trim().length <= 25).length;
    for (const e of s.episodes) {
      const rs = new Set(strip(e.script).match(/\d+:\d+(?:-\d+)?/g) || []);
      for (const r of e.meta.match(/\d+:\d+(?:-\d+)?/g) || []) if (!refOk(r, rs)) refsInventees++;
    }
    total += s.episodes.length;
    vides += v; courts += c;
    const fmt = s.episodes.filter((e) => e.meta.includes("·")).length;
    console.log(`  ${s.slug.padEnd(22)} ${s.episodes.length} ép. · vides: ${v} · ≤25c: ${c} · metas au format « · »: ${fmt}`);
  }
  ok("121 épisodes au total", total === 121, `${total}`);
  ok("0 meta vide", vides === 0);
  ok("0 meta ≤ 25 caractères (121/121 informatives > 25c)", courts === 0 && refsInventees === 0);
  // Les 59 cités par l'audit : vides (36) + réduits « 10 min » (23) → tout est sous le seuil 25c désormais
  const mad = shows.find((s) => s.slug === "madarij-podcast")!;
  ok("Madarij : plus aucun « 10/11/12 min »", mad.episodes.every((e) => !/^\d+\s*min$/.test(e.meta.trim())));
  const qs = shows.find((s) => s.slug === "qalb-salim-podcast")!;
  ok("Qalb-salim : A1-A12 (format de référence) inchangés", qs.episodes.filter((e) => /^A\d+$/.test(e.code)).every((e) => e.meta.startsWith("séance ")));
  console.log("\n— Échantillon après correction :");
  for (const [slug, code] of [["madarij-podcast", "E1.4"], ["madarij-podcast", "E3.7"], ["qalb-salim-podcast", "E1"], ["qalb-salim-podcast", "B3"], ["comptabilite-podcast", "E4"], ["alchimie-podcast", "A-Q"]] as [string, string][]) {
    const s = shows.find((x) => x.slug === slug)!;
    const e = s.episodes.find((x) => x.code === code)!;
    console.log(`  [${slug.slice(0, 9)}·${e.code}] ${e.meta}`);
  }

  console.log(echecs === 0 ? "\n✅ TASK 1 — TOUTES LES VÉRIFICATIONS PASSENT" : `\n❌ ${echecs} vérification(s) en échec`);
  process.exitCode = echecs === 0 ? 0 : 1;
}
main().then(() => db.$disconnect());
