"use client";

import { useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { AlertTriangle, ArrowRight, CornerUpLeft, Map, MoonStar, Search, ShieldCheck, Sparkle, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { fetchJson, type Carte } from "@/lib/api";
import { QueryError } from "@/components/librairie/query-retry";
import { InlineHtml } from "@/components/librairie/prose";
import { useQuery } from "@tanstack/react-query";
import { useNav, useVoie } from "@/lib/store";
import { TREE } from "@/lib/cartographie-tree";
import { cn } from "@/lib/utils";

/* ─── Aiguillage interactif (arbre TREE v3) ──────────────────── */

function Aiguillage() {
  const navigate = useNav((s) => s.navigate);
  const [path, setPath] = useState<string[]>(["start"]);

  const node = TREE[path[path.length - 1]] ?? TREE.start;
  const isVerdict = !!node.verdict;

  return (
    <div className="rounded-2xl border border-[#b78ce0]/40 bg-[#0d1424] p-6 sm:p-8">
      <div className="flex items-center justify-between gap-3 mb-5">
        <p className="text-xs uppercase tracking-[0.2em] text-[#cfaeec]">Aiguillage — l&apos;arbre de sécurité</p>
        {path.length > 1 && (
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setPath((p) => p.slice(0, -1))}
            className="text-muted-foreground"
          >
            <CornerUpLeft className="h-3.5 w-3.5 mr-1" aria-hidden /> Retour
          </Button>
        )}
      </div>

      {isVerdict ? (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
          <div className="rounded-xl border border-[#66bb6a]/50 bg-[#66bb6a]/8 p-5">
            <div className="flex items-center gap-2 mb-2">
              <ShieldCheck className="h-5 w-5 text-[#8fd494]" aria-hidden />
              <h3 className="font-titre text-lg font-semibold text-[#a8d9ae]">{node.verdict!.titre}</h3>
            </div>
            <p className="text-sm text-[#cfc7b4] leading-relaxed">{node.verdict!.text}</p>
            {node.verdict!.comb && (
              <p className="text-sm mt-3">
                <b className="text-[#d9b356]">Combinaison :</b> {node.verdict!.comb}
              </p>
            )}
            {node.verdict!.garde && (
              <div className="mt-3 rounded-lg border-l-2 border-[#c96a5e] bg-[#c96a5e]/8 px-3.5 py-2.5 text-xs text-[#e0b4ad] flex gap-2">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5" aria-hidden />
                {node.verdict!.garde}
              </div>
            )}
          </div>

          {node.verdict!.links && node.verdict!.links.length > 0 && (
            <div className="rounded-xl border border-[#b78ce0]/30 bg-[#0a0f1c] p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-[#cfaeec] mb-3">
                Ouvrir les ressources recommandées — voie musulmane ou laïque
              </p>
              <div className="grid gap-2">
                {node.verdict!.links.map((l, i) => (
                  <Button
                    key={i}
                    variant="outline"
                    size="sm"
                    onClick={() => navigate(l.view)}
                    className="justify-start text-left h-auto py-2.5 border-[#b78ce0]/40 text-[#e8e2d4] hover:border-[#b78ce0]/80 hover:bg-[#b78ce0]/10"
                  >
                    <ArrowRight className="h-3.5 w-3.5 mr-2 shrink-0 text-[#cfaeec]" aria-hidden />
                    <span className="text-xs sm:text-sm leading-snug">{l.label}</span>
                  </Button>
                ))}
              </div>
            </div>
          )}

          <Button
            variant="outline"
            onClick={() => setPath(["start"])}
            className="text-[#cfaeec] border-[#b78ce0]/40"
          >
            ↺ Recommencer l&apos;aiguillage
          </Button>
        </motion.div>
      ) : (
        <motion.div key={path.join("/")} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
          <h3 className="font-titre text-xl font-semibold text-foreground mb-5">{node.q}</h3>
          <div className="grid gap-3">
            {node.reps?.map((r, i) => (
              <button
                key={i}
                onClick={() => setPath((p) => [...p, r.go])}
                className="group flex items-center gap-3 rounded-xl border border-border bg-card/60 hover:border-[#b78ce0]/60 hover:bg-card px-4 py-3.5 text-left transition-all"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#b78ce0]/40 text-xs font-semibold text-[#cfaeec] shrink-0">
                  {i + 1}
                </span>
                <span className="text-sm flex-1">{r.t}</span>
                <ArrowRight className="h-4 w-4 text-muted-foreground/40 group-hover:text-[#cfaeec] transition-colors shrink-0" aria-hidden />
              </button>
            ))}
          </div>
        </motion.div>
      )}

      <p className="text-[11px] text-muted-foreground mt-6 leading-relaxed">
        L&apos;arbre mime le raisonnement d&apos;entrée des formations : sécurité d&apos;abord, puis la nature du
        trouble, puis le tempo de l&apos;âme (constante, par vague, effort qui retombe).
      </p>
    </div>
  );
}

/* ─── Cartes ─────────────────────────────────────────────────── */

function CarteCard({ c, onOpen }: { c: Carte; onOpen: (c: Carte) => void }) {
  return (
    <button
      onClick={() => onOpen(c)}
      className="text-left rounded-xl border border-border bg-card/50 hover:border-[#b78ce0]/50 hover:bg-card transition-all p-4 flex flex-col h-full"
    >
      <div className="flex items-center justify-between gap-2">
        <Badge variant="outline" className="border-border text-muted-foreground text-[10px]">{c.cat}</Badge>
        {c.arabe && (
          <span dir="rtl" className="font-arabic text-lg text-[#efe0b0]/90 leading-none">{c.arabe}</span>
        )}
      </div>
      <h3 className="font-titre text-base font-semibold mt-2 leading-snug">{c.nom}</h3>
      <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed line-clamp-3 flex-1 [&_strong]:text-foreground [&_strong]:font-semibold"><InlineHtml html={c.desc} /></p>
      {c.combo && <p className="text-[11px] text-[#d9b356] mt-2.5 truncate">{c.combo}</p>}
    </button>
  );
}

function CarteDialog({ c, onClose }: { c: Carte | null; onClose: () => void }) {
  if (!c) return null;
  return createPortal(
    <div
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm p-0 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Carte ${c.nom}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full sm:max-w-2xl max-h-[88vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl border border-[#b78ce0]/40 bg-[#0d1424] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <Badge variant="outline" className="border-[#b78ce0]/50 text-[#cfaeec]">{c.cat}</Badge>
            <h3 className="font-titre text-2xl font-semibold mt-2">{c.nom}</h3>
            {c.arabe && <p dir="rtl" className="font-arabic text-2xl text-[#d9b356]/90 mt-1">{c.arabe}</p>}
          </div>
          <Button size="icon" variant="ghost" onClick={onClose} aria-label="Fermer" className="shrink-0">
            ✕
          </Button>
        </div>

        <div className="text-sm text-[#cfc7b4] leading-relaxed mt-5 [&_strong]:text-[#efe0b0] [&_strong]:font-semibold"><InlineHtml html={c.desc} /></div>

        {c.combo && (
          <div className="mt-4 rounded-xl border border-[#907521]/50 bg-[#907521]/10 p-4">
            <p className="text-xs uppercase tracking-wider text-[#907521] mb-1">Combinaison</p>
            <p className="text-sm text-[#e2d9c2]">{c.combo}</p>
          </div>
        )}

        {c.garde && (
          <div className="mt-3 rounded-xl border-l-2 border-[#c96a5e] bg-[#c96a5e]/8 px-4 py-3 flex gap-2.5">
            <AlertTriangle className="h-4 w-4 text-[#e08b7e] shrink-0 mt-0.5" aria-hidden />
            <p className="text-xs text-[#e0b4ad] leading-relaxed">
              <b>Garde-fou clinique :</b> {c.garde}
            </p>
          </div>
        )}

        {c.versets.length > 0 && (
          <div className="mt-5">
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-3">
              {c.voie === "universel" ? "Citations d'ancrage" : "Versets d'ancrage"} ({c.versets.length})
            </p>
            <div className="space-y-3">
              {c.versets.map((v, i) => (
                <div key={i} className="rounded-xl border border-[#907521]/40 bg-[#0a0f1c] p-4">
                  {c.voie === "universel" ? (
                    <>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#d9b356]">{v.a}</p>
                      <p className="text-sm text-[#cfc7b4] mt-2 leading-relaxed">{v.f}</p>
                    </>
                  ) : (
                    <>
                      <p dir="rtl" className="font-arabic text-lg leading-loose text-[#efe0b0] text-right">{v.a}</p>
                      <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{v.f}</p>
                    </>
                  )}
                  {(v.ref || v.r) && <p className="text-[11px] text-[#d9b356] mt-2">{v.ref || v.r}</p>}
                </div>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </div>,
    document.body
  );
}

export function CartographieView() {
  const [cat, setCat] = useState<string>("all");
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState<Carte | null>(null);
  const voie = useVoie((s) => s.voie);
  const setVoie = useVoie((s) => s.setVoie);
  const { data, isLoading, isError, refetch } = useQuery({ queryKey: ["cartes"], queryFn: fetchJson.cartes });

  /** strip arabic diacritics for search */
  const normAr = (s: string) => s.replace(/[\u064B-\u065F\u0670\u0640]/g, "");

  const filtered = useMemo(() => {
    if (!data) return [];
    return data.filter((c) => {
      if (c.voie !== voie) return false;
      if (cat !== "all" && c.cat !== cat) return false;
      if (!q) return true;
      const nq = normAr(q.toLowerCase());
      const hay = normAr(
        `${c.nom} ${c.arabe} ${c.desc} ${c.combo} ${c.garde} ${JSON.stringify(c.versets)}`.toLowerCase()
      );
      return hay.includes(nq);
    });
  }, [data, cat, q, voie]);

  const nbMus = useMemo(() => (data ?? []).filter((c) => c.voie === "musulman").length, [data]);
  const nbUni = useMemo(() => (data ?? []).filter((c) => c.voie === "universel").length, [data]);

  const cats = useMemo(() => [...new Set(filtered.map((c) => c.cat))], [filtered]);

  return (
    <div className="fade-up mx-auto max-w-6xl px-5 py-12 pb-20">
      <div className="flex items-center gap-3">
        <Map className="h-7 w-7 text-[#cfaeec]" aria-hidden />
        <div>
          <p className="text-[#cfaeec] tracking-[0.26em] uppercase text-xs">Cartographie du Cœur — v3</p>
          <h1 className="font-titre text-2xl sm:text-3xl font-semibold mt-1">
            Aiguillage &amp; 92 cartes d&apos;états intérieurs
          </h1>
        </div>
      </div>
      {voie === "musulman" && (
        <p dir="rtl" className="font-arabic text-xl text-[#cfaeec]/80 mt-2">خَرِيطَةُ القَلْب — أَيُّ تَشَكُّلٍ لِأَيِّ عِلَّةٍ؟</p>
      )}

      {/* arbre */}
      <div className="mt-8">
        <Aiguillage />
      </div>

      {/* catalogue */}
      <div className="mt-12">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-[#d9b356]" aria-hidden />
          <h2 className="font-titre text-xl font-semibold">Catalogue des états</h2>
          <Badge variant="outline" className="border-border text-muted-foreground">{filtered.length}</Badge>
        </div>
        <p className="text-xs text-muted-foreground mt-2 leading-relaxed max-w-3xl">
          {voie === "musulman"
            ? "Chaque carte indique la porte d'entrée (formation première), la combinaison éventuelle, le garde-fou clinique et les versets associés (arabe, traduction, référence)."
            : "Chaque carte indique la porte d'entrée (protocole ou séance), la combinaison éventuelle, le garde-fou clinique et les citations associées (source, citation, référence)."}
        </p>

        {/* toggle de voie — même pattern que la bibliothèque (livres / séances) */}
        <div className="mt-4 flex items-center justify-between gap-3 flex-wrap">
          <div
            className="inline-flex rounded-full border border-border bg-card/60 p-1"
            role="tablist"
            aria-label="Choisir la voie des cartes"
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
              ? `${nbMus} cartes ancrées dans la tradition — portes de formation, combinaisons canoniques, versets d'ancrage. Chaque carte a sa jumelle séculière dans l'autre voie.`
              : `${nbUni} cartes jumelles séculières — même mécanique thérapeutique (TCC, respiration, exposition, pleine conscience, habitude inverse), zéro prérequis religieux, citations stoïciennes et cliniques.`}
          </p>
        </div>

        <div className="mt-4 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" aria-hidden />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={voie === "musulman"
              ? "Chercher un état (titre, arabe avec ou sans diacritiques, versets…) — ex : colère, غضب, deuil"
              : "Chercher un état (titre, mécanisme, citation…) — ex : colère, rumination, deuil"}
            className="pl-9 bg-card/60"
            aria-label="Rechercher un état intérieur"
          />
        </div>

        <div className="flex gap-2 flex-wrap mt-3">
          <button
            onClick={() => setCat("all")}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
              cat === "all" ? "border-[#b78ce0] text-[#cfaeec] bg-[#b78ce0]/10" : "border-border text-muted-foreground hover:text-foreground"
            )}
          >
            Tout
          </button>
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                cat === c ? "border-[#b78ce0] text-[#cfaeec] bg-[#b78ce0]/10" : "border-border text-muted-foreground hover:text-foreground"
              )}
            >
              {c}
            </button>
          ))}
        </div>

        {isError && <QueryError onRetry={() => refetch()} label="la cartographie" />}
        {!isError && isLoading ? (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 mt-5">
            {Array.from({ length: 9 }).map((_, i) => <Skeleton key={i} className="h-36 rounded-xl" />)}
          </div>
        ) : !isError && (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 mt-5">
            {filtered.map((c) => (
              <CarteCard key={c.id} c={c} onOpen={setSelected} />
            ))}
          </div>
        )}
        {!isError && !isLoading && filtered.length === 0 && (
          <p className="text-sm text-muted-foreground py-10 text-center">Aucune carte ne correspond.</p>
        )}
      </div>

      <CarteDialog c={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
