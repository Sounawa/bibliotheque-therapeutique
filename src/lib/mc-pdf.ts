/**
 * Générateur PDF serveur pour les masterclass — les 4 documents du kit animateur.
 *
 * Documents : livret (participant), guide (animateur), logistique, vente.
 * pdf-lib + StandardFonts (Helvetica / HelveticaBold / Helvetica-Oblique), format A4,
 * marges 56pt, interligne 1.35, bandeau fin en haut de page selon la voie :
 *   - or #C9A227 (voie musulmane)
 *   - terracotta #D97E5E (voie universelle)
 *
 * L'encodage WinAnsi des StandardFonts ne couvre pas toutes les lettres utilisées
 * dans la base (translittérations ā ī ū ḥ ṣ ẓ, le glyphe ﷺ, etc.) : tout texte
 * passe par sanitizeWinAnsi() qui translittère ou décompose ces caractères avant
 * rendu — les guillemets « », l'em dash —, l'ellipse … et tous les accents
 * français sont couverts nativement par WinAnsi et restent inchangés.
 *
 * Aucune dépendance DOM : utilisable côté serveur uniquement (route API PDF).
 */

import { PDFDocument, PDFFont, PDFPage, StandardFonts, rgb, type RGB } from "pdf-lib";
import { db } from "@/lib/db";
import { fmtTC, parseTC, segKind, type MCDeckData, type MCSeg } from "./mc-slides";

/* ─────────────────────── Types & constantes ─────────────────────── */

export type McPdfDoc = "livret" | "guide" | "logistique" | "vente";
export const MC_PDF_DOCS: readonly McPdfDoc[] = ["livret", "guide", "logistique", "vente"];

/** A4 en points (595×842) */
const PAGE_W = 595.28;
const PAGE_H = 841.89;
const MARGIN = 56;
const CONTENT_W = PAGE_W - MARGIN * 2;
const LINE_H = 1.35;
const CONTENT_FLOOR = 78; // ne descend pas sous cette limite (au-dessus du pied de page)

const GOLD = rgb(201 / 255, 162 / 255, 39 / 255); // #C9A227 — voie musulmane
const TERRA = rgb(217 / 255, 126 / 255, 94 / 255); // #D97E5E — voie universelle
const SAFETY = rgb(190 / 255, 92 / 255, 70 / 255); // encadré « sécurité », toutes voies
const INK = rgb(0.12, 0.14, 0.2); // titres
const BODY = rgb(0.24, 0.26, 0.31); // corps de texte
const MUTED = rgb(0.46, 0.48, 0.54); // légendes, notes
const RULE = rgb(0.83, 0.84, 0.87); // lignes « Mes notes »

interface McPdfData extends MCDeckData {
  forWho: string;
}

const SEG_LABEL: Record<string, string> = {
  pause: "Pause",
  pratique: "Pratique guidée",
  qna: "Questions-réponses",
  content: "Enseignement",
};

function groupPrice(mc: McPdfData): number {
  return mc.priceGroupe > 0 ? mc.priceGroupe : mc.duration === 3 ? 1490 : 990;
}

function installDays(mc: McPdfData): "21" | "30" | "40" {
  const hay = `${mc.method} ${mc.promise} ${mc.segments.map((s) => s.title + " " + s.content).join(" ")}`;
  if (/40 jours|quarante jours/i.test(hay)) return "40";
  if (/\b30 jours\b|trente jours/i.test(hay)) return "30";
  return "21";
}

/** La vue affiche son bloc sécurité uniquement pour les masterclass « cliniques ». */
function isClinical(mc: McPdfData): boolean {
  return ["coeur", "pro", "famille"].includes(mc.pillar) || /burn-out|tristesse|deuil|anxi/i.test(mc.title);
}

/* ─────────────────────── Sanitisation WinAnsi ─────────────────────── */

/** Caractères hors Latin-1 que WinAnsi accepte quand même. */
const WINANSI_EXTRA = new Set<number>([
  0x20ac, 0x201a, 0x0192, 0x201e, 0x2026, 0x2020, 0x2021, 0x02c6, 0x2030, 0x0160,
  0x2039, 0x0152, 0x017d, 0x2018, 0x2019, 0x201c, 0x201d, 0x2022, 0x2013, 0x2014,
  0x02dc, 0x2122, 0x0161, 0x203a, 0x0153, 0x017e, 0x0178,
]);

function isWinAnsi(ch: string): boolean {
  const cp = ch.codePointAt(0)!;
  if (ch === "\n" || ch === "\t" || ch === "\r") return true;
  if (cp >= 0x20 && cp <= 0x7e) return true;
  if (cp >= 0xa0 && cp <= 0xff) return true;
  return WINANSI_EXTRA.has(cp);
}

