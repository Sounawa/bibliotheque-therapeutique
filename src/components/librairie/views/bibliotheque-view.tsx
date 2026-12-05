"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { useQuery } from "@tanstack/react-query";
import { AlertTriangle, BookMarked, ChevronDown, ChevronLeft, ChevronRight, HeartPulse, Library, ClipboardList, MoonStar, Sparkle, Repeat } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { fetchJson, type Chapitre, type Livre as LivreT } from "@/lib/api";
import { useNav, useVoie } from "@/lib/store";
import { Prose, InlineHtml, stripInline } from "@/components/librairie/prose";
import { QueryError } from "@/components/librairie/query-retry";
import { cn } from "@/lib/utils";

/** Abonnement vide — utilisé avec useSyncExternalStore pour détecter le montage (garde d'hydratation). */
const emptySubscribe = () => () => {};

/* ─── Lecteur de livre ───────────────────────────────────────── */

function LivreReader({ livre, onClose }: { livre: LivreT; onClose: () => void }) {
  const chapitres: Chapitre[] = useMemo(() => {
    try { return JSON.parse(livre.chapitres || "[]"); } catch { return []; }
  }, [livre.chapitres]);
  const [idx, setIdx] = useState<number>(-1); // -1 = page de garde

  const isGarde = idx === -1;
  const chap = idx >= 0 ? chapitres[idx] : null;
  const total = chapitres.length;

  return (
    <div className="pt-6">
      <button
        onClick={onClose}
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-[#d9b356] transition-colors -ml-2 mb-4"
        aria-label="Revenir à tous les livres"
      >
        <ChevronLeft className="h-4 w-4" aria-hidden /> Tous les livres
      </button>

      <article className="rounded-2xl border border-[#907521]/40 bg-card/60 overflow-hidden">
        {/* bandeau du livre */}
        <div className="p-5 sm:p-6 border-b border-border/60">
          <div className="flex items-start justify-between gap-3 flex-wrap">
            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#cbb98a]">{livre.cat}</p>
              <h2 className="font-titre text-2xl sm:text-3xl font-semibold mt-1 leading-snug">{livre.titre}</h2>
            </div>
            <div className="flex flex-col items-end gap-1.5 shrink-0">
              <Badge variant="outline" className={livre.voie === "musulman" ? "border-[#c9a227]/50 text-[#d9b356]" : "border-[#d97e5e]/50 text-[#e8a184]"}>
                {livre.voie === "musulman" ? "Voie musulmane" : "Voie universelle"}
              </Badge>
              <Badge variant="outline" className="border-[#66bb6a]/50 text-[#8fd494]">
                <BookOpenIcon /> {total} chapitres · lecture en ligne
              </Badge>
            </div>
          </div>
        </div>

        {/* sommaire */}
        <nav className="px-5 sm:px-6 py-4 border-b border-border/60" aria-label="Sommaire du livre">
          <p className="text-xs uppercase tracking-[0.2em] text-[#d9b356] mb-3">Sommaire</p>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setIdx(-1)}
              aria-current={isGarde ? "true" : undefined}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                isGarde ? "border-[#c9a227] bg-[#c9a227]/12 text-[#d9b356]" : "border-border text-muted-foreground hover:text-[#d9b356] hover:border-[#907521]"
              )}
            >
              Présentation
            </button>
            {chapitres.map((c, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                aria-current={idx === i ? "true" : undefined}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-semibold max-w-full truncate transition-colors",
                  idx === i ? "border-[#c9a227] bg-[#c9a227]/12 text-[#d9b356]" : "border-border text-muted-foreground hover:text-[#d9b356] hover:border-[#907521]"
                )}
              >
                {i + 1}. {c.titre.length > 34 ? c.titre.slice(0, 33) + "…" : c.titre}
              </button>
            ))}
          </div>
        </nav>

        {/* contenu */}
        <div className="p-5 sm:p-7">
          {isGarde ? (
            <div className="space-y-5">
              <Prose html={livre.resume} />
              <div className="rounded-xl border border-[#907521]/30 bg-[#0d1424]/60 p-4">
                <p className="text-xs text-[#cbb98a] leading-relaxed">
                  <b className="text-[#d9b356]">Mode de lecture :</b> un chapitre par jour ou par semaine — le livre se
                  tient par la régularité, pas par le marathon. Les sommaires ci-dessus sont réels : cliquez pour lire
                  en ligne, dans l’ordre, sans rien télécharger.
                </p>
              </div>
              {chapitres.length > 0 && (
                <button
                  onClick={() => setIdx(0)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#c9a227] px-6 py-3 text-sm font-semibold text-[#0a0f1c] hover:bg-[#d9b356] transition-colors"
                >
                  <BookOpenIcon /> Commencer la lecture — chapitre 1
                </button>
              )}
            </div>
          ) : chap ? (
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#cbb98a] mb-1.5">
                Chapitre {idx + 1} sur {total}
              </p>
              <h3 className="font-titre text-xl font-semibold text-[#efe0b0] mb-5">{chap.titre}</h3>
              <Prose html={chap.html} />
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">Chapitre indisponible.</p>
          )}
        </div>

        {/* navigation chapitre */}
        {!isGarde && chap && (
          <div className="flex items-center justify-between gap-3 px-5 sm:px-7 py-4 border-t border-border/60">
            <button
              onClick={() => setIdx((v) => (v > 0 ? v - 1 : v))}
              disabled={idx === 0}
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs font-semibold text-muted-foreground hover:text-[#d9b356] hover:border-[#907521] transition-colors disabled:opacity-40 disabled:pointer-events-none"
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden /> Précédent
            </button>
            <span className="text-[11px] text-muted-foreground tabular-nums">{idx + 1} / {total}</span>
            <button
              onClick={() => setIdx((v) => (v < total - 1 ? v + 1 : v))}
              disabled={idx === total - 1}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#907521] px-4 py-2 text-xs font-semibold text-[#d9b356] hover:bg-[#907521]/15 transition-colors disabled:opacity-40 disabled:pointer-events-none"
            >
              Suivant <ChevronRight className="h-3.5 w-3.5" aria-hidden />
            </button>
          </div>
        )}
      </article>
    </div>
  );
}

