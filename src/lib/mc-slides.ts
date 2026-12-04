/**
 * Générateur de deck de projection pour les masterclass.
 * Format : 1920×1080 (16:9), une idée par slide, lisibilité salle (titres ≥ 54px équivalent),
 * conforme aux bonnes pratiques de projection : sobriété, cohérence, storytelling.
 * Utilisé côté client (mode projection + vignettes + téléchargement SVG) et côté serveur.
 * Aucune dépendance DOM : SVG produit en chaîne de caractères.
 */

export interface MCSeg {
  t: string;
  title: string;
  objective: string;
  content: string;
}

export interface MCDeckData {
  slug: string;
  title: string;
  tagline: string;
  promise: string;
  method: string;
  voie: "musulman" | "universel";
  pillar: string;
  pillarLabel: string;
  audience: string;
  duration: number;
  price: number;
  priceGroupe: number;
  outcomes: string[];
  bonus: string[];
  segments: MCSeg[];
  /** Upsell formation — optionnel : la fiche de vente le mentionne s'il est renseigné. */
  upsellFormation?: string | null;
  upsellFormationName?: string | null;
  upsellNote?: string | null;
}

export type SlideDef =
  | { kind: "cover" }
  | { kind: "promise"; text: string }
  | { kind: "method"; text: string }
  | { kind: "outcomes"; items: string[] }
  | { kind: "agenda"; items: { t: string; title: string }[] }
  | { kind: "regles" }
  | { kind: "materiel" }
  | { kind: "safety"; note: string }
  | { kind: "segment"; num: number; total: number; t: string; title: string; objective: string; isPratique: boolean; minutes: number | null }
  | { kind: "pause"; t: string; title: string; minutes: number | null }
  | { kind: "points"; num: number; t: string; title: string; points: string[] }
  | { kind: "steps"; num: number; t: string; title: string; steps: string[] }
  | { kind: "quote"; num: number; t: string; text: string; ref: string }
  | { kind: "instruction"; num: number; t: string; title: string; text: string }
  | { kind: "bonus"; items: string[] }
  | { kind: "closing"; items: string[] };

export interface DeckSlide {
  def: SlideDef;
  /** Notes de l'animateur affichées en mode présentation */
  notes: string;
}

/* ───────────────────────── Palette par voie ─────────────────────── */

const PAL = {
  musulman: {
    accent: "#D9B356",
    deep: "#C9A227",
    dim: "rgba(217,179,86,0.13)",
    dimStroke: "rgba(217,179,86,0.45)",
    bg1: "#1A150F",
    bg2: "#0D0A07",
    label: "VOIE MUSULMANE",
  },
  universel: {
    accent: "#E8A184",
    deep: "#D97E5E",
    dim: "rgba(232,161,132,0.12)",
    dimStroke: "rgba(232,161,132,0.45)",
    bg1: "#1B130E",
    bg2: "#0D0A08",
    label: "VOIE UNIVERSELLE",
  },
} as const;

type Pal = (typeof PAL)["musulman"] | (typeof PAL)["universel"];

const INK = "#F2ECE0";
const MUTED = "#B3A78F";
const FAINT = "rgba(179,167,143,0.55)";

const SERIF = "Georgia, 'Times New Roman', serif";
const SANS = "Arial, Helvetica, sans-serif";

const BRAND = "BIBLIOTHÈQUE THÉRAPEUTIQUE SOUNAWA";

/* ───────────────────────── Utilitaires texte ────────────────────── */

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function stripTags(html: string): string {
  return html
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|blockquote)>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{2,}/g, "\n")
    .trim();
}

/** Découpe un texte en lignes (par mots), maxLines avec ellipsis si débordement. */
function wrap(text: string, maxChars: number, maxLines: number): string[] {
  const words = text.replace(/\s+/g, " ").trim().split(" ");
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    const cand = cur ? `${cur} ${w}` : w;
    if (cand.length <= maxChars) {
      cur = cand;
    } else {
      if (cur) lines.push(cur);
      cur = w.length > maxChars ? w.slice(0, maxChars - 1) + "…" : w;
    }
  }
  if (cur) lines.push(cur);
  if (lines.length <= maxLines) return lines;
  const truncated = lines.slice(0, maxLines);
  truncated[maxLines - 1] = truncated[maxLines - 1].replace(/[\s.,;:]+$/, "") + "…";
  return truncated;
}

export function parseTC(t: string): { start: number; end: number; minutes: number } | null {
  const m = /(\d{1,2}):(\d{2})\s*[—–-]\s*(\d{1,2}):(\d{2})/.exec(t);
  if (!m) return null;
  const start = parseInt(m[1], 10) * 60 + parseInt(m[2], 10);
  const end = parseInt(m[3], 10) * 60 + parseInt(m[4], 10);
  return { start, end, minutes: Math.max(0, end - start) };
}

/** "01:50 — 02:00" → "1 h 50 → 2 h 00" : les horaires sont des HEURES, jamais des minutes. */
export function fmtTC(t: string): string {
  const tc = parseTC(t);
  if (!tc) return t;
  const h = (min: number) => `${Math.floor(min / 60)} h ${String(min % 60).padStart(2, "0")}`;
  return `${h(tc.start)} → ${h(tc.end)}`;
}