/** Translittérations des lettres arabes diacritées et du glyphe ﷺ présents en base. */
const TRANSLIT: Record<string, string> = {
  "ﷺ": " (paix et bénédiction sur lui) ",
  "ḥ": "h", "Ḥ": "H", "ẖ": "h", "Ḫ": "Kh",
  "ṣ": "s", "Ṣ": "S", "ṭ": "t", "Ṭ": "T", "ẓ": "z", "Ẓ": "Z",
  "ḍ": "d", "Ḍ": "D", "ḷ": "l", "ḻ": "z", "ḑ": "d",
  "ā": "a", "Ā": "A", "ī": "i", "Ī": "I", "ū": "u", "Ū": "U",
  "ē": "e", "Ē": "E", "ō": "o", "Ō": "O",
  "ḏ": "dh", "Ḏ": "Dh", "ṯ": "th", "Ṯ": "Th",
  "ʾ": "", "ʿ": "", "ʼ": "", "ʽ": "", "ꜣ": "a",
};

function isWinAnsiSafe(s: string): boolean {
  for (const ch of s) if (!isWinAnsi(ch)) return false;
  return true;
}

/**
 * Rend n'importe quel texte encodable en WinAnsi : translittération explicite,
 * puis décomposition NFD (accents composés exotiques), puis suppression du
 * résidu. Les guillemets « », —, …, ’, œ, ×, € passent tels quels.
 */
function sanitizeWinAnsi(text: string): string {
  if (isWinAnsiSafe(text)) return text;
  let out = "";
  for (const ch of text) {
    if (isWinAnsi(ch)) { out += ch; continue; }
    const t = TRANSLIT[ch];
    if (t !== undefined) { out += t; continue; }
    const de = ch.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    if (de.length === 1 && isWinAnsi(de)) { out += de; continue; }
    // glyphe inconnu : on retire plutôt que de faire échouer tout le document
  }
  return out;
}

/* ─────────────────────── HTML → paragraphes lisibles ─────────────────────── */

/**
 * Convertit le contenu HTML d'un segment en texte à paragraphes : les balises
 * sont retirées mais les structures (<p>, <br>, <li>, <blockquote>) deviennent
 * des retours à la ligne réellement rendus par le PDF.
 */
function htmlToParagraphs(html: string): string {
  let s = html;
  s = s.replace(/\r/g, "");
  s = s.replace(/<br\s*\/?>/gi, "\n");
  s = s.replace(/<\/(p|div|h[1-6]|blockquote|ul|ol|li)>/gi, "\n");
  s = s.replace(/<li[^>]*>/gi, "\u2022 "); // •
  s = s.replace(/<[^>]+>/g, "");
  s = s
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#0?39;|&apos;|&rsquo;/gi, "'")
    .replace(/&hellip;/gi, "\u2026")
    .replace(/&mdash;/gi, "\u2014")
    .replace(/&ndash;/gi, "\u2013");
  s = s.replace(/[ \t]+/g, " ");
  s = s.replace(/ ?\n ?/g, "\n");
  s = s.replace(/\n{2,}/g, "\n");
  return s.trim();
}

/* ─────────────────────── Moteur de mise en page ─────────────────────── */

interface TextOpts {
  size?: number;
  bold?: boolean;
  oblique?: boolean;
  color?: RGB;
  indent?: number;
  gap?: number;
  lh?: number;
}

function wrapLines(text: string, font: PDFFont, size: number, maxWidth: number): string[] {
  const out: string[] = [];
  for (const rawLine of text.split("\n")) {
    const words = rawLine.split(" ").filter(Boolean);
    if (words.length === 0) continue;
    let cur = "";
    for (const w of words) {
      const cand = cur ? `${cur} ${w}` : w;
      if (font.widthOfTextAtSize(cand, size) <= maxWidth) {
        cur = cand;
      } else {
        if (cur) out.push(cur);
        if (font.widthOfTextAtSize(w, size) > maxWidth) {
          // mot plus large que la ligne : coupure dure caractère par caractère
          let piece = "";
          for (const ch of w) {
            if (piece && font.widthOfTextAtSize(piece + ch, size) > maxWidth) {
              out.push(piece);
              piece = ch;
            } else piece += ch;
          }
          cur = piece;
        } else cur = w;
      }
    }
    if (cur) out.push(cur);
  }
  return out;
}

