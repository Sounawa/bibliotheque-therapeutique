"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ScrollText, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { fetchJson } from "@/lib/api";
import { useNav } from "@/lib/store";
import { QueryError } from "@/components/librairie/query-retry";
import { cn } from "@/lib/utils";

export function VersetsView() {
  const [theme, setTheme] = useState<string>("all");
  const [q, setQ] = useState("");
  const { data, isLoading, isError, refetch } = useQuery({ queryKey: ["versets"], queryFn: fetchJson.versets });
  const { data: protos } = useQuery({ queryKey: ["protocoles"], queryFn: fetchJson.protocoles });

  // Ouverture depuis la recherche : view.openId = id du verset → amène le verset à l'écran
  const viewOpenId = useNav((s) => (s.view.name === "versets" ? s.view.openId ?? null : null));
  const [highlightId, setHighlightId] = useState<number | null>(null);
  const handledViewId = useRef<number | null>(null);

  // Au montage (venue de la recherche) : si view.openId correspond à un verset,
  // on défile jusqu'à sa carte et on la met en évidence quelques secondes.
  // Updates d'état dans requestAnimationFrame (hors corps synchrone de l'effet).
  useEffect(() => {
    if (!viewOpenId || !data || handledViewId.current === viewOpenId) return;
    const target = data.versets.find((v) => v.id === viewOpenId);
    if (!target) return;
    const raf = requestAnimationFrame(() => {
      handledViewId.current = viewOpenId;
      setHighlightId(target.id);
      document.getElementById(`verset-${target.id}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    const fade = setTimeout(() => setHighlightId(null), 6000);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(fade);
    };
  }, [viewOpenId, data]);

  /** Nombre de protocoles qui s'appuient sur chaque verset (lien inversé) */
  const usage = useMemo(() => {
    const map = new Map<string, number>();
    (protos ?? []).forEach((p) =>
      p.versetRefs.forEach((r) => map.set(r, (map.get(r) ?? 0) + 1))
    );
    return map;
  }, [protos]);

  const normAr = (s: string) => s.replace(/[\u064B-\u065F\u0670\u0640]/g, "");

  const filtered = useMemo(() => {
    if (!data) return [];
    return data.versets.filter((v) => {
      if (theme !== "all" && v.theme !== theme) return false;
      if (!q) return true;
      const nq = normAr(q.toLowerCase());
      return normAr(`${v.ref} ${v.theme} ${v.french} ${v.arabic}`.toLowerCase()).includes(nq);
    });
  }, [data, theme, q]);

  return (
    <div className="fade-up mx-auto max-w-4xl px-5 py-12 pb-20">
      <div className="flex items-center gap-3">
        <ScrollText className="h-7 w-7 text-[#d9b356]" aria-hidden />
        <div>
          <p className="text-[#d9b356] tracking-[0.26em] uppercase text-xs">Le corpus des versets</p>
          <h1 className="font-titre text-2xl sm:text-3xl font-semibold mt-1">
            {data?.versets.length ?? 111} versets d&apos;ancrage, référencés
          </h1>
        </div>
      </div>
      <p className="text-sm text-muted-foreground mt-4 max-w-2xl leading-relaxed">
        Corpus reconstruit ; texte arabe saisi avec soin en vocalisation courante. Chaque verset est
        relié aux protocoles de séance qui s&apos;appuient sur lui — deux îlots désormais joints.
      </p>

      <div className="mt-6 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" aria-hidden />
        <Input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Chercher un verset (référence, thème, traduction, arabe…)"
          className="pl-9 bg-card/60"
          aria-label="Rechercher un verset"
        />
      </div>

      <div className="flex gap-2 flex-wrap mt-3">
        <button
          onClick={() => setTheme("all")}
          className={cn(
            "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
            theme === "all" ? "border-[#c9a227] text-[#d9b356] bg-[#c9a227]/10" : "border-border text-muted-foreground hover:text-foreground"
          )}
        >
          Tout
        </button>
        {data?.themes.map((t) => (
          <button
            key={t}
            onClick={() => setTheme(t)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
              theme === t ? "border-[#c9a227] text-[#d9b356] bg-[#c9a227]/10" : "border-border text-muted-foreground hover:text-foreground"
            )}
          >
            {t}
          </button>
        ))}
      </div>

      {isError && <QueryError onRetry={() => refetch()} label="le corpus des versets" />}
      {!isError && isLoading ? (
        <div className="mt-6 space-y-4">
          {Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-40 rounded-xl" />)}
        </div>
      ) : !isError && (
        <div className="mt-6 space-y-4">
          {filtered.map((v) => {
            const used = usage.get(v.ref) ?? 0;
            return (
              <article
                key={v.id}
                id={`verset-${v.id}`}
                className={cn(
                  "rounded-xl border bg-card/50 p-5 sm:p-6 transition-colors",
                  highlightId === v.id ? "border-[#c9a227]/70 ring-1 ring-[#c9a227]/40" : "border-[#907521]/40"
                )}
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="border-[#c9a227]/50 text-[#d9b356]">{v.ref}</Badge>
                    <Badge variant="outline" className="border-border text-muted-foreground">{v.theme}</Badge>
                  </div>
                  {used > 0 && (
                    <Badge variant="outline" className="border-[#b78ce0]/50 text-[#cfaeec]">
                      {used} protocole{used > 1 ? "s" : ""}
                    </Badge>
                  )}
                </div>
                <p dir="rtl" lang="ar" className="font-arabic text-xl sm:text-2xl leading-loose text-[#efe0b0] mt-4 text-right">
                  {v.arabic}
                </p>
                <p className="text-sm text-muted-foreground mt-3 leading-relaxed border-t border-border/50 pt-3">
                  {v.french}
                </p>
              </article>
            );
          })}
          {filtered.length === 0 && (
            <p className="text-sm text-muted-foreground py-10 text-center">Aucun verset ne correspond.</p>
          )}
        </div>
      )}
    </div>
  );
}
