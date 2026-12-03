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
  | { name: "cartographie" }
  | { name: "versets" }
  | { name: "protocoles"; openId?: string }
  | { name: "bibliotheque"; tab?: string }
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
  let text = scriptHtml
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
  return chunks.slice(0, 40); // safety cap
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
  open: (episodeId, title, scriptHtml) => {
    const chunks = scriptToChunks(scriptHtml);
    set({ episodeId, title, chunks, current: 0, playing: true, loading: true, error: null });
  },
  close: () => set({ episodeId: null, title: "", chunks: [], current: 0, playing: false, loading: false, error: null }),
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
