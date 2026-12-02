/**
 * Nettoyage : transfère le contenu corrigé sur les lignes d'origine (ids cuid)
 * puis supprime les doublons créés par le seed de correction.
 * Les ids d'origine sont conservés pour préserver la navigation et la progression utilisateur.
 */
import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

const norm = (s: string) =>
  s
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x27;|&#39;|&quot;|&amp;/g, " ")
    .toLowerCase()
    .replace(/['’"]/g, " ")
    .replace(/[^a-zà-öø-ÿ0-9]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

interface Ep {
  num: number;
  title: string;
  html: string;
}

async function migrate(code: string, prefix: string, eps: Ep[]) {
  for (const ep of eps) {
    const dup = await db.formationEpisode.findUnique({ where: { id: `${prefix}-${String(ep.num).padStart(2, "0")}` } });
    if (!dup) continue;
    const orig = await db.formationEpisode.findFirst({
      where: { formationCode: code, level: dup.level, num: ep.num, id: { not: dup.id } },
    });
    if (!orig) continue;
    await db.formationEpisode.update({
      where: { id: orig.id },
      data: { title: ep.title, html: ep.html, search: norm(`${ep.title} ${ep.html}`), levelTitle: dup.levelTitle },
    });
    await db.formationEpisode.delete({ where: { id: dup.id } });
    console.log(`✓ ${code} ${dup.level}-${ep.num} : contenu transféré sur ${orig.id.slice(0, 20)}…, doublon supprimé`);
  }
}

async function main() {
  // F9
  const f9seed = await db.formationEpisode.findMany({
    where: { formationCode: "formation-9-enfants-musulmans-9-12", id: { startsWith: "formation-9-enfants" } },
    orderBy: { num: "asc" },
  });
  for (const dup of f9seed) {
    const orig = await db.formationEpisode.findFirst({
      where: { formationCode: "formation-9-enfants-musulmans-9-12", level: dup.level, num: dup.num, id: { not: dup.id } },
    });
    if (!orig) continue;
    await db.formationEpisode.update({
      where: { id: orig.id },
      data: { title: dup.title, html: dup.html, search: dup.search, levelTitle: dup.levelTitle },
    });
    await db.formationEpisode.delete({ where: { id: dup.id } });
    console.log(`✓ F9 N1-${dup.num} : transféré → ${orig.id.slice(0, 20)}…`);
  }

  // F8
  const f8seed = await db.formationEpisode.findMany({
    where: { formationCode: "formation-8-parents-tout-public-7-11", id: { startsWith: "formation-8-parents" } },
    orderBy: { num: "asc" },
  });
  for (const dup of f8seed) {
    const orig = await db.formationEpisode.findFirst({
      where: { formationCode: "formation-8-parents-tout-public-7-11", level: dup.level, num: dup.num, id: { not: dup.id } },
    });
    if (!orig) continue;
    await db.formationEpisode.update({
      where: { id: orig.id },
      data: { title: dup.title, html: dup.html, search: dup.search, levelTitle: dup.levelTitle },
    });
    await db.formationEpisode.delete({ where: { id: dup.id } });
    console.log(`✓ F8 N1-${dup.num} : transféré → ${orig.id.slice(0, 20)}…`);
  }

  // F3 N2-3
  const f3dup = await db.formationEpisode.findUnique({ where: { id: "formation-3-tout-public-n2-03" } });
  if (f3dup) {
    const orig = await db.formationEpisode.findFirst({
      where: { formationCode: "formation-3-tout-public", level: "N2", num: 3, id: { not: f3dup.id } },
    });
    if (orig) {
      await db.formationEpisode.update({
        where: { id: orig.id },
        data: { title: f3dup.title, html: f3dup.html, search: f3dup.search },
      });
      await db.formationEpisode.delete({ where: { id: f3dup.id } });
      console.log("✓ F3 N2-3 : contenu complet transféré, doublon supprimé");
    }
  } else {
    // id réellement utilisé par le seed : n2-03 vs n2-0 ? on cherche par préfixe
    const alt = await db.formationEpisode.findFirst({
      where: { formationCode: "formation-3-tout-public", id: { startsWith: "formation-3-tout-public-n2" } },
    });
    if (alt) {
      const orig = await db.formationEpisode.findFirst({
        where: { formationCode: "formation-3-tout-public", level: "N2", num: 3, id: { not: alt.id } },
      });
      if (orig) {
        await db.formationEpisode.update({
          where: { id: orig.id },
          data: { title: alt.title, html: alt.html, search: alt.search },
        });
        await db.formationEpisode.delete({ where: { id: alt.id } });
        console.log("✓ F3 N2-3 : contenu complet transféré (via alt id), doublon supprimé");
      }
    }
  }

  // vérification finale
  for (const c of [
    "formation-9-enfants-musulmans-9-12",
    "formation-8-parents-tout-public-7-11",
    "formation-3-tout-public",
  ]) {
    const n = await db.formationEpisode.count({ where: { formationCode: c } });
    console.log(`${c} → ${n} épisodes`);
  }
  const f3 = await db.formationEpisode.findFirst({ where: { formationCode: "formation-3-tout-public", level: "N2", num: 3 } });
  console.log(`F3 N2-3 final : ${f3?.html.length}c | ${f3?.title}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
