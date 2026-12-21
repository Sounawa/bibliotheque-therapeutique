"use client";

/* Typed fetch helpers for the Bibliothèque Thérapeutique API */

export interface ShowMeta {
  slug: string;
  product: string;
  title: string;
  arabic: string;
  tagline: string;
  motto: string;
  format: string;
  cover: string;
  order: number;
  episodeCount: number;
}

export interface FormationMeta {
  code: string;
  name: string;
  audience: string;
  status: string;
  promise: string;
  levels: { id: string; titre: string; episodes: string[] }[];
  order: number;
  episodeCount: number;
}

export interface MasterclassMeta {
  slug: string;
  title: string;
  tagline: string;
  pillar: string;
  voie: "musulman" | "universel";
  pairSlug: string | null;
  audience: string;
  duration: number;
  /** tarif session privée (1 participant), euros — plancher 100 € */
  price: number;
  /** tarif session groupe (jusqu'à 12 participants), euros */
  priceGroupe: number;
  method: string;
  promise: string;
  outcomes: string[];
  upsellFormation: string;
  order: number;
}

export interface MCSegmentDetail {
  t: string;
  title: string;
  objective: string;
  content: string;
}

export interface MasterclassDetail extends MasterclassMeta {
  forWho: string;
  segments: MCSegmentDetail[];
  bonus: string[];
  upsellNote: string;
  upsellFormationName: string | null;
  pair: { slug: string; title: string; voie: "musulman" | "universel" } | null;
}

/* ─── Thérapies (parcours guidés 4 sujets × 2 voies) ──────────── */

export interface TherapieSeanceT {
  num: number;
  titre: string;
  duree: string;
  html: string;
  devoir: string;
}

export interface TherapieMeta {
  slug: string;
  sujet: string;
  titre: string;
  accroche: string;
  voie: "musulman" | "universel";
  pairSlug: string | null;
  protocoleId: string;
  masterclassSlug: string | null;
  podcastSlug: string | null;
  promise: string;
  duration: string;
  order: number;
}

export interface TherapieDetail extends TherapieMeta {
  forWho: string;
  seances: TherapieSeanceT[];
  pair: { slug: string; titre: string; voie: "musulman" | "universel" } | null;
}

export interface Bootstrap {
  shows: ShowMeta[];
  formations: FormationMeta[];
  stats: {
    podcastEpisodes: number;
    formationEpisodes: number;
    versets: number;
    ancrages: number;
    protocoles: number;
    cartes: number;
    maladies: number;
    seances: number;
    livres: number;
    articles: number;
    masterclasses: number;
    therapies: number;
  };
}

export interface EpisodeListItem {
  id: string;
  code: string;
  num: string;
  title: string;
  audience: string;
  meta: string;
  order: number;
}

export interface ShowDetail extends Omit<ShowMeta, "episodeCount"> {
  sections: string[];
  introHtml: string;
  episodes: EpisodeListItem[];
}

export interface EpisodeDetail {
  id: string;
  showId: string;
  code: string;
  num: string;
  title: string;
  audience: string;
  meta: string;
  script: string;
  show: { slug: string; title: string; product: string; motto: string; cover: string };
  prev: { id: string; title: string } | null;
  next: { id: string; title: string } | null;
}

export interface FormationEpisodeIndex {
  id: string;
  level: string;
  levelTitle: string;
  num: number;
  title: string;
}

export interface FormationDetail {
  code: string;
  name: string;
  audience: string;
  status: string;
  promise: string;
  levels: { id: string; titre: string; episodes: string[] }[];
  episodes: FormationEpisodeIndex[];
}

export interface FormationEpisodeDetail {
  id: string;
  formationCode: string;
  level: string;
  levelTitle: string;
  num: number;
  title: string;
  html: string;
  formation?: { name: string };
  prev: { level: string; num: number; title: string } | null;
  next: { level: string; num: number; title: string } | null;
}

export interface Verset {
  id: number;
  theme: string;
  ref: string;
  arabic: string;
  french: string;
}

export interface ProtocolePhase {
  nom: string;
  duree: string;
  corps: string;
}

/** Verset résolu contre la table canonique (jointure protocole↔verset) */
export interface ProtocoleVersetRef {
  ref: string;
  theme: string;
  arabic: string;
  french: string;
}

