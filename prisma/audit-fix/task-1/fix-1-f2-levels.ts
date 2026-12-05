/**
 * TASK 1 — CORRECTION 1 : Formation F2, champ `levels` corrompu (audit C1).
 *
 * Défaut : le JSON `levels` de formation-2-musulman-professionnel liste en N1
 * « 01, 03, 03, 04…08 » — épisode 02 (« Les 5 minutes qui tiennent une semaine »)
 * absent, épisode 03 dupliqué. La table FormationEpisode est saine (24 épisodes,
 * N1/N2/N3 de 1 à 8) : c'est la structure JSON qui est polluée.
 *
 * Fix : reconstruction intégrale du JSON depuis la table — regroupement par
 * niveau (ordre N1→N3), tri par num, item = « {num sur 2 chiffres} {titre} »,
 * soit exactement le format des autres formations (vérifié sur F1 et F3).
 *
 * Idempotent : si le JSON reconstruit est identique à l'existant, rien n'est écrit.
 */
import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();

const CODE = "formation-2-musulman-professionnel";

type Level = { id: string; titre: string; episodes: string[] };

async function main() {
  const f = await db.formation.findUnique({ where: { code: CODE } });
  if (!f) throw new Error("F2 introuvable");
  const before = f.levels;

  const eps = await db.formationEpisode.findMany({
    where: { formationCode: CODE },
    orderBy: [{ level: "asc" }, { num: "asc" }],
  });
  if (eps.length !== 24) throw new Error(`F2 : 24 épisodes attendus, ${eps.length} trouvés`);

  const map = new Map<string, Level>();
  for (const e of eps) {
    if (!map.has(e.level)) map.set(e.level, { id: e.level, titre: e.levelTitle, episodes: [] });
    map.get(e.level)!.episodes.push(`${String(e.num).padStart(2, "0")} ${e.title}`);
  }
  const levels = [...map.values()];

  // Contrôles métier avant écriture
  const n1 = levels.find((l) => l.id === "N1");
  if (!n1 || n1.episodes.length !== 8) throw new Error("N1 : 8 épisodes attendus");
  if (!n1.episodes.some((s) => s.startsWith("02 02 — Les 5 minutes qui tiennent une semaine")))
    throw new Error("N1 : l'épisode 02 manque");
  const all = levels.flatMap((l) => l.episodes);
  if (new Set(all).size !== all.length) throw new Error("Doublon détecté dans le JSON reconstruit");
  if (levels.length !== 3) throw new Error("3 niveaux attendus (N1, N2, N3)");

  const after = JSON.stringify(levels);

  console.log("— AVANT (N1) :", JSON.parse(before)[0].episodes.join(" | "));
  console.log("— APRÈS (N1) :", levels[0].episodes.join(" | "));
  console.log("— Identique ?", before === after);

  if (before !== after) {
    await db.formation.update({ where: { code: CODE }, data: { levels: after } });
    console.log("✓ F2 levels réécrit depuis la table FormationEpisode (24 épisodes).");
  } else {
    console.log("• Déjà conforme — aucune écriture.");
  }
}
main().then(() => db.$disconnect());
