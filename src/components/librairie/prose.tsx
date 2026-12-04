"use client";

import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";

interface ProseProps {
  html: string;
  className?: string;
  /** Max height with scroll (long documents) */
  scroll?: boolean;
}

/* ─── HTML inline sûr : seuls <br>, <strong>, <em>, <b>, <i> sont autorisés ─── */

const ALLOWED_INLINE = /&lt;(\/?(?:br|strong|em|b|i)\s*\/?)&gt;/gi;

/** Neutralise tout tag HTML puis réautorisé uniquement la liste blanche inline. */
export function sanitizeInline(html: string): string {
  return html
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(ALLOWED_INLINE, "<$1>");
}

/** Rendu d'un fragment HTML court (cartes, fiches) sans balises visibles ni injection. */
export function InlineHtml({ html, className }: { html: string; className?: string }) {
  return <span className={className} dangerouslySetInnerHTML={{ __html: sanitizeInline(html) }} />;
}

/** Texte brut d'un fragment HTML (pour les aperçus line-clamp : aucune balise affichée). */
export function stripInline(html: string): string {
  return html
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<\/(p|div|blockquote|h[1-6])>/gi, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

interface TocItem {
  id: string;
  text: string;
}

/** Extract h2 titles for a table of contents. */
export function useToc(html: string): TocItem[] {
  return useMemo(() => {
    const items: TocItem[] = [];
    try {
      const doc = new DOMParser().parseFromString(html, "text/html");
      doc.querySelectorAll("h2").forEach((h) => {
        const text = (h.textContent ?? "").trim();
        if (text && text.length < 120) items.push({ id: `h2-${items.length}`, text });
      });
    } catch {
      /* no toc */
    }
    return items;
  }, [html]);
}

/** Rewrites h2s in html to have ids matching the TOC. */
function withAnchors(html: string): string {
  let i = 0;
  return html.replace(/<h2([^>]*)>/g, (_m, attrs) => `<h2 id="h2-${i++}"${attrs}>`);
}

export function Prose({ html, className, scroll }: ProseProps) {
  const rendered = useMemo(() => withAnchors(html), [html]);
  return (
    <div
      className={cn("prose-bt", scroll && "max-h-[70vh] overflow-y-auto pr-3 bt-scroll", className)}
      dangerouslySetInnerHTML={{ __html: rendered }}
    />
  );
}

/** Floating table of contents for long articles. */
export function Toc({ html }: { html: string }) {
  const items = useToc(html);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    if (items.length < 3) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      { rootMargin: "-80px 0px -70% 0px" }
    );
    items.forEach((it) => {
      const el = document.getElementById(it.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  if (items.length < 3) return null;
  return (
    <nav aria-label="Sommaire de la page" className="hidden xl:block fixed right-5 top-32 w-56 z-30">
      <div className="rounded-xl border border-border bg-card/80 backdrop-blur p-4">
        <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-3">Sommaire</p>
        <ul className="space-y-1.5 max-h-[55vh] overflow-y-auto">
          {items.map((it) => (
            <li key={it.id}>
              <a
                href={`#${it.id}`}
                className={cn(
                  "block text-xs leading-snug text-muted-foreground hover:text-primary transition-colors line-clamp-2",
                  active === it.id && "text-primary"
                )}
              >
                {it.text}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