class PdfLayout {
  private doc!: PDFDocument;
  reg!: PDFFont;
  bold!: PDFFont;
  private obl!: PDFFont;
  page!: PDFPage;
  y = 0;
  private firstPage = true;
  private accent: RGB = GOLD;
  private brand = "Bibliothèque Thérapeutique Sounawa";

  static async create(voie: "musulman" | "universel"): Promise<PdfLayout> {
    const L = new PdfLayout();
    L.doc = await PDFDocument.create();
    L.reg = await L.doc.embedFont(StandardFonts.Helvetica);
    L.bold = await L.doc.embedFont(StandardFonts.HelveticaBold);
    L.obl = await L.doc.embedFont(StandardFonts.HelveticaOblique);
    L.accent = voie === "universel" ? TERRA : GOLD;
    return L;
  }

  private startPage(): void {
    this.page = this.doc.addPage([PAGE_W, PAGE_H]);
    // bandeau fin selon la voie — pas d'aplat
    this.page.drawRectangle({ x: 0, y: PAGE_H - 7, width: PAGE_W, height: 7, color: this.accent });
    this.y = PAGE_H - MARGIN - 10;
  }

  private ensure(height: number): void {
    if (this.y - height < CONTENT_FLOOR) {
      this.startPage();
    }
  }

  /** Saut de page explicite (fin d'une partie). */
  break(): void {
    if (!this.firstPage) this.startPage();
  }

  private dtext(text: string, x: number, y: number, size: number, font: PDFFont, color: RGB): void {
    this.page.drawText(sanitizeWinAnsi(text), { x, y, size, font, color });
  }

  /** Paragraphe multi-lignes avec retour automatique. */
  para(text: string, o: TextOpts = {}): void {
    const size = o.size ?? 10.5;
    const font = o.bold ? this.bold : o.oblique ? this.obl : this.reg;
    const lh = (o.lh ?? LINE_H) * size;
    const indent = o.indent ?? 0;
    const clean = sanitizeWinAnsi(text);
    for (const line of wrapLines(clean, font, size, CONTENT_W - indent)) {
      this.ensure(lh);
      this.dtext(line, MARGIN + indent, this.y - size, size, font, o.color ?? BODY);
      this.y -= lh;
    }
    this.y -= o.gap ?? 5;
  }

  /** Petit titre de rubrique (13.5pt gras + filet accent). */
  h2(text: string, o: { before?: number } = {}): void {
    const size = 13.5;
    this.ensure(size * 2 + (o.before ?? 14));
    this.y -= o.before ?? 14;
    this.dtext(sanitizeWinAnsi(text), MARGIN, this.y - size, size, this.bold, INK);
    this.y -= size + 4;
    this.page.drawRectangle({ x: MARGIN, y: this.y, width: 26, height: 2.5, color: this.accent });
    this.y -= 9;
  }

  /** Ligne d'en-tête décorative (9pt, gras, accent, capitales). */
  kicker(text: string, o: { before?: number; color?: RGB } = {}): void {
    const size = 9;
    this.ensure(size * 1.6 + (o.before ?? 4));
    this.y -= o.before ?? 4;
    this.dtext(sanitizeWinAnsi(text).toUpperCase(), MARGIN, this.y - size, size, this.bold, o.color ?? this.accent);
    this.y -= size * 1.5;
  }

  /** Puce ronde. */
  bullet(text: string, o: TextOpts = {}): void {
    const size = o.size ?? 10.5;
    const lh = (o.lh ?? LINE_H) * size;
    const font = o.bold ? this.bold : o.oblique ? this.obl : this.reg;
    const clean = sanitizeWinAnsi(text);
    const lines = wrapLines(clean, font, size, CONTENT_W - 16);
    lines.forEach((line, i) => {
      this.ensure(lh);
      if (i === 0) this.dtext("\u2022", MARGIN + 2, this.y - size, size, font, o.color ?? this.accent);
      this.dtext(line, MARGIN + 16, this.y - size, size, font, o.color ?? BODY);
      this.y -= lh;
    });
    this.y -= o.gap ?? 3.5;
  }

  /** Puce carrée (case à cocher imprimable). */
  check(text: string, o: TextOpts = {}): void {
    const size = o.size ?? 10.5;
    const lh = (o.lh ?? LINE_H) * size;
    const font = o.bold ? this.bold : o.oblique ? this.obl : this.reg;
    const clean = sanitizeWinAnsi(text);
    const lines = wrapLines(clean, font, size, CONTENT_W - 20);
    lines.forEach((line, i) => {
      this.ensure(lh);
      if (i === 0) {
        this.page.drawRectangle({
          x: MARGIN + 2, y: this.y - size + 1.5, width: 8, height: 8,
          borderColor: MUTED, borderWidth: 0.9, opacity: 0,
        });
      }
      this.dtext(line, MARGIN + 20, this.y - size, size, font, o.color ?? BODY);
      this.y -= lh;
    });
    this.y -= o.gap ?? 4;
  }

