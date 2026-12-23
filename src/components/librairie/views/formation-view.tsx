"use client";

import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { CheckCircle2, ChevronLeft, PlayCircle } from "lucide-react";
import Image from "next/image";
import { fetchJson, IMG } from "@/lib/api";
import { formationCover } from "@/lib/album-images";
import { useNav, useProgress } from "@/lib/store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { QueryError } from "@/components/librairie/query-retry";
import { cn } from "@/lib/utils";

export function FormationView({ code }: { code: string }) {
  const navigate = useNav((s) => s.navigate);
  const done = useProgress((s) => s.done);
  const [level, setLevel] = useState<string>("all");
  const { data, isLoading, isError, isSuccess, refetch } = useQuery({ queryKey: ["formation", code], queryFn: () => fetchJson.formation(code) });

  if (isLoading) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-12 space-y-4">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-24 rounded-xl" />
        <Skeleton className="h-96 rounded-xl" />
      </div>
    );
  }
  // Requête en échec (retries épuisés) : bloc d'erreur avec relance — jamais de « introuvable » mensonger.
  if (isError) {
    return (
      <div className="mx-auto max-w-4xl px-5 pt-12">
        <QueryError onRetry={() => refetch()} label="la formation" />
      </div>
    );
  }
  // « Introuvable » uniquement si la requête a réussi sans retourner de données.
  if (!data) {
    if (isSuccess) return <p className="p-12 text-center text-muted-foreground">Formation introuvable.</p>;
    return (
      <div className="mx-auto max-w-4xl px-5 py-12 space-y-4">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-24 rounded-xl" />
        <Skeleton className="h-96 rounded-xl" />
      </div>
    );
  }

  const levels = [...new Set(data.episodes.map((e) => e.level))];
  const filtered = level === "all" ? data.episodes : data.episodes.filter((e) => e.level === level);
  const doneCount = data.episodes.filter((e) => done[e.id]).length;
  const pct = data.episodes.length ? Math.round((doneCount / data.episodes.length) * 100) : 0;

  return (
    <div className="fade-up mx-auto max-w-4xl px-5 py-10 pb-20">
      <Button variant="ghost" size="sm" onClick={() => navigate({ name: "formations" })} className="mb-4 -ml-2 text-muted-foreground">
        <ChevronLeft className="h-4 w-4" aria-hidden /> Toutes les formations
      </Button>

      <header className="rounded-2xl border border-[#907521]/40 bg-card/60 p-6 flex gap-5 items-start">
        {formationCover(data.code) && (
          <div className="relative w-24 sm:w-36 aspect-square shrink-0 overflow-hidden rounded-xl border border-[#c9a227]/40 shadow-[0_8px_24px_rgba(0,0,0,0.35)]">
            <Image src={IMG(formationCover(data.code))} alt={`Pochette — ${data.name}`} fill sizes="144px" className="object-cover" />
          </div>
        )}
        <div className="min-w-0 flex-1">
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

      {/* ─── Stratégie de vente — angles par cible ───────── */}
      <section className="mt-8" aria-label="Stratégie de vente de la formation">
        <h2 className="font-titre text-xl sm:text-2xl font-semibold text-[#d9b356]">Vendre cette formation — trois angles, trois cibles</h2>
        <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">
          Une formation est un <b className="text-[#cbb98a]">parcours long</b> ({data.levels.length} niveaux,{" "}
          {data.episodes.length} épisodes) : elle ne se vend pas comme une masterclass (séance unique autonome), mais par
          angles — selon la cible, le contenu du parcours et le contexte d&apos;achat.
        </p>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {[
            {
              c: "Particulier engagé",
              t: "L'angle du parcours personnel",
              d: `Celui qui a déjà goûté au sujet (« ${data.name} ») et veut une progression : ${data.levels.length} niveaux, un niveau après l'autre, avec suivi de complétion. Argument central : « ${data.promise} » Vendez le niveau 1 comme porte d'entrée — la suite se vend par le chemin déjà parcouru.`,
              f: "Vente à l'unité par niveau, ou parcours complet remisé — cible : client fidèle, bouche-à-oreille.",
            },
            {
              c: "Entreprise & institution",
              t: "L'angle du programme structuré",
              d: `Formations internes, plans de développement, instituts de soin et d'accompagnement : un programme déjà découpé en niveaux et séances se branche sur une politique de formation sans réécriture. Argument : la traçabilité (progression mesurée), la régularité (un épisode = une séance), le cadre d'honnêteté de la bibliothèque.`,
              f: "Sur devis par cohorte (5 à 20 participants), licence d'usage des supports — argumenter en coût par participant, pas en prix du contenu.",
            },
            {
              c: "Praticiens & accompagnants",
              t: "L'angle de la boîte à outils",
              d: `Éducateurs, bénévoles, accompagnants, animateurs de groupes : la formation leur donne une méthode à transmettre — chaque niveau se déroule tel quel en séance. Argument : « vous apprenez à faire, pas seulement à comprendre » ; la bibliothèque fournit les supports de séance.`,
              f: "Tarif praticien + option supervision de groupe — cible récurrente : centres de formation, associations professionnelles.",
            },
          ].map((a) => (
            <div key={a.c} className="rounded-xl border border-border bg-card/50 p-5 flex flex-col">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#cfaeec]">{a.c}</p>
              <p className="font-titre text-base font-semibold mt-1.5">{a.t}</p>
              <p className="text-xs text-muted-foreground leading-relaxed mt-2.5 flex-1">{a.d}</p>
              <p className="text-[11px] text-[#cbb98a] leading-relaxed mt-3 border-t border-border/60 pt-3">{a.f}</p>
            </div>
          ))}
        </div>
        <p className="text-[11px] text-muted-foreground mt-4 leading-relaxed">
          Règle de cohérence : la formation n&apos;est <b className="text-[#cbb98a]">jamais condition d&apos;achat</b> d&apos;une
          masterclass, et inversement — deux produits distincts, deux stratégies ; chaque page de vente doit pouvoir se
          lire seule.
        </p>
      </section>
    </div>
  );
}