/** "01:50 — 02:00" → "1h50" (début compact, pour agenda de slide). */
export function fmtTCShort(t: string): string {
  const tc = parseTC(t);
  if (!tc) return t;
  const m = /(\d{1,2}):(\d{2})/.exec(t);
  if (!m) return t;
  return `${parseInt(m[1], 10)}h${m[2]}`;
}

export type SegKind = "pause" | "pratique" | "qna" | "content";
export function segKind(title: string): SegKind {
  if (/^pause/i.test(title.trim())) return "pause";
  if (/pratique|exercice/i.test(title)) return "pratique";
  if (/question/i.test(title)) return "qna";
  return "content";
}

function strongPhrases(html: string): string[] {
  const out: string[] = [];
  const re = /<strong>([\s\S]*?)<\/strong>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    const txt = stripTags(m[1]).replace(/\s+/g, " ").trim();
    if (txt.length >= 10 && txt.length <= 150 && !out.includes(txt)) out.push(txt);
    if (out.length >= 4) break;
  }
  return out;
}

/** Tous les blockquotes du segment (premier + second, pour les segments à double citation). */
function allQuotes(html: string, max = 2): { text: string; ref: string }[] {
  const out: { text: string; ref: string }[] = [];
  const re = /<blockquote>([\s\S]*?)<\/blockquote>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html)) && out.length < max) {
    const raw = stripTags(m[1]).replace(/\s+/g, " ").trim();
    if (!raw) continue;
    const pm = /^(.*?)[\s]*\(([^)]+)\)\s*$/.exec(raw);
    if (pm && pm[1].length > 12) out.push({ text: pm[1].trim(), ref: pm[2].trim() });
    else out.push({ text: raw, ref: "" });
  }
  return out;
}

/** Extrait la consigne écrite du segment : « <em>Micro-instruction : ...</em> » */
function microInstruction(html: string): string | null {
  const m = /<em>\s*Micro-instruction[^:]*:\s*(.*?)<\/em>/i.exec(html);
  if (!m) return null;
  const txt = stripTags(m[1]).replace(/\s+/g, " ").trim();
  return txt.length >= 15 && txt.length <= 320 ? txt : null;
}

/** Extrait les étapes numérotées « <strong>1.</strong> … » d'un déroulé de pratique. */
function numberedSteps(html: string, max = 6): string[] {
  const parts = html.split(/<strong>\s*\d{1,2}\.\s*<\/strong>/i);
  const steps: string[] = [];
  for (let i = 2; i < parts.length; i += 2) {
    const txt = stripTags(parts[i]).replace(/\s+/g, " ").trim();
    if (!txt) continue;
    const first = txt.split("\n")[0] ?? txt;
    const cut = first.search(/[.;!?](\s|$)/);
    const line = (cut > 40 ? first.slice(0, cut + 1) : first).trim();
    steps.push(line.length > 190 ? line.slice(0, 189) + "…" : line);
    if (steps.length >= max) break;
  }
  return steps.length >= 2 ? steps : [];
}

/* ───────────────────────── Primitives SVG ───────────────────────── */

function linesToSvg(
  lines: string[],
  x: number,
  y: number,
  fs: number,
  lh: number,
  opts: {
    fill?: string;
    anchor?: "start" | "middle" | "end";
    family?: string;
    weight?: string | number;
    italic?: boolean;
    ls?: number;
    opacity?: number;
  } = {}
): string {
  return lines
    .map(
      (l, i) =>
        `<text x="${x}" y="${y + i * lh}" font-family="${opts.family ?? SANS}" font-size="${fs}"${
          opts.weight ? ` font-weight="${opts.weight}"` : ""
        }${opts.italic ? ` font-style="italic"` : ""}${opts.ls ? ` letter-spacing="${opts.ls}"` : ""} fill="${
          opts.fill ?? INK
        }"${opts.opacity ? ` opacity="${opts.opacity}"` : ""} text-anchor="${opts.anchor ?? "start"}">${esc(l)}</text>`
    )
    .join("");
}

function pill(cx: number, cy: number, label: string, fs: number, pal: Pal, opts: { filled?: boolean; ls?: number } = {}): string {
  const w = Math.round(label.length * (fs * 0.62 + (opts.ls ?? 3)) + 64);
  const h = Math.round(fs + 30);
  const x = Math.round(cx - w / 2);
  const y = Math.round(cy - h / 2);
  return (
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${opts.filled ? pal.dim : "none"}" stroke="${pal.dimStroke}" stroke-width="1.5"/>` +
    `<text x="${cx}" y="${cy + fs * 0.36}" font-family="${SANS}" font-size="${fs}" letter-spacing="${opts.ls ?? 3}" fill="${pal.accent}" text-anchor="middle" font-weight="600">${esc(label)}</text>`
  );
}

function diamond(cx: number, cy: number, size: number, fill: string): string {
  return `<rect x="${cx - size / 2}" y="${cy - size / 2}" width="${size}" height="${size}" fill="${fill}" transform="rotate(45 ${cx} ${cy})"/>`;
}