export interface Ancrage {
  id: number;
  theme: string;
  ref: string;
  texte: string;
  usage: string;
}

export interface Protocole {
  id: string;
  nom: string;
  famille: string;
  verset: string;
  /** refs parsées du champ verset (ex : ["13:28", "9:40"]) */
  versetRefs: string[];
  /** versets résolus contre la table Verset */
  versetItems: ProtocoleVersetRef[];
  duree: string;
  consigne: string;
  objectif: string;
  materiel: string;
  securite: string;
  /** musulman | universel | ados | enfants */
  publicCible: string;
  trancheAge: string;
  paire: string | null;
  deroule: ProtocolePhase[];
}

export interface CarteVerset {
  a: string;
  f: string;
  /** référence — clé "r" en base (ex : "Manuel, § 5", "94 ash-Sharḥ, 6") */
  r?: string;
  ref?: string;
}

export interface Carte {
  id: number;
  cat: string;
  arabe: string;
  nom: string;
  desc: string;
  combo: string;
  garde: string;
  versets: CarteVerset[];
  /** musulman | universel — la voie pédagogique de la carte */
  voie: string;
  /** id de la carte jumelle dans l'autre voie */
  paire: number | null;
}

export interface Maladie {
  id: number;
  num: number;
  categorie: string;
  arabe: string;
  nom: string;
  description: string;
  remede: string;
  /** musulman | universel — la jumelle universelle est un mécanisme séculier au même num */
  voie: string;
}

export interface Seance {
  id: number;
  num: number;
  meta: string;
  titre: string;
  arabe: string;
  html: string;
  voie: string;
  paire: number | null;
}

export interface Chapitre {
  titre: string;
  html: string;
}

export interface Livre {
  id: number;
  cat: string;
  titre: string;
  resume: string;
  statut: string;
  /** musulman | universel */
  voie: string;
  /** id du livre jumeau dans l'autre voie */
  paire: number | null;
  chapitres: string;
}

export interface Article {
  slug: string;
  section: string;
  title: string;
  lede: string;
  html: string;
}

export interface SearchHit {
  type: string;
  id: string;
  title: string;
  subtitle: string;
  snippet: string;
  route: string;
}

export interface TreeNode {
  q?: string;
  reps?: { t: string; go: string }[];
  verdict?: { titre: string; text: string; comb?: string; garde?: string };
  retry?: boolean;
}

export async function api<T>(path: string): Promise<T> {
  const res = await fetch(path, { cache: "no-store" });
  if (!res.ok) throw new Error(`API ${path}: ${res.status}`);
  return res.json();
}

export async function post<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`API ${path}: ${res.status}`);
  return res.json();
}

export const fetchJson = {
  bootstrap: () => api<Bootstrap>("/api/bootstrap"),
  show: (slug: string) => api<ShowDetail>(`/api/podcasts/${slug}`),
  episode: (id: string) => api<EpisodeDetail>(`/api/episodes/${id}`),
  formation: (code: string) => api<FormationDetail>(`/api/formations/${code}`),
  formationEpisode: (id: string) => api<FormationEpisodeDetail>(`/api/formation-episodes/${id}`),
  masterclasses: () => api<MasterclassMeta[]>("/api/masterclasses"),
  masterclass: (slug: string) => api<MasterclassDetail>(`/api/masterclasses/${slug}`),
  therapies: () => api<TherapieMeta[]>("/api/therapies"),
  therapie: (slug: string) => api<TherapieDetail>(`/api/therapies/${slug}`),
  versets: () => api<{ versets: Verset[]; themes: string[] }>("/api/versets"),
  ancrages: () => api<{ ancrages: Ancrage[]; themes: string[] }>("/api/ancrages"),
  protocoles: () => api<Protocole[]>("/api/protocoles"),
  cartes: () => api<Carte[]>("/api/cartes"),
  maladies: () => api<Maladie[]>("/api/maladies"),
  seances: () => api<Seance[]>("/api/seances"),
  livres: () => api<Livre[]>("/api/livres"),
  article: (slug: string) => api<Article>(`/api/articles/${slug}`),
  search: (q: string) => api<{ hits: SearchHit[]; total: number }>(`/api/search?q=${encodeURIComponent(q)}`),
};

export const fetchFormEpisode = (code: string, level: string, num: number) =>
  api<FormationEpisodeDetail>(`/api/formations/${code}/${level}/${num}`);
