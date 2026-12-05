"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { useQuery } from "@tanstack/react-query";
import { ScrollText, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { fetchJson } from "@/lib/api";
import { useNav, useVoie } from "@/lib/store";
import { QueryError } from "@/components/librairie/query-retry";
import { cn } from "@/lib/utils";

/** Abonnement vide — utilisé avec useSyncExternalStore pour détecter le montage (garde d'hydratation). */
const emptySubscribe = () => () => {};

const ACCENT = {
  musulman: { border: "border-[#c9a227]", text: "text-[#d9b356]", bg: "bg-[#c9a227]/10", ring: "border-[#c9a227]/70 ring-1 ring-[#c9a227]/40", card: "border-[#907521]/40", soft: "text-[#efe0b0]" },
  universel: { border: "border-[#D97E5E]", text: "text-[#E8A184]", bg: "bg-[#E8A184]/10", ring: "border-[#D97E5E]/70 ring-1 ring-[#D97E5E]/40", card: "border-[#D97E5E]/35", soft: "text-[#f2cbb8]" },
} as const;

export function VersetsView() {
  const [theme, setTheme] = useState<string>("all");
  const [q, setQ] = useState("");
  // Voie globale persistée — garde d'hydratation identique aux autres vues.
  const voieStore = useVoie((s) => s.voie);
  const setVoie = useVoie((s) => s.setVoie);
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const voie = mounted ? voieStore : "musulman";
  const acc = ACCENT[voie];

  const { data, isLoading, isError, refetch } = useQuery({ queryKey: ["versets"], queryFn: fetchJson.versets });
  const { data: anc, isLoading: loadingAnc, isError: errorAnc, refetch: refetchAnc } = useQuery({ queryKey: ["ancrages"], queryFn: fetchJson.ancrages });
  const { data: protos } = useQuery({ queryKey: ["protocoles"], queryFn: fetchJson.protocoles });

  // Ouverture depuis la recherche : view.openId = id du verset OU de l'ancrage →
  // amène la carte à l'écran (les deux corpus sont chargés ; si l'id n'existe
  // pas dans le corpus actif, on bascule la voie globale pour l'afficher).
  const viewOpenId = useNav((s) => (s.view.name === "versets" ? s.view.openId ?? null : null));
  const [highlightId, setHighlightId] = useState<number | null>(null);
  const handledViewId = useRef<string | null>(null);

  useEffect(() => {
    if (!viewOpenId || !data || !anc || handledViewId.current === viewOpenId) return;
    // Ids préfixés depuis la recherche : "v-<id>" = verset coranique, "a-<id>" = ancrage universel.
    // Sans préfixe (lien historique) : on tente verset d'abord.
    const match = /^(v-|a-)(\d+)$/.exec(viewOpenId);
    const id = match ? Number(match[2]) : Number(viewOpenId);
    const wantAnch = match ? match[1] === "a-" : !data.versets.some((v) => v.id === id);
    const inVersets = !wantAnch && data.versets.some((v) => v.id === id);
    const inAncrages = wantAnch && anc.ancrages.some((a) => a.id === id);
    if (!inVersets && !inAncrages) return;
    const needVoie = inAncrages ? "universel" : "musulman";
    const raf = requestAnimationFrame(() => {
      handledViewId.current = viewOpenId;
      if (needVoie !== voie) setVoie(needVoie as "musulman" | "universel");
      setHighlightId(id);
      setTheme("all");
      setQ("");
      document.getElementById(`verset-${id}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    const fade = setTimeout(() => setHighlightId(null), 6000);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(fade);
    };
  }, [viewOpenId, data, anc, voie, setVoie]);

  /** Nombre de protocoles qui s'appuient sur chaque verset (lien inversé — voie musulmane seulement) */
  const usage = useMemo(() => {
    const map = new Map<string, number>();
    (protos ?? []).forEach((p) =>
      p.versetRefs.forEach((r) => map.set(r, (map.get(r) ?? 0) + 1))
    );
    return map;
  }, [protos]);

  const normAr = (s: string) => s.replace(/[\u064B-\u065F\u0670\u0640]/g, "");

  const isMus = voie === "musulman";
  const versets = data?.versets ?? [];
  const ancrages = anc?.ancrages ?? [];
  const themes = isMus ? (data?.themes ?? []) : (anc?.themes ?? []);
  const total = isMus ? versets.length : ancrages.length;
  const loading = isMus ? isLoading : loadingAnc;
  const error = isMus ? isError : errorAnc;
  const refetchNow = isMus ? refetch : refetchAnc;

  const filtered = useMemo(() => {
    if (isMus) {
      return versets.filter((v) => {
        if (theme !== "all" && v.theme !== theme) return false;
        if (!q) return true;
        const nq = normAr(q.toLowerCase());
        return normAr(`${v.ref} ${v.theme} ${v.french} ${v.arabic}`.toLowerCase()).includes(nq);
      });
    }
    return ancrages.filter((a) => {
      if (theme !== "all" && a.theme !== theme) return false;
      if (!q) return true;
      return `${a.ref} ${a.theme} ${a.texte} ${a.usage}`.toLowerCase().includes(q.toLowerCase());
    });
  }, [isMus, versets, ancrages, theme, q]);

  return (
    <div className="fade-up mx-auto max-w-4xl px-5 py-12 pb-20">
      <div className="flex items-center gap-3">
        <ScrollText className={cn("h-7 w-7", acc.text)} aria-hidden />
        <div>
          <p className={cn("tracking-[0.26em] uppercase text-xs", acc.text)}>
            {isMus ? "Le corpus des versets" : "Le corpus des ancrages"}
          </p>
          <h1 className="font-titre text-2xl sm:text-3xl font-semibold mt-1">
            {total > 0
              ? `${total} ${isMus ? "versets d'ancrage, référencés" : "ancrages, référencés"}`
              : isMus ? "Les versets d'ancrage" : "Les ancrages"}
          </h1>
        </div>
      </div>
      <p className="text-sm text-muted-foreground mt-4 max-w-2xl leading-relaxed">
        {isMus
          ? "Corpus reconstruit ; texte arabe saisi avec soin en vocalisation courante. Chaque verset est relié aux protocoles de séance qui s'appuient sur lui — deux îlots désormais joints."
          : "Citations réelles et vérifiables — stoïciens, philosophie, sagesse orientale, psychologie, littérature. Chaque ancrage dit aussi comment le servir en séance : une phrase courte qui tient la main quand le conseil n'agit plus."}
      </p>

      {/* Toggle voie — la même bascule persistée que le reste de l'application */}
      <div className="mt-5 inline-flex rounded-full border border-border p-1 gap-1" role="tablist" aria-label="Choix de la voie">
        <button
          role="tab"
          aria-selected={isMus}
          onClick={() => { setVoie("musulman"); setTheme("all"); }}
          className={cn(
            "rounded-full px-4 py-1.5 text-xs font-semibold transition-colors",
            isMus ? "bg-[#c9a227]/15 text-[#d9b356] border border-[#c9a227]/60" : "text-muted-foreground hover:text-foreground border border-transparent"
          )}
        >
          Versets · {data?.versets.length ?? "—"}
        </button>
        <button
          role="tab"
          aria-selected={!isMus}
          onClick={() => { setVoie("universel"); setTheme("all"); }}
          className={cn(
            "rounded-full px-4 py-1.5 text-xs font-semibold transition-colors",
            !isMus ? "bg-[#E8A184]/15 text-[#E8A184] border border-[#D97E5E]/60" : "text-muted-foreground hover:text-foreground border border-transparent"
          )}
        >
          Ancrages universels · {anc?.ancrages.length ?? "—"}
        </button>
      </div>

      <div className="mt-6 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" aria-hidden />
        <Input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={isMus ? "Chercher un verset (référence, thème, traduction, arabe…)" : "Chercher un ancrage (auteur, thème, texte…)"}
          className="pl-9 bg-card/60"
          aria-label={isMus ? "Rechercher un verset" : "Rechercher un ancrage"}
        />
      </div>

      <div className="flex gap-2 flex-wrap mt-3">
        <button
          onClick={() => setTheme("all")}
          className={cn(
            "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
            theme === "all" ? `${acc.border} ${acc.text} ${acc.bg}` : "border-border text-muted-foreground hover:text-foreground"
          )}
        >
          Tout
        </button>
        {themes.map((t) => (
          <button
            key={t}
            onClick={() => setTheme(t)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
              theme === t ? `${acc.border} ${acc.text} ${acc.bg}` : "border-border text-muted-foreground hover:text-foreground"
            )}
          >
            {t}
          </button>
        ))}
      </div>

      {error && <QueryError onRetry={() => refetchNow()} label={isMus ? "le corpus des versets" : "le corpus des ancrages"} />}
      {!error && loading ? (
        <div className="mt-6 space-y-4">
          {Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-40 rounded-xl" />)}
        </div>
      ) : !error && (
        <div className="mt-6 space-y-4">
          {isMus
            ? filtered.map((v) => {
                const used = usage.get(v.ref) ?? 0;
                return (
                  <article
                    key={`v-${v.id}`}
                    id={`verset-${v.id}`}
                    className={cn(
                      "rounded-xl border bg-card/50 p-5 sm:p-6 transition-colors",
                      highlightId === v.id ? acc.ring : acc.card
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
              })
            : filtered.map((a) => (
                <article
                  key={`a-${a.id}`}
                  id={`verset-${a.id}`}
                  className={cn(
                    "rounded-xl border bg-card/50 p-5 sm:p-6 transition-colors",
                    highlightId === a.id ? acc.ring : acc.card
                  )}
                >
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge variant="outline" className="border-[#D97E5E]/50 text-[#E8A184]">{a.ref}</Badge>
                    <Badge variant="outline" className="border-border text-muted-foreground">{a.theme}</Badge>
                  </div>
                  <p className="text-base sm:text-lg leading-relaxed text-[#f2cbb8] mt-4">
                    « {a.texte} »
                  </p>
                  {a.usage && (
                    <p className="text-xs text-muted-foreground mt-3 leading-relaxed border-t border-border/50 pt-3">
                      <span className="font-semibold text-[#E8A184]/80">En séance — </span>
                      {a.usage}
                    </p>
                  )}
                </article>
              ))}
          {filtered.length === 0 && (
            <p className="text-sm text-muted-foreground py-10 text-center">
              {isMus ? "Aucun verset ne correspond." : "Aucun ancrage ne correspond."}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