function star(cx: number, cy: number, s: number, pal: Pal): string {
  return (
    `<g stroke="${pal.accent}" fill="none" stroke-width="1.6" opacity="0.9">` +
    `<rect x="${cx - s / 2}" y="${cy - s / 2}" width="${s}" height="${s}"/>` +
    `<rect x="${cx - s / 2}" y="${cy - s / 2}" width="${s}" height="${s}" transform="rotate(45 ${cx} ${cy})"/>` +
    `</g>` +
    `<circle cx="${cx}" cy="${cy}" r="${Math.round(s / 7)}" fill="${pal.accent}"/>`
  );
}

function bg(pal: Pal, id: string): string {
  return (
    `<defs>` +
    `<linearGradient id="g${id}" x1="0" y1="0" x2="1" y2="1">` +
    `<stop offset="0" stop-color="${pal.bg1}"/><stop offset="1" stop-color="${pal.bg2}"/></linearGradient>` +
    `<radialGradient id="r${id}" cx="0.72" cy="0.1" r="1.15">` +
    `<stop offset="0" stop-color="${pal.accent}" stop-opacity="0.11"/>` +
    `<stop offset="0.5" stop-color="${pal.accent}" stop-opacity="0.035"/>` +
    `<stop offset="1" stop-color="${pal.accent}" stop-opacity="0"/>` +
    `</radialGradient>` +
    `<linearGradient id="b${id}" x1="0" y1="1" x2="1" y2="0">` +
    `<stop offset="0" stop-color="${pal.accent}" stop-opacity="0.05"/>` +
    `<stop offset="0.6" stop-color="${pal.accent}" stop-opacity="0"/>` +
    `</linearGradient>` +
    `</defs>` +
    `<rect width="1920" height="1080" fill="url(#g${id})"/>` +
    `<rect width="1920" height="1080" fill="url(#r${id})"/>` +
    `<rect width="1920" height="1080" fill="url(#b${id})"/>` +
    cornerDiamonds(pal, 1868, 128, 96) +
    cornerDiamonds(pal, 52, 956, 96)
  );
}

/** Losanges décoratifs d'angle — signature visuelle de la charte (discret, hors zone de lecture). */
function cornerDiamonds(pal: Pal, x: number, y: number, s: number): string {
  const dir = x > 960 ? -1 : 1;
  let out = "";
  for (let i = 0; i < 3; i++) {
    const size = s - i * 26;
    const cx = x + dir * i * 30;
    const cy = y + i * 30;
    out += `<rect x="${cx - size / 2}" y="${cy - size / 2}" width="${size}" height="${size}" fill="none" stroke="${pal.dimStroke}" stroke-width="1" opacity="${0.34 - i * 0.11}" transform="rotate(45 ${cx} ${cy})"/>`;
  }
  out += diamond(x, y, 9, pal.accent);
  return out;
}

function footer(mc: MCDeckData, index: number, total: number, pal: Pal): string {
  const t = mc.title.length > 34 ? mc.title.slice(0, 33) + "…" : mc.title;
  return (
    `<line x1="120" y1="1012" x2="1800" y2="1012" stroke="${FAINT}" stroke-width="1" opacity="0.35"/>` +
    `<text x="120" y="1048" font-family="${SANS}" font-size="18" letter-spacing="3" fill="${MUTED}" opacity="0.85">SOUNAWA · MASTERCLASS</text>` +
    `<text x="960" y="1048" font-family="${SANS}" font-size="19" fill="${MUTED}" opacity="0.6" text-anchor="middle">${esc(t)}</text>` +
    `<text x="1800" y="1048" font-family="${SANS}" font-size="21" fill="${pal.accent}" opacity="0.9" text-anchor="end">${index + 1} / ${total}</text>`
  );
}

function kicker(text: string, pal: Pal, y = 128): string {
  return `<text x="120" y="${y}" font-family="${SANS}" font-size="25" letter-spacing="7" fill="${pal.accent}" font-weight="700">${esc(text)}</text>`;
}

function slideTitle(lines: string[], y: number, fs = 58, accentRule = true, pal?: Pal): string {
  const p = pal ?? PAL.musulman;
  return (
    linesToSvg(lines, 120, y, fs, fs * 1.24, { family: SERIF, weight: 700 }) +
    (accentRule ? `<rect x="120" y="${y + 28 + lines.length * fs * 1.24 - fs * 1.24 + fs * 0.62}" width="120" height="5" rx="2.5" fill="${p.accent}"/>` : "")
  );
}

/* ───────────────────────── Rendu par type ───────────────────────── */

