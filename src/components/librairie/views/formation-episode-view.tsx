"use client";

import { useQuery } from "@tanstack/react-query";
import { CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import { useNav, useProgress } from "@/lib/store";
import { STATIC } from "@/lib/api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { QueryError } from "@/components/librairie/query-retry";
import { cn } from "@/lib/utils";

export function FormationEpisodeView({
  id,
  code,
  level,
  num,
}: {
  id?: string;
  code?: string;
  level?: string;
  num?: number;
}) {
  const navigate = useNav((s) => s.navigate);
  const { done, markDone, unmarkDone } = useProgress();

  const queryFn = async () => {
    // GitHub Pages : miroir statique data/**.json (même convention que src/lib/api.ts) ;
    // /api/** n'existe pas sur l'hébergement statique et rendait ces pages vides.
    const apiPath = (p: string) => (STATIC ? `data/${p}.json` : `/api/${p}`);
    if (code && level && num) {
      const res = await fetch(apiPath(`formations/${code}/${level}/${num}`), { cache: "no-store" });
      if (!res.ok) throw new Error("not found");
      return res.json();
    }
    const res = await fetch(apiPath(`formation-episodes/${id}`), { cache: "no-store" });
    if (!res.ok) throw new Error("not found");
    return res.json();
  };

  const hasTarget = !!(id || (code && level && num));

  const { data, isLoading, isError, isSuccess, refetch } = useQuery({
    queryKey: ["formation-episode", id || `${code}-${level}-${num}`],
    queryFn,
    enabled: !!(id || (code && level && num)),
  });

  if (isLoading) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-12 space-y-4">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-14 rounded-xl" />
        <Skeleton className="h-72 rounded-xl" />
      </div>
    );
  }
  // Requête en échec (retries épuisés) : bloc d'erreur avec relance — jamais de « introuvable » mensonger.
  if (isError) {
    return (
      <div className="mx-auto max-w-3xl px-5 pt-12">
        <QueryError onRetry={() => refetch()} label="l'épisode de formation" />
      </div>
    );
  }
  // « Introuvable » uniquement si la requête a réussi sans données (ou aucune cible demandée).
  if (!data) {
    if (isSuccess || !hasTarget) return <p className="p-12 text-center text-muted-foreground">Épisode introuvable.</p>;
    return (
      <div className="mx-auto max-w-3xl px-5 py-12 space-y-4">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-14 rounded-xl" />
        <Skeleton className="h-72 rounded-xl" />
      </div>
    );
  }

  const ep = data as {
    id: string;
    formationCode: string;
    formation?: { code: string; name: string };
    level: string;
    levelTitle: string;
    num: number;
    title: string;
    html: string;
    prev: { level: string; num: number; title: string } | null;
    next: { level: string; num: number; title: string } | null;
  };
  const isDone = !!done[ep.id];

  const goLevelNum = (lvl: string, n: number) => {
    navigate({ name: "formation-episode", id: "", code: ep.formationCode, level: lvl, num: n });
  };

  return (
    <article className="fade-up mx-auto max-w-3xl px-5 py-10 pb-20">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => navigate({ name: "formation", code: ep.formationCode })}
        className="mb-4 -ml-2 text-muted-foreground"
      >
        <ChevronLeft className="h-4 w-4" aria-hidden /> {ep.formation?.name ?? "Formation"}
      </Button>

      <header className="rounded-2xl border border-[#907521]/40 bg-card/60 p-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" className="border-[#c9a227]/50 text-[#d9b356]">
            {ep.level} · épisode {ep.num}
          </Badge>
          <Badge variant="outline" className="border-border text-muted-foreground">{ep.levelTitle}</Badge>
        </div>
        <h1 className="font-titre text-2xl sm:text-3xl font-semibold mt-3 leading-snug">
          {ep.title.replace(/^\d+\s*[—–-]?\s*/, "")}
        </h1>
        <div className="flex gap-2.5 mt-4">
          <Button
            size="sm"
            variant="outline"
            onClick={() => (isDone ? unmarkDone(ep.id) : markDone(ep.id))}
            className={cn(isDone && "border-[#66bb6a]/60 text-[#8fd494]")}
            aria-pressed={isDone}
          >
            <CheckCircle2 className="h-4 w-4 mr-1.5" aria-hidden />
            {isDone ? "Terminé" : "Marquer terminé"}
          </Button>
        </div>
      </header>

      <div
        className="prose-bt mt-8 rounded-xl border border-border bg-card/40 p-6"
        dangerouslySetInnerHTML={{ __html: ep.html }}
      />

      <nav className="mt-10 grid gap-3 sm:grid-cols-2" aria-label="Navigation entre épisodes">
        {ep.prev ? (
          <Button
            variant="outline"
            onClick={() => goLevelNum(ep.prev!.level, ep.prev!.num)}
            className="justify-start h-auto py-3 px-4 text-left"
          >
            <ChevronLeft className="h-4 w-4 mr-2 shrink-0" aria-hidden />
            <span className="min-w-0">
              <span className="block text-[10px] text-muted-foreground uppercase tracking-wider">Précédent</span>
              <span className="block text-sm truncate">{ep.prev.title.replace(/^\d+\s*[—–-]?\s*/, "")}</span>
            </span>
          </Button>
        ) : (
          <span />
        )}
        {ep.next ? (
          <Button
            variant="outline"
            onClick={() => goLevelNum(ep.next!.level, ep.next!.num)}
            className="justify-end h-auto py-3 px-4 text-right sm:col-start-2"
          >
            <span className="min-w-0">
              <span className="block text-[10px] text-muted-foreground uppercase tracking-wider">Suivant</span>
              <span className="block text-sm truncate">{ep.next.title.replace(/^\d+\s*[—–-]?\s*/, "")}</span>
            </span>
            <ChevronRight className="h-4 w-4 ml-2 shrink-0" aria-hidden />
          </Button>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}