  /** Lignes réglées « Mes notes ». */
  notes(count = 3, label = "Mes notes :"): void {
    const gap = 24;
    if (label) {
      this.ensure(gap * count + 16);
      this.dtext(sanitizeWinAnsi(label), MARGIN, this.y - 9, 8.5, this.obl, MUTED);
      this.y -= 14;
    } else {
      this.ensure(gap * count);
    }
    for (let i = 0; i < count; i++) {
      const ly = this.y;
      this.page.drawLine({ start: { x: MARGIN, y: ly }, end: { x: MARGIN + CONTENT_W, y: ly }, thickness: 0.7, color: RULE });
      this.y -= gap;
    }
    this.y -= 6;
  }

  /** Encadré (promesse, sécurité) : fond teinté très léger + bordure fine. */
  box(label: string, text: string, o: { accent?: RGB; size?: number } = {}): void {
    const accent = o.accent ?? this.accent;
    const size = o.size ?? 10.5;
    const lh = LINE_H * size;
    const pad = 13;
    const labelSize = 8;
    const hasLabel = label.trim().length > 0;
    const lines = wrapLines(sanitizeWinAnsi(text), this.reg, size, CONTENT_W - pad * 2);
    const height = pad * 2 + (hasLabel ? labelSize + 7 : 0) + lines.length * lh;
    this.ensure(height + 10);
    const boxTop = this.y;
    this.page.drawRectangle({
      x: MARGIN, y: boxTop - height, width: CONTENT_W, height,
      color: accent, opacity: 0.06,
      borderColor: accent, borderOpacity: 0.5, borderWidth: 1,
    });
    let ty = boxTop - pad - (hasLabel ? labelSize + 7 : 0);
    if (hasLabel) {
      this.dtext(sanitizeWinAnsi(label).toUpperCase(), MARGIN + pad, ty + labelSize, labelSize, this.bold, accent);
    }
    for (const line of lines) {
      this.dtext(line, MARGIN + pad, ty - size, size, this.reg, BODY);
      ty -= lh;
    }
    this.y = boxTop - height - 10;
  }

  /** Ligne de tarif : libellé à gauche, prix en accent à droite, sous-titre dessous. */
  priceRow(label: string, price: string, sub: string): void {
    const size = 11;
    this.ensure(size * 2 + 26);
    this.dtext(sanitizeWinAnsi(label), MARGIN, this.y - size, size, this.bold, INK);
    const pw = this.bold.widthOfTextAtSize(sanitizeWinAnsi(price), size);
    this.dtext(sanitizeWinAnsi(price), PAGE_W - MARGIN - pw, this.y - size, size, this.bold, this.accent);
    this.y -= size + 3;
    this.para(sub, { size: 9, color: MUTED, gap: 9 });
  }

  /**
   * Ligne réglée numérotée (les trois engagements du livret).
   * Méthode utilitaire : numéro en gras + ligne pleine largeur.
   */
  numberedLine(n: number): void {
    this.ensure(26);
    this.dtext(`${n}.`, MARGIN, this.y - 10.5, 10.5, this.bold, BODY);
    this.page.drawLine({ start: { x: MARGIN + 16, y: this.y }, end: { x: MARGIN + CONTENT_W, y: this.y }, thickness: 0.7, color: RULE });
    this.y -= 26;
  }

  /** Couverture sobre commune aux 4 documents. */
  cover(kickerLabel: string, mc: McPdfData, opts: { titleExtra?: string } = {}): void {
    this.firstPage = false;
    this.startPage(); // première page + bandeau
    const voieLabel = mc.voie === "musulman" ? "Voie musulmane" : "Voie universelle";
    this.y = PAGE_H - MARGIN - 40;
    this.dtext(sanitizeWinAnsi(`Masterclass · ${kickerLabel}`).toUpperCase(), MARGIN, this.y - 9, 9, this.bold, this.accent);
    this.y -= 40;
    for (const line of wrapLines(sanitizeWinAnsi(mc.title), this.bold, 20, CONTENT_W)) {
      this.dtext(line, MARGIN, this.y - 20, 20, this.bold, INK);
      this.y -= 26;
    }
    this.y -= 8;
    this.para(mc.tagline, { size: 11, oblique: true, color: BODY, gap: 10 });
    this.para(`${voieLabel} · ${mc.duration} h en direct · ${mc.audience}`, { size: 10, color: MUTED, gap: 14 });
    this.page.drawRectangle({ x: MARGIN, y: this.y, width: 44, height: 3, color: this.accent });
    this.y -= 26;
    this.box("La promesse de la session", mc.promise);
    if (opts.titleExtra) this.para(opts.titleExtra, { size: 9.5, color: MUTED, gap: 0 });
    // signature bas de couverture
    const brandY = MARGIN + 14;
    const bw = this.reg.widthOfTextAtSize(this.brand, 8.5);
    this.dtext(this.brand, (PAGE_W - bw) / 2, brandY, 8.5, this.reg, MUTED);
    this.startPage();
  }