function renderCover(mc: MCDeckData, pal: Pal): string {
  const parts: string[] = [];
  parts.push(`<rect x="36" y="36" width="1848" height="1008" fill="none" stroke="${pal.dimStroke}" stroke-width="1.5"/>`);
  parts.push(`<rect x="54" y="54" width="1812" height="972" fill="none" stroke="${pal.dimStroke}" stroke-width="0.8" opacity="0.55"/>`);
  for (const [cx, cy] of [
    [54, 54],
    [1866, 54],
    [54, 1026],
    [1866, 1026],
  ]) {
    parts.push(diamond(cx, cy, 13, pal.accent));
  }
  parts.push(`<text x="960" y="168" font-family="${SANS}" font-size="24" letter-spacing="9" fill="${MUTED}" text-anchor="middle">${esc(BRAND)}</text>`);
  parts.push(star(960, 250, 40, pal));
  parts.push(pill(960, 344, pal.label, 23, pal, { filled: true, ls: 5 }));

  const titleLines = wrap(mc.title, Math.floor(1560 / (88 * 0.5)), 3);
  const titleStart = 480 + (titleLines.length >= 3 ? -20 : 0);
  parts.push(linesToSvg(titleLines, 960, titleStart, 88, 112, { family: SERIF, weight: 700, anchor: "middle" }));

  const tagY = titleStart + titleLines.length * 112 + 44;
  parts.push(linesToSvg(wrap(mc.tagline, Math.floor(1360 / (29 * 0.52)), 3), 960, tagY, 29, 44, { family: SERIF, italic: true, anchor: "middle", fill: MUTED }));

  parts.push(pill(700, 880, `${mc.duration} HEURES EN DIRECT`, 23, pal, { filled: true, ls: 4 }));
  parts.push(pill(1220, 880, "SESSION PRIVÉE OU GROUPE", 23, pal, { filled: true, ls: 4 }));
  parts.push(`<text x="960" y="972" font-family="${SANS}" font-size="21" letter-spacing="4" fill="${FAINT}" text-anchor="middle">${esc("ENSEIGNEMENT · PRATIQUE GUIDÉE · PLAN D'INSTALLATION")}</text>`);
  return parts.join("");
}

function renderPromise(text: string, mc: MCDeckData, pal: Pal): string {
  return (
    kicker("POURQUOI CETTE SESSION", pal) +
    slideTitle(["La promesse de cette masterclass"], 210, 58, true, pal) +
    `<rect x="120" y="330" width="6" height="300" rx="3" fill="${pal.accent}" opacity="0.85"/>` +
    linesToSvg(wrap(text, Math.floor(1560 / (40 * 0.55)), 9), 170, 410, 40, 66, { family: SERIF, fill: INK })
  );
}

function renderMethod(text: string, pal: Pal): string {
  const lines = wrap(text, Math.floor(1180 / (42 * 0.52)), 5);
  const h = Math.max(240, lines.length * 62 + 110);
  return (
    kicker("LE CŒUR DE LA MÉTHODE", pal) +
    slideTitle(["Une méthode éprouvée, transmise en direct"], 210, 58, true, pal) +
    `<rect x="360" y="440" width="1200" height="${h}" rx="26" fill="${pal.dim}" stroke="${pal.dimStroke}" stroke-width="1.5"/>` +
    star(960, 440 + 52, 22, pal) +
    linesToSvg(lines, 960, 440 + 130, 42, 62, { family: SERIF, anchor: "middle" })
  );
}

function renderOutcomes(items: string[], mc: MCDeckData, pal: Pal): string {
  const parts: string[] = [];
  parts.push(kicker("VOTRE CAP", pal));
  parts.push(slideTitle([`À la fin de ces ${mc.duration} heures, vous…`], 210, 56, true, pal));
  let y = 356;
  for (const o of items.slice(0, 5)) {
    const lines = wrap(o, Math.floor(1480 / (36 * 0.55)), 2);
    parts.push(diamond(146, y - 12, 14, pal.accent));
    parts.push(linesToSvg(lines, 200, y, 36, 50));
    y += lines.length * 50 + 34;
  }
  return parts.join("");
}

function renderAgenda(items: { t: string; title: string }[], mc: MCDeckData, pal: Pal): string {
  const parts: string[] = [];
  parts.push(kicker("LE PLAN DE VOL", pal));
  parts.push(slideTitle([`Le déroulé — ${mc.duration} h en direct`], 210, 56, true, pal));
  const rowH = Math.min(88, Math.floor(600 / items.length));
  let y = 336;
  for (const it of items) {
    const title = it.title.length > 60 ? it.title.slice(0, 59) + "…" : it.title;
    parts.push(
      `<rect x="120" y="${y - 34}" width="268" height="52" rx="10" fill="${pal.dim}" stroke="${pal.dimStroke}" stroke-width="1"/>` +
        `<text x="254" y="${y + 1}" font-family="${SANS}" font-size="25" letter-spacing="1.5" fill="${pal.accent}" font-weight="700" text-anchor="middle">${esc(fmtTCShort(it.t))}</text>` +
        linesToSvg([title], 438, y, 33, 40)
    );
    parts.push(`<line x1="120" y1="${y + 34}" x2="1800" y2="${y + 34}" stroke="${FAINT}" stroke-width="1" opacity="0.22"/>`);
    y += rowH;
  }
  parts.push(`<text x="120" y="${y + 22}" font-family="${SANS}" font-size="22" letter-spacing="2" fill="${MUTED}" opacity="0.8">Horaires en heures — de 0 h 00 à ${mc.duration} h 00. Pratiques guidées et pauses projetées en temps réel.</text>`);
  return parts.join("");
}

