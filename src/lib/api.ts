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

/* ─── Mode statique (GitHub Pages) ──────────────────────────────
 * NEXT_PUBLIC_STATIC=1 à la build : les GET lisent public/data/** (miroir exact
 * des routes API, généré par scripts/deploy/gen_static_data.py), la recherche
 * tourne côté client sur search-index.json. Chemins relatifs : la SPA vit à la
 * racine du site, le basePath GitHub Pages s'applique aux seuls assets Next. */
export const STATIC = process.env.NEXT_PUBLIC_STATIC === "1";

/** Préfixe basePath GitHub Pages pour les chemins d'images (DB ou codés en dur).
 * next/image unoptimized ne préfixe pas les src non-importés → 404 sur Pages sinon. */
export const IMG = (p: string) => (STATIC && !p.startsWith("/bibliotheque-therapeutique") ? `/bibliotheque-therapeutique${p}` : p);

const dpath = (p: string) => (STATIC ? `data/${p}` : p);

interface SearchIndexItem { t: string; id: string; ti: string; su: string; ro: string; tx: string; }

let searchIndexPromise: Promise<SearchIndexItem[]> | null = null;
function loadSearchIndex(): Promise<SearchIndexItem[]> {
  if (!searchIndexPromise) searchIndexPromise = api<SearchIndexItem[]>(dpath("search-index.json"));
  return searchIndexPromise;
}

/** Extrait un extrait autour de la correspondance — même logique que /api/search. */
function snippet(text: string, q: string, len = 180): string {
  const clean = text
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const idx = clean.toLowerCase().indexOf(q.toLowerCase());
  if (idx < 0) return clean.slice(0, len) + (clean.length > len ? "…" : "");
  const start = Math.max(0, idx - len / 3);
  return (start > 0 ? "…" : "") + clean.slice(start, start + len) + "…";
}

/** Réplique client de GET /api/search — mêmes limites par type, même ordre de fusion. */
async function searchStatic(qRaw: string): Promise<{ hits: SearchHit[]; total: number }> {
  const q = qRaw.trim();
  if (q.length < 2) return { hits: [], total: 0 };
  const index = await loadSearchIndex();
  const ql = q.toLowerCase();
  const LIMITS: Record<string, number> = {
    masterclass: 8, "podcast-show": 4, formation: 4, podcast: 12, "formation-episode": 12,
    verset: 8, ancrage: 8, protocole: 8, carte: 10, maladie: 8, seance: 6, article: 6, livre: 6, mythe: 8,
  };
  const SNIP: Record<string, number> = {
    masterclass: 140, "podcast-show": 140, formation: 140, verset: 140, ancrage: 140,
    protocole: 140, carte: 140, maladie: 140, seance: 140, livre: 140, mythe: 140,
  };
  const ORDER = [
    "masterclass", "podcast-show", "formation", "podcast", "formation-episode",
    "verset", "ancrage", "protocole", "carte", "maladie", "seance", "article", "livre", "mythe",
  ];
  const byType = new Map<string, SearchIndexItem[]>();
  for (const it of index) {
    if (!it.tx.toLowerCase().includes(ql)) continue;
    const arr = byType.get(it.t) ?? [];
    if (arr.length < (LIMITS[it.t] ?? 8)) arr.push(it);
    byType.set(it.t, arr);
  }
  const hits: SearchHit[] = [];
  for (const t of ORDER) {
    for (const it of byType.get(t) ?? []) {
      hits.push({ type: t, id: it.id, title: it.ti, subtitle: it.su, snippet: snippet(it.tx, q, SNIP[t] ?? 180), route: it.ro });
    }
  }
  return { hits, total: hits.length };
}

export interface MytheItem {
  num: number;
  slug: string;
  voie: "musulman" | "universel";
  pairSlug: string;
  mythe: string;
  titre: string;
  tagline: string;
  ceQuilPromet: string;
  pourquoiIlAttire: string;
  tendance: string;
  fiche: string;
  script: string;
  pratique: string;
  source: string;
  mcSlug: string | null;
  mcTitre: string | null;
  order: number;
}

export interface MythesPayload {
  section: { titre: string; kicker: string; intro: string; charte: string };
  items: MytheItem[];
}

export const fetchJson = {
  mythes: () => api<MythesPayload>(STATIC ? "data/casser-mythes.json" : "/api/mythes"),
  bootstrap: () => api<Bootstrap>(STATIC ? "data/bootstrap.json" : "/api/bootstrap"),
  show: (slug: string) => api<ShowDetail>(STATIC ? `data/podcasts/${slug}.json` : `/api/podcasts/${slug}`),
  episode: (id: string) => api<EpisodeDetail>(STATIC ? `data/episodes/${id}.json` : `/api/episodes/${id}`),
  formation: (code: string) => api<FormationDetail>(STATIC ? `data/formations/${code}.json` : `/api/formations/${code}`),
  formationEpisode: (id: string) => api<FormationEpisodeDetail>(STATIC ? `data/formation-episodes/${id}.json` : `/api/formation-episodes/${id}`),
  masterclasses: () => api<MasterclassMeta[]>(STATIC ? "data/masterclasses.json" : "/api/masterclasses"),
  masterclass: (slug: string) => api<MasterclassDetail>(STATIC ? `data/masterclasses/${slug}.json` : `/api/masterclasses/${slug}`),
  therapies: () => api<TherapieMeta[]>(STATIC ? "data/therapies.json" : "/api/therapies"),
  therapie: (slug: string) => api<TherapieDetail>(STATIC ? `data/therapies/${slug}.json` : `/api/therapies/${slug}`),
  versets: () => api<{ versets: Verset[]; themes: string[] }>(STATIC ? "data/versets.json" : "/api/versets"),
  ancrages: () => api<{ ancrages: Ancrage[]; themes: string[] }>(STATIC ? "data/ancrages.json" : "/api/ancrages"),
  protocoles: () => api<Protocole[]>(STATIC ? "data/protocoles.json" : "/api/protocoles"),
  cartes: () => api<Carte[]>(STATIC ? "data/cartes.json" : "/api/cartes"),
  maladies: () => api<Maladie[]>(STATIC ? "data/maladies.json" : "/api/maladies"),
  seances: () => api<Seance[]>(STATIC ? "data/seances.json" : "/api/seances"),
  livres: () => api<Livre[]>(STATIC ? "data/livres.json" : "/api/livres"),
  article: (slug: string) => api<Article>(STATIC ? `data/articles/${slug}.json` : `/api/articles/${slug}`),
  search: (q: string) => (STATIC ? searchStatic(q) : api<{ hits: SearchHit[]; total: number }>(`/api/search?q=${encodeURIComponent(q)}`)),
};

export const fetchFormEpisode = (code: string, level: string, num: number) =>
  api<FormationEpisodeDetail>(STATIC ? `data/formations/${code}/${level}/${num}.json` : `/api/formations/${code}/${level}/${num}`);
