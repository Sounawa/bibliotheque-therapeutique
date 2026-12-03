/**
 * Seed des 24 épisodes de la formation F1 · Méditer le Coran — Musulmans.
 * Contenu v2 (réécriture éditoriale) importé de data-source-v2/formations-f1f2.ts.
 * Idempotent : upsert par (formationCode, level, num).
 */
import { PrismaClient } from "@prisma/client";
import { EPISODES as F12 } from "../data-source-v2/formations-f1f2";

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
  level: string;
  num: number;
  title: string;
  html: string;
}

const EPISODES: Ep[] = [
  { level: "N1", num: 1, title: "01 — Pourquoi votre lecture vous laisse insatisfait", html: F12["formation-1-musulman/N1/1"] },
  { level: "N1", num: 2, title: "02 — Les fondations — les 5 règles d'or", html: F12["formation-1-musulman/N1/2"] },
  { level: "N1", num: 3, title: "03 — Fana — faire taire le bruit de l'ego", html: F12["formation-1-musulman/N1/3"] },
  { level: "N1", num: 4, title: "04 — Tajalli — quand le verset vous lit", html: F12["formation-1-musulman/N1/4"] },
  { level: "N1", num: 5, title: "05 — Munajat — le dialogue intime", html: F12["formation-1-musulman/N1/5"] },
  { level: "N1", num: 6, title: "06 — La Béance — le silence où Dieu se trouve", html: F12["formation-1-musulman/N1/6"] },
  { level: "N1", num: 7, title: "07 — Programme de 21 jours — immersion guidée", html: F12["formation-1-musulman/N1/7"] },
  { level: "N1", num: 8, title: "08 — Pièges, blocages et comment les dépasser", html: F12["formation-1-musulman/N1/8"] },
  { level: "N2", num: 1, title: "01 — Al-Fatiha — versets 1 à 3", html: F12["formation-1-musulman/N2/1"] },
  { level: "N2", num: 2, title: "02 — Al-Fatiha — versets 4 à 5", html: F12["formation-1-musulman/N2/2"] },
  { level: "N2", num: 3, title: "03 — Al-Fatiha — versets 6 à 7", html: F12["formation-1-musulman/N2/3"] },
  { level: "N2", num: 4, title: "04 — Trésors — versets de la peur et de l'anxiété", html: F12["formation-1-musulman/N2/4"] },
  { level: "N2", num: 5, title: "05 — Trésors — versets de la tristesse et du deuil", html: F12["formation-1-musulman/N2/5"] },
  { level: "N2", num: 6, title: "06 — Trésors — versets de la colère et de la culpabilité", html: F12["formation-1-musulman/N2/6"] },
  { level: "N2", num: 7, title: "07 — Noms divins — outils de transformation", html: F12["formation-1-musulman/N2/7"] },
  { level: "N2", num: 8, title: "08 — La pratique quotidienne avancée", html: F12["formation-1-musulman/N2/8"] },
  { level: "N3", num: 1, title: "01 — Le Point Noir — Fana intensif", html: F12["formation-1-musulman/N3/1"] },
  { level: "N3", num: 2, title: "02 — Le Dhikr du Cœur", html: F12["formation-1-musulman/N3/2"] },
  { level: "N3", num: 3, title: "03 — Noms divins — l'inversion avancée", html: F12["formation-1-musulman/N3/3"] },
  { level: "N3", num: 4, title: "04 — Les États Spirituels", html: F12["formation-1-musulman/N3/4"] },
  { level: "N3", num: 5, title: "05 — Qiyām al-Layl", html: F12["formation-1-musulman/N3/5"] },
  { level: "N3", num: 6, title: "06 — Muraqaba — la veille du cœur", html: F12["formation-1-musulman/N3/6"] },
  { level: "N3", num: 7, title: "07 — Les 4 phases intégrées", html: F12["formation-1-musulman/N3/7"] },
  { level: "N3", num: 8, title: "08 — Le programme de 40 jours", html: F12["formation-1-musulman/N3/8"] },
];

const LEVEL_TITLES: Record<string, string> = {
  N1: "Initiation",
  N2: "Approfondissement",
  N3: "Maîtrise",
};

async function main() {
  console.log("Seed F1 — 24 épisodes v2…");
  for (const e of EPISODES) {
    const existing = await db.formationEpisode.findFirst({
      where: { formationCode: "formation-1-musulman", level: e.level, num: e.num },
    });
    const data = {
      formationCode: "formation-1-musulman",
      level: e.level,
      levelTitle: LEVEL_TITLES[e.level] ?? e.level,
      num: e.num,
      title: e.title,
      html: e.html,
      search: norm(`${e.title} ${e.html}`),
    };
    if (existing) {
      await db.formationEpisode.update({ where: { id: existing.id }, data });
    } else {
      await db.formationEpisode.create({ data });
    }
  }
  console.log("F1 terminé.");
}

main()
  .then(() => console.log("F1 seed terminé."))
  .catch((e) => { console.error("ERREUR F1:", e); process.exit(1); })
  .finally(() => process.exit(0));
