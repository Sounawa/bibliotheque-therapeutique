"use client";

import Image from "next/image";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Calculator, HeartPulse, Layers, Map, ScrollText, ShieldAlert, Sparkles } from "lucide-react";
import { fetchJson , IMG } from "@/lib/api";
import { useNav } from "@/lib/store";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { QueryError } from "@/components/librairie/query-retry";
import { PRODUCTS, formatNumber } from "@/components/librairie/meta";

const PARCOURS = [
  {
    n: "0",
    titre: "S'orienter",
    texte: "La Cartographie d'abord — l'aiguillage guidé, la sécurité est sa première porte.",
    cible: "cartographie" as const,
    icon: Map,
  },
  {
    n: "1",
    titre: "Entrer",
    texte: "Madārij al-Qalb — apaisement, séances légères, foyer, enfants 7-11 ans.",
    cible: "product" as const,
    product: "madarij",
    icon: Layers,
  },
  {
    n: "2",
    titre: "Assainir",
    texte: "Qalb Salim — 12 séances hebdomadaires, une seule construction à la fois.",
    cible: "product" as const,
    product: "qalb-salim",
    icon: Sparkles,
  },
  {
    n: "3",
    titre: "Maintenir",
    texte: "La Comptabilité du Cœur — les Trois Registres, en libre après Qalb Salim.",
    cible: "product" as const,
    product: "comptabilite",
    icon: Calculator,
  },
  {
    n: "4",
    titre: "Approfondir",
    texte: "L'Alchimie du Miroir — la voie longue, pour âmes stables qui font du monde intérieur une œuvre.",
    cible: "product" as const,
    product: "alchimie",
    icon: BookOpen,
  },
];

