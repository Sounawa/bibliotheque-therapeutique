"use client";

import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { CheckCircle2, ChevronLeft, PlayCircle } from "lucide-react";
import { fetchJson } from "@/lib/api";
import { useNav, useProgress } from "@/lib/store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export function FormationView({ code }: { code: string }) {
  const navigate = useNav((s) => s.navigate);
  const done = useProgress((s) => s.done);
  const [level, setLevel] = useState<string>("all");
  const { data, isLoading } = useQuery({ queryKey: ["formation", code], queryFn: () => fetchJson.formation(code) });

  if (isLoading) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-12 space-y-4">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-24 rounded-xl" />
        <Skeleton className="h-96 rounded-xl" />
      </div>
    );
  }
  if (!data) return <p className="p-12 text-center text-muted-foreground">Formation introuvable.</p>;

  const levels = [...new Set(data.episodes.map((e) => e.level))];
  const filtered = level === "all" ? data.episodes : data.episodes.filter((e) => e.level === level);
  const doneCount = data.episodes.filter((e) => done[e.id]).length;
  const pct = data.episodes.length ? Math.round((doneCount / data.episodes.length) * 100) : 0;

  return (
    <div className="fade-up mx-auto max-w-4xl px-5 py-10 pb-20">
      <Button variant="ghost" size="sm" onClick={() => navigate({ name: "formations" })} className="mb-4 -ml-2 text-muted-foreground">
        <ChevronLeft className="h-4 w-4" aria-hidden /> Toutes les formations
      </Button>

      <header className="rounded-2xl border border-[#907521]/40 bg-card/60 p-6">
        <Badge variant="outline" className="border-[#c9a227]/50 text-[#d9b356]">{data.audience || "Formation"}</Badge>
        <h1 className="font-titre text-2xl sm:text-3xl font-semibold mt-2.5">{data.name}</h1>
        <p className="text-sm text-muted-foreground mt-2.5 leading-relaxed">{data.promise}</p>
        <div className="mt-4 flex items-center gap-3">
          <div className="h-1.5 flex-1 rounded-full bg-[#22304a] overflow-hidden" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
            <div className="h-full bg-gradient-to-r from-[#907521] to-[#66bb6a] transition-all duration-500" style={{ width: `${Math.max(2, pct)}%` }} />
          </div>
          <span className="text-xs text-muted-foreground tabular-nums shrink-0">
            {doneCount}/{data.episodes.length} · {pct}%
          </span>
        </div>
      </header>

      {/* level filter */}
      <div className="flex gap-2 flex-wrap mt-6">
        <button
          onClick={() => setLevel("all")}
          className={cn(
            "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
            level === "all" ? "border-[#c9a227] text-[#d9b356] bg-[#c9a227]/10" : "border-border text-muted-foreground hover:text-foreground"
          )}
        >
          Tout ({data.episodes.length})
        </button>
        {levels.map((l) => {
          const lvlData = data.levels.find((x) => x.id === l);
          return (
            <button
              key={l}
              onClick={() => setLevel(l)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                level === l ? "border-[#c9a227] text-[#d9b356] bg-[#c9a227]/10" : "border-border text-muted-foreground hover:text-foreground"
              )}
            >
              {l} · {lvlData?.titre ?? ""}
            </button>
          );
        })}
      </div>

      {/* episode list */}
      {filtered.length === 0 ? (
        <div className="mt-6 rounded-xl border border-[#907521]/40 bg-card/50 p-6">
          <p className="text-sm text-[#d9b356] font-medium">Les épisodes de cette formation sont les trois pages Niveau — lisez-les directement :</p>
          <div className="mt-4 grid gap-2">
            {[
              { slug: "alchimie-niveau-1", label: "N1 · L'Initiation au Miroir" },
              { slug: "alchimie-niveau-2", label: "N2 · La Contemplation" },
              { slug: "alchimie-niveau-3", label: "N3 · La Transmission" },
            ].map((l) => (
              <button
                key={l.slug}
                onClick={() => navigate({ name: "article", slug: l.slug })}
                className="w-full text-left rounded-lg border border-border bg-card/40 hover:border-[#c9a227]/50 hover:bg-card transition-all px-4 py-3 text-sm font-medium"
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-4 space-y-2">
          {filtered.map((ep) => {
          const isDone = !!done[ep.id];
          return (
            <button
              key={ep.id}
              onClick={() => navigate({ name: "formation-episode", id: ep.id })}
              className={cn(
                "w-full text-left rounded-lg border border-border/70 bg-card/40 hover:bg-card hover:border-[#c9a227]/50 transition-all px-4 py-3 flex items-start gap-3",
                isDone && "border-[#66bb6a]/30"
              )}
            >
              <span className="shrink-0 mt-0.5 inline-flex h-7 items-center justify-center rounded-md bg-[#0d1424] border border-[#907521]/40 px-2 text-[11px] font-semibold text-[#d9b356] tabular-nums">
                {ep.level}·{ep.num}
              </span>
              <span className="flex-1 min-w-0">
                <span className="block text-sm font-medium leading-snug">{ep.title.replace(/^\d+\s*[—–-]?\s*/, "")}</span>
                <span className="block text-[11px] text-muted-foreground mt-0.5">{ep.levelTitle}</span>
              </span>
              {isDone ? (
                <CheckCircle2 className="h-4 w-4 text-[#66bb6a] shrink-0 mt-1" aria-label="Terminé" />
              ) : (
                <PlayCircle className="h-4 w-4 text-muted-foreground/50 shrink-0 mt-1" aria-hidden />
              )}
            </button>
          );
        })}
        </div>
      )}

      {data.levels.length > 0 && (
        <div className="mt-8 rounded-xl border border-border bg-card/40 p-5">
          <h2 className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">Structure de la formation</h2>
          <ul className="space-y-2 text-sm">
            {data.levels.map((l) => (
              <li key={l.id} className="flex items-center justify-between gap-3 border-b border-border/50 pb-2 last:border-0 last:pb-0">
                <span>
                  <b className="text-[#d9b356]">{l.id}</b> — {l.titre}
                </span>
                <Badge variant="outline" className="border-border text-muted-foreground shrink-0">
                  {l.episodes?.length ?? 0} ép.
                </Badge>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
