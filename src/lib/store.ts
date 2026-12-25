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
  | { name: "mythes" }
  | { name: "mythe"; slug: string }
  | { name: "therapies" }
  | { name: "therapie"; slug: string; num?: number }
  | { name: "cartographie" }
  | { name: "versets"; openId?: string }
  | { name: "protocoles"; openId?: string }
  | { name: "bibliotheque"; tab?: string; openId?: string }
  | { name: "article"; slug: string }
  | { name: "search"; q: string }
  | { name: "galerie" };

interface NavState {
  view: View;
  history: View[];
  navigate: (v: View) => void;
  back: () => void;
}

/* ─── Liens partageables : View ↔ hash URL ─────────────────────
 * Chaque navigation écrit le hash (entrée d'historique navigateur → le bouton
 * « précédent » du navigateur marche), et le hash initial est parsé au chargement
 * : les vues deviennent partageables (GitHub Pages, messageries). */
export function viewToHash(v: View): string {
  switch (v.name) {
    case "home": return "";
    case "podcasts": return "podcasts";
    case "podcast-show": return `podcast-show/${v.slug}`;
    case "episode": return `episode/${v.id}`;
    case "formations": return "formations";
    case "formation": return `formation/${v.code}`;
    case "formation-episode": return `formation-episode/${v.id}`;
    case "masterclasses": return "masterclasses";
    case "masterclass": return `masterclass/${v.slug}`;
    case "mythes": return "mythes";
    case "mythe": return `mythe/${v.slug}`;
    case "therapies": return "therapies";
    case "therapie": return `therapie/${v.slug}`;
    case "cartographie": return "cartographie";
    case "versets": return "versets";
    case "protocoles": return "protocoles";
    case "bibliotheque": return v.tab ? `bibliotheque/${v.tab}` : "bibliotheque";
    case "article": return `article/${v.slug}`;
    case "search": return `search/${encodeURIComponent(v.q)}`;
    case "galerie": return "galerie";
  }
}

export function hashToView(h: string): View | null {
  const [head, arg] = h.replace(/^#\/?/, "").split("/");
  const a = arg ? decodeURIComponent(arg) : "";
  switch (head) {
    case "": return { name: "home" };
    case "podcasts": return { name: "podcasts" };
    case "podcast-show": return a ? { name: "podcast-show", slug: a } : null;
    case "episode": return a ? { name: "episode", id: a } : null;
    case "formations": return { name: "formations" };
    case "formation": return a ? { name: "formation", code: a } : null;
    case "formation-episode": return a ? { name: "formation-episode", id: a } : null;
    case "masterclasses": return { name: "masterclasses" };
    case "masterclass": return a ? { name: "masterclass", slug: a } : null;
    case "mythes": return { name: "mythes" };
    case "mythe": return a ? { name: "mythe", slug: a } : null;
    case "therapies": return { name: "therapies" };
    case "therapie": return a ? { name: "therapie", slug: a } : null;
    case "cartographie": return { name: "cartographie" };
    case "versets": return { name: "versets" };
    case "protocoles": return { name: "protocoles" };
    case "bibliotheque": return a ? { name: "bibliotheque", tab: a as "maladies" | "seances" | "livres" } : { name: "bibliotheque" };
    case "article": return a ? { name: "article", slug: a } : null;
    case "search": return { name: "search", q: a };
    case "galerie": return { name: "galerie" };
    default: return null;
  }
}

let suppressHash = false;

export const useNav = create<NavState>((set, get) => ({
  view: { name: "home" },
  history: [],
  navigate: (v) => {
    const cur = get().view;
    set({ view: v, history: [...get().history.slice(-24), cur] });
    if (typeof window !== "undefined") {
      suppressHash = true;
      const h = viewToHash(v);
      if (h) {
        if (location.hash.slice(1) !== h) location.hash = h; // entrée d'historique navigateur
      } else {
        history.pushState(null, "", location.pathname + location.search); // accueil sans #
      }
      suppressHash = false;
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  },
  back: () => {
    const h = [...get().history];
    const prev = h.pop();
    if (prev) {
      set({ view: prev, history: h });
      if (typeof window !== "undefined") {
        suppressHash = true;
        const ph = viewToHash(prev);
        history.replaceState(null, "", ph ? `#${ph}` : location.pathname + location.search);
        suppressHash = false;
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      }
    }
  },
}));

/** À appeler une fois au montage : parse le hash initial (lien partagé) et
 * suit « précédent / suivant » du navigateur via hashchange. */
export function initHashSync() {
  if (typeof window === "undefined") return;
  const get0 = useNav.getState.bind(useNav);
  const set0 = useNav.setState.bind(useNav);
  const apply = (h: string) => {
    const v = hashToView(h);
    if (!v) return;
    const cur = get0();
    if (JSON.stringify(cur.view) === JSON.stringify(v)) return;
    set0({ view: v, history: [...cur.history.slice(-24), cur.view] });
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  };
  if (location.hash.slice(1)) apply(location.hash.slice(1));
  window.addEventListener("hashchange", () => apply(location.hash.slice(1)));
}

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