  /** Pied de page paginé sur toutes les pages sauf la couverture. */
  async finish(): Promise<Uint8Array> {
    const pages = this.doc.getPages();
    for (let i = 1; i < pages.length; i++) {
      const p = pages[i];
      p.drawText(this.brand, { x: MARGIN, y: 34, size: 7.5, font: this.reg, color: MUTED });
      const label = `page ${i + 1} / ${pages.length}`;
      const w = this.reg.widthOfTextAtSize(label, 7.5);
      p.drawText(label, { x: PAGE_W - MARGIN - w, y: 34, size: 7.5, font: this.reg, color: MUTED });
    }
    this.doc.setTitle("Kit animateur — Bibliothèque Thérapeutique Sounawa");
    this.doc.setSubject("Masterclass — documents participant, animateur, logistique et vente");
    return this.doc.save();
  }
}

/* ─────────────────────── Document 1 : Livret participant ─────────────────────── */

function buildLivret(b: PdfLayout, mc: McPdfData): void {
  b.cover("Livret du participant", mc);

  b.h2("Ce que vous saurez faire à la fin", { before: 0 });
  mc.outcomes.forEach((o) => b.check(o));

  b.h2(`Votre programme — ${mc.duration} h en direct`);
  b.para(
    `Horaires en heures — de 0 h 00 à ${mc.duration} h 00 ; la durée de chaque séquence est indiquée en minutes. Pour chaque bloc, notez dans « Mes notes » ce que vous voulez garder, tester, écrire.`,
    { size: 9.5, oblique: true, color: MUTED, gap: 10 }
  );
  mc.segments.forEach((s) => {
    const mins = parseTC(s.t)?.minutes ?? null;
    b.kicker(`${fmtTC(s.t)} — ${mins ?? "?"} min`, { before: 10 });
    b.para(s.title, { size: 11.5, bold: true, color: INK, gap: 3 });
    b.para(`Ce que vous apprenez ici : ${s.objective}`, { gap: 8 });
    if (segKind(s.title) !== "pause") b.notes(3);
  });

  // la phrase à garder (citation issue d'un segment)
  const quoteSeg = mc.segments.find((s) => /<blockquote>/i.test(s.content));
  if (quoteSeg) {
    const q = (/<blockquote>([\s\S]*?)<\/blockquote>/i.exec(quoteSeg.content)?.[1] ?? "")
      .replace(/<[^>]+>/g, "")
      .replace(/&nbsp;/gi, " ")
      .trim();
    if (q) {
      b.h2("La phrase à garder");
      b.box("", q, { size: 11.5 });
    }
  }

  b.h2("Mes trois engagements (à écrire pendant la clôture)");
  for (let i = 1; i <= 3; i++) b.numberedLine(i);

  b.h2("Après la session — votre plan d'installation");
  b.para(
    `Le plan d'installation (${installDays(mc)} jours) est détaillé pendant la session : trois temps quotidiens datés, mesurés par écrit. Relancez-le à J+7 : c'est là que le travail fait ses preuves.`,
    { gap: 10 }
  );

  b.h2("Ce que vous recevez après la session");
  mc.bonus.forEach((x) => b.bullet(x));

  b.para(
    "Ce livret accompagne la masterclass animée en direct ; il ne remplace pas un avis médical ou psychothérapeutique.",
    { size: 9, oblique: true, color: MUTED, gap: 0 }
  );
}

/* ─────────────────────── Document 2 : Guide animateur ─────────────────────── */

const SAFETY_TEXT_CLINICAL =
  "Cette masterclass accompagne un suivi médical ou psychothérapeutique, elle ne le remplace jamais. " +
  "Signaux d'alerte (idées noires, anhédonie > 3 semaines, arrêt de travail prescrit) : le médecin d'abord. " +
  "Proposez un échange privé après la session si un participant en exprime le besoin.";
const SAFETY_TEXT_GENERIC =
  "Contenu thérapeutique de soutien : il accompagne un suivi médical ou psychothérapeutique, il ne le remplace jamais. " +
  "Rappelez ce cadre à l'oral en début de session.";

