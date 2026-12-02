"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { AlertTriangle, BookMarked, ChevronDown, HeartPulse, Library, ClipboardList } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { fetchJson } from "@/lib/api";
import { Prose } from "@/components/librairie/prose";
import { cn } from "@/lib/utils";

/* ─── Les 26 livres ──────────────────────────────────────────── */

function LivresTab() {
  const { data, isLoading } = useQuery({ queryKey: ["livres"], queryFn: fetchJson.livres });
  if (isLoading) return <div className="space-y-3 pt-6">{Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-20 rounded-xl" />)}</div>;
  const cats = [...new Set((data ?? []).map((l) => l.cat))];
  return (
    <div className="pt-6 space-y-8">
      {cats.map((cat) => (
        <section key={cat}>
          <h3 className="font-titre text-lg font-semibold text-[#d9b356] mb-3">{cat}</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {(data ?? []).filter((l) => l.cat === cat).map((l) => (
              <div key={l.id} className="rounded-xl border border-border bg-card/50 p-4">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-sm font-semibold leading-snug">{l.titre}</h4>
                  <BookMarked className="h-4 w-4 text-[#c9a227]/50 shrink-0 mt-0.5" aria-hidden />
                </div>
                <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">{l.resume}</p>
                {l.statut && <p className="text-[10px] text-[#907521] mt-2 italic line-clamp-1">{l.statut}</p>}
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

/* ─── Les 27 maladies ────────────────────────────────────────── */

function MaladiesTab() {
  const { data, isLoading } = useQuery({ queryKey: ["maladies"], queryFn: fetchJson.maladies });
  if (isLoading) return <div className="space-y-3 pt-6">{Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-24 rounded-xl" />)}</div>;
  const cats = [...new Set((data ?? []).map((m) => m.categorie))];
  return (
    <div className="pt-6 space-y-8">
      <p className="text-xs text-muted-foreground leading-relaxed">
        Catalogue des maladies du cœur avec remèdes — le tableau de triage de sécurité reste la première
        porte : waswas &gt; 1 h/jour, substances, dépression modérée et plus → clinicien d&apos;abord.
      </p>
      {cats.map((cat) => (
        <section key={cat}>
          <h3 className="font-titre text-lg font-semibold text-[#d9b356] capitalize mb-3">Maladies de la {cat}</h3>
          <div className="space-y-3">
            {(data ?? []).filter((m) => m.categorie === cat).map((m) => (
              <div key={m.id} className="rounded-xl border border-border bg-card/50 p-4 sm:p-5">
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#0d1424] border border-[#907521]/40 text-[11px] font-semibold text-[#d9b356] tabular-nums">
                      {m.num}
                    </span>
                    <h4 className="text-sm font-semibold">{m.nom}</h4>
                  </div>
                  <span dir="rtl" className="font-arabic text-xl text-[#efe0b0]/90">{m.arabe}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-2.5 leading-relaxed">{m.description}</p>
                <p className="text-xs mt-2.5 text-[#8fd494] flex gap-1.5 leading-relaxed">
                  <span className="uppercase tracking-wider text-[#66bb6a] shrink-0 font-semibold">Remède</span>
                  <span className="text-[#b9d8bd]">{m.remede}</span>
                </p>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

/* ─── Les 12 séances ─────────────────────────────────────────── */

function SeancesTab() {
  const [open, setOpen] = useState<number | null>(1);
  const { data, isLoading } = useQuery({ queryKey: ["seances"], queryFn: fetchJson.seances });
  if (isLoading) return <div className="space-y-3 pt-6">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-16 rounded-xl" />)}</div>;
  return (
    <div className="pt-6 space-y-3">
      {(data ?? []).map((s) => {
        const isOpen = open === s.num;
        return (
          <div key={s.id} className={cn("rounded-xl border overflow-hidden transition-colors", isOpen ? "border-[#c9a227]/50 bg-card" : "border-border bg-card/40")}>
            <button
              onClick={() => setOpen(isOpen ? null : s.num)}
              className="w-full flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 text-left"
              aria-expanded={isOpen}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0d1424] border border-[#907521]/40 font-titre text-sm font-semibold text-[#d9b356] shrink-0">
                  {s.num}
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground truncate">{s.meta}</p>
                  <p className="text-sm font-medium truncate">{s.titre}</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 shrink-0">
                {s.arabe && <span dir="rtl" className="font-arabic text-lg text-[#efe0b0]/80 hidden sm:block">{s.arabe}</span>}
                <ChevronDown className={cn("h-4 w-4 text-muted-foreground transition-transform", isOpen && "rotate-180")} aria-hidden />
              </div>
            </button>
            {isOpen && (
              <div className="px-4 sm:px-5 pb-5 border-t border-border/60 pt-1">
                <Prose html={s.html} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ─── Page ───────────────────────────────────────────────────── */

export function BibliothequeView({ initialTab }: { initialTab?: string }) {
  const [tab, setTab] = useState<string>(initialTab ?? "seances");
  return (
    <div className="fade-up mx-auto max-w-4xl px-5 py-12 pb-20">
      <div className="flex items-center gap-3">
        <Library className="h-7 w-7 text-[#d9b356]" aria-hidden />
        <div>
          <p className="text-[#d9b356] tracking-[0.26em] uppercase text-xs">La bibliothèque de référence</p>
          <h1 className="font-titre text-2xl sm:text-3xl font-semibold mt-1">
            Séances, maladies du cœur, livres
          </h1>
        </div>
      </div>

      <Tabs value={tab} onValueChange={setTab} className="mt-8">
        <TabsList className="bg-card/60 border border-border h-auto p-1 flex-wrap">
          <TabsTrigger value="seances" className="gap-1.5 data-[state=active]:text-[#d9b356]">
            <ClipboardList className="h-3.5 w-3.5" aria-hidden /> 12 séances
          </TabsTrigger>
          <TabsTrigger value="maladies" className="gap-1.5 data-[state=active]:text-[#d9b356]">
            <HeartPulse className="h-3.5 w-3.5" aria-hidden /> 27 maladies
          </TabsTrigger>
          <TabsTrigger value="livres" className="gap-1.5 data-[state=active]:text-[#d9b356]">
            <BookMarked className="h-3.5 w-3.5" aria-hidden /> 26 livres
          </TabsTrigger>
        </TabsList>
        <TabsContent value="seances"><SeancesTab /></TabsContent>
        <TabsContent value="maladies"><MaladiesTab /></TabsContent>
        <TabsContent value="livres"><LivresTab /></TabsContent>
      </Tabs>

      <div className="mt-8 rounded-xl border border-[#c96a5e]/40 bg-[#c96a5e]/8 p-4 flex gap-3">
        <AlertTriangle className="h-4 w-4 text-[#e08b7e] shrink-0 mt-0.5" aria-hidden />
        <p className="text-xs text-[#e0b4ad] leading-relaxed">
          <b>Triage de sécurité :</b> ces fiches accompagnent un chemin spirituel — elles ne remplacent
          jamais un avis médical ou une psychothérapie. En cas de détresse lourde, le clinicien passe
          en première ligne.
        </p>
      </div>
    </div>
  );
}
