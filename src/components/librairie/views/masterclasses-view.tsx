"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Repeat, Sparkles, Ticket } from "lucide-react";
import { fetchJson , IMG } from "@/lib/api";
import { QueryError } from "@/components/librairie/query-retry";
import { useNav, useVoie } from "@/lib/store";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

/** Abonnement vide — utilisé avec useSyncExternalStore pour détecter le montage (garde d'hydratation). */
const emptySubscribe = () => () => {};

export const PILLAR_META: Record<string, { label: string; cls: string }> = {
  coeur: { label: "Cœur & âme", cls: "border-[#c9a227]/60 text-[#d9b356] bg-[#c9a227]/10" },
  pro: { label: "Professionnels", cls: "border-[#d97e5e]/60 text-[#e8a184] bg-[#d97e5e]/10" },
  public: { label: "Tout public", cls: "border-[#b78ce0]/60 text-[#cfaeec] bg-[#b78ce0]/10" },
  famille: { label: "Famille", cls: "border-[#66bb6a]/60 text-[#8fd494] bg-[#66bb6a]/10" },
  jeunes: { label: "Jeunes & étudiants", cls: "border-[#907521]/60 text-[#cbb98a] bg-[#907521]/10" },
};

export const VOIE_META: Record<
  "musulman" | "universel",
  { label: string; desc: string; cls: string; hero: string; grad: string }
> = {
  musulman: {
    label: "Voie musulmane",
    desc: "Chaque méthode s'ancre dans le Coran et les protocoles de la bibliothèque : dhikr, tawakkul, munajat… La foi n'est pas un supplément, c'est le véhicule de l'apaisement.",
    cls: "border-[#c9a227]/60 text-[#d9b356] bg-[#c9a227]/10",
    hero: IMG("/images/mc/hero-musulman.png"),
    grad: "from-[#0a0f1c]/85 via-[#0a0f1c]/55 to-transparent",
  },
  universel: {
    label: "Voie universelle",
    desc: "Pensée sans prérequis religieux — ouverte à tous, musulmans comme non-musulmans. La même rigueur thérapeutique, portée par la science : régulation émotionnelle, attention, habitudes.",
    cls: "border-[#d97e5e]/60 text-[#e8a184] bg-[#d97e5e]/10",
    hero: IMG("/images/mc/hero-universel.png"),
    grad: "from-[#1c0f0a]/85 via-[#1c0f0a]/55 to-transparent",
  },
};

const ECHELLE = [
  { n: "1", titre: "Gratuit", texte: "Podcasts, versets, protocoles, cartographie — la bibliothèque ouverte." },
  { n: "2", titre: "Masterclass", texte: "2-3h pour une méthode : enseignée, pratiquée, installée. Dès 120 €." },
  { n: "3", titre: "Formation", texte: "24 épisodes en trois niveaux pour la transformation longue." },
];

function McCover({ slug, className }: { slug: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return <div className={cn("bg-gradient-to-br from-[#1a2440] via-[#141c33] to-[#0d1424]", className)} aria-hidden />;
  }
  return (
    <Image
      src={IMG(`/images/mc/${slug}.png`)}
      alt=""
      width={1152}
      height={864}
      className={className}
      onError={() => setFailed(true)}
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
    />
  );
}

