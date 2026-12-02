/* Seed des 52 masterclasses — import des 11 lots et upsert par slug. */
import { PrismaClient } from "@prisma/client";

import type { MCSeed } from "./seed-mc-types";
import { DATA as A } from "./seed-mc-a";
import { DATA as B } from "./seed-mc-b";
import { DATA as C } from "./seed-mc-c";
import { DATA as D } from "./seed-mc-d";
import { DATA as E } from "./seed-mc-e";
import { DATA as F } from "./seed-mc-f";
import { DATA as G } from "./seed-mc-g";
import { DATA as H } from "./seed-mc-h";
import { DATA as I } from "./seed-mc-i";
import { DATA as J } from "./seed-mc-j";
import { DATA as K } from "./seed-mc-k";

const db = new PrismaClient();

/** Normalisation pour l'index de recherche (cohérente avec le reste de la bibliothèque). */
function norm(s: string): string {
  return s
    .replace(/<[^>]+>/g, " ")
    .replace(/&apos;|&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

/** Version désaccentuée : permet de trouver "sakina" quand l'index contient "sakīna". */
function deaccent(s: string): string {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim();
}

const ALL: MCSeed[] = [...A, ...B, ...C, ...D, ...E, ...F, ...G, ...H, ...I, ...J, ...K];

/**
 * Paires de masterclass existantes (lots d → e) : slug → jumelle dans l'autre voie.
 * Les nouveaux lots (f → k) portent leur pairSlug dans leurs données.
 * Singles volontaires : mc-ramadan-preparer-son-coeur (voie musulmane),
 * mc-stress-au-travail-sakina (voie universelle).
 */
const PAIRES_EXISTANTES: Record<string, string> = {
  "mc-anxiete-presence-apaisante": "mc-anxiete-apaisee-respirer-nommer",
  "mc-anxiete-apaisee-respirer-nommer": "mc-anxiete-presence-apaisante",
  "mc-tristesse-aube-apres-nuit": "mc-tristesse-retrouver-la-lumiere",
  "mc-colere-miroir-relationnel": "mc-colere-apaiser-le-feu",
  "mc-culpabilite-tawba-trois-actes": "mc-culpabilite-auto-compassion",
  "mc-deuil-mer-de-l-ame": "mc-deuil-traverser-la-perte",
  "mc-estime-miroir-interieur": "mc-estime-de-soi-solide",
  "mc-burnout-rallumer-la-flamme": "mc-burnout-recuperer-l-energie",
  "mc-dhikr-du-coeur-methode": "mc-meditation-construire-sa-pratique",
  "mc-qiyam-batir-ses-nuits": "mc-rituel-matin-soir-ancrage",
  "mc-tawakkul-lacher-prise": "mc-lacher-prise-art-d-accepter",
  "mc-habitudes-baraka-40-jours": "mc-habitudes-40-jours",
  "mc-silence-et-presence-initiation": "mc-khushu-priere-vivante",
  "mc-sommeil-retrouver-la-nuit": "mc-dormir-en-paix-nuit-apaisee",
  "mc-etudiants-focus-et-sens": "mc-jeunes-focus-et-baraka",
  "mc-reussir-sans-se-perdre": "mc-reussite-equilibre-ambition",
  "mc-tawakkul-au-travail": "mc-confiance-assertivite-travail",
  "mc-burnout-travail-energie-baraka": "mc-energie-pro-prevenir-burnout",
  "mc-leadership-du-coeur": "mc-leadership-conscient",
  "mc-rizq-provision-et-confiance": "mc-abondance-mental-argent",
  "mc-decisions-et-silence": "mc-decider-clarte-mentale",
  "mc-elever-un-enfant-serein": "mc-parent-serenite-education",
  "mc-couple-et-baraka": "mc-couple-connexion-profonde",
};

/** Voie dérivée pour les lots historiques (a → e) qui ne portaient pas le champ. */
function voieOf(m: MCSeed): "musulman" | "universel" {
  if (m.voie) return m.voie;
  return ["coeur", "pro", "famille"].includes(m.pillar) ? "musulman" : "universel";
}

/**
 * Grille tarifaire premium — plancher 100 € : le tarif ne dépend que de la durée.
 * 2h → 120 € en session privée · 990 € en groupe (jusqu'à 12 participants)
 * 3h → 180 € en session privée · 1490 € en groupe
 */
function tarifs(m: MCSeed): { price: number; priceGroupe: number } {
  return m.duration === 3 ? { price: 180, priceGroupe: 1490 } : { price: 120, priceGroupe: 990 };
}

function pairOf(m: MCSeed): string | null {
  return m.pairSlug ?? PAIRES_EXISTANTES[m.slug] ?? null;
}

async function main() {
  console.log(`Seeding ${ALL.length} masterclasses…`);
  let i = 0;
  for (const m of ALL) {
    const { price, priceGroupe } = tarifs(m);
    const base = [
      m.title, m.tagline, m.method, m.promise, m.forWho, m.audience,
      m.outcomes.join(" "), m.bonus.join(" "),
      m.segments.map((s) => `${s.title} ${s.objective} ${s.content}`).join(" "),
    ].join(" ");
    const search = `${norm(base)} ${deaccent(norm(base))}`;
    await db.masterclass.upsert({
      where: { slug: m.slug },
      update: {
        title: m.title, tagline: m.tagline, pillar: m.pillar, voie: voieOf(m), pairSlug: pairOf(m),
        audience: m.audience, duration: m.duration, price, priceGroupe, method: m.method, promise: m.promise,
        outcomes: JSON.stringify(m.outcomes), forWho: m.forWho,
        segments: JSON.stringify(m.segments), bonus: JSON.stringify(m.bonus),
        upsellFormation: m.upsellFormation, upsellNote: m.upsellNote, search,
      },
      create: {
        slug: m.slug, title: m.title, tagline: m.tagline, pillar: m.pillar,
        voie: voieOf(m), pairSlug: pairOf(m),
        audience: m.audience, duration: m.duration, price, priceGroupe, method: m.method,
        promise: m.promise, outcomes: JSON.stringify(m.outcomes), forWho: m.forWho,
        segments: JSON.stringify(m.segments), bonus: JSON.stringify(m.bonus),
        upsellFormation: m.upsellFormation, upsellNote: m.upsellNote, search, order: i,
      },
    });
    i++;
  }
  const count = await db.masterclass.count();
  console.log(`OK — ${count} masterclasses en base.`);
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(() => db.$disconnect());
