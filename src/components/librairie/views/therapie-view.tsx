"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, ChevronLeft, Clock, Repeat, Route, ShieldAlert } from "lucide-react";
import Image from "next/image";
import { fetchJson, IMG, type TherapieDetail, type TherapieSeanceT } from "@/lib/api";
import { therapieCover } from "@/lib/album-images";
import { QueryError } from "@/components/librairie/query-retry";
import { useNav } from "@/lib/store";
import { Badge } from "@/components/ui/badge";
import { Prose } from "@/components/librairie/prose";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { SUJET_META } from "./therapies-view";

/** Abonnement vide — garde d'hydratation. */
const emptySubscribe = () => () => {};

function seancesOf(t: TherapieDetail | undefined): TherapieSeanceT[] {
  return t?.seances ?? [];
}

export function TherapieView({ slug }: { slug: string }) {
  const navigate = useNav((s) => s.navigate);
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const [current, setCurrent] = useState<number>(1);
  const { data: t, isLoading, isError, refetch } = useQuery({
    queryKey: ["therapie", slug],
    queryFn: () => fetchJson.therapie(slug),
  });

  const seances = useMemo(() => seancesOf(t), [t]);
  const active = seances.find((s) => s.num === current) ?? seances[0];

  if (isLoading) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-12 space-y-4">
        <Skeleton className="h-40 rounded-2xl" />
        <Skeleton className="h-64 rounded-2xl" />
      </div>
    );
  }
  if (isError || !t) return <QueryError onRetry={() => refetch()} label="cette thérapie" />;

  const meta = SUJET_META[t.sujet] ?? { label: t.sujet, cls: "border-border text-muted-foreground" };

  return (
    <div className="fade-up mx-auto max-w-4xl px-5 py-10">
      {/* retour */}
      <button
        onClick={() => navigate({ name: "therapies" })}
        className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-[#d9b356] transition-colors"
        aria-label="Revenir à toutes les thérapies"
      >
        <ChevronLeft className="h-4 w-4" aria-hidden /> Toutes les thérapies
      </button>

      {/* bandeau du parcours */}
      <article className="mt-4 rounded-2xl border border-[#907521]/40 bg-card/60 overflow-hidden">
        <div className="p-6 sm:p-8 border-b border-border/60 flex gap-5 items-start">
          {therapieCover(slug) && (
            <div className="relative w-24 sm:w-36 aspect-square shrink-0 overflow-hidden rounded-xl border border-[#c9a227]/40 shadow-[0_8px_24px_rgba(0,0,0,0.35)]">
              <Image src={IMG(therapieCover(slug))} alt={`Pochette — ${t.titre}`} fill sizes="144px" className="object-cover" />
            </div>
          )}
          <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2.5 flex-wrap">
            <Badge variant="outline" className={meta.cls}>{meta.label}</Badge>
            <span className="inline-flex items-center gap-1 text-[11px] text-[#cbb98a] tabular-nums">
              <Clock className="h-3 w-3" aria-hidden /> {t.duration}
            </span>
            <Badge variant="outline" className={t.voie === "musulman" ? "border-[#c9a227]/50 text-[#d9b356]" : "border-[#d97e5e]/50 text-[#e8a184]"}>
              {t.voie === "musulman" ? "Voie musulmane" : "Voie universelle"}
            </Badge>
          </div>
          <h1 className="font-titre text-2xl sm:text-3xl font-semibold mt-3 leading-snug">{t.titre}</h1>
          <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{t.promise}</p>
          {t.forWho && (
            <p className="text-[11px] text-[#cbb98a] mt-3 leading-relaxed">
              <strong className="text-[#d9b356]">Pour qui :</strong> {t.forWho}
            </p>
          )}
          </div>
          {t.pair && (
            <button
              onClick={() => navigate({ name: "therapie", slug: t.pair!.slug })}
              className="mt-4 inline-flex items-center gap-1.5 text-[11px] text-[#8fd494] hover:text-[#a8e6b0] transition-colors"
              aria-label={`Ouvrir la jumelle : ${t.pair.titre}`}
            >
              <Repeat className="h-3 w-3" aria-hidden />
              Aussi en voie {t.pair.voie === "musulman" ? "musulmane" : "universelle"} — {t.pair.titre}
            </button>
          )}
        </div>

        {/* protocole de sécurité permanent */}
        <div className="px-6 sm:px-8 py-4 bg-[#c9a227]/6 border-b border-border/60 flex items-start gap-3">
          <ShieldAlert className="h-4 w-4 text-[#d9b356] shrink-0 mt-0.5" aria-hidden />
          <p className="text-[11px] text-muted-foreground leading-relaxed">
            <strong className="text-[#d9b356]">Cadre du parcours :</strong> ce parcours accompagne un suivi médical
            ou psychothérapeutique existant, il ne le remplace jamais. Signaux d&apos;arrêt en séance : vertige
            persistant, détresse qui ne redescend pas, images intrusives — on ferme la séance, on respire, on appelle
            le professionnel. Les signaux cliniques lourds (idées noires, addiction active, dissociation) renvoient au
            médecin d&apos;abord.
          </p>
        </div>

        {/* sommaire des séances */}
        <nav className="px-5 sm:px-6 py-4 border-b border-border/60" aria-label="Sommaire du parcours">
          <div className="grid gap-1.5 sm:grid-cols-2">
            {seances.map((s) => (
              <button
                key={s.num}
                onClick={() => setCurrent(s.num)}
                className={cn(
                  "rounded-lg border px-3.5 py-2.5 text-left text-[13px] transition-colors flex items-center justify-between gap-2",
                  active?.num === s.num
                    ? "border-[#c9a227]/70 bg-[#c9a227]/10 text-[#d9b356]"
                    : "border-border/60 text-muted-foreground hover:text-foreground hover:border-[#907521]/50"
                )}
              >
                <span className="min-w-0 truncate">
                  <span className="text-[11px] tabular-nums text-[#cbb98a] mr-2">S{s.num}</span>
                  {s.titre}
                </span>
                <span className="text-[10px] tabular-nums text-[#cbb98a] shrink-0">{s.duree}</span>
              </button>
            ))}
          </div>
        </nav>

        {/* séance active */}
        {active && (
          <div className="px-6 sm:px-8 py-7">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#cbb98a]">
              Séance {active.num} / {seances.length} · {active.duree}
            </p>
            <h2 className="font-titre text-xl sm:text-2xl font-semibold mt-1.5 leading-snug">{active.titre}</h2>
            <Prose html={active.html} className="mt-5" />
            {active.devoir && (
              <div className="mt-6 rounded-xl border border-[#c9a227]/40 bg-[#c9a227]/8 p-4">
                <p className="text-xs text-[#d9b356] font-semibold mb-1.5 inline-flex items-center gap-1.5">
                  <Route className="h-3.5 w-3.5" aria-hidden /> Devoir de séance — d&apos;ici la prochaine
                </p>
                <Prose html={active.devoir} className="text-sm" />
              </div>
            )}
            {/* navigation séance */}
            <div className="mt-7 flex items-center justify-between">
              <button
                disabled={active.num <= 1}
                onClick={() => setCurrent(Math.max(1, active.num - 1))}
                className={cn(
                  "inline-flex items-center gap-1.5 text-xs px-3.5 py-2 rounded-lg border border-border/70 transition-colors",
                  active.num <= 1 ? "opacity-40 cursor-not-allowed text-muted-foreground" : "text-muted-foreground hover:text-[#d9b356] hover:border-[#907521]/50"
                )}
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden /> Séance précédente
              </button>
              <span className="text-[11px] text-[#cbb98a] tabular-nums">{active.num} / {seances.length}</span>
              <button
                disabled={active.num >= seances.length}
                onClick={() => setCurrent(Math.min(seances.length, active.num + 1))}
                className={cn(
                  "inline-flex items-center gap-1.5 text-xs px-3.5 py-2 rounded-lg border transition-colors",
                  active.num >= seances.length
                    ? "opacity-40 cursor-not-allowed border-border/70 text-muted-foreground"
                    : "border-[#c9a227]/60 text-[#d9b356] hover:bg-[#c9a227]/10"
                )}
              >
                Séance suivante <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </button>
            </div>
          </div>
        )}
      </article>
    </div>
  );
}
