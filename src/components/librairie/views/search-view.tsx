"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, SearchX } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { fetchJson } from "@/lib/api";
import { useNav } from "@/lib/store";
import { Badge } from "@/components/ui/badge";

const TYPE_LABEL: Record<string, { label: string; cls: string }> = {
  masterclass: { label: "Masterclass", cls: "border-[#c9a227]/70 text-[#d9b356] bg-[#c9a227]/10" },
  podcast: { label: "Podcast", cls: "border-[#c9a227]/60 text-[#d9b356]" },
  formation: { label: "Formation", cls: "border-[#6699bb]/60 text-[#94c1dd]" },
  verset: { label: "Verset", cls: "border-[#66bb6a]/60 text-[#8fd494]" },
  protocole: { label: "Protocole", cls: "border-[#d97e5e]/60 text-[#e8a184]" },
  carte: { label: "Carte", cls: "border-[#b78ce0]/60 text-[#cfaeec]" },
  maladie: { label: "Maladie", cls: "border-[#c96a5e]/60 text-[#e0b4ad]" },
  seance: { label: "Séance", cls: "border-[#907521]/60 text-[#cbb98a]" },
  article: { label: "Lecture", cls: "border-border text-muted-foreground" },
  livre: { label: "Livre", cls: "border-border text-muted-foreground" },
};

function routeToView(route: string): any {
  const [head, arg] = route.split("/");
  switch (head) {
    case "masterclass": return { name: "masterclass", slug: arg };
    case "podcast": return { name: "episode", id: arg };
    case "formation-episode": return { name: "formation-episode", id: arg };
    case "article": return { name: "article", slug: arg };
    case "versets": return { name: "versets" };
    case "protocoles": return { name: "protocoles" };
    case "cartographie": return { name: "cartographie" };
    case "maladies": return { name: "bibliotheque", tab: "maladies" };
    case "seances": return { name: "bibliotheque", tab: "seances" };
    case "bibliotheque": return { name: "bibliotheque", tab: "livres" };
    default: return { name: "home" };
  }
}

export function SearchView({ initialQuery }: { initialQuery?: string }) {
  const [q, setQ] = useState(initialQuery ?? "");
  const [submitted, setSubmitted] = useState(initialQuery ?? "");
  const navigate = useNav((s) => s.navigate);
  const { data: boot } = useQuery({ queryKey: ["bootstrap"], queryFn: fetchJson.bootstrap });

  const { data, isFetching } = useQuery({
    queryKey: ["search", submitted],
    queryFn: () => fetchJson.search(submitted),
    enabled: submitted.trim().length >= 2,
  });

  return (
    <div className="fade-up mx-auto max-w-3xl px-5 py-12 pb-20">
      <p className="text-[#d9b356] tracking-[0.26em] uppercase text-xs">Recherche globale</p>
      <h1 className="font-titre text-2xl sm:text-3xl font-semibold mt-2">Chercher dans toute la bibliothèque</h1>
      <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
        {boot
          ? `${boot.stats.podcastEpisodes} épisodes de podcast, ${boot.stats.formationEpisodes} épisodes de formation, ${boot.stats.masterclasses} masterclass, ${boot.stats.versets} versets, ${boot.stats.protocoles} protocoles, ${boot.stats.cartes} cartes, ${boot.stats.maladies} maladies, ${boot.stats.seances} séances, ${boot.stats.livres} livres, les articles — tout est indexé.`
          : "Masterclass, épisodes, versets, protocoles, cartes, maladies, séances, livres, articles — tout est indexé."}
      </p>

      <form
        className="mt-6 relative"
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(q);
        }}
      >
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-[#d9b356]" aria-hidden />
        <Input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Ex : tawakkul, waswas, colère, deuil, 65:3, التوبة…"
          className="pl-11 h-12 bg-card/70 text-base"
          aria-label="Requête de recherche"
          autoFocus
        />
      </form>

      {submitted.trim().length >= 2 && (
        <p className="text-xs text-muted-foreground mt-4">
          {isFetching ? "Recherche…" : `${data?.total ?? 0} résultat(s) pour « ${submitted} »`}
        </p>
      )}

      {isFetching && (
        <div className="mt-5 space-y-3">
          {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-24 rounded-xl" />)}
        </div>
      )}

      {!isFetching && data && data.hits.length > 0 && (
        <div className="mt-5 space-y-3">
          {data.hits.map((h, i) => {
            const t = TYPE_LABEL[h.type] ?? { label: h.type, cls: "border-border text-muted-foreground" };
            return (
              <button
                key={`${h.type}-${h.id}-${i}`}
                onClick={() => navigate(routeToView(h.route))}
                className="w-full text-left rounded-xl border border-border bg-card/40 hover:bg-card hover:border-[#c9a227]/50 transition-all p-4 sm:p-5"
              >
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant="outline" className={t.cls}>{t.label}</Badge>
                  <span className="text-[11px] text-muted-foreground">{h.subtitle}</span>
                </div>
                <h3 className="text-sm font-semibold mt-2 leading-snug">{h.title}</h3>
                {h.snippet && <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed line-clamp-2">{h.snippet}</p>}
              </button>
            );
          })}
        </div>
      )}

      {!isFetching && submitted.trim().length >= 2 && data && data.hits.length === 0 && (
        <div className="mt-14 text-center">
          <SearchX className="h-10 w-10 text-muted-foreground/40 mx-auto" aria-hidden />
          <p className="text-sm text-muted-foreground mt-3">Aucun résultat. Essayez un autre mot-clé.</p>
        </div>
      )}

      {submitted.trim().length < 2 && (
        <div className="mt-10">
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-3">Suggestions</p>
          <div className="flex flex-wrap gap-2">
            {["tawakkul", "waswas", "colère", "deuil", "gratitude", "Fatiha", "الصبر", "protocole trauma", "adhkar"].map((s) => (
              <button
                key={s}
                onClick={() => {
                  setQ(s);
                  setSubmitted(s);
                }}
                className="rounded-full border border-border px-3.5 py-1.5 text-xs text-muted-foreground hover:border-[#c9a227]/60 hover:text-[#d9b356] transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