function BookOpenIcon() {
  return <BookMarked className="h-3.5 w-3.5" aria-hidden />;
}

/* ─── Les livres : 26 musulmans + 26 universels ─────────────── */

type VoieL = "musulman" | "universel";

function LivresTab() {
  const { data, isLoading, isError, refetch } = useQuery({ queryKey: ["livres"], queryFn: fetchJson.livres });
  const [openId, setOpenId] = useState<number | null>(null);
  // Voie globale persistée — garde d'hydratation : useSyncExternalStore rend la voie par défaut
  // côté serveur ET pendant l'hydratation, puis bascule sur la valeur réelle du store après montage.
  const voieStore = useVoie((s) => s.voie);
  const setVoie = useVoie((s) => s.setVoie);
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const voie = mounted ? voieStore : "musulman";
  // Ouverture directe du lecteur depuis la recherche : view.openId = id du livre
  const viewOpenId = useNav((s) => (s.view.name === "bibliotheque" ? s.view.openId ?? null : null));
  const handledViewId = useRef<string | null>(null);
  const open = (data ?? []).find((l) => l.id === openId) ?? null;

  // Au montage (venue de la recherche) : si view.openId correspond à un livre, on ouvre
  // son lecteur directement et on aligne la voie globale sur celle du livre.
  // Les mises à jour d'état sont appliquées après le paint (requestAnimationFrame),
  // jamais synchroniquement dans le corps de l'effet (règle react-hooks/set-state-in-effect).
  useEffect(() => {
    if (!viewOpenId || !data || handledViewId.current === viewOpenId) return;
    const id = Number(viewOpenId);
    const target = data.find((l) => l.id === id);
    if (!target) return;
    const raf = requestAnimationFrame(() => {
      handledViewId.current = viewOpenId;
      setVoie(target.voie as VoieL);
      setOpenId(target.id);
    });
    return () => cancelAnimationFrame(raf);
  }, [viewOpenId, data, setVoie]);

  if (isError && !data) return <div className="pt-6"><QueryError onRetry={() => refetch()} label="la bibliothèque" /></div>;
  if (isLoading) return <div className="space-y-3 pt-6">{Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-20 rounded-xl" />)}</div>;
  if (open) return <LivreReader livre={open} onClose={() => setOpenId(null)} />;

  const filtres = (data ?? []).filter((l) => l.voie === voie);
  const nbMus = (data ?? []).filter((l) => l.voie === "musulman").length;
  const nbUni = (data ?? []).filter((l) => l.voie === "universel").length;
  const cats = [...new Set(filtres.map((l) => l.cat))];
  return (
    <div className="pt-6 space-y-6">
      {/* toggle de voie */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div
          className="inline-flex rounded-full border border-border bg-card/60 p-1"
          role="tablist"
          aria-label="Choisir la voie des livres"
        >
          <button
            role="tab"
            aria-selected={voie === "musulman"}
            onClick={() => setVoie("musulman")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors",
              voie === "musulman" ? "bg-[#c9a227]/15 text-[#d9b356]" : "text-muted-foreground hover:text-foreground"
            )}
          >
            <MoonStar className="h-3.5 w-3.5" aria-hidden /> Voie musulmane <span className="opacity-70">· {nbMus}</span>
          </button>
          <button
            role="tab"
            aria-selected={voie === "universel"}
            onClick={() => setVoie("universel")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors",
              voie === "universel" ? "bg-[#d97e5e]/15 text-[#e8a184]" : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Sparkle className="h-3.5 w-3.5" aria-hidden /> Voie universelle <span className="opacity-70">· {nbUni}</span>
          </button>
        </div>
        <p className="text-[11px] text-muted-foreground max-w-md leading-relaxed">
          {voie === "musulman"
            ? `${nbMus} livres ancrés dans la tradition — tadabbur, thèmes coraniques, paroles de lumière, écoute de la récitation. Chaque livre a son jumeau séculier dans l'autre voie.`
            : `${nbUni} livres jumeaux séculiers — lecture lente, thèmes thérapeutiques, mots qui soignent, voix et souffle. Zéro prérequis religieux, même exigence de fond.`}
        </p>
      </div>

      {cats.map((cat) => (
        <section key={cat}>
          <h3 className="font-titre text-lg font-semibold text-[#d9b356] mb-3">{cat}</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {filtres.filter((l) => l.cat === cat).map((l) => {
              const { nbCh, minutes } = (() => {
                try {
                  const chaps = JSON.parse(l.chapitres || "[]") as Chapitre[];
                  const chars = chaps.reduce((s, c) => s + (c.html || "").length, 0);
                  return { nbCh: chaps.length, minutes: Math.max(10, Math.round(chars / 1400 / 5) * 5) };
                } catch { return { nbCh: 0, minutes: 0 }; }
              })();
              const jumelle = l.paire ? (data ?? []).find((x) => x.id === l.paire) : null;
              return (
                <div key={l.id} className="flex flex-col">
                  <button
                    onClick={() => setOpenId(l.id)}
                    className="group text-left rounded-xl border border-border bg-card/50 p-4 hover:border-[#c9a227]/70 transition-colors flex-1"
                    aria-label={`Lire « ${l.titre} » en ligne — ${nbCh} chapitres, ${minutes} minutes de lecture`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-sm font-semibold leading-snug group-hover:text-[#d9b356] transition-colors">{l.titre}</h4>
                      <span className="inline-flex items-center gap-1 shrink-0 rounded-full border border-[#66bb6a]/40 bg-[#66bb6a]/10 px-2 py-0.5 text-[10px] font-semibold text-[#8fd494]">
                        <BookOpenIcon /> {nbCh} ch. · {minutes} min
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed line-clamp-4">{stripInline(l.resume)}</p>
                    <p className="text-[11px] text-[#d9b356] mt-2.5 font-semibold inline-flex items-center gap-1">
                      Lire en ligne <ChevronRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" aria-hidden />
                    </p>
                  </button>
                  {jumelle && (
                    <button
                      onClick={() => { setVoie(jumelle.voie as VoieL); setOpenId(jumelle.id); }}
                      className="mt-1.5 text-[11px] text-muted-foreground hover:text-[#d9b356] transition-colors inline-flex items-center gap-1 px-1"
                    >
                      <Repeat className="h-3 w-3" aria-hidden /> Lire la jumelle {jumelle.voie === "musulman" ? "musulmane" : "universelle"} : « {jumelle.titre} »
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

/* ─── Maladies du cœur (musulman) & mécanismes (universel) ────── */

function MaladiesTab() {
  const { data, isLoading, isError, refetch } = useQuery({ queryKey: ["maladies"], queryFn: fetchJson.maladies });
  // Voie globale persistée — même garde d'hydratation que les autres onglets.
  const voieStore = useVoie((s) => s.voie);
  const setVoie = useVoie((s) => s.setVoie);
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const voie = mounted ? voieStore : "musulman";
  const isMus = voie === "musulman";
  // Ouverture depuis la recherche : view.openId = "m-<id>" → repère la fiche et l'amène à l'écran
  const viewOpenId = useNav((s) => (s.view.name === "bibliotheque" ? s.view.openId ?? null : null));
  const [highlightId, setHighlightId] = useState<number | null>(null);
  const handledViewId = useRef<string | null>(null);

  // Au montage (venue de la recherche) : si view.openId correspond à une maladie,
  // on défile jusqu'à sa fiche et on la met en évidence quelques secondes.
  // Si la fiche appartient à l'autre voie, on bascule d'abord la voie globale.
  // Updates d'état dans requestAnimationFrame (hors corps synchrone de l'effet).
  useEffect(() => {
    if (!viewOpenId || !viewOpenId.startsWith("m-") || !data || handledViewId.current === viewOpenId) return;
    const id = Number(viewOpenId.slice(2));
    const target = data.find((m) => m.id === id);
    if (!target) return;
    const raf = requestAnimationFrame(() => {
      handledViewId.current = viewOpenId;
      if (target.voie !== voie) setVoie(target.voie as "musulman" | "universel");
      setHighlightId(id);
      document.getElementById(`maladie-${id}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    const fade = setTimeout(() => setHighlightId(null), 6000);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(fade);
    };
  }, [viewOpenId, data, voie, setVoie]);

  if (isError && !data) return <div className="pt-6"><QueryError onRetry={() => refetch()} label="les maladies du cœur" /></div>;
  if (isLoading) return <div className="space-y-3 pt-6">{Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-24 rounded-xl" />)}</div>;
  const byVoie = (data ?? []).filter((m) => m.voie === voie);
  const cats = [...new Set(byVoie.map((m) => m.categorie))];
  const nbMus = (data ?? []).filter((m) => m.voie === "musulman").length;
  const nbUni = (data ?? []).filter((m) => m.voie === "universel").length;
  return (
    <div className="pt-6 space-y-8">
      {/* Toggle voie — même bascule persistée que livres et séances */}
      <div className="inline-flex rounded-full border border-border p-1 gap-1" role="tablist" aria-label="Choix de la voie">
        <button
          role="tab"
          aria-selected={isMus}
          onClick={() => setVoie("musulman")}
          className={cn(
            "rounded-full px-4 py-1.5 text-xs font-semibold transition-colors",
            isMus ? "bg-[#c9a227]/15 text-[#d9b356] border border-[#c9a227]/60" : "text-muted-foreground hover:text-foreground border border-transparent"
          )}
        >
          Maladies du cœur · {nbMus}
        </button>
        <button
          role="tab"
          aria-selected={!isMus}
          onClick={() => setVoie("universel")}
          className={cn(
            "rounded-full px-4 py-1.5 text-xs font-semibold transition-colors",
            !isMus ? "bg-[#E8A184]/15 text-[#E8A184] border border-[#D97E5E]/60" : "text-muted-foreground hover:text-foreground border border-transparent"
          )}
        >
          Mécanismes universels · {nbUni}
        </button>
      </div>
      <p className="text-xs text-muted-foreground leading-relaxed">
        {isMus
          ? "Catalogue des maladies du cœur avec remèdes — le tableau de triage de sécurité reste la première porte : waswas > 1 h/jour, substances, dépression modérée et plus → clinicien d'abord."
          : "Catalogue des mécanismes universels avec remèdes — la même grille de lecture en langage séculier : chaque mécanisme humain a sa jumelle réécrite, au même num, dans l'autre voie. Le triage de sécurité reste la première porte : angoisse persistante, substances, dépression → clinicien d'abord."}
      </p>
      {cats.map((cat) => (
        <section key={cat}>
          <h3 className={cn("font-titre text-lg font-semibold capitalize mb-3", isMus ? "text-[#d9b356]" : "text-[#E8A184]")}>
            {isMus ? `Maladies de la ${cat}` : `Mécanismes de la ${cat.split(" — ")[0]}`}
          </h3>
          <div className="space-y-3">
            {byVoie.filter((m) => m.categorie === cat).map((m) => (
              <div
                key={m.id}
                id={`maladie-${m.id}`}
                className={cn(
                  "rounded-xl border bg-card/50 p-4 sm:p-5 transition-colors",
                  highlightId === m.id
                    ? isMus ? "border-[#c9a227]/70 bg-card ring-1 ring-[#c9a227]/40" : "border-[#D97E5E]/70 bg-card ring-1 ring-[#D97E5E]/40"
                    : "border-border"
                )}
              >
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-2.5">
                    <span className={cn(
                      "inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#0d1424] border text-[11px] font-semibold tabular-nums",
                      isMus ? "border-[#907521]/40 text-[#d9b356]" : "border-[#D97E5E]/40 text-[#E8A184]"
                    )}>
                      {m.num}
                    </span>
                    <h4 className="text-sm font-semibold">{m.nom}</h4>
                  </div>
                  {m.arabe && <span dir="rtl" className="font-arabic text-xl text-[#efe0b0]/90">{m.arabe}</span>}
                </div>
                <div className="text-xs text-muted-foreground mt-2.5 leading-relaxed [&_strong]:text-foreground [&_strong]:font-semibold">
                  <InlineHtml html={m.description} />
                </div>
                <p className="text-xs mt-2.5 text-[#8fd494] flex gap-1.5 leading-relaxed">
                  <span className="uppercase tracking-wider text-[#66bb6a] shrink-0 font-semibold">Remède</span>
                  <span className="text-[#b9d8bd] [&_strong]:text-[#c5e0ca] [&_strong]:font-semibold [&_br]:content-['']">
                    <InlineHtml html={m.remede} />
                  </span>
                </p>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

/* ─── Les séances : 12 musulmanes + 12 universelles ─────────── */

type Voie = "musulman" | "universel";

function SeancesTab() {
  const [open, setOpen] = useState<number | null>(1);
  // Voie globale persistée (même source que l'onglet livres et les masterclass) —
  // garde d'hydratation via useSyncExternalStore (voie par défaut rendue pendant l'hydratation).
  const voieStore = useVoie((s) => s.voie);
  const setVoie = useVoie((s) => s.setVoie);
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const voie = mounted ? voieStore : "musulman";
  const navigate = useNav((s) => s.navigate);
  const { data, isLoading, isError, refetch } = useQuery({ queryKey: ["seances"], queryFn: fetchJson.seances });

  // Au montage depuis la recherche : view.openId = "s-<id de séance>" → ouvre l'accordéon
  // correspondant (l'accordéon est indexé par num et par voie, on aligne donc les deux).
  // Updates d'état dans requestAnimationFrame (hors corps synchrone de l'effet).
  const viewOpenId = useNav((s) => (s.view.name === "bibliotheque" ? s.view.openId ?? null : null));
  const handledViewId = useRef<string | null>(null);
  useEffect(() => {
    if (!viewOpenId || !viewOpenId.startsWith("s-") || !data || handledViewId.current === viewOpenId) return;
    const target = data.find((s) => s.id === Number(viewOpenId.slice(2)));
    if (!target) return;
    const raf = requestAnimationFrame(() => {
      handledViewId.current = viewOpenId;
      setVoie(target.voie as Voie);
      setOpen(target.num);
    });
    return () => cancelAnimationFrame(raf);
  }, [viewOpenId, data, setVoie]);

  if (isError && !data) return <div className="pt-6"><QueryError onRetry={() => refetch()} label="les séances" /></div>;
  if (isLoading) return <div className="space-y-3 pt-6">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-16 rounded-xl" />)}</div>;

  const seances = (data ?? []).filter((s) => s.voie === voie);
  const nbUni = (data ?? []).filter((s) => s.voie === "universel").length;
  const nbMus = (data ?? []).filter((s) => s.voie === "musulman").length;

  return (
    <div className="pt-6">
      {/* toggle de voie */}
      <div className="flex items-center justify-between gap-3 flex-wrap mb-5">
        <div
          className="inline-flex rounded-full border border-border bg-card/60 p-1"
          role="tablist"
          aria-label="Choisir la voie des séances"
        >
          <button
            role="tab"
            aria-selected={voie === "musulman"}
            onClick={() => setVoie("musulman")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors",
              voie === "musulman" ? "bg-[#c9a227]/15 text-[#d9b356]" : "text-muted-foreground hover:text-foreground"
            )}
          >
            <MoonStar className="h-3.5 w-3.5" aria-hidden /> Voie musulmane <span className="opacity-70">· {nbMus}</span>
          </button>
          <button
            role="tab"
            aria-selected={voie === "universel"}
            onClick={() => setVoie("universel")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors",
              voie === "universel" ? "bg-[#d97e5e]/15 text-[#e8a184]" : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Sparkle className="h-3.5 w-3.5" aria-hidden /> Voie universelle <span className="opacity-70">· {nbUni}</span>
          </button>
        </div>
        <p className="text-[11px] text-muted-foreground max-w-md leading-relaxed">
          {voie === "musulman"
            ? "24 séances accompagnées en deux cycles — les 12 vertus du cœur (versets, dhikr, duʿā) puis les 12 plaies reliées aux protocoles cliniques. Pour qui pratique un chemin religieux."
            : "24 séances jumelles séculières en deux cycles — même structure, même exigence, zéro référence religieuse. Pour toute personne sans pratique ou d'une autre tradition."}
        </p>
      </div>

      <div className="space-y-3">
        {/* couverture vs les 4 thérapies */}
        <div className="rounded-xl border border-[#907521]/40 bg-card/60 p-4 sm:p-5">
          <p className="text-xs font-semibold text-[#d9b356] uppercase tracking-[0.16em]">Ce que les 48 séances couvrent — les deux cycles</p>
          <p className="text-[11px] text-muted-foreground leading-relaxed mt-2">
            Cycle 1 (séances 1-12) : les vertus — construire le cœur. Cycle 2 (séances 13-24) : les plaies —
            chaque famille clinique des quatre thérapies a sa séance accompagnée, reliée à son protocole.
          </p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {[
              {
                t: "Qalb Salim — le socle (cycle 1)",
                c: "Séances 1-12 : hébétement, confiance, patience, gratitude, humilité, sincérité, contemplation, ancrage, examen, attachements, pardon, cœur sain.",
                slug: "qalb-salim-guide",
              },
              {
                t: "Madārij al-Qalb — l'apaisement",
                c: "Séances 13 (trauma), 14 (anxiété), 19 (peur) + protocoles A/V, B/W, G/AB et le manuel dédié.",
                slug: "madarij-manuel",
              },
              {
                t: "Comptabilité du Cœur — la faute",
                c: "Séances 23 (culpabilité), 24 (honte), 9 (examen) + protocoles K/AG et le livre « Culpabilité et retour ».",
                slug: "comptabilite-manuel",
              },
              {
                t: "L'Alchimie du Miroir — la profondeur",
                c: "Séances 15 (dépression), 16 (colère), 17 (estime), 18 (deuil), 20 (solitude), 21 (addiction), 22 (burnout) + protocoles C/X, D/Y, E/Z, F/AA, H/AC, I/AE, J/AF.",
                slug: "alchimie-therapie",
              },
            ].map((x) => (
              <div key={x.slug} className="rounded-lg border border-border bg-card/40 p-3">
                <p className="text-xs font-semibold text-[#efe0b0]">{x.t}</p>
                <p className="text-[11px] text-muted-foreground leading-relaxed mt-1">{x.c}</p>
                <button
                  onClick={() => navigate({ name: "article", slug: x.slug })}
                  className="mt-2 text-[11px] font-semibold text-[#d9b356] hover:text-[#efe0b0] transition-colors inline-flex items-center gap-1"
                >
                  Ouvrir le manuel <ChevronRight className="h-3 w-3" aria-hidden />
                </button>
              </div>
            ))}
          </div>
        </div>

        {seances.map((s) => {
          const isCycle2 = s.num > 12;
          const prev = seances[seances.indexOf(s) - 1];
          const showCycle2Header = isCycle2 && (!prev || prev.num <= 12);
          const showCycle1Header = !isCycle2 && seances.indexOf(s) === 0;
          const isOpen = open === s.num && voie === (s.voie as Voie);
          return (
            <div key={s.id} className="contents">
              {showCycle1Header && (
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d9b356] pt-2 flex items-center gap-2">
                  <span className="inline-flex h-5 items-center rounded-full border border-[#c9a227]/50 bg-[#c9a227]/10 px-2">Cycle 1</span>
                  Les 12 vertus — construire le cœur
                </p>
              )}
              {showCycle2Header && (
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#e8a184] pt-4 flex items-center gap-2">
                  <span className="inline-flex h-5 items-center rounded-full border border-[#d97e5e]/50 bg-[#d97e5e]/10 px-2">Cycle 2</span>
                  Les 12 plaies — chaque protocole a sa séance
                </p>
              )}
            <div className={cn("rounded-xl border overflow-hidden transition-colors", isOpen ? "border-[#c9a227]/50 bg-card" : "border-border bg-card/40")}>
              <button
                onClick={() => setOpen(isOpen ? null : s.num)}
                className="w-full flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 text-left"
                aria-expanded={isOpen}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className={cn("inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0d1424] border font-titre text-sm font-semibold shrink-0", voie === "musulman" ? "border-[#907521]/40 text-[#d9b356]" : "border-[#d97e5e]/40 text-[#e8a184]")}>
                    {s.num}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground truncate">{s.meta}</p>
                    <p className="text-sm font-medium truncate">{s.titre}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 shrink-0">
                  {s.arabe && <span dir="rtl" className="font-arabic text-lg text-[#efe0b0]/80 hidden sm:block">{s.arabe}</span>}
                  {s.paire && (
                    <span className="hidden md:inline-flex items-center rounded-full border border-[#66bb6a]/40 text-[9px] font-semibold text-[#8fd494] px-2 py-0.5">
                      jumelle {s.voie === "musulman" ? "universelle" : "musulmane"} · n° {s.num}
                    </span>
                  )}
                  <ChevronDown className={cn("h-4 w-4 text-muted-foreground transition-transform", isOpen && "rotate-180")} aria-hidden />
                </div>
              </button>
              {isOpen && (
                <div className="px-4 sm:px-5 pb-5 border-t border-border/60 pt-1">
                  <Prose html={s.html} />
                </div>
              )}
            </div>
            </div>
          );
        })}
      </div>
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
            <ClipboardList className="h-3.5 w-3.5" aria-hidden /> 48 séances (2 cycles × 2 voies)
          </TabsTrigger>
          <TabsTrigger value="maladies" className="gap-1.5 data-[state=active]:text-[#d9b356]">
            <HeartPulse className="h-3.5 w-3.5" aria-hidden /> 54 fiches (2 voies)
          </TabsTrigger>
          <TabsTrigger value="livres" className="gap-1.5 data-[state=active]:text-[#d9b356]">
            <BookMarked className="h-3.5 w-3.5" aria-hidden /> 52 livres (2 voies)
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