function renderSegment(def: Extract<SlideDef, { kind: "segment" }>, pal: Pal): string {
  const parts: string[] = [];
  parts.push(kicker(`SÉQUENCE ${def.num} / ${def.total}  ·  ${fmtTC(def.t)}`, pal));
  if (def.isPratique && def.minutes) {
    parts.push(pill(1660, 122, `PRATIQUE GUIDÉE · ${def.minutes} MIN`, 22, pal, { filled: true, ls: 3 }));
  }
  parts.push(slideTitle(wrap(def.title, Math.floor(1620 / (62 * 0.52)), 2), 236, 62, true, pal));
  const objY = 420;
  parts.push(`<rect x="120" y="${objY - 40}" width="6" height="${def.objective.length > 120 ? 210 : 140}" rx="3" fill="${pal.accent}" opacity="0.8"/>`);
  parts.push(linesToSvg(wrap(def.objective, Math.floor(1560 / (36 * 0.52)), 4), 170, objY, 36, 52, { family: SERIF, italic: true, fill: MUTED }));
  if (def.isPratique) {
    parts.push(
      `<rect x="120" y="830" width="1680" height="110" rx="18" fill="${pal.dim}" stroke="${pal.dimStroke}" stroke-width="1.2"/>` +
        `<text x="960" y="896" font-family="${SANS}" font-size="29" letter-spacing="2" fill="${pal.accent}" text-anchor="middle" font-weight="700">VOUS PRATIQUEZ EN DIRECT — GUIDÉ PAS À PAS, AU RYTHME DU GROUPE</text>`
    );
  }
  return parts.join("");
}

function renderPause(def: Extract<SlideDef, { kind: "pause" }>, pal: Pal): string {
  const sub = def.title.replace(/^pause\s*[—–-]\s*/i, "");
  const mins = def.minutes ? `${def.minutes} minutes` : "";
  return (
    star(960, 320, 34, pal) +
    `<text x="960" y="560" font-family="${SERIF}" font-size="130" letter-spacing="26" fill="${INK}" text-anchor="middle" font-weight="700">PAUSE</text>` +
    (mins ? pill(960, 660, mins.toUpperCase(), 24, pal, { filled: true, ls: 4 }) : "") +
    linesToSvg(wrap(sub, Math.floor(1200 / (32 * 0.55)), 2), 960, 760, 32, 46, {
      family: SERIF,
      italic: true,
      anchor: "middle",
      fill: MUTED,
    })
  );
}

function renderRegles(pal: Pal, mc: MCDeckData): string {
  const parts: string[] = [];
  parts.push(kicker("NOS RÈGLES DE SESSION", pal));
  parts.push(slideTitle(["Quatre accords pour que tout le monde respire"], 210, 54, true, pal));
  const regles = [
    { t: "Participation réelle", d: "Chacun pratique en direct : les blocs marqués « pratique guidée » se font, ils ne se regardent pas." },
    { t: "Confidentialité", d: "Ce qui se dit dans la session reste dans la session — les exemples personnels ne sortent pas." },
    { t: "Pauses sans écran", d: `Deux arrêts courts sont prévus (${mc.duration} h de travail) : on les respecte, ils font partie de la méthode.` },
    { t: "Questions en fin de bloc", d: "On note les questions au fil de l'eau ; un temps dédié y répond, rien ne reste sans réponse." },
  ];
  const positions: [number, number][] = [[120, 380], [980, 380], [120, 700], [980, 700]];
  regles.forEach((r, i) => {
    const [x, y] = positions[i];
    parts.push(
      `<rect x="${x}" y="${y}" width="820" height="260" rx="20" fill="${pal.dim}" stroke="${pal.dimStroke}" stroke-width="1.2"/>` +
        diamond(x + 56, y + 62, 16, pal.accent) +
        `<text x="${x + 92}" y="${y + 70}" font-family="${SERIF}" font-size="34" font-weight="700" fill="${INK}">${esc(r.t)}</text>` +
        linesToSvg(wrap(r.d, Math.floor(700 / (26 * 0.52)), 4), x + 56, y + 128, 26, 40, { fill: MUTED })
    );
  });
  return parts.join("");
}