const PAUSE_REPERES = [
  "Chronomètre visible de tous, écran laissé sur la slide de pause.",
  "Rien à expliquer : laissez le silence faire son travail.",
  "Option : musique douce très basse.",
  "À la reprise : un mot de transition, puis enchaînez sur le bloc suivant.",
];
const PRATIQUE_REPERES = [
  "Dites les consignes AVANT de commencer, puis taisez-vous : vous guidez au rythme du groupe, par voix posée.",
  "Circulez dans la salle si possible ; en visio, gardez 2-3 caméras repères.",
  "Clôturez la pratique par 60 s de silence, puis demandez : « Qu'est-ce qui s'est passé, en un mot ? » (3 réponses max).",
];

function buildGuide(b: PdfLayout, mc: McPdfData): void {
  b.cover("Guide de l'animateur", mc, { titleExtra: "Document de travail de l'animateur — à relire avant la session, ne se projette pas." });

  // Consignes de sécurité — reprise du bloc de la vue
  b.box("Cadre de sécurité — à rappeler à l'oral", isClinical(mc) ? SAFETY_TEXT_CLINICAL : SAFETY_TEXT_GENERIC, { accent: SAFETY, size: 10 });

  b.h2("Votre rôle aujourd'hui");
  b.para("Vous n'êtes pas là pour « donner un cours » : vous transmettez une maîtrise. Trois postures à tenir :", { gap: 6 });
  b.bullet("Guider — chaque bloc a un objectif clair : dites-le, déroulez le script, tenez le temps.");
  b.bullet("Faire pratiquer — les blocs « Pratique guidée » sont le cœur de la masterclass : les participants doivent pratiquer, pas écouter.");
  b.bullet("Encadrer — aucune promesse médicale ; rappelez le cadre de sécurité ci-dessus.");

  b.h2("Avant la session");
  [
    "Deck de projection téléchargé (dossier deck/) et testé sur le vidéoprojecteur.",
    "Livrets participants imprimés (1 par personne) ou lien d'envoi numérique prêt.",
    "Chronomètre visible (téléphone en mode Ne pas déranger, posé sur la table).",
    "Salle en arc de cercle / cercle selon la fiche logistique.",
    "Vous avez relu ce guide et chronométré une répétition.",
  ].forEach((x) => b.check(x, { size: 10 }));

  b.h2(`Déroulé minuté — ${mc.duration} h`);
  b.para(
    `Le déroulé est exprimé en heures — de 0 h 00 à ${mc.duration} h 00. « 1 h 35 → 1 h 50 » signifie « de la 96e à la 110e minute ». Chaque séquence affiche aussi sa durée en minutes.`,
    { size: 9.5, oblique: true, color: MUTED, gap: 10 }
  );

  const n = mc.segments.length;
  mc.segments.forEach((s: MCSeg, i: number) => {
    const kind = segKind(s.title);
    const mins = parseTC(s.t)?.minutes ?? null;
    b.kicker(`Séquence ${i + 1}/${n} — ${fmtTC(s.t)} · ${mins ?? "?"} min`, { before: 14 });
    b.para(s.title, { size: 12, bold: true, color: INK, gap: 2 });
    b.para(SEG_LABEL[kind], { size: 9, oblique: true, color: MUTED, gap: 6 });
    b.para(`Objectif du bloc : ${s.objective}`, { gap: 8 });
    b.para(htmlToParagraphs(s.content), { gap: 8 });
    if (kind === "pause") {
      b.kicker("Repères d'animation", { color: MUTED });
      PAUSE_REPERES.forEach((r) => b.bullet(r, { size: 10 }));
    } else if (kind === "pratique") {
      b.kicker("Repères d'animation", { color: MUTED });
      PRATIQUE_REPERES.forEach((r) => b.bullet(r, { size: 10 }));
    }
    b.notes(2, "Notes de l'animateur :");
  });

  b.h2("Après la session");
  [
    "Envoyez sous 24 h le livret participant + vos réponses aux questions restées ouvertes.",
    "Relancez le plan d'installation (" + installDays(mc) + " jours) à J+7 : c'est là que le produit fait ses preuves.",
    "Recueillez 2-3 témoignages écrits (avec accord) : ce sont vos meilleurs arguments de vente.",
  ].forEach((x) => b.bullet(x, { size: 10 }));
}

/* ─────────────────────── Document 3 : Fiche logistique ─────────────────────── */