export function HomeView() {
  const navigate = useNav((s) => s.navigate);
  const { data, isLoading, isError, refetch } = useQuery({ queryKey: ["bootstrap"], queryFn: fetchJson.bootstrap });

  return (
    <div className="fade-up">
      {isError && !data && (
        <div className="mx-auto max-w-3xl px-5 pt-8">
          <QueryError onRetry={() => refetch()} label="les données de la bibliothèque" />
        </div>
      )}
      {/* ─── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0">
          <Image
            src={IMG("/images/hero.png")}
            alt="Bibliothèque nocturne baignée de lumière dorée — le cœur de la Bibliothèque Thérapeutique"
            fill
            priority
            className="object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f1c]/60 via-[#0a0f1c]/75 to-background" />
        </div>
        <div className="relative mx-auto max-w-6xl px-5 pt-20 pb-16 sm:pt-28 sm:pb-24 text-center">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#d9b356] tracking-[0.3em] uppercase text-xs mb-5"
          >
            Bibliothèque Thérapeutique Sounawa
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="font-titre text-4xl sm:text-6xl font-semibold leading-tight gold-gradient"
          >
            La Bibliothèque Thérapeutique
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            dir="rtl"
            className="font-arabic text-2xl sm:text-3xl text-[#d9b356]/90 mt-4"
          >
            مكتبة العلاج بالقرآن
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-muted-foreground max-w-2xl mx-auto mt-6 text-sm sm:text-base leading-relaxed"
          >
            Des programmes, leurs accompagnements, leurs exercices — réunis. Un seul chemin :
            s&apos;orienter, entrer, assainir, maintenir, approfondir.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap justify-center gap-3 mt-9"
          >
            <button
              onClick={() => navigate({ name: "cartographie" })}
              className="inline-flex items-center gap-2 rounded-full bg-[#c9a227] px-6 py-3 text-sm font-semibold text-[#0a0f1c] hover:bg-[#d9b356] transition-colors pulse-gold"
            >
              <Map className="h-4 w-4" />
              Commencer par l&apos;aiguillage
            </button>
            <button
              onClick={() => navigate({ name: "article", slug: "parcours" })}
              className="inline-flex items-center gap-2 rounded-full border border-[#907521] px-6 py-3 text-sm font-semibold text-[#d9b356] hover:bg-[#907521]/15 transition-colors"
            >
              <ScrollText className="h-4 w-4" />
              Suivre le parcours
            </button>
          </motion.div>
        </div>
      </section>

      {/* ─── Bandeau sécurité ─────────────────────────────────── */}
      <div className="mx-auto max-w-6xl px-5 -mt-1 pt-8">
        <Card className="border-[#907521]/60 bg-[#907521]/10">
          <CardContent className="p-5 flex gap-4">
            <ShieldAlert className="h-6 w-6 text-[#d9b356] shrink-0 mt-0.5" aria-hidden />
            <div className="text-sm leading-relaxed text-[#cfc7b4]">
              <b className="text-[#d9b356]">Cadre de sécurité.</b> Cette bibliothèque n&apos;est pas un diagnostic
              médical : les signaux cliniques (waswas &gt; 1 h/jour, substances, dépression modérée et plus,
              épuisement) renvoient au médecin d&apos;abord, aux produits en compagnie ensuite. Références
              religieuses : contrôle sourcière obligatoire avant publication hors cadre.
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ─── Stats ────────────────────────────────────────────── */}
      <div className="mx-auto max-w-6xl px-5 pt-8">
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {isLoading
            ? Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-20 rounded-xl" />)
            : data && (
                [
                  { label: "épisodes podcast", v: data.stats.podcastEpisodes },
                  { label: "épisodes formation", v: data.stats.formationEpisodes },
                  { label: "versets", v: data.stats.versets },
                  { label: "protocoles", v: data.stats.protocoles },
                  { label: "cartes d'état", v: data.stats.cartes },
                  { label: "séances", v: data.stats.seances },
                ].map((s, i) => (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="rounded-xl border border-border bg-card/60 p-4 text-center"
                  >
                    <p className="font-titre text-2xl sm:text-3xl font-semibold text-[#d9b356] tabular-nums">
                      {formatNumber(s.v)}
                    </p>
                    <p className="text-[11px] text-muted-foreground mt-1 leading-tight">{s.label}</p>
                  </motion.div>
                ))
              )}
        </div>
      </div>

      {/* ─── Bandeau masterclass ─────────────────────────────── */}
      <div className="mx-auto max-w-6xl px-5 pt-14">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-[#907521]/50 bg-gradient-to-br from-[#907521]/12 to-transparent p-6 sm:p-8"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="h-12 w-12 shrink-0 rounded-xl bg-[#c9a227]/15 border border-[#c9a227]/40 flex items-center justify-center">
              <Sparkles className="h-6 w-6 text-[#d9b356]" aria-hidden />
            </div>
            <div className="flex-1">
              <h3 className="font-titre text-xl font-semibold text-[#d9b356]">
                Les masterclass — {data ? data.stats.masterclasses : "…"} intensifs de 2-3h
              </h3>
              <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">
                Un protocole par session : enseigné, pratiqué en direct, installé par un plan de 21 ou 40 jours.
                Pour musulmans, professionnels, familles, jeunes — et pour toute personne curieuse, sans exigence
                de foi. Sessions premium dès 120&nbsp;€, kit animateur complet et livret participant inclus.
              </p>
            </div>
            <button
              onClick={() => navigate({ name: "masterclasses" })}
              className="inline-flex items-center gap-2 rounded-full bg-[#c9a227] px-5 py-2.5 text-sm font-semibold text-[#0a0f1c] hover:bg-[#d9b356] transition-colors shrink-0"
            >
              Explorer les masterclass <ArrowRight className="h-4 w-4" aria-hidden />
            </button>
          </div>
        </motion.div>
      </div>

      {/* ─── Le Parcours ──────────────────────────────────────── */}
      <div className="mx-auto max-w-6xl px-5 pt-14">
        <h2 className="font-titre text-2xl sm:text-3xl font-semibold text-[#d9b356]">
          Le Parcours — cinq portes, un seul chemin
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-5">
          {PARCOURS.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.button
                key={p.titre}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                onClick={() => {
                  if (p.cible === "cartographie") navigate({ name: "cartographie" });
                  else if (p.cible === "product" && p.product === "madarij")
                    navigate({ name: "podcast-show", slug: "madarij-podcast" });
                  else if (p.cible === "product" && p.product === "qalb-salim")
                    navigate({ name: "bibliotheque", tab: "seances" });
                  else if (p.cible === "product" && p.product === "comptabilite")
                    navigate({ name: "podcast-show", slug: "comptabilite-podcast" });
                  else if (p.cible === "product" && p.product === "alchimie")
                    navigate({ name: "formations" });
                }}
                className="group text-left rounded-xl border border-border bg-card/60 p-5 hover:border-[#c9a227]/60 hover:bg-card transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="font-titre text-3xl font-semibold text-[#c9a227]/50 group-hover:text-[#c9a227] transition-colors">
                    {p.n}
                  </span>
                  <Icon className="h-5 w-5 text-muted-foreground group-hover:text-[#d9b356] transition-colors" aria-hidden />
                </div>
                <h3 className="font-titre text-lg font-semibold mt-2 text-foreground">{p.titre}</h3>
                <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">{p.texte}</p>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* ─── Les 4 produits ───────────────────────────────────── */}
      <div className="mx-auto max-w-6xl px-5 pt-14">
        <h2 className="font-titre text-2xl sm:text-3xl font-semibold text-[#d9b356]">
          {data ? `Les ${data.shows.length} programmes` : "Les programmes"}
        </h2>
        <p className="text-muted-foreground text-sm mt-2">
          Chacune avec son statut : contenu intégral livré, ou sommaire réel attesté.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {data &&
            data.shows.map((s, i) => {
              const prod = PRODUCTS[s.product];
              if (!prod) return null;
              const Icon = prod.icon;
              return (
                <motion.div
                  key={s.slug}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Card
                    className="overflow-hidden border-border hover:border-[#c9a227]/50 transition-colors cursor-pointer h-full"
                    onClick={() => navigate({ name: "podcast-show", slug: s.slug })}
                  >
                    <CardContent className="p-0">
                      <div className="flex">
                        <div className="relative w-24 sm:w-32 shrink-0 aspect-square">
                          <Image
                            src={s.cover}
                            alt={`Illustration ${s.title}`}
                            fill
                            sizes="128px"
                            className="object-cover"
                          />
                        </div>
                        <div className="p-5 flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <Badge variant="outline" className={prod.badge}>
                              <Icon className="h-3 w-3 mr-1" aria-hidden />
                              {prod.short}
                            </Badge>
                            <Badge variant="outline" className="border-[#66bb6a]/60 text-[#8fd494] bg-[#66bb6a]/10">
                              livré
                            </Badge>
                          </div>
                          <h3 className="font-titre text-lg font-semibold mt-2 leading-snug">{s.title}</h3>
                          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{s.tagline}</p>
                          <p className="text-xs text-[#d9b356] mt-2 inline-flex items-center gap-1">
                            {s.episodeCount} épisodes <ArrowRight className="h-3 w-3" aria-hidden />
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
        </div>
      </div>

      {/* ─── Aiguillage CTA ───────────────────────────────────── */}
      <div className="mx-auto max-w-6xl px-5 pt-14 pb-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-[#b78ce0]/40 bg-[#b78ce0]/8 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-5"
        >
          <HeartPulse className="h-8 w-8 text-[#cfaeec] shrink-0" aria-hidden />
          <div className="flex-1">
            <h3 className="font-titre text-xl font-semibold text-[#cfaeec]">
              Aiguillage — quelle porte pour quel problème ?
            </h3>
            <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">
              La Cartographie du Cœur v3 : l&apos;arbre de routage interactif et {data ? data.stats.cartes : "92"} cartes
              d&apos;états (émotions, épreuves, addictions, relations, maladies de l&apos;âme — deux voies)
              versets et ancrages référencés, avec garde-fous cliniques.
            </p>
          </div>
          <button
            onClick={() => navigate({ name: "cartographie" })}
            className="inline-flex items-center gap-2 rounded-full border border-[#b78ce0]/60 px-5 py-2.5 text-sm font-semibold text-[#cfaeec] hover:bg-[#b78ce0]/15 transition-colors shrink-0"
          >
            Ouvrir la Cartographie <ArrowRight className="h-4 w-4" aria-hidden />
          </button>
        </motion.div>
      </div>
    </div>
  );
}
