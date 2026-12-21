"use client";

import { useState, useSyncExternalStore } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Repeat, Route } from "lucide-react";
import { fetchJson } from "@/lib/api";
import { QueryError } from "@/components/librairie/query-retry";
import { useNav, useVoie } from "@/lib/store";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

/** Abonnement vide — garde d'hydratation (même pattern que masterclasses-view). */
const emptySubscribe = () => () => {};

export const SUJET_META: Record<string, { label: string; cls: string }> = {
  anxiete: { label: "Anxiété", cls: "border-[#907521]/60 text-[#cbb98a] bg-[#907521]/10" },
  tristesse: { label: "Tristesse & déprime", cls: "border-[#b78ce0]/60 text-[#cfaeec] bg-[#b78ce0]/10" },
  colere: { label: "Colère", cls: "border-[#d97e5e]/60 text-[#e8a184] bg-[#d97e5e]/10" },
  culpabilite: { label: "Culpabilité", cls: "border-[#c9a227]/60 text-[#d9b356] bg-[#c9a227]/10" },
};

export function TherapiesView() {
  const navigate = useNav((s) => s.navigate);
  const voieStore = useVoie((s) => s.voie);
  const setVoie = useVoie((s) => s.setVoie);
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const voie = mounted ? voieStore : "musulman";
  const { data, isLoading, isError, refetch } = useQuery({ queryKey: ["therapies"], queryFn: fetchJson.therapies });
  const { data: boot } = useQuery({ queryKey: ["bootstrap"], queryFn: fetchJson.bootstrap });

  const list = data ?? [];
  const voieList = list.filter((t) => t.voie === voie);
  const other = voie === "musulman" ? "universel" : "musulman";

  return (
    <div className="fade-up mx-auto max-w-6xl px-5 py-12">
      <p className="text-[#d9b356] tracking-[0.26em] uppercase text-xs">Thérapies — parcours de soin guidés</p>
      <h1 className="font-titre text-3xl sm:text-4xl font-semibold mt-2">
        {boot ? `${boot.stats.therapies} thérapies : entre la carte et la masterclass` : "Les thérapies"}
      </h1>
      <p className="text-muted-foreground text-sm mt-3 max-w-3xl leading-relaxed">
        Un symptôme précis, un parcours complet : <strong className="text-[#d9b356]">6 séances guidées
        sur 3 semaines</strong>, chacune avec son protocole en temps réel, son relevé et son devoir de séance.
        C&apos;est l&apos;étage intermédiaire de la bibliothèque — entre l&apos;outil gratuit (le protocole)
        et la masterclass en direct : un traitement écrit, fait chez soi, à son rythme.{" "}
        <strong className="text-[#d9b356]">Deux voies en parité parfaite</strong> : chaque parcours existe
        en version musulmane et en version universelle, même structure, même exigence.
      </p>

      {/* ─── Sélecteur de voie ─────────────────────────────── */}
      <div className="mt-8 grid gap-4 md:grid-cols-2" role="tablist" aria-label="Choisir une voie">
        {(["musulman", "universel"] as const).map((v) => {
          const n = isLoading && !list.length ? null : list.filter((t) => t.voie === v).length;
          const active = voie === v;
          return (
            <button
              key={v}
              role="tab"
              aria-selected={active}
              onClick={() => setVoie(v)}
              className={cn(
                "rounded-2xl border p-5 text-left transition-all",
                active ? "border-[#c9a227] bg-[#c9a227]/8 shadow-[0_0_0_1px_rgba(201,162,39,0.35)]" : "border-border hover:border-[#907521]/60"
              )}
            >
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#cbb98a]">
                {n === null ? "4 parcours · parité complète" : `${n} parcours · parité complète`}
              </p>
              <h2 className="font-titre text-lg sm:text-xl font-semibold mt-1.5">
                {v === "musulman" ? "Voie musulmane" : "Voie universelle"}
              </h2>
              <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                {v === "musulman"
                  ? "Chaque séance s'ancre dans le Coran, les noms d'Allah et les protocoles spirituels de la bibliothèque — la foi comme véhicule du soin."
                  : "Pensée sans prérequis religieux — ouverte à tous, musulmans comme non-musulmans. La même rigueur, portée par la science de la régulation émotionnelle."}
              </p>
            </button>
          );
        })}
      </div>

      {/* grille des parcours */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {isLoading
          ? Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-52 rounded-xl" />)
          : voieList.map((t, i) => {
              const meta = SUJET_META[t.sujet] ?? { label: t.sujet, cls: "border-border text-muted-foreground" };
              return (
                <motion.div key={t.slug} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i * 0.04, 0.3) }}>
                  <Card
                    className="h-full hover:border-[#c9a227]/50 transition-all cursor-pointer flex flex-col"
                    onClick={() => navigate({ name: "therapie", slug: t.slug })}
                  >
                    <CardContent className="p-6 flex-1 flex flex-col">
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className={meta.cls}>{meta.label}</Badge>
                        <span className="inline-flex items-center gap-1 text-[11px] text-[#cbb98a] tabular-nums">
                          <Clock className="h-3 w-3" aria-hidden /> {t.duration}
                        </span>
                      </div>
                      <h2 className="font-titre text-lg font-semibold leading-snug mt-3">{t.titre}</h2>
                      <p className="text-xs text-muted-foreground mt-2 leading-relaxed flex-1">{t.accroche}</p>
                      <p className="text-[11px] text-[#cbb98a] mt-3 line-clamp-1" title={t.promise}>
                        Protocole {t.protocoleId} · pont masterclass inclus
                      </p>
                      {t.pairSlug && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setVoie(other);
                            navigate({ name: "therapie", slug: t.pairSlug! });
                          }}
                          className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] text-[#8fd494] hover:text-[#a8e6b0] transition-colors text-left"
                          aria-label="Ouvrir la thérapie jumelle dans l'autre voie"
                        >
                          <Repeat className="h-3 w-3 shrink-0" aria-hidden />
                          Aussi en voie {other === "musulman" ? "musulmane" : "universelle"}
                        </button>
                      )}
                      <span className="mt-3 text-xs text-[#d9b356] inline-flex items-center gap-1">
                        <Route className="h-3.5 w-3.5" aria-hidden /> Commencer le parcours <ArrowRight className="h-3 w-3" aria-hidden />
                      </span>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
      </div>

      {isError && <QueryError onRetry={() => refetch()} label="les thérapies" />}
      {!isLoading && !isError && voieList.length === 0 && (
        <p className="text-sm text-muted-foreground mt-10 text-center">Aucune thérapie dans cette voie.</p>
      )}

      <div className="mt-10 flex items-start gap-3 rounded-xl border border-border bg-card/40 p-4">
        <Route className="h-4.5 w-4.5 text-[#d9b356] shrink-0 mt-0.5" aria-hidden />
        <p className="text-xs text-muted-foreground leading-relaxed">
          <strong className="text-[#d9b356]">Comment ça marche.</strong> Une séance par séance, à votre rythme — la
          cadence conseillée est de deux séances par semaine. Chaque séance se fait chez vous, en 25-40 minutes, et se
          termine par un relevé : c&apos;est lui qui trace la courbe. Les thérapies accompagnent un suivi médical ou
          psychothérapeutique existant, elles ne le remplacent jamais ; si la souffrance devient lourde, le professionnel
          d&apos;abord, le parcours à côté.
        </p>
      </div>
    </div>
  );
}