function buildLogistique(b: PdfLayout, mc: McPdfData): void {
  b.cover("Fiche logistique", mc, { titleExtra: "Matériel, salle, timing et cadre de sécurité — à préparer la veille de la session." });

  // Matériel : base commune + matériel déduit du programme (même logique que le kit md)
  const hasPratique = mc.segments.some((s) => segKind(s.title) === "pratique");
  const writesText = mc.segments.some((s) => /écri|notez|journal|feuille|stylo/i.test(s.content + " " + s.objective));
  const pauses = mc.segments.filter((s) => segKind(s.title) === "pause");

  b.h2("Matériel", { before: 0 });
  b.bullet("Vidéoprojecteur HDMI 16:9 (slides 1920×1080) + écran ou mur blanc, salle assombrissable.");
  b.bullet("Adaptateurs USB-C / HDMI ×2, rallonge secteur.");
  b.bullet("Ordinateur : notifications désactivées, deck téléchargé en local (aucune dépendance au réseau).");
  b.bullet("Chronomètre visible depuis votre place (téléphone en mode Ne pas déranger).");
  b.bullet("Micro cravate + enceinte si groupe > 15 personnes.");
  b.bullet("Tableau ou paperboard + feutres (captage des questions) ; eau + thé à disposition.");
  if (hasPratique) {
    b.bullet("Coussins ou chaises sans accoudoirs : une pratique guidée est au programme, chacun doit pouvoir s'installer et vous doit voir chaque visage.");
  }
  if (writesText) {
    b.bullet("Feuilles A4 + stylos (1 par participant) : des pratiques d'écriture figurent dans le programme.");
  }

  b.h2("Disposition de la salle");
  b.bullet("Présentiel : arc de cercle ouvert (pas de rangées de fond) — les pratiques guidées demandent que vous voyiez chaque visage.");
  b.bullet("Variante visio : partage d'écran 1080p minimum, micro casque, caméra à hauteur des yeux ; co-animateur pour la collecte des questions en chat ; si vous enregistrez, annoncez-le en ouverture et obtenez le feu vert du groupe.");

  b.h2("Timing des pauses");
  b.bullet(`Arrivée : ${mc.duration * 60 - 20} min avant H-0 — test projecteur, micro, deck.`);
  b.bullet(
    pauses.length > 0
      ? `Pauses prévues au programme : ${pauses.length} × 10 min (respectez-les, elles sont projetées) :`
      : "Aucune pause longue n'est prévue au programme : prévoyez un temps de respiration informel entre deux pratiques.",
    { gap: 3.5 }
  );
  pauses.forEach((p) => {
    const mins = parseTC(p.t)?.minutes ?? null;
    b.para(`${fmtTC(p.t)} · ${mins ?? "?"} min — ${p.title}`, { size: 10, indent: 16, gap: 2, color: BODY });
  });
  b.bullet("Fin à l'heure — la crédibilité d'une masterclass se joue sur la tenue du timing. Rangement : 10 min après la sortie du groupe.", { gap: 8 });

  b.h2("Impressions & checklist");
  b.bullet("Livret participant × nombre d'inscrits (+3 de réserve) — généré depuis la page de la masterclass.");
  if (writesText) b.bullet("Feuilles A4 + stylos en réserve (les pratiques d'écriture sont dans le programme).");
  b.check("J-7 : réserver la salle, confirmer les inscriptions, imprimer les livrets.", { size: 10 });
  b.check("J-1 : répétition chronométrée complète avec le deck.", { size: 10 });
  b.check("H-1 : tester le projecteur avec le deck téléchargé.", { size: 10 });
  b.check("H-0 : accueillir, téléphones en silencieux, cadrage de sécurité.", { size: 10 });

  b.box("Cadre de sécurité", isClinical(mc) ? SAFETY_TEXT_CLINICAL : SAFETY_TEXT_GENERIC, { accent: SAFETY, size: 10 });
}

/* ─────────────────────── Document 4 : Fiche de vente ─────────────────────── */