export function MasterclassesView() {
  const navigate = useNav((s) => s.navigate);
  // Voie globale persistée — garde d'hydratation : useSyncExternalStore rend la voie par défaut
  // côté serveur ET pendant l'hydratation, puis bascule sur la valeur réelle du store après montage.
  const voieStore = useVoie((s) => s.voie);
  const setVoie = useVoie((s) => s.setVoie);
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const voie = mounted ? voieStore : "musulman";
  const [pillar, setPillar] = useState<string>("all");
  const { data, isLoading, isError, refetch } = useQuery({ queryKey: ["masterclasses"], queryFn: fetchJson.masterclasses });
  const { data: boot } = useQuery({ queryKey: ["bootstrap"], queryFn: fetchJson.bootstrap });

  const list = data ?? [];
  const voieList = list.filter((m) => m.voie === voie);
  const pillarCounts: Record<string, number> = {};
  for (const m of voieList) pillarCounts[m.pillar] = (pillarCounts[m.pillar] ?? 0) + 1;
  const pillars = Object.keys(pillarCounts);
  const filtered = pillar === "all" ? voieList : voieList.filter((m) => m.pillar === pillar);
  const vMeta = VOIE_META[voie];

  // Reset du pilier quand la voie change — que ce soit via le toggle ici ou un changement
  // de voie ailleurs dans l'application (bibliothèque, protocoles…). Ajustement d'état
  // pendant le rendu (pattern React « derived state », comme dans protocoles-view).
  const [lastVoie, setLastVoie] = useState(voie);
  if (lastVoie !== voie) {
    setLastVoie(voie);
    setPillar("all");
  }

  const switchVoie = (v: "musulman" | "universel") => {
    setVoie(v); // store global persisté — le reset du pilier suit via l'ajustement ci-dessus
  };

  return (
    <div className="fade-up mx-auto max-w-6xl px-5 py-12">
      <p className="text-[#d9b356] tracking-[0.26em] uppercase text-xs">Masterclass — sessions live vendables seules</p>
      <h1 className="font-titre text-3xl sm:text-4xl font-semibold mt-2">
        {boot ? `${boot.stats.masterclasses} masterclasses, deux voies, une même exigence` : "Les masterclass"}
      </h1>
      <p className="text-muted-foreground text-sm mt-3 max-w-3xl leading-relaxed">
        Chaque masterclass est un intensif de <strong className="text-[#d9b356]">2 à 3 heures</strong> bâti sur une
        méthode de la bibliothèque : enseignée, pratiquée en direct, puis installée par un plan de 21 ou 40 jours.
        Vendable seule, en session privée ou en groupe : chaque masterclass arrive avec son kit animateur
        complet (deck de projection HD, script d’animation, livret, logistique).{" "}
        <strong className="text-[#d9b356]">Deux voies en parité parfaite</strong> : les mêmes thèmes existent dans les
        deux, portés différemment — pour chaque sujet, choisissez la manière d&apos;entrer qui vous ressemble.
      </p>

      {/* échelle de valeur */}
      <div className="mt-7 grid gap-3 sm:grid-cols-3">
        {ECHELLE.map((e, i) => (
          <motion.div
            key={e.titre}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="rounded-xl border border-border bg-card/50 p-4"
          >
            <div className="flex items-center gap-2">
              <span className="font-titre text-2xl font-semibold text-[#c9a227]/60">{e.n}</span>
              <h2 className="font-titre text-base font-semibold">{e.titre}</h2>
            </div>
            <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">{e.texte}</p>
          </motion.div>
        ))}
      </div>

      {/* ─── Sélecteur de voie ─────────────────────────────── */}
      <div className="mt-10 grid gap-4 md:grid-cols-2" role="tablist" aria-label="Choisir une voie">
        {(["musulman", "universel"] as const).map((v) => {
          const meta = VOIE_META[v];
          const n = isLoading && !list.length ? null : list.filter((m) => m.voie === v).length;
          const active = voie === v;
          return (
            <button
              key={v}
              role="tab"
              aria-selected={active}
              onClick={() => switchVoie(v)}
              className={cn(
                "group relative overflow-hidden rounded-2xl border text-left transition-all",
                active ? "border-[#c9a227] shadow-[0_0_0_1px_rgba(201,162,39,0.35)]" : "border-border hover:border-[#907521]/60"
              )}
            >
              <McCover slug={v === "musulman" ? "hero-musulman" : "hero-universel"} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              <div className={cn("absolute inset-0 bg-gradient-to-r", meta.grad)} aria-hidden />
              <div className="relative p-6">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#cbb98a]">
                  {n === null ? "54 masterclass · parité complète" : `${n} masterclass · parité complète`}
                </p>
                <h2 className="font-titre text-xl sm:text-2xl font-semibold mt-1.5 text-[#f3ead3]">{meta.label}</h2>
                <p className="text-xs sm:text-[13px] text-[#cfc7b4] mt-2 leading-relaxed max-w-md">{meta.desc}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* filtres pilier dans la voie active */}
      <div className="flex gap-2 flex-wrap mt-8" role="group" aria-label="Filtrer par pilier">
        <button
          onClick={() => setPillar("all")}
          className={cn(
            "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
            pillar === "all" ? vMeta.cls : "border-border text-muted-foreground hover:text-foreground"
          )}
        >
          Tout{!isLoading && voieList.length > 0 ? ` (${voieList.length})` : ""}
        </button>
        {pillars.map((p) => {
          const meta = PILLAR_META[p] ?? { label: p, cls: "border-border text-muted-foreground" };
          return (
            <button
              key={p}
              onClick={() => setPillar(p)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                pillar === p ? meta.cls : "border-border text-muted-foreground hover:text-foreground"
              )}
            >
              {meta.label} ({pillarCounts[p] ?? 0})
            </button>
          );
        })}
      </div>

      {/* grille avec couvertures */}
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {isLoading
          ? Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-64 rounded-xl" />)
          : filtered.map((m, i) => {
              const meta = PILLAR_META[m.pillar] ?? { label: m.pillar, cls: "border-border text-muted-foreground" };
              const other = m.pairSlug ? list.find((x) => x.slug === m.pairSlug) : null;
              return (
                <motion.div key={m.slug} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i * 0.03, 0.3) }}>
                  <Card
                    className="h-full overflow-hidden hover:border-[#c9a227]/50 transition-all cursor-pointer flex flex-col"
                    onClick={() => navigate({ name: "masterclass", slug: m.slug })}
                  >
                    <div className="relative">
                      <McCover slug={m.slug} className="h-36 w-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1c]/80 via-transparent to-transparent" aria-hidden />
                      <div className="absolute bottom-2 left-3 flex items-center gap-2">
                        <Badge variant="outline" className={meta.cls}>{meta.label}</Badge>
                        <span className="inline-flex items-center gap-1 text-[11px] text-[#cfc7b4] tabular-nums">
                          <Clock className="h-3 w-3" aria-hidden /> {m.duration}h
                        </span>
                      </div>
                    </div>
                    <CardContent className="p-5 flex-1 flex flex-col">
                      <h2 className="font-titre text-lg font-semibold leading-snug">{m.title}</h2>
                      <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed flex-1 line-clamp-2">
                        {m.tagline}
                      </p>
                      <p className="text-[11px] text-[#cbb98a] mt-2.5 line-clamp-1" title={m.method}>
                        {m.method}
                      </p>
                      {other && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            switchVoie(other.voie === voie ? voie : other.voie);
                            navigate({ name: "masterclass", slug: other.slug });
                          }}
                          className="mt-3 inline-flex items-center gap-1.5 text-[11px] text-[#8fd494] hover:text-[#a8e6b0] transition-colors text-left"
                          aria-label={`Ouvrir la jumelle : ${other.title}`}
                        >
                          <Repeat className="h-3 w-3 shrink-0" aria-hidden />
                          Aussi en voie {other.voie === "musulman" ? "musulmane" : "universelle"} — {other.title}
                        </button>
                      )}
                      <div className="flex items-center justify-between mt-3">
                        <span className="inline-flex items-baseline gap-1.5">
                          <Ticket className="h-4 w-4 text-[#d9b356] self-center" aria-hidden />
                          <span className="text-[#d9b356] font-semibold">{m.price}&nbsp;€</span>
                          <span className="text-[10px] text-muted-foreground">privé · groupe {m.priceGroupe}&nbsp;€</span>
                        </span>
                        <span className="text-xs text-[#d9b356] inline-flex items-center gap-1">
                          Programme <ArrowRight className="h-3 w-3" aria-hidden />
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
      </div>

      {isError && <QueryError onRetry={() => refetch()} label="les masterclass" />}
      {!isLoading && !isError && filtered.length === 0 && (
        <p className="text-sm text-muted-foreground mt-10 text-center">Aucune masterclass dans ce pilier.</p>
      )}

      <div className="mt-10 flex items-start gap-3 rounded-xl border border-border bg-card/40 p-4">
        <Sparkles className="h-4.5 w-4.5 text-[#d9b356] shrink-0 mt-0.5" aria-hidden />
        <p className="text-xs text-muted-foreground leading-relaxed">
          <strong className="text-[#d9b356]">Grille premium — dès 120 €</strong> (session privée 1:1) · 990 € en groupe privé
          (jusqu’à 12 personnes) · 180 € / 1490 € pour les masterclass de 3 heures. Le tarif couvre la session en direct
          et les livrables (deck de projection complet, guide d’animation, livret participant,
          feuilles de route). La voie universelle n&apos;exige aucun prérequis religieux ; la voie musulmane ancre la
          méthode dans le Coran et les protocoles spirituels. Les masterclass cliniques (trauma, burn-out,
          dépression) rappellent systématiquement : elles accompagnent un suivi médical, elles ne le
          remplacent jamais.
        </p>
      </div>
    </div>
  );
}
