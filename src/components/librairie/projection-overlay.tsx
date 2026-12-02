"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, Maximize2, StickyNote, X } from "lucide-react";
import { MCDeckData, buildDeck, renderSlideSvg } from "@/lib/mc-slides";
import { cn } from "@/lib/utils";

/**
 * Mode projection plein écran : présente le deck slide par slide.
 * Clavier : → / Espace (suivant), ← (précédent), N (notes animateur), F (plein écran), Échap (quitter).
 */
export function ProjectionOverlay({ mc, startIndex = 0, onClose }: { mc: MCDeckData; startIndex?: number; onClose: () => void }) {
  const deck = useMemo(() => buildDeck(mc), [mc]);
  const [idx, setIdx] = useState(() => Math.min(Math.max(startIndex, 0), deck.length - 1));
  const [showNotes, setShowNotes] = useState(false);

  const next = useCallback(() => setIdx((i) => Math.min(i + 1, deck.length - 1)), [deck.length]);
  const prev = useCallback(() => setIdx((i) => Math.max(i - 1, 0)), [deck.length]);
  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      void document.documentElement.requestFullscreen().catch(() => undefined);
    } else {
      void document.exitFullscreen().catch(() => undefined);
    }
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        prev();
      } else if (e.key === "Escape") {
        onClose();
      } else if (k === "n") {
        setShowNotes((v) => !v);
      } else if (k === "f") {
        toggleFullscreen();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, onClose, toggleFullscreen]);

  // verrouille le scroll en arrière-plan
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const svg = useMemo(() => renderSlideSvg(deck[idx].def, mc, idx, deck.length), [deck, idx, mc]);
  const current = deck[idx];

  return createPortal(
    <div className="fixed inset-0 z-[200] bg-black" role="dialog" aria-modal="true" aria-label={`Mode projection — ${mc.title}`}>
      {/* Slide */}
      <div className="absolute inset-0 flex items-center justify-center p-2 sm:p-5">
        <div
          className="aspect-video max-w-full [&>svg]:h-full [&>svg]:w-full"
          style={{ width: "min(100%, calc((100vh - 1rem) * 16 / 9))" }}
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      </div>

      {/* Barre supérieure */}
      <div className="absolute top-0 right-0 left-0 flex items-center justify-between gap-3 bg-gradient-to-b from-black/70 to-transparent px-4 py-3">
        <div className="min-w-0">
          <p className="truncate text-xs font-semibold tracking-wide text-white/85 sm:text-sm">{mc.title}</p>
          <p className="hidden text-[10px] text-white/50 sm:block">Mode projection — {idx + 1} / {deck.length}</p>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setShowNotes((v) => !v)}
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-full border border-white/25 px-3 text-xs font-semibold text-white/85 transition-colors hover:bg-white/10",
              showNotes && "border-[#c9a227] text-[#d9b356] bg-[#c9a227]/15"
            )}
            aria-pressed={showNotes}
            title="Notes de l'animateur (N)"
          >
            <StickyNote className="h-3.5 w-3.5" aria-hidden /> Notes
          </button>
          <button
            onClick={toggleFullscreen}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/25 px-3 text-xs font-semibold text-white/85 transition-colors hover:bg-white/10"
            title="Plein écran (F)"
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden /> Plein écran
          </button>
          <button
            onClick={onClose}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/25 px-3 text-xs font-semibold text-white/85 transition-colors hover:bg-white/10"
            title="Quitter (Échap)"
          >
            <X className="h-3.5 w-3.5" aria-hidden /> Quitter
          </button>
        </div>
      </div>

      {/* Notes de l'animateur */}
      {showNotes && (
        <div className="absolute right-4 bottom-16 left-4 mx-auto max-w-3xl rounded-xl border border-white/15 bg-black/85 p-4 shadow-2xl backdrop-blur sm:right-24 sm:left-24">
          <p className="text-[10px] font-bold tracking-[0.2em] text-[#d9b356] uppercase">Notes de l&apos;animateur — slide {idx + 1}</p>
          <p className="mt-2 max-h-40 overflow-y-auto text-xs leading-relaxed whitespace-pre-line text-white/80">{current.notes}</p>
        </div>
      )}

      {/* Contrôles bas */}
      <div className="absolute right-0 bottom-0 left-0 flex items-center justify-center gap-4 bg-gradient-to-t from-black/70 to-transparent px-4 py-4">
        <button
          onClick={prev}
          disabled={idx === 0}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/10 disabled:opacity-30"
          aria-label="Slide précédente"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden />
        </button>
        <div className="hidden items-center gap-1.5 sm:flex" aria-hidden>
          {deck.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              className={cn("h-1.5 rounded-full transition-all", i === idx ? "w-6 bg-[#c9a227]" : "w-1.5 bg-white/30 hover:bg-white/60")}
              aria-label={`Aller à la slide ${i + 1}`}
            />
          ))}
        </div>
        <span className="text-xs font-semibold tabular-nums text-white/70 sm:hidden">
          {idx + 1} / {deck.length}
        </span>
        <button
          onClick={next}
          disabled={idx === deck.length - 1}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/10 disabled:opacity-30"
          aria-label="Slide suivante"
        >
          <ChevronRight className="h-5 w-5" aria-hidden />
        </button>
      </div>

      {/* Zones de clic gauche / droite pour naviguer */}
      <button className="absolute top-16 bottom-16 left-0 w-[14vw] cursor-w-resize opacity-0" onClick={prev} aria-label="Zone précédente" tabIndex={-1} />
      <button className="absolute top-16 right-0 bottom-16 w-[14vw] cursor-e-resize opacity-0" onClick={next} aria-label="Zone suivante" tabIndex={-1} />
    </div>,
    document.body
  );
}
