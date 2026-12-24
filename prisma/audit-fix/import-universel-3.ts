/**
 * Chantier parité v3 :
 * 1. 8 épisodes E1-E8 → Le Cap Long (arc des dettes et réparations, miroir universel de l'arc D d'Alchimie)
 * 2. 22 scripts enrichis → Le Port Intérieur (nuance fine + limite honnête, parité avec Madārij)
 * 3. Métadonnées du show Cap Long (format, sections, introHtml)
 * Idempotent : create/update sur (showId, code), update sur (slug) pour le show.
 * bun prisma/audit-fix/import-universel-3.ts   (DATABASE_URL="file:../db/custom.db")
 */
import { PrismaClient } from "@prisma/client";
import fs from "fs";
import path from "path";

const db = new PrismaClient({ log: ["warn", "error"] });
const DIR = path.join("prisma", "audit-fix", "universel-3");

type Ep = { code: string; num: string; title: string; audience: string; meta: string; script: string; order?: number };

function searchOf(ep: Ep): string {
  return `${ep.title} ${ep.audience} ${ep.meta} ${ep.script}`.toLowerCase().replace(/<[^>]+>/g, " ");
}

async function importCapLong() {
  const show = await db.podcastShow.findUnique({ where: { slug: "cap-long-podcast" } });
  if (!show) throw new Error("show cap-long-podcast introuvable");
  const files = fs.readdirSync(DIR).filter((f) => /^cap-ep-E\d+\.json$/.test(f)).sort();
  let created = 0, updated = 0;
  for (const f of files) {
    const ep = JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8")) as Ep;
    const data = {
      showId: show.id, code: ep.code, num: ep.num, title: ep.title,
      audience: ep.audience, meta: ep.meta, script: ep.script,
      search: searchOf(ep), order: ep.order ?? 40,
    };
    const existing = await db.podcastEpisode.findFirst({ where: { showId: show.id, code: ep.code } });
    if (existing) { await db.podcastEpisode.update({ where: { id: existing.id }, data }); updated++; }
    else { await db.podcastEpisode.create({ data }); created++; }
  }
  console.log(`Cap Long : ${created} créés, ${updated} mis à jour`);
  return show;
}

async function importPort() {
  const show = await db.podcastShow.findUnique({ where: { slug: "le-port-interieur-podcast" } });
  if (!show) throw new Error("show le-port-interieur-podcast introuvable");
  const files = fs.readdirSync(DIR).filter((f) => /^port-ep-.*\.json$/.test(f)).sort();
  let n = 0;
  for (const f of files) {
    const ep = JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8")) as Ep;
    const existing = await db.podcastEpisode.findFirst({ where: { showId: show.id, code: ep.code } });
    if (!existing) throw new Error(`épisode Port introuvable : ${ep.code}`);
    await db.podcastEpisode.update({
      where: { id: existing.id },
      data: { script: ep.script, search: searchOf(ep) },
    });
    n++;
  }
  console.log(`Port Intérieur : ${n} scripts enrichis`);
}

async function updateCapShow(showId: string) {
  await db.podcastShow.update({
    where: { id: showId },
    data: {
      format: "47 épisodes · les 21 protocoles universels, l'arc des dettes et réparations (E1-E8), puis les versions ados et enfants · une pratique par épisode",
      sections: JSON.stringify([
        "Version Adultes — 21 épisodes intégraux (12-15 min de voix réelle) · protocoles A-A à A-U",
        "Version Adultes — l'arc des dettes et réparations · 8 épisodes intégraux (12-15 min) · protocoles AR à AY",
        "Version Ados 12-17 — 10 épisodes intégraux (8-10 min)",
        "Version Enfants 7-11 — 8 épisodes intégraux (5-7 min, avec un adulte)",
      ]),
    },
  });
  console.log("Cap Long : format et sections du show mis à jour");
}

async function appendCapIntro(showId: string) {
  const show = await db.podcastShow.findUnique({ where: { id: showId } });
  if (!show) throw new Error("show introuvable");
  if (show.introHtml.includes("arc des dettes")) { console.log("Cap Long : introHtml déjà à jour"); return; }
  const block = `<h3>L'arc des dettes et réparations (E1-E8)</h3>
<p>Un registre à trois colonnes : ce que tu dois, ce qu'on te doit, la promesse que tu te dois. Huit épisodes pour relever l'inventaire, réclamer à froid, réparer quand l'adresse est fermée, écrire les paroles jamais dites, pardonner sans réconciliation, rendre une promesse à soi — et poser le livre.</p>`;
  await db.podcastShow.update({ where: { id: showId }, data: { introHtml: show.introHtml + "\n" + block } });
  console.log("Cap Long : introHtml complété");
}

async function main() {
  const show = await importCapLong();
  await importPort();
  await updateCapShow(show.id);
  await appendCapIntro(show.id);
  const capCount = await db.podcastEpisode.count({ where: { showId: show.id } });
  console.log(`Cap Long : ${capCount} épisodes au total`);
}
main().catch((e) => { console.error(e); process.exit(1); }).finally(() => db.$disconnect());
