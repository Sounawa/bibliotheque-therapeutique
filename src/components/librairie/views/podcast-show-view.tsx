"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { CheckCircle2, ChevronLeft, ListFilter, Search } from "lucide-react";
import { fetchJson, type EpisodeListItem } from "@/lib/api";
import { useNav, useProgress } from "@/lib/store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Prose } from "@/components/librairie/prose";
import { QueryError } from "@/components/librairie/query-retry";
import { AUDIENCE_LABEL, PRODUCTS } from "@/components/librairie/meta";
import { cn } from "@/lib/utils";

function EpisodeRow({ ep }: { ep: EpisodeListItem }) {
  const navigate = useNav((s) => s.navigate);
  const isDone = useProgress((s) => s.done[ep.id]);
  return (
    <button
      onClick={() => navigate({ name: "episode", id: ep.id })}
      className={cn(
        "w-full text-left rounded-lg border border-border/70 bg-card/40 hover:bg-card hover:border-[#c9a227]/50 transition-all px-4 py-3 flex items-start gap-3",
        isDone && "border-[#66bb6a]/30"
      )}
    >
      <span className="shrink-0 mt-0.5 inline-flex h-7 min-w-9 items-center justify-center rounded-md bg-[#0d1424] border border-[#907521]/40 px-1.5 text-[11px] font-semibold text-[#d9b356] tabular-nums">
        {ep.code}
      </span>
      <span className="flex-1 min-w-0">
        <span className="block text-sm font-medium leading-snug">{ep.title}</span>
        {ep.meta && <span className="block text-[11px] text-muted-foreground mt-0.5">{ep.meta}</span>}
      </span>
      {isDone && <CheckCircle2 className="h-4 w-4 text-[#66bb6a] shrink-0 mt-1" aria-label="Épisode terminé" />}
    </button>
  );
}

export function PodcastShowView({ slug }: { slug: string }) {
  const navigate = useNav((s) => s.navigate);
  const [audience, setAudience] = useState<string>("all");
  const [q, setQ] = useState("");
  const { data, isLoading, isError, isSuccess, refetch } = useQuery({ queryKey: ["show", slug], queryFn: () => fetchJson.show(slug) });

  const audiences = useMemo(() => {
    if (!data) return [];
    const set = new Set<string>();
    data.episodes.forEach((e) => set.add(e.audience));
    return [...set];
  }, [data]);

  const filtered: EpisodeListItem[] = useMemo(() => {
    if (!data) return [];
    return data.episodes.filter((e) => {
      if (audience !== "all" && e.audience !== audience) return false;
      if (q && !`${e.code} ${e.title} ${e.meta}`.toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
  }, [data, audience, q]);

  if (isLoading) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-12 space-y-6">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-52 rounded-2xl" />
        <Skeleton className="h-96 rounded-xl" />
      </div>
    );
  }
  // Requête en échec (retries épuisés) : bloc d'erreur avec relance — jamais de « introuvable » mensonger.
  if (isError) {
    return (
      <div className="mx-auto max-w-4xl px-5 pt-12">
        <QueryError onRetry={() => refetch()} label="le podcast" />
      </div>
    );
  }
  // « Introuvable » uniquement si la requête a réussi sans retourner de données.
  if (!data) {
    if (isSuccess) return <p className="p-12 text-center text-muted-foreground">Show introuvable.</p>;
    return (
      <div className="mx-auto max-w-4xl px-5 py-12 space-y-6">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-52 rounded-2xl" />
        <Skeleton className="h-96 rounded-xl" />
      </div>
    );
  }

  const prod = PRODUCTS[data.product];

  return (
    <div className="fade-up">
      {/* hero */}
      <div className="border-b border-border bg-gradient-to-b from-[#101828] to-transparent">
        <div className="mx-auto max-w-4xl px-5 py-10">
          <Button variant="ghost" size="sm" onClick={() => navigate({ name: "podcasts" })} className="mb-4 -ml-2 text-muted-foreground">
            <ChevronLeft className="h-4 w-4" aria-hidden /> Tous les podcasts
          </Button>
          <div className="flex flex-col sm:flex-row gap-6">
            <div className="relative w-28 h-28 sm:w-36 sm:h-36 shrink-0 rounded-2xl overflow-hidden border border-[#907521]/40">
              <Image src={data.cover} alt={`Pochette ${data.title}`} fill sizes="144px" className="object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <Badge variant="outline" className={prod.badge}>{prod.label}</Badge>
              <h1 className="font-titre text-2xl sm:text-3xl font-semibold mt-2.5 leading-tight">{data.title}</h1>
              {data.arabic && <p dir="rtl" className="font-arabic text-xl text-[#d9b356]/85 mt-1">{data.arabic}</p>}
              <p className="text-sm text-muted-foreground mt-2">{data.tagline}</p>
              <p className="text-xs text-[#907521] mt-2 italic">« {data.motto} »</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {audiences.map((a) => (
                  <Badge key={a} variant="outline" className="border-border text-muted-foreground">
                    {AUDIENCE_LABEL[a] ?? a}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* bible */}
      {data.introHtml && (
        <div className="mx-auto max-w-4xl px-5 pt-8">
          <details className="group rounded-xl border border-[#907521]/40 bg-card/50 overflow-hidden" open>
            <summary className="cursor-pointer px-5 py-3.5 text-sm font-semibold text-[#d9b356] flex items-center justify-between">
              Bible du podcast — identité sonore, structure, disclaimers, règles
              <ChevronLeft className="h-4 w-4 rotate-90 group-open:-rotate-90 transition-transform" aria-hidden />
            </summary>
            <div className="px-5 pb-5 border-t border-border/60">
              <Prose html={data.introHtml} className="pt-4" />
            </div>
          </details>
        </div>
      )}

      {/* episodes */}
      <div className="mx-auto max-w-4xl px-5 pt-8 pb-16">
        <h2 className="font-titre text-xl font-semibold">
          Épisodes <span className="text-muted-foreground text-sm font-normal">({data.episodes.length})</span>
        </h2>

        <div className="flex flex-col sm:flex-row gap-3 mt-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" aria-hidden />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Chercher un épisode…"
              className="pl-9 bg-card/60"
              aria-label="Rechercher un épisode"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setAudience("all")}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                audience === "all" ? "border-[#c9a227] text-[#d9b356] bg-[#c9a227]/10" : "border-border text-muted-foreground hover:text-foreground"
              )}
            >
              Tout
            </button>
            {audiences.map((a) => (
              <button
                key={a}
                onClick={() => setAudience(a)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                  audience === a ? "border-[#c9a227] text-[#d9b356] bg-[#c9a227]/10" : "border-border text-muted-foreground hover:text-foreground"
                )}
              >
                {AUDIENCE_LABEL[a] ?? a}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 space-y-2" role="list">
          {filtered.map((ep) => (
            <div key={ep.id} role="listitem">
              <EpisodeRow ep={ep} />
            </div>
          ))}
          {filtered.length === 0 && (
            <p className="text-sm text-muted-foreground py-8 text-center flex items-center justify-center gap-2">
              <ListFilter className="h-4 w-4" aria-hidden /> Aucun épisode ne correspond.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
