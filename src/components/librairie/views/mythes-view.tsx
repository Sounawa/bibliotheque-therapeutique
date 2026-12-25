"use client";

import { useSyncExternalStore } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { ArrowRight, Globe, Hammer, MoonStar, Repeat, ShieldCheck } from "lucide-react";
import { fetchJson } from "@/lib/api";
import { QueryError } from "@/components/librairie/query-retry";
import { useNav, useVoie } from "@/lib/store";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

/** Abonnement vide — garde d'hydratation (même pattern que masterclasses-view). */
const emptySubscribe = () => () => {};

const VOIE_META = {
  musulman: {
    label: "Voie musulmane",
    desc: "Le mythe est démonté avec le Coran, les hadiths et les enseignements de la bibliothèque — comme mécanisme, jamais comme talisman.",
    cls: "border-[#c9a227]/60 text-[#d9b356] bg-[#c9a227]/10",
    grad: "from-[#0a0f1c] via-[#141c33] to-[#1a2440]",
    icon: MoonStar,
  },
  universel: {
    label: "Voie universelle",
    desc: "Le mythe est démonté avec les études et les mécanismes — sans prérequis religieux. La porte spirituelle de l'écosystème reste ouverte si tu veux l'ajouter.",
    cls: "border-[#d97e5e]/60 text-[#e8a184] bg-[#d97e5e]/10",
    grad: "from-[#1c0f0a] via-[#2a1a12] to-[#3a2418]",
    icon: Globe,
  },
} as const;

export function MythesView() {
  const navigate = useNav((s) => s.navigate);
  const voieStore = useVoie((s) => s.voie);
  const setVoie = useVoie((s) => s.setVoie);
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const voie = mounted ? voieStore : "musulman";
  const { data, isLoading, isError, refetch } = useQuery({ queryKey: ["mythes"], queryFn: fetchJson.mythes });

  const items = data?.items ?? [];
  const voieList = items.filter((m) => m.voie === voie);
  const vMeta = VOIE_META[voie];

  return (
    <div className="fade-up mx-auto max-w-6xl px-5 py-12">
      <p className="text-[#d9b356] tracking-[0.26em] uppercase text-xs">{data?.section.kicker ?? "Casser les mythes — démontage hebdomadaire"}</p>
      <h1 className="font-titre text-3xl sm:text-4xl font-semibold mt-2">Casser les mythes</h1>
      {data?.section.intro.split("\n").filter(Boolean).map((p, i) => (
        <p key={i} className="text-muted-foreground text-sm mt-3 max-w-3xl leading-relaxed">{p}</p>
      ))}

      {/* Sélecteur de voie */}
      <div className="mt-9 grid gap-4 md:grid-cols-2" role="tablist" aria-label="Choisir une voie">
        {(["musulman", "universel"] as const).map((v) => {
          const meta = VOIE_META[v];
          const Icon = meta.icon;
          const n = isLoading && !items.length ? null : items.filter((m) => m.voie === v).length;
          const active = voie === v;
          return (
            <button
              key={v}
              role="tab"
              aria-selected={active}
              onClick={() => setVoie(v)}
              className={cn(
                "group relative overflow-hidden rounded-2xl border text-left transition-all",
                active ? "border-[#c9a227] shadow-[0_0_0_1px_rgba(201,162,39,0.35)]" : "border-border hover:border-[#907521]/60"
              )}
            >
              <div className={cn("absolute inset-0 bg-gradient-to-br opacity-90", meta.grad)} aria-hidden />
              <div className="relative p-6">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#c9a227]/40 bg-[#0a0f1c]/60">
                    <Icon className="h-4.5 w-4.5 text-[#d9b356]" aria-hidden />
                  </span>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#cbb98a]">
                    {n === null ? "7 mythes · parité complète" : `${n} mythes · parité complète`}
                  </p>
                </div>
                <h2 className="font-titre text-xl sm:text-2xl font-semibold mt-2.5 text-[#f3ead3]">{meta.label}</h2>
                <p className="text-xs sm:text-[13px] text-[#cfc7b4] mt-2 leading-relaxed">{meta.desc}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Cartes des mythes */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {isLoading
          ? Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-56 rounded-xl" />)
          : voieList.map((m, i) => {
              const other = items.find((x) => x.slug === m.pairSlug);
              return (
                <motion.div key={m.slug} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i * 0.03, 0.3) }}>
                  <article
                    className="h-full flex flex-col rounded-xl border border-border bg-card/50 hover:border-[#c9a227]/50 transition-all cursor-pointer overflow-hidden"
                    onClick={() => navigate({ name: "mythe", slug: m.slug })}
                  >
                    <div className="p-5 flex-1 flex flex-col">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#907521]/60 text-[#cbb98a] px-2.5 py-0.5 text-[11px] font-medium">
                          <Hammer className="h-3 w-3" aria-hidden />
                          Mythe {m.num}
                        </span>
                        <span className={cn("inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-medium", vMeta.cls)}>
                          {vMeta.label}
                        </span>
                      </div>
                      <h2 className="font-titre text-lg font-semibold leading-snug mt-3">{m.titre}</h2>
                      <p className="text-xs text-muted-foreground/90 italic mt-2.5 leading-relaxed line-clamp-3 border-l-2 border-[#c9a227]/40 pl-3">
                        « {m.mythe} »
                      </p>
                      <p className="text-xs text-muted-foreground mt-2.5 leading-relaxed flex-1 line-clamp-3">{m.tagline}</p>
                      {other && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setVoie(other.voie);
                            navigate({ name: "mythe", slug: other.slug });
                          }}
                          className="mt-3 inline-flex items-center gap-1.5 text-[11px] text-[#8fd494] hover:text-[#a8e6b0] transition-colors text-left"
                          aria-label={`Ouvrir la jumelle : ${other.titre}`}
                        >
                          <Repeat className="h-3 w-3 shrink-0" aria-hidden />
                          Aussi en voie {other.voie === "musulman" ? "musulmane" : "universelle"}
                        </button>
                      )}
                      <span className="text-xs text-[#d9b356] inline-flex items-center gap-1 mt-3.5">
                        Lire le démontage <ArrowRight className="h-3 w-3" aria-hidden />
                      </span>
                    </div>
                  </article>
                </motion.div>
              );
            })}
      </div>

      {isError && <QueryError onRetry={() => refetch()} label="la section Casser les mythes" />}
      {!isLoading && !isError && voieList.length === 0 && (
        <p className="text-sm text-muted-foreground mt-10 text-center">Aucun mythe publié dans cette voie pour l&apos;instant.</p>
      )}

      <div className="mt-10 flex items-start gap-3 rounded-xl border border-border bg-card/40 p-4">
        <ShieldCheck className="h-4.5 w-4.5 text-[#d9b356] shrink-0 mt-0.5" aria-hidden />
        <p className="text-xs text-muted-foreground leading-relaxed">
          <strong className="text-[#d9b356]">Ce que cette section refuse</strong> — {data?.section.charte ?? "aucune promesse de résultat garanti, aucune leçon de morale : une pratique datable par épisode."}{" "}
          Les sujets qui touchent la santé (sommeil, épuisement, deuil) rappellent systématiquement : ces contenus accompagnent un suivi médical, ils ne le remplacent jamais.
        </p>
      </div>
    </div>
  );
}