function renderMateriel(pal: Pal): string {
  const parts: string[] = [];
  parts.push(kicker("AVANT DE COMMENCER", pal));
  parts.push(slideTitle(["Ce qu'il vous faut — cinq choses, rien de plus"], 210, 54, true, pal));
  const items = [
    "Une feuille et un stylo — les pratiques d'écriture sont au cœur de la séance",
    "Un espace calme, une chaise correcte, les pieds au sol",
    "De l'eau à portée de main — la bouche sèche fait partie des montées",
    "Téléphone en silencieux, écrans inutiles fermés",
    "Aucune préparation théorique : la séance suffit, elle est complète",
  ];
  let y = 380;
  for (const it of items) {
    const lines = wrap(it, Math.floor(1450 / (34 * 0.55)), 2);
    parts.push(
      `<rect x="120" y="${y - 38}" width="54" height="54" rx="12" fill="${pal.dim}" stroke="${pal.dimStroke}" stroke-width="1.2"/>` +
        `<path d="M ${140} ${y - 11} l 8 9 l 16 -19" stroke="${pal.accent}" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
        linesToSvg(lines, 220, y, 34, 48)
    );
    y += lines.length * 48 + 34;
  }
  return parts.join("");
}

function renderSafety(note: string, pal: Pal): string {
  return (
    kicker("À CONNAÎTRE AVANT LES PRATIQUES", pal) +
    slideTitle(["Le cadre de sécurité"], 210, 58, true, pal) +
    `<rect x="120" y="360" width="1680" height="470" rx="26" fill="${pal.dim}" stroke="${pal.dimStroke}" stroke-width="1.5"/>` +
    star(960, 430, 24, pal) +
    linesToSvg(wrap(note, Math.floor(1460 / (34 * 0.55)), 8), 960, 520, 34, 54, { family: SERIF, anchor: "middle", fill: INK }) +
    `<text x="960" y="920" font-family="${SANS}" font-size="24" letter-spacing="3" fill="${pal.accent}" text-anchor="middle" font-weight="700">CE CADRE EST RAPPELÉ À L'ORAL — ET REPRODUIT DANS LE LIVRET</text>`
  );
}

function renderInstruction(def: Extract<SlideDef, { kind: "instruction" }>, pal: Pal): string {
  return (
    kicker(`SÉQUENCE ${def.num} · ${fmtTC(def.t)}`, pal, 110) +
    pill(1660, 106, "PRATIQUE ÉCRITE", 22, pal, { filled: true, ls: 3 }) +
    slideTitle(["À vous maintenant"], 210, 60, true, pal) +
    linesToSvg(wrap(def.text, Math.floor(1500 / (44 * 0.55)), 6), 960, 460, 44, 66, { family: SERIF, anchor: "middle", fill: INK }) +
    `<text x="960" y="880" font-family="${SANS}" font-size="25" letter-spacing="2" fill="${MUTED}" text-anchor="middle" font-style="italic">Écrivez avec vos mots — la consigne n'attend pas une belle phrase, elle attend la vraie.</text>`
  );
}

function renderBonus(items: string[], pal: Pal): string {
  const parts: string[] = [];
  parts.push(kicker("INCLUS DANS LA SESSION", pal));
  parts.push(slideTitle(["Ce que vous recevez après la séance"], 210, 56, true, pal));
  let y = 372;
  items.slice(0, 5).forEach((b, i) => {
    const lines = wrap(b, Math.floor(1380 / (32 * 0.55)), 2);
    parts.push(
      `<circle cx="156" cy="${y - 12}" r="27" fill="none" stroke="${pal.accent}" stroke-width="2"/>` +
        `<text x="156" y="${y - 2}" font-family="${SERIF}" font-size="27" fill="${pal.accent}" text-anchor="middle" font-weight="700">${i + 1}</text>` +
        linesToSvg(lines, 216, y, 32, 46)
    );
    y += lines.length * 46 + 38;
  });
  return parts.join("");
}

function renderPoints(def: Extract<SlideDef, { kind: "points" }>, pal: Pal): string {
  const parts: string[] = [];
  parts.push(kicker(`SÉQUENCE ${def.num} · POINTS CLÉS`, pal));
  parts.push(slideTitle(wrap(def.title, Math.floor(1640 / (48 * 0.52)), 2), 210, 48, true, pal));
  let y = 412;
  for (const p of def.points.slice(0, 3)) {
    const lines = wrap(p, Math.floor(1520 / (38 * 0.55)), 2);
    parts.push(diamond(146, y - 13, 15, pal.accent));
    parts.push(linesToSvg(lines, 200, y, 38, 54));
    y += lines.length * 54 + 52;
  }
  return parts.join("");
}

function renderSteps(def: Extract<SlideDef, { kind: "steps" }>, pal: Pal): string {
  const parts: string[] = [];
  parts.push(kicker(`SÉQUENCE ${def.num} · ${fmtTC(def.t)}`, pal));
  parts.push(slideTitle(wrap(`Pas à pas — ${def.title}`, Math.floor(1640 / (50 * 0.52)), 2), 210, 50, true, pal));
  let y = 384;
  def.steps.forEach((st, i) => {
    const lines = wrap(st, Math.floor(1420 / (30 * 0.55)), 2);
    parts.push(
      `<circle cx="152" cy="${y - 11}" r="24" fill="${pal.dim}" stroke="${pal.accent}" stroke-width="1.8"/>` +
        `<text x="152" y="${y - 2}" font-family="${SERIF}" font-size="25" fill="${pal.accent}" text-anchor="middle" font-weight="700">${i + 1}</text>` +
        linesToSvg(lines, 208, y, 30, 44)
    );
    y += lines.length * 44 + 30;
  });
  return parts.join("");
}

function renderQuote(def: Extract<SlideDef, { kind: "quote" }>, pal: Pal): string {
  return (
    kicker(`SÉQUENCE ${def.num} · ${def.t}`, pal, 110) +
    `<text x="960" y="330" font-family="${SERIF}" font-size="110" fill="${pal.accent}" opacity="0.55" text-anchor="middle">«</text>` +
    linesToSvg(wrap(def.text, Math.floor(1460 / (48 * 0.5)), 5), 960, 440, 48, 68, {
      family: SERIF,
      italic: true,
      anchor: "middle",
    }) +
    (def.ref
      ? `<text x="960" y="${440 + 5 * 68 + 40}" font-family="${SANS}" font-size="27" letter-spacing="3" fill="${pal.accent}" text-anchor="middle">— ${esc(def.ref)} —</text>`
      : "")
  );
}

function renderClosing(items: string[], pal: Pal): string {
  const parts: string[] = [];
  parts.push(kicker("POUR CONTINUER CHEZ VOUS", pal));
  parts.push(slideTitle(["Vos trois gestes à retenir"], 210, 58, true, pal));
  let y = 400;
  items.slice(0, 3).forEach((g, i) => {
    const lines = wrap(g, Math.floor(1400 / (38 * 0.55)), 2);
    parts.push(
      `<circle cx="156" cy="${y - 13}" r="30" fill="none" stroke="${pal.accent}" stroke-width="2"/>` +
        `<text x="156" y="${y - 2}" font-family="${SERIF}" font-size="30" fill="${pal.accent}" text-anchor="middle" font-weight="700">${i + 1}</text>`
    );
    parts.push(linesToSvg(lines, 226, y, 38, 54));
    y += lines.length * 54 + 54;
  });
  parts.push(
    `<text x="960" y="920" font-family="${SERIF}" font-size="33" font-style="italic" fill="${MUTED}" text-anchor="middle">Merci — prenez soin de ce que vous venez de semer.</text>`
  );
  return parts.join("");
}

/* ───────────────────────── Rendu d'une slide ────────────────────── */

export function renderSlideSvg(def: SlideDef, mc: MCDeckData, index: number, total: number): string {
  const pal = PAL[mc.voie];
  let inner = "";
  switch (def.kind) {
    case "cover":
      inner = renderCover(mc, pal);
      break;
    case "promise":
      inner = renderPromise(def.text, mc, pal);
      break;
    case "method":
      inner = renderMethod(def.text, pal);
      break;
    case "outcomes":
      inner = renderOutcomes(def.items, mc, pal);
      break;
    case "agenda":
      inner = renderAgenda(def.items, mc, pal);
      break;
    case "regles":
      inner = renderRegles(pal, mc);
      break;
    case "materiel":
      inner = renderMateriel(pal);
      break;
    case "safety":
      inner = renderSafety(def.note, pal);
      break;
    case "segment":
      inner = renderSegment(def, pal);
      break;
    case "pause":
      inner = renderPause(def, pal);
      break;
    case "points":
      inner = renderPoints(def, pal);
      break;
    case "steps":
      inner = renderSteps(def, pal);
      break;
    case "quote":
      inner = renderQuote(def, pal);
      break;
    case "instruction":
      inner = renderInstruction(def, pal);
      break;
    case "bonus":
      inner = renderBonus(def.items, pal);
      break;
    case "closing":
      inner = renderClosing(def.items, pal);
      break;
  }
  const withFooter = ["cover", "pause", "quote", "instruction"].includes(def.kind) ? "" : footer(mc, index, total, pal);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080" role="img" aria-label="${esc(mc.title)} — slide ${index + 1}">${bg(pal, mc.slug)}${inner}${withFooter}</svg>`;
}

/* ───────────────────────── Construction du deck ─────────────────── */

const SEG_LABEL: Record<SegKind, string> = {
  pause: "pause",
  pratique: "pratique guidée",
  qna: "questions-réponses",
  content: "enseignement",
};

export function buildDeck(mc: MCDeckData): DeckSlide[] {
  const deck: DeckSlide[] = [];
  const segs = mc.segments;
  const push = (def: SlideDef, notes: string) => deck.push({ def, notes });

  push(
    { kind: "cover" },
    "Accueil : téléphones en silencieux, cahier et stylo à portée. Annoncez le thème, la durée, les pauses, et le fait que tout le monde pratiquera en direct. Présentez-vous en une minute : qui vous êtes, pourquoi ce sujet vous traverse."
  );
  push(
    { kind: "promise", text: mc.promise },
    `Lisez la promesse posément, puis demandez au groupe : « Qui se reconnaît dans ces mots ? » Prenez deux réponses courtes sans commenter. ${stripTags(mc.promise)}`
  );
  push(
    { kind: "method", text: mc.method },
    "Montrez que la méthode ne sort pas de nulle part : elle s'appuie sur les protocoles de la bibliothèque. Nommez les références à voix haute, dites une phrase sur votre propre pratique de la méthode."
  );
  push(
    { kind: "outcomes", items: mc.outcomes },
    "Lisez les cinq résultats, un par un, en marquant une pause après chacun. Dites : « À la fin, vous repartirez avec un plan d'installation concret — pas juste des idées. »"
  );
  push(
    { kind: "agenda", items: segs.map((s) => ({ t: s.t, title: s.title })) },
    `Donnez les règles du jeu : pratiques en direct, pauses sans écran, questions gardées pour la fin. Précisez que les horaires sont en HEURES — la session va de 0 h 00 à ${mc.duration} h 00. Pointez les pauses sur l'écran pour rassurer les fatigués.`
  );
  push(
    { kind: "regles" },
    "Lisez les quatre accords en un mot chacun (participation, confidentialité, pauses, questions). Demandez un signe de la main silencieux pour l'accord collectif — ça prend dix secondes et installe le cadre."
  );
  push(
    { kind: "materiel" },
    "Faites vérifier en dix secondes : feuille, stylo, eau, téléphone en silencieux. En visio, ajoutez : casque conseillé pour les pratiques. Puis enchaînez sans commenter davantage."
  );

  const clinical = ["coeur", "pro", "famille"].includes(mc.pillar) || /burn-out|tristesse|deuil|anxi/i.test(mc.title);
  if (clinical) {
    push(
      { kind: "safety", note: "Cette session accompagne un suivi médical ou psychothérapeutique — elle ne le remplace jamais. Si des idées noires, une anhédonie de plus de trois semaines ou un arrêt de travail prescrit apparaissent : le médecin d'abord. Aucune pratique n'est obligatoire : chacun reste aux commandes de son niveau, et « je passe mon tour » est une réponse parfaitement acceptable." },
      "Lisez le cadre en entier, calmement — c'est la slide la plus sérieuse du deck. Proposez l'échange privé après la session pour qui en ressent le besoin. Ne demandez jamais à quelqu'un de partager une difficulté à voix haute."
    );
  }

  segs.forEach((s, i) => {
    const kind = segKind(s.title);
    const tc = parseTC(s.t);
    const num = i + 1;
    const total = segs.length;
    const scriptText = stripTags(s.content);

    if (kind === "pause") {
      push(
        { kind: "pause", t: s.t, title: s.title, minutes: tc?.minutes ?? null },
        `Chronomètre visible de tous. Rien à projeter de plus : laissez le silence. Option : musique douce très basse. À la reprise, un mot de transition avant la séquence suivante « ${segs[i + 1]?.title ?? "clôture"} ».`
      );
      return;
    }

    push(
      {
        kind: "segment",
        num,
        total,
        t: s.t,
        title: s.title,
        objective: s.objective,
        isPratique: kind === "pratique",
        minutes: kind === "pratique" ? (tc?.minutes ?? null) : null,
      },
      `Segment de ${SEG_LABEL[kind]} — ${tc?.minutes ?? "?"} minutes (horaires en heures : ${fmtTC(s.t)}).\n\nÀ transmettre (votre script) :\n${scriptText}`
    );

    const points = strongPhrases(s.content);
    if (kind !== "qna" && points.length >= 2) {
      push(
        { kind: "points", num, t: s.t, title: s.title, points: points.slice(0, 3) },
        `Projeté pendant votre développement oral. Ces trois phrases sont les ancrages du segment — développez chacune avec un exemple vécu, puis enchaînez. Script :\n${scriptText}`
      );
    }

    const quotes = allQuotes(s.content, 2);
    quotes.forEach((q, qi) => {
      if (kind === "qna") return;
      push(
        { kind: "quote", num, t: s.t, text: q.text, ref: q.ref },
        (qi === 0
          ? `Lisez le texte à voix haute, lentement. Puis 5 secondes de silence complet — c'est le temps où l'audience s'approprie.`
          : `Seconde citation du segment : faites-la précéder d'une phrase de contexte (« il y a aussi cette autorisation… »), lisez lentement, 3 secondes de silence.`) +
          ` Reprenez avec la première phrase de votre script :\n${scriptText.slice(0, 220)}…`
      );
    });

    const steps = numberedSteps(s.content);
    if ((kind === "pratique" && steps.length >= 2) || (kind === "content" && steps.length >= 3)) {
      push(
        { kind: "steps", num, t: s.t, title: s.title, steps },
        `Le déroulé structuré du segment, étape par étape — projeté pendant la pratique, vous suivez les étapes à l'oral pendant que chacun avance à son rythme. Ne vous éloignez pas de l'ordre : les étapes s'enchaînent (corps d'abord, attention ensuite, écrit pour finir).`
      );
    }

    if (kind === "content") {
      const instr = microInstruction(s.content);
      if (instr) {
        push(
          { kind: "instruction", num, t: s.t, title: s.title, text: instr },
          `Consigne écrite du segment. Annoncez : « deux minutes, par écrit, pour vous — sans montrer à personne. » Laissez le silence complet, chronomètre lancé. À la reprise, ne demandez PAS de lecture à voix haute : demandez simplement « qui a écrit quelque chose d'utilisable ? » (mains levées, sans commentaire).`
        );
      }
    }
  });

  push(
    { kind: "bonus", items: mc.bonus },
    "Annoncez les livrables post-session en une phrase chacun : c'est ce que les participants relisent à J+7 — dites-leur quand ils les recevront (24 h). Ne distribuez rien avant la fin : le plan d'installation se remplit pendant la séance."
  );
  push(
    { kind: "closing", items: mc.outcomes.slice(0, 3) },
    "Faites écrire les trois gestes par chacun, dans ses propres mots (2 minutes de silence). Annoncez ce qui part après la session : le livret, le plan d'installation, vos réponses aux questions restées ouvertes. Remerciez, terminez à l'heure."
  );

  return deck;
}

/* ───────────────────────── Noms de fichiers ─────────────────────── */

const KIND_NAME: Record<SlideDef["kind"], string> = {
  cover: "couverture",
  promise: "la-promesse",
  method: "la-methode",
  outcomes: "vos-resultats",
  agenda: "le-deroule",
  regles: "regles-de-session",
  materiel: "ce-qu-il-vous-faut",
  safety: "cadre-de-securite",
  segment: "sequence",
  pause: "pause",
  points: "points-cles",
  steps: "pas-a-pas",
  quote: "citation",
  instruction: "pratique-ecrite",
  bonus: "ce-que-vous-recevez",
  closing: "cloture",
};

export function slideFilename(s: DeckSlide, index: number): string {
  const def = s.def;
  const n = String(index + 1).padStart(2, "0");
  const extra = def.kind === "segment" || def.kind === "points" || def.kind === "quote" || def.kind === "instruction" ? `-seq${def.num}` : "";
  return `${n}-${KIND_NAME[def.kind]}${extra}.svg`;
}

export function deckTotalLabel(deck: DeckSlide[]): string {
  const segs = deck.filter((d) => d.def.kind === "segment").length;
  return `${deck.length} slides · ${segs} séquences`;
}
