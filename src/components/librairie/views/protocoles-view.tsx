"use client";

import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowLeftRight,
  ChevronRight,
  ClipboardList,
  Clock,
  FileText,
  Search,
  ShieldAlert,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Prose } from "@/components/librairie/prose";
import { fetchJson } from "@/lib/api";
import { QueryError } from "@/components/librairie/query-retry";
import type { Protocole } from "@/lib/api";
import { useNav, useVoie } from "@/lib/store";
import { cn } from "@/lib/utils";

const FAMILLE_LABEL: Record<string, string> = {
  clinique: "Clinique",
  spirituel: "Spirituel",
  pratique: "Pratique",
};

const PUBLIC_LABEL: Record<string, string> = {
  musulman: "Voie musulmane",
  universel: "Voie universelle",
  ados: "Ados",
  enfants: "Enfants",
};

type Cible = "all" | "musulman" | "universel" | "ados" | "enfants";
type Famille = "all" | "clinique" | "spirituel" | "pratique";

const CIBLES: { key: Cible; label: string }[] = [
  { key: "all", label: "Tout" },
  { key: "musulman", label: "Musulman" },
  { key: "universel", label: "Non-musulman" },
  { key: "ados", label: "Ados (12-17)" },
  { key: "enfants", label: "Enfants (6-11)" },
];

const FAMILLES: { key: Famille; label: string }[] = [
  { key: "all", label: "Toutes" },
  { key: "clinique", label: "Cliniques" },
  { key: "spirituel", label: "Spirituels" },
  { key: "pratique", label: "Pratiques" },
];

function voieOf(p: Protocole): "musulman" | "universel" {
  return p.publicCible === "ados" || p.publicCible === "enfants"
    ? p.paire && p.id < p.paire && ["AD1", "AD2", "AD3", "EN1", "EN2", "EN3"].includes(p.id)
      ? "musulman"
      : p.verset
        ? "musulman"
        : "universel"
    : (p.publicCible as "musulman" | "universel");
}

