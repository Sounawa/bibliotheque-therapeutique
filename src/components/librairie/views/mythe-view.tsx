"use client";

import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, BookOpen, Compass, Eye, Footprints, Heart, Repeat, Sparkles } from "lucide-react";
import { fetchJson } from "@/lib/api";
import { QueryError } from "@/components/librairie/query-retry";
import { Prose } from "@/components/librairie/prose";
import { useNav, useVoie } from "@/lib/store";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export function MytheView({ slug }: { slug: string }) {
  const navigate = useNav((s) => s.navigate);
  const setVoie = useVoie((s) => s.setVoie);
  const { data, isLoading, isError, refetch } = useQuery({ queryKey: ["mythes"], queryFn: fetchJson.mythes });

  if (isLoading) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-12">
        <Skeleton className="h-8 w-2/3" />
        <Skeleton className="h-40 w-full mt-6 rounded-xl" />
        <Skeleton className="h-64 w-full mt-4 rounded-xl" />
      </div>
    );
  }
  if (isError) {
    return <div className="mx-auto max-w-3xl px-5 py-16"><QueryError onRetry={() => refetch()} label="cet épisode" /></div>;
  }

  const item = data?.items.find((x) => x.slug === slug);
  if (!item) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-16 text-center">
        <p className="text-muted-foreground text-sm">Cet épisode n&apos;existe pas (ou plus).</p>
        <button onClick={() => navigate({ name: "mythes" })} className="mt-4 text-[#d9b356] text-sm hover:underline">
          Retour à « Casser les mythes »
        </button>
      </div>
    );
  }

  const pair = data?.items.find((x) => x.slug === item.pairSlug);
  const voieCls = item.voie === "musulman"
    ? "border-[#c9a227]/60 text-[#d9b356] bg-[#c9a227]/10"
    : "border-[#d97e5e]/60 text-[#e8a184] bg-[#d97e5e]/10";
  const cadrans = [
    { icon: Sparkles, label: "Ce que le mythe promet", texte: item.ceQuilPromet },
    { icon: Heart, label: "Pourquoi il attire", texte: item.pourquoiIlAttire },
    { icon: Eye, label: "Où en est le débat", texte: item.tendance },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-3xl px-5 py-12"
    >
      <button
        onClick={() => navigate({ name: "mythes" })}
        className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-[#d9b356] transition-colors"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden /> Tous les mythes
      </button>

      <div className="flex items-center gap-2.5 mt-6">
        <span className="rounded-full border border-[#907521]/60 text-[#cbb98a] px-3 py-0.5 text-[11px] font-medium">
          Mythe {item.num} / 7
        </span>
        <span className={cn("rounded-full border px-3 py-0.5 text-[11px] font-medium", voieCls)}>
          {item.voie === "musulman" ? "Voie musulmane" : "Voie universelle"}
        </span>
      </div>

      <h1 className="font-titre text-2xl sm:text-3xl font-semibold mt-3 leading-snug">{item.titre}</h1>
      <p className="text-[15px] text-foreground/85 mt-4 leading-relaxed border-l-2 border-[#c9a227] pl-4 italic">
        « {item.mythe} »
      </p>

      {/* Trois cadrans */}
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {cadrans.map((c) => {
          const Icon = c.icon;
          return (
            <div key={c.label} className="rounded-xl border border-border bg-card/50 p-4">
              <div className="flex items-center gap-2">
                <Icon className="h-3.5 w-3.5 text-[#d9b356]" aria-hidden />
                <h2 className="text-[11px] uppercase tracking-[0.14em] text-[#cbb98a]">{c.label}</h2>
              </div>
              <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{c.texte}</p>
            </div>
          );
        })}
      </div>

      {/* Le script intégral */}
      <div className="mt-8">
        <h2 className="font-titre text-lg font-semibold mb-3">Le script — intégral</h2>
        <Prose html={item.script} className="rounded-xl border border-border bg-card/40 p-6" />
      </div>

      {/* La pratique datable */}
      <div className="mt-6 rounded-xl border border-[#c9a227]/40 bg-[#c9a227]/[0.06] p-5">
        <div className="flex items-center gap-2">
          <Footprints className="h-4 w-4 text-[#d9b356]" aria-hidden />
          <h2 className="font-titre text-sm font-semibold text-[#d9b356]">La pratique de l&apos;épisode — datée et possible</h2>
        </div>
        <p className="text-sm text-foreground/85 mt-2.5 leading-relaxed">{item.pratique}</p>
      </div>

      {/* Sources */}
      <div className="mt-5 rounded-xl border border-border bg-card/40 p-5">
        <div className="flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-[#d9b356]" aria-hidden />
          <h2 className="font-titre text-sm font-semibold">Sources citées dans l&apos;épisode</h2>
        </div>
        <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{item.source}</p>
        <p className="text-[11px] text-muted-foreground/80 mt-2.5 leading-relaxed">
          Fiche de la bibliothèque associée : « {item.fiche} ». Rappel de la charte : aucune promesse de résultat garanti —
          et quand le sujet touche la santé, le médecin reste le premier interlocuteur.
        </p>
      </div>

      {/* Aiguillage + jumelle */}
      <div className="mt-6 flex flex-col sm:flex-row gap-3">
        {item.mcSlug && item.mcTitre && (
          <button
            onClick={() => navigate({ name: "masterclass", slug: item.mcSlug as string })}
            className="flex-1 rounded-xl border border-border bg-card/50 hover:border-[#c9a227]/50 transition-all p-4 text-left"
          >
            <span className="flex items-center gap-2 text-[#d9b356] text-sm font-medium">
              <Compass className="h-4 w-4" aria-hidden /> Aller plus loin
            </span>
            <span className="text-xs text-muted-foreground mt-1.5 block leading-relaxed">
              La masterclass « {item.mcTitre} » traite ce sujet en profondeur : enseignée, pratiquée, installée.
            </span>
            <span className="text-xs text-[#d9b356] inline-flex items-center gap-1 mt-2">
              Ouvrir la masterclass <ArrowRight className="h-3 w-3" aria-hidden />
            </span>
          </button>
        )}
        {pair && (
          <button
            onClick={() => {
              setVoie(pair.voie);
              navigate({ name: "mythe", slug: pair.slug });
            }}
            className="flex-1 rounded-xl border border-border bg-card/50 hover:border-[#8fd494]/50 transition-all p-4 text-left"
          >
            <span className="flex items-center gap-2 text-[#8fd494] text-sm font-medium">
              <Repeat className="h-4 w-4" aria-hidden /> Le même démontage, l&apos;autre porte
            </span>
            <span className="text-xs text-muted-foreground mt-1.5 block leading-relaxed">
              Voie {pair.voie === "musulman" ? "musulmane" : "universelle"} : {pair.titre}
            </span>
            <span className="text-xs text-[#8fd494] inline-flex items-center gap-1 mt-2">
              Ouvrir la jumelle <ArrowRight className="h-3 w-3" aria-hidden />
            </span>
          </button>
        )}
      </div>
    </motion.div>
  );
}
