"use client";

import { Anchor, BookOpen, Calculator, Compass, Layers, Map, Milestone, PenLine, ScrollText, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";

/** Product identity used across views. */
export const PRODUCTS: Record<
  string,
  { label: string; short: string; arabic: string; color: string; badge: string; icon: LucideIcon; blurb: string }
> = {
  madarij: {
    label: "Madārij al-Qalb",
    short: "Madārij",
    arabic: "الدرجات",
    color: "#c9a227",
    badge: "border-[#c9a227]/60 text-[#d9b356] bg-[#c9a227]/10",
    icon: Layers,
    blurb: "La porte de l'écosystème — le manuel thérapeutique, la formation en trois niveaux.",
  },
  "qalb-salim": {
    label: "Qalb Salim",
    short: "Qalb Salim",
    arabic: "القلب السليم",
    color: "#66bb6a",
    badge: "border-[#66bb6a]/60 text-[#8fd494] bg-[#66bb6a]/10",
    icon: Sparkles,
    blurb: "L'assainissement en 12 séances — les fiches complètes, les 27 maladies du cœur.",
  },
  comptabilite: {
    label: "La Comptabilité du Cœur",
    short: "Comptabilité",
    arabic: "محاسبة القلب",
    color: "#6699bb",
    badge: "border-[#6699bb]/60 text-[#94c1dd] bg-[#6699bb]/10",
    icon: Calculator,
    blurb: "La maintenance — la méthode des Trois Registres, 16 semaines + passerelle.",
  },
  alchimie: {
    label: "L'Alchimie du Miroir",
    short: "Alchimie",
    arabic: "خيمياء المرآة",
    color: "#d97e5e",
    badge: "border-[#d97e5e]/60 text-[#e8a184] bg-[#d97e5e]/10",
    icon: BookOpen,
    blurb: "L'approfondissement — la voie longue pour âmes stables.",
  },
  "le-port-interieur": {
    label: "Le Port Intérieur",
    short: "Le Port",
    arabic: "",
    color: "#E8A184",
    badge: "border-[#D97E5E]/60 text-[#E8A184] bg-[#D97E5E]/10",
    icon: Anchor,
    blurb: "Le podcast universel — la régulation émotionnelle sans prérequis, en 22 épisodes.",
  },
  "route-des-etapes": {
    label: "La Route des Étapes",
    short: "La Route",
    arabic: "",
    color: "#E8A184",
    badge: "border-[#D97E5E]/60 text-[#E8A184] bg-[#D97E5E]/10",
    icon: Milestone,
    blurb: "Le podcast universel compagnon du cycle — douze étapes, une pratique par semaine.",
  },
  "journal-de-bord": {
    label: "Le Journal de Bord",
    short: "Journal",
    arabic: "",
    color: "#E8A184",
    badge: "border-[#D97E5E]/60 text-[#E8A184] bg-[#D97E5E]/10",
    icon: PenLine,
    blurb: "Le podcast universel journalier — trois moments, trois lignes, un cap.",
  },
  "cap-long": {
    label: "Le Cap Long",
    short: "Cap Long",
    arabic: "",
    color: "#E8A184",
    badge: "border-[#D97E5E]/60 text-[#E8A184] bg-[#D97E5E]/10",
    icon: Compass,
    blurb: "La voie longue universelle — les vingt-et-un protocoles, en audio.",
  },
  cartographie: {
    label: "La Cartographie du Cœur",
    short: "Cartographie",
    arabic: "خريطة القلب",
    color: "#b78ce0",
    badge: "border-[#b78ce0]/60 text-[#cfaeec] bg-[#b78ce0]/10",
    icon: Map,
    blurb: "L'aiguillage — 46 cartes d'états routées vers les quatre portes.",
  },
  parcours: {
    label: "Le Parcours Sounawa",
    short: "Parcours",
    arabic: "الطريق",
    color: "#c9a227",
    badge: "border-[#c9a227]/60 text-[#d9b356] bg-[#c9a227]/10",
    icon: ScrollText,
    blurb: "Un seul chemin dans l'ordre : s'orienter → entrer → assainir → maintenir → approfondir.",
  },
};

export const AUDIENCE_LABEL: Record<string, string> = {
  adultes: "Adultes & parents",
  ados: "Ados 12-17",
  enfants: "Enfants 7-11",
  "Niveau 1 — L'Assise": "Niveau 1 · L'Assise",
  "Niveau 2 — La Contemplation": "Niveau 2 · La Contemplation",
  "Niveau 3 — La Transmission": "Niveau 3 · La Transmission",
};

export function formatNumber(n: number): string {
  return n.toLocaleString("fr-FR");
}
