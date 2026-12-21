"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

/* ─── Navigation ─────────────────────────────────────────────── */

export type View =
  | { name: "home" }
  | { name: "podcasts" }
  | { name: "podcast-show"; slug: string }
  | { name: "episode"; id: string }
  | { name: "formations" }
  | { name: "formation"; code: string }
  | { name: "formation-episode"; id: string; code?: string; level?: string; num?: number }
  | { name: "masterclasses" }
  | { name: "masterclass"; slug: string }
  | { name: "therapies" }
  | { name: "therapie"; slug: string; num?: number }
  | { name: "cartographie" }
  | { name: "versets"; openId?: string }
  | { name: "protocoles"; openId?: string }
  | { name: "bibliotheque"; tab?: string; openId?: string }
  | { name: "article"; slug: string }
  | { name: "search"; q: string };

interface NavState {
  view: View;
  history: View[];
  navigate: (v: View) => void;
  back: () => void;
}

export const useNav = create<NavState>((set, get) => ({
  view: { name: "home" },
  history: [],
  navigate: (v) => {
    const cur = get().view;
    set({ view: v, history: [...get().history.slice(-24), cur] });
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  },
  back: () => {
    const h = [...get().history];
    const prev = h.pop();
    if (prev) set({ view: prev, history: h });
  },
}));

/* ─── Progression & favoris (persistés) ──────────────────────── */

interface ProgressState {
  done: Record<string, true>;
  favs: Record<string, true>;
  markDone: (id: string) => void;
  unmarkDone: (id: string) => void;
  toggleFav: (id: string) => void;
  isDone: (id: string) => boolean;
  isFav: (id: string) => boolean;
}

export const useProgress = create<ProgressState>()(
  persist(
    (set, get) => ({
      done: {},
      favs: {},
      markDone: (id) => set({ done: { ...get().done, [id]: true } }),
      unmarkDone: (id) => {
        const d = { ...get().done };
        delete d[id];
        set({ done: d });
      },
      toggleFav: (id) => {
        const f = { ...get().favs };
        if (f[id]) delete f[id];
        else f[id] = true;
        set({ favs: f });
      },
      isDone: (id) => !!get().done[id],
      isFav: (id) => !!get().favs[id],
    }),
    { name: "bt-progress" }
  )
);

/* ─── Voie (persistée — musulman | universel) ────────────────── */

export type Voie = "musulman" | "universel";

interface VoieState {
  voie: Voie;
  setVoie: (v: Voie) => void;
}

export const useVoie = create<VoieState>()(
  persist(
    (set) => ({
      voie: "musulman" as Voie,
      setVoie: (v) => set({ voie: v }),
    }),
    { name: "bt-voie" }
  )
);

/* ─── Lecteur audio (TTS par segments) ───────────────────────── */

export interface PlayerState {
  episodeId: string | null;
  title: string;
  chunks: string[];
  current: number;
  playing: boolean;
  loading: boolean;
  speed: number;
  error: string | null;
  /** true si le script dépasse la limite de chunks et est écouté en version tronquée */
  truncated: boolean;
  open: (episodeId: string, title: string, scriptHtml: string) => void;
  close: () => void;
  play: () => void;
  pause: () => void;
  next: () => void;
  setSpeed: (s: number) => void;
  setError: (e: string | null) => void;
}

/** Convert episode script HTML into TTS-ready plain-text chunks (<=950 chars). */
function scriptToChunks(scriptHtml: string): string[] {
  const text = scriptHtml
    .replace(/<span class="stage-note">[\s\S]*?<\/span>/g, " ")
    .replace(/<h4[^>]*>/g, "\n\n")
    .replace(/<h3[^>]*>/g, "\n\n")
    .replace(/<[^>]+>/g, "\n")
    .replace(/\[(\d+ secondes? de silence|OUVERTURE[^\]]*|RAPPEL[^\]]*|ACCROCHE[^\]]*|INTENTION[^\]]*|FOND[^\]]*|PRATIQUE[^\]]*|CLÔTURE[^\]]*)\]/gi, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  // Split by sentences into chunks <= 950 chars
  const sentences = text.match(/[^.!?\n]+[.!?]*\s*/g) ?? [text];
  const chunks: string[] = [];
  let cur = "";
  for (const s of sentences) {
    if ((cur + s).length <= 950) cur += s;
    else {
      if (cur.trim()) chunks.push(cur.trim());
      cur = s.length > 950 ? s.slice(0, 950) : s;
    }
  }
  if (cur.trim()) chunks.push(cur.trim());
  return chunks; // cap appliqué par le lecteur (voir open)
}

export const usePlayer = create<PlayerState>((set, get) => ({
  episodeId: null,
  title: "",
  chunks: [],
  current: 0,
  playing: false,
  loading: false,
  speed: 0.9,
  error: null,
  truncated: false,
  open: (episodeId, title, scriptHtml) => {
    const all = scriptToChunks(scriptHtml);
    // Cap de sécurité très haut (200 chunks ≈ 3h de lecture) : aucun épisode
    // réel ne l'atteint, et le lecteur affiche un avertissement si atteint.
    set({ episodeId, title, chunks: all.slice(0, 200), truncated: all.length > 200, current: 0, playing: true, loading: true, error: null });
  },
  close: () => set({ episodeId: null, title: "", chunks: [], current: 0, playing: false, loading: false, error: null, truncated: false }),
  play: () => set({ playing: true, error: null }),
  pause: () => set({ playing: false }),
  next: () => {
    const { current, chunks } = get();
    if (current + 1 >= chunks.length) set({ playing: false, current: chunks.length });
    else set({ current: current + 1 });
  },
  setSpeed: (s) => set({ speed: s }),
  setError: (e) => set({ error: e }),
}));
