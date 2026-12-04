"use client";

import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronLeft, Heart, PlayCircle, Volume2 } from "lucide-react";
import { fetchJson } from "@/lib/api";
import { useNav, usePlayer, useProgress } from "@/lib/store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Prose } from "@/components/librairie/prose";
import { QueryError } from "@/components/librairie/query-retry";
import { AUDIENCE_LABEL, PRODUCTS } from "@/components/librairie/meta";
import { cn } from "@/lib/utils";

export function EpisodeView({ id }: { id: string }) {
  const navigate = useNav((s) => s.navigate);
  const player = usePlayer();
  const { done, favs, markDone, unmarkDone, toggleFav } = useProgress();
  const { data, isLoading, isError, isSuccess, refetch } = useQuery({ queryKey: ["episode", id], queryFn: () => fetchJson.episode(id) });

  if (isLoading) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-12 space-y-4">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-14 rounded-xl" />
        <Skeleton className="h-80 rounded-xl" />
      </div>
    );
  }
  // Requête en échec (retries épuisés) : bloc d'erreur avec relance — jamais de « introuvable » mensonger.
  if (isError) {
    return (
      <div className="mx-auto max-w-3xl px-5 pt-12">
        <QueryError onRetry={() => refetch()} label="l'épisode" />
      </div>
    );
  }
  // « Introuvable » uniquement si la requête a réussi sans retourner de données.
  if (!data) {
    if (isSuccess) return <p className="p-12 text-center text-muted-foreground">Épisode introuvable.</p>;
    return (
      <div className="mx-auto max-w-3xl px-5 py-12 space-y-4">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-14 rounded-xl" />
        <Skeleton className="h-80 rounded-xl" />
      </div>
    );
  }

  const prod = PRODUCTS[data.show.product];
  const isPlayingThis = player.episodeId === data.id;
  const isDone = !!done[data.id];
  const isFav = !!favs[data.id];

  return (
    <article className="fade-up mx-auto max-w-3xl px-5 py-10 pb-32">
      {/* breadcrumb */}
      <Button
        variant="ghost"
        size="sm"
        onClick={() => navigate({ name: "podcast-show", slug: data.show.slug })}
        className="mb-5 -ml-2 text-muted-foreground"
      >
        <ChevronLeft className="h-4 w-4" aria-hidden /> {data.show.title}
      </Button>

      {/* header */}
      <header className="rounded-2xl border border-[#907521]/40 bg-card/60 p-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" className={prod.badge}>{prod.short}</Badge>
          {data.audience && (
            <Badge variant="outline" className="border-border text-muted-foreground">
              {AUDIENCE_LABEL[data.audience] ?? data.audience}
            </Badge>
          )}
          <Badge variant="outline" className="border-[#c9a227]/50 text-[#d9b356]">ép. {data.code}</Badge>
        </div>
        <h1 className="font-titre text-2xl sm:text-3xl font-semibold mt-3 leading-snug">{data.title}</h1>
        {data.meta && <p className="text-xs text-muted-foreground mt-2">{data.meta}</p>}

        <div className="flex flex-wrap gap-2.5 mt-5">
          <Button
            onClick={() => player.open(data.id, `Ép. ${data.code} — ${data.title}`, data.script)}
            className="bg-[#c9a227] text-[#0a0f1c] hover:bg-[#d9b356] font-semibold"
          >
            {isPlayingThis && player.playing ? (
              <>
                <Volume2 className="h-4 w-4 mr-1.5" aria-hidden /> En lecture…
              </>
            ) : (
              <>
                <PlayCircle className="h-4 w-4 mr-1.5" aria-hidden /> Écouter l&apos;épisode
              </>
            )}
          </Button>
          <Button
            variant="outline"
            onClick={() => (isDone ? unmarkDone(data.id) : markDone(data.id))}
            className={cn(isDone && "border-[#66bb6a]/60 text-[#8fd494]")}
            aria-pressed={isDone}
          >
            <CheckCircle2 className="h-4 w-4 mr-1.5" aria-hidden />
            {isDone ? "Terminé" : "Marquer terminé"}
          </Button>
          <Button
            variant="outline"
            onClick={() => toggleFav(data.id)}
            className={cn(isFav && "border-[#d97e5e]/60 text-[#e8a184]")}
            aria-pressed={isFav}
            aria-label={isFav ? "Retirer des favoris" : "Ajouter aux favoris"}
          >
            <Heart className={cn("h-4 w-4 mr-1.5", isFav && "fill-current")} aria-hidden />
            {isFav ? "Retirer" : "Favori"}
          </Button>
        </div>
        <p className="text-[11px] text-muted-foreground mt-4 leading-relaxed">
          Écoute par synthèse vocale segment par segment — le script est celui écrit pour
          l&apos;enregistrement réel. Disclaimers inclus dans la bible du podcast.
        </p>
      </header>

      {/* script */}
      <div className="mt-8">
        <h2 className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">Script intégral</h2>
        <Prose html={data.script} className="rounded-xl border border-border bg-card/40 p-6" />
      </div>

      {/* prev / next */}
      <nav className="mt-10 grid gap-3 sm:grid-cols-2" aria-label="Navigation entre épisodes">
        {data.prev ? (
          <Button
            variant="outline"
            onClick={() => navigate({ name: "episode", id: data.prev!.id })}
            className="justify-start h-auto py-3 px-4 text-left"
          >
            <ArrowLeft className="h-4 w-4 mr-2 shrink-0" aria-hidden />
            <span className="min-w-0">
              <span className="block text-[10px] text-muted-foreground uppercase tracking-wider">Précédent</span>
              <span className="block text-sm truncate">{data.prev.title}</span>
            </span>
          </Button>
        ) : (
          <span />
        )}
        {data.next && (
          <Button
            variant="outline"
            onClick={() => navigate({ name: "episode", id: data.next!.id })}
            className="justify-end h-auto py-3 px-4 text-right sm:col-start-2"
          >
            <span className="min-w-0">
              <span className="block text-[10px] text-muted-foreground uppercase tracking-wider">Suivant</span>
              <span className="block text-sm truncate">{data.next.title}</span>
            </span>
            <ArrowRight className="h-4 w-4 ml-2 shrink-0" aria-hidden />
          </Button>
        )}
      </nav>
    </article>
  );
}