function buildVente(b: PdfLayout, mc: McPdfData): void {
  b.cover("Fiche de vente", mc, { titleExtra: "Produit autonome — présentiel ou visio : cette masterclass se vend telle quelle, sans obligation de rien acheter d'autre." });

  const gp = groupPrice(mc);
  const devis = Math.round((gp * 1.5) / 10) * 10;

  b.h2("Le pitch de trente secondes (à dire, à écrire, à poster)", { before: 0 });
  b.para(
    `${mc.promise} Méthode mobilisée : ${mc.method}. Vous repartez avec une pratique que vous savez mener seul et un plan d'installation daté.`,
    { gap: 10 }
  );

  b.h2("Les résultats concrets pour le client");
  mc.outcomes.forEach((o) => b.bullet(o));

  b.h2("Pour qui");
  b.para(mc.forWho, { gap: 10 });

  b.h2("Inclus dans la session");
  mc.bonus.forEach((x) => b.bullet(x));

  b.h2("Tarifs");
  b.priceRow("Session privée — 1 à 1", `${mc.price} €`, "En présentiel ou en visio : la masterclass intégrale à votre rythme, kit participant complet envoyé après la session.");
  b.priceRow("Groupe privé — jusqu'à 12 personnes", `${gp} €`, "Famille, équipe, association : une seule session pour tout le monde, livrets imprimés inclus, date choisie ensemble.");
  b.priceRow("Entreprise & institution — sur devis", `dès ${devis} €`, "Grille ×1,5 du tarif groupe : QVT, séminaires, institutions — facturation, liste de participants, livrables complets.");

  b.h2("Arguments de vente");
  b.bullet("Produit autonome : il tient sa promesse seul — aucun autre achat nécessaire.");
  b.bullet(`Format actif : un protocole complet pratiqué en séance + un plan d'installation de ${installDays(mc)} jours daté et mesurable.`);
  b.bullet("Kit complet inclus (deck HD, script d'animation, livret, logistique) : lisible en ligne avant l'achat, rien de caché.");
  b.bullet(`Double voie : le même thème existe en jumelle ${mc.voie === "musulman" ? "universelle" : "musulmane"} — deux entrées, même exigence.`);
  b.bullet("Cadre honnête : aucune promesse médicale ; la session s'ajoute à un suivi, elle ne le remplace jamais.", { gap: 8 });

  b.para("Les trois objections et leurs réponses :", { size: 10.5, bold: true, color: INK, gap: 5 });
  b.para("« C'est cher pour deux heures. » — Comparez au coût d'une semaine d'errance sans méthode : un protocole pratiqué en direct, un plan daté, un kit envoyé sous 24 h.", { size: 10, gap: 3.5 });
  b.para("« Je peux trouver ça gratuitement en ligne. » — Vous trouvez du contenu ; ici vous repartez en ayant pratiqué, avec votre situation traitée par écrit.", { size: 10, gap: 3.5 });
  b.para(`« Je ne suis pas à l'aise en groupe. » — La session privée (${mc.price} €, 1 à 1) existe pour ça : votre rythme, vos questions. Beaucoup démarrent seul puis rejoignent un groupe.`, { size: 10, gap: 8 });

  b.para("Bibliothèque Thérapeutique Sounawa — fiche de vente de la masterclass. Prix indicatifs ajustables selon le contexte.", { size: 9, oblique: true, color: MUTED, gap: 0 });
}

/* ─────────────────────── Chargement MC + points d'entrée ─────────────────────── */

const BUILDERS: Record<McPdfDoc, (b: PdfLayout, mc: McPdfData) => void> = {
  livret: buildLivret,
  guide: buildGuide,
  logistique: buildLogistique,
  vente: buildVente,
};

/** Charge la masterclass depuis la base et la met en forme pour le PDF. */
async function loadMasterclass(slug: string): Promise<McPdfData | null> {
  const m = await db.masterclass.findUnique({ where: { slug } });
  if (!m) return null;
  return {
    slug: m.slug,
    title: m.title,
    tagline: m.tagline,
    promise: m.promise,
    method: m.method,
    voie: m.voie === "universel" ? "universel" : "musulman",
    pillar: m.pillar,
    pillarLabel: m.pillar,
    audience: m.audience,
    duration: m.duration,
    price: m.price,
    priceGroupe: m.priceGroupe,
    outcomes: JSON.parse(m.outcomes) as string[],
    bonus: JSON.parse(m.bonus) as string[],
    segments: JSON.parse(m.segments) as MCSeg[],
    forWho: m.forWho,
  };
}

/** Construit un des 4 documents pour une masterclass. Retourne null si le slug est inconnu. */
export async function buildMasterclassPdf(slug: string, doc: McPdfDoc): Promise<Uint8Array | null> {
  const mc = await loadMasterclass(slug);
  if (!mc) return null;
  const builder = BUILDERS[doc];
  if (!builder) return null;
  const b = await PdfLayout.create(mc.voie);
  builder(b, mc);
  return b.finish();
}

/* Points d'entrée individuels (un par document) */
export const buildLivretPdf = (slug: string) => buildMasterclassPdf(slug, "livret");
export const buildGuidePdf = (slug: string) => buildMasterclassPdf(slug, "guide");
export const buildLogistiquePdf = (slug: string) => buildMasterclassPdf(slug, "logistique");
export const buildVentePdf = (slug: string) => buildMasterclassPdf(slug, "vente");