export function ProtocolesView() {
  const viewOpenId = useNav((s) => (s.view.name === "protocoles" ? s.view.openId ?? null : null));
  // Voie globale persistée : le filtre public suit la voie (musulman ↔ musulman, universel ↔ universel).
  // Aucune marque rendue ne dépend de `voie` au premier paint (le filtre démarre à "all" des deux
  // côtés, l'effet ci-dessous synchronise après le montage) → pas de risque de mismatch SSR.
  const voie = useVoie((s) => s.voie);
  const setVoie = useVoie((s) => s.setVoie);
  const [q, setQ] = useState("");
  const [cible, setCible] = useState<Cible>("all");
  const [famille, setFamille] = useState<Famille>("all");
  const [openId, setOpenId] = useState<string | null>(null);
  const [lastNavId, setLastNavId] = useState<string | null>(null);
  const { data, isLoading, isError, refetch } = useQuery({ queryKey: ["protocoles"], queryFn: fetchJson.protocoles });

  // Synchronisation du filtre public avec la voie globale — au montage et chaque fois que
  // la voie change ailleurs (masterclass, bibliothèque, jumelles…).
  useEffect(() => {
    setCible(voie);
  }, [voie]);

  // Clic sur une chip : musulman/universel = la voie globale (le filtre suit) ;
  // ados/enfants/all restent des filtres locaux qui ne changent pas la voie.
  const pickCible = (key: Cible) => {
    if (key === "musulman" || key === "universel") setVoie(key);
    setCible(key); // couvre aussi le cas où la voie est déjà celle demandée (l'effet ne redéclenche pas)
  };

  // Ouverture directe depuis l'aiguillage (view.openId) — dérivation pendant le rendu
  if (viewOpenId && viewOpenId !== lastNavId && data?.some((p) => p.id === viewOpenId)) {
    setLastNavId(viewOpenId);
    setOpenId(viewOpenId);
  }

  const filtered = useMemo(() => {
    if (!data) return [];
    return data.filter((p) => {
      if (cible !== "all" && p.publicCible !== cible) return false;
      if (famille !== "all" && p.famille !== famille) return false;
      if (q) {
        const blob = `${p.id} ${p.nom} ${p.verset} ${p.consigne} ${p.objectif} ${p.materiel} ${p.trancheAge}`.toLowerCase();
        const inPhases = p.deroule.some((ph) => `${ph.nom} ${ph.corps}`.toLowerCase().includes(q.toLowerCase()));
        if (!blob.includes(q.toLowerCase()) && !inPhases) return false;
      }
      return true;
    });
  }, [data, q, cible, famille]);

  const open = data?.find((p) => p.id === openId) ?? null;
  const openTwin = open?.paire ? data?.find((p) => p.id === open.paire) ?? null : null;

  const countFor = (key: Cible) =>
    data ? (key === "all" ? data.length : data.filter((p) => p.publicCible === key).length) : 0;

  return (
    <div className="fade-up mx-auto max-w-4xl px-5 py-12 pb-20">
      <div className="flex items-center gap-3">
        <FileText className="h-7 w-7 text-[#d9b356]" aria-hidden />
        <div>
          <p className="text-[#d9b356] tracking-[0.26em] uppercase text-xs">Les protocoles</p>
          <h1 className="font-titre text-2xl sm:text-3xl font-semibold mt-1">
            {data?.length ?? 54} protocoles de séance — avec déroulé complet
          </h1>
        </div>
      </div>
      <p className="text-sm text-muted-foreground mt-4 max-w-2xl leading-relaxed">
        Chaque protocole est une séance complète et guidée : objectif, matériel, garde-fous de sécurité
        et déroulé minuté phase par phase, avec les mots à dire. Deux voies à égalité — musulmane et
        universelle — pour les adultes, plus des versions dédiées aux ados et aux enfants.
      </p>

      <div className="mt-6 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" aria-hidden />
        <Input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Chercher un protocole (nom, objectif, phase…)"
          className="pl-9 bg-card/60"
          aria-label="Rechercher un protocole"
        />
      </div>

      <div className="mt-4 flex gap-2 flex-wrap" role="group" aria-label="Filtrer par public">
        {CIBLES.map((c) => (
          <button
            key={c.key}
            onClick={() => pickCible(c.key)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
              cible === c.key
                ? "border-[#c9a227] text-[#d9b356] bg-[#c9a227]/10"
                : "border-border text-muted-foreground hover:text-foreground"
            )}
          >
            {c.label} <span className="opacity-60">{countFor(c.key)}</span>
          </button>
        ))}
      </div>
      <div className="mt-2 flex gap-2 flex-wrap" role="group" aria-label="Filtrer par famille">
        {FAMILLES.map((f) => (
          <button
            key={f.key}
            onClick={() => setFamille(f.key)}
            className={cn(
              "rounded-full border px-3 py-1 text-xs transition-colors",
              famille === f.key
                ? "border-[#907521] text-[#cfc7b4] bg-[#907521]/15"
                : "border-border/70 text-muted-foreground/80 hover:text-foreground"
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      {isError && <QueryError onRetry={() => refetch()} label="les protocoles" />}
      {!isError && isLoading ? (
        <div className="mt-6 space-y-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-xl" />
          ))}
        </div>
      ) : !isError && (
        <div className="mt-6 space-y-3">
          {filtered.map((p) => {
            const voie = voieOf(p);
            return (
              <button
                key={p.id}
                onClick={() => setOpenId(p.id)}
                className="w-full text-left rounded-xl border border-border bg-card/50 p-5 hover:border-[#907521]/60 hover:bg-card transition-colors focus-visible:outline focus-visible:outline-[#c9a227]"
                aria-haspopup="dialog"
              >
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#907521]/50 bg-[#0d1424] font-titre text-sm font-semibold text-[#d9b356]">
                      {p.id}
                    </span>
                    <h2 className="font-titre text-lg font-semibold leading-snug truncate">{p.nom}</h2>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Badge variant="outline" className="border-border text-muted-foreground">
                      <Clock className="h-3 w-3 mr-1" aria-hidden />
                      {p.duree}
                    </Badge>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" aria-hidden />
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-3 flex-wrap">
                  <Badge
                    variant="outline"
                    className={cn(
                      "text-[11px]",
                      voie === "musulman"
                        ? "border-[#907521]/60 text-[#d9b356]"
                        : "border-border text-[#cfc7b4]"
                    )}
                  >
                    {PUBLIC_LABEL[p.publicCible] ?? p.publicCible}
                  </Badge>
                  {(p.publicCible === "ados" || p.publicCible === "enfants") && (
                    <Badge variant="outline" className="text-[11px] border-border text-muted-foreground">
                      {voie === "musulman" ? "Voie musulmane" : "Voie universelle"}
                    </Badge>
                  )}
                  <Badge variant="outline" className="text-[11px] border-border/70 text-muted-foreground">
                    {FAMILLE_LABEL[p.famille] ?? p.famille}
                  </Badge>
                  <span className="text-[11px] text-muted-foreground">{p.trancheAge}</span>
                  {p.paire && (
                    <span className="text-[11px] text-muted-foreground">
                      · jumeau&nbsp;: <span className="text-[#d9b356]">{p.paire}</span>
                    </span>
                  )}
                </div>
                <p className="text-sm text-[#cfc7b4] leading-relaxed mt-2.5 line-clamp-2">{p.objectif}</p>
                <p className="text-xs text-muted-foreground mt-2">
                  {p.deroule.length} phases minutées — clic pour ouvrir le déroulé
                </p>
              </button>
            );
          })}
          {filtered.length === 0 && (
            <p className="text-sm text-muted-foreground py-10 text-center">Aucun protocole ne correspond.</p>
          )}
        </div>
      )}

      {/* ── Détail du protocole : déroulé complet ─────────────────── */}
      <Dialog open={!!open} onOpenChange={(v) => !v && setOpenId(null)}>
        <DialogContent className="max-w-2xl w-[calc(100%-2rem)] max-h-[88vh] overflow-y-auto bt-scroll bg-[#0d1424] border-[#907521]/40">
          {open && (
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#907521]/50 bg-[#101a30] font-titre text-lg font-semibold text-[#d9b356]">
                    {open.id}
                  </span>
                  <div className="min-w-0">
                    <DialogTitle className="font-titre text-xl font-semibold leading-snug">
                      {open.nom}
                    </DialogTitle>
                    <p className="text-xs text-muted-foreground mt-1">
                      {FAMILLE_LABEL[open.famille] ?? open.famille} · {PUBLIC_LABEL[open.publicCible] ?? open.publicCible} · {open.trancheAge} · <Clock className="inline h-3 w-3 mr-0.5" aria-hidden />{open.duree}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setOpenId(null)}
                  className="rounded-full border border-border p-1.5 text-muted-foreground hover:text-foreground shrink-0"
                  aria-label="Fermer"
                >
                  <X className="h-4 w-4" aria-hidden />
                </button>
              </div>

              {open.objectif && (
                <div className="mt-5">
                  <p className="text-xs uppercase tracking-[0.18em] text-[#907521] mb-1.5">Objectif</p>
                  <p className="text-sm text-[#cfc7b4] leading-relaxed">{open.objectif}</p>
                </div>
              )}

              {open.versetItems && open.versetItems.length > 0 && (
                <div className="mt-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-[#907521] mb-2">Versets d&apos;appui</p>
                  <div className="space-y-2.5">
                    {open.versetItems.map((v) => (
                      <div
                        key={v.ref}
                        className="rounded-xl border border-[#907521]/40 bg-[#0a0f1c] p-3.5"
                      >
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <Badge variant="outline" className="border-[#907521]/60 text-[#d9b356] text-[10px]">
                            {v.theme}
                          </Badge>
                          <span className="text-[11px] text-[#d9b356] font-titre">{v.ref}</span>
                        </div>
                        <p dir="rtl" className="font-arabic text-base leading-loose text-[#efe0b0] text-right">
                          {v.arabic}
                        </p>
                        <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{v.french}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {open.securite && (
                <div className="mt-4 rounded-xl border border-amber-500/30 bg-amber-500/5 p-4" role="note">
                  <p className="flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-amber-400/90 mb-1.5">
                    <ShieldAlert className="h-3.5 w-3.5" aria-hidden /> Sécurité & contre-indications
                  </p>
                  <p className="text-sm text-[#e7dfc9]/90 leading-relaxed">{open.securite}</p>
                </div>
              )}

              {open.materiel && (
                <div className="mt-4">
                  <p className="flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#907521] mb-1.5">
                    <ClipboardList className="h-3.5 w-3.5" aria-hidden /> Matériel
                  </p>
                  <p className="text-sm text-[#cfc7b4] leading-relaxed">{open.materiel}</p>
                </div>
              )}

              <div className="mt-6">
                <p className="text-xs uppercase tracking-[0.18em] text-[#d9b356] mb-4">
                  Déroulé de la séance — {open.deroule.length} phases
                </p>
                <div className="relative">
                  <span
                    className="absolute left-[17px] top-2 bottom-2 w-px bg-gradient-to-b from-[#c9a227]/50 via-[#907521]/30 to-transparent"
                    aria-hidden
                  />
                  <ol className="space-y-5">
                    {open.deroule.map((ph, i) => (
                      <li key={i} className="relative pl-11">
                        <span
                          className="absolute left-0 top-0.5 h-9 w-9 rounded-full border border-[#c9a227]/60 bg-[#101a30] text-[#d9b356] font-titre text-sm font-semibold flex items-center justify-center"
                          aria-hidden
                        >
                          {i + 1}
                        </span>
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <h3 className="text-sm font-semibold text-[#e7dfc9] leading-snug">{ph.nom}</h3>
                          <Badge
                            variant="outline"
                            className="border-[#907521]/50 text-[#d9b356] text-[11px] shrink-0"
                          >
                            <Clock className="h-3 w-3 mr-1" aria-hidden />
                            {ph.duree}
                          </Badge>
                        </div>
                        <div className="mt-1.5 text-sm">
                          <Prose html={ph.corps} />
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {openTwin && (
                <button
                  onClick={() => setOpenId(openTwin.id)}
                  className="mt-6 w-full flex items-center justify-center gap-2 rounded-xl border border-[#c9a227]/40 bg-[#c9a227]/10 px-4 py-3 text-sm font-medium text-[#d9b356] hover:bg-[#c9a227]/20 transition-colors"
                >
                  <ArrowLeftRight className="h-4 w-4" aria-hidden />
                  Protocole jumeau — {openTwin.id} {openTwin.nom} ({voieOf(openTwin) === "musulman" ? "voie musulmane" : "voie universelle"})
                </button>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
