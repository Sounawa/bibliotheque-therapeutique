"use client";

import { Fragment, type ReactNode } from "react";

/**
 * Rendu lecture en ligne des documents kit (markdown restreint généré par mc-kit.ts) :
 * titres #/##/###, paragraphes, listes - et "1.", cases - [ ], citations >, gras **, italique *.
 * Aucune dépendance externe : parsing local, échappé par construction React.
 */

function inline(text: string): ReactNode {
  // découpe sur **gras** puis *italique* (le ** en premier)
  const out: ReactNode[] = [];
  let rest = text;
  let key = 0;
  const boldRe = /\*\*([^*]+)\*\*/;
  while (rest.length) {
    const bm = boldRe.exec(rest);
    if (!bm) break;
    if (bm.index > 0) out.push(<Fragment key={key++}>{rest.slice(0, bm.index)}</Fragment>);
    out.push(
      <strong key={key++} className="text-foreground font-semibold">
        {em(bm[1], key++)}
      </strong>
    );
    rest = rest.slice(bm.index + bm[0].length);
  }
  out.push(<Fragment key={key++}>{em(rest, key++)}</Fragment>);
  return out;
}

function em(text: string, base: number): ReactNode {
  const out: ReactNode[] = [];
  let rest = text;
  let key = base * 100;
  const emRe = /\*([^*]+)\*/;
  while (rest.length) {
    const m = emRe.exec(rest);
    if (!m) break;
    if (m.index > 0) out.push(<Fragment key={key++}>{rest.slice(0, m.index)}</Fragment>);
    out.push(<em key={key++}>{m[1]}</em>);
    rest = rest.slice(m.index + m[0].length);
  }
  out.push(<Fragment key={key++}>{rest}</Fragment>);
  return out;
}

type Block =
  | { kind: "h1" | "h2" | "h3" | "p" | "quote"; text: string }
  | { kind: "ul"; items: { text: string; checked: boolean | null }[] }
  | { kind: "ol"; items: string[] };

function parse(md: string): Block[] {
  const lines = md.replace(/\r/g, "").split("\n");
  const blocks: Block[] = [];
  let i = 0;
  const isOlItem = (l: string) => /^\d+\.\s/.test(l.trim());
  const isUlItem = (l: string) => /^-\s/.test(l.trim());
  while (i < lines.length) {
    const line = lines[i];
    const t = line.trim();
    if (!t) { i++; continue; }
    if (t.startsWith("# ")) { blocks.push({ kind: "h1", text: t.slice(2) }); i++; continue; }
    if (t.startsWith("## ")) { blocks.push({ kind: "h2", text: t.slice(3) }); i++; continue; }
    if (t.startsWith("### ")) { blocks.push({ kind: "h3", text: t.slice(4) }); i++; continue; }
    if (t.startsWith("> ")) { blocks.push({ kind: "quote", text: t.slice(2) }); i++; continue; }
    if (t === "---") { i++; continue; }
    if (isUlItem(t)) {
      const items: { text: string; checked: boolean | null }[] = [];
      while (i < lines.length) {
        const l = lines[i].trim();
        if (l.startsWith("- [ ] ")) { items.push({ text: l.slice(6), checked: false }); i++; continue; }
        if (l.startsWith("- [x] ") || l.startsWith("- [X] ")) { items.push({ text: l.slice(6), checked: true }); i++; continue; }
        if (isUlItem(l)) { items.push({ text: l.slice(2), checked: null }); i++; continue; }
        break;
      }
      blocks.push({ kind: "ul", items });
      continue;
    }
    if (isOlItem(t)) {
      const items: string[] = [];
      while (i < lines.length && isOlItem(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s/, ""));
        i++;
      }
      blocks.push({ kind: "ol", items });
      continue;
    }
    // paragraphe : accumulate jusqu'à la ligne vide / bloc suivant
    const para: string[] = [t];
    i++;
    while (i < lines.length) {
      const l = lines[i].trim();
      if (!l || l.startsWith("#") || l.startsWith("> ") || isUlItem(l) || isOlItem(l) || l === "---") break;
      para.push(l);
      i++;
    }
    blocks.push({ kind: "p", text: para.join(" ") });
  }
  return blocks;
}

export function MdView({ md }: { md: string }) {
  const blocks = parse(md);
  return (
    <div className="prose-sounawa space-y-3.5">
      {blocks.map((b, i) => {
        switch (b.kind) {
          case "h1":
            return (
              <h2 key={i} className="font-titre text-xl sm:text-2xl font-semibold text-[#d9b356] pt-2">
                {inline(b.text)}
              </h2>
            );
          case "h2":
            return (
              <h3 key={i} className="font-titre text-lg font-semibold text-[#efe0b0] pt-3 border-t border-border/50 first:border-0">
                {inline(b.text)}
              </h3>
            );
          case "h3":
            return (
              <h4 key={i} className="text-sm font-semibold text-[#d9b356] pt-2 tracking-wide">
                {inline(b.text)}
              </h4>
            );
          case "quote":
            return (
              <blockquote key={i} className="border-l-4 border-[#c9a227]/70 bg-[#c9a227]/8 rounded-r-lg px-4 py-2.5 text-sm text-[#cfc7b4] italic leading-relaxed">
                {inline(b.text)}
              </blockquote>
            );
          case "ul":
            return (
              <ul key={i} className="space-y-1.5">
                {b.items.map((it, j) => (
                  <li key={j} className="flex items-start gap-2.5 text-sm leading-relaxed">
                    {it.checked !== null ? (
                      <span className={cnCheck(it.checked)} aria-hidden>{it.checked ? "✓" : ""}</span>
                    ) : (
                      <span className="text-[#c9a227] mt-1 shrink-0" aria-hidden>—</span>
                    )}
                    <span className="text-muted-foreground">{inline(it.text)}</span>
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i} className="space-y-1.5">
                {b.items.map((it, j) => (
                  <li key={j} className="flex items-start gap-2.5 text-sm leading-relaxed">
                    <span className="inline-flex h-5.5 w-5.5 min-w-[22px] items-center justify-center rounded-md border border-[#907521]/40 bg-[#0d1424] text-[10px] font-semibold text-[#d9b356] mt-0.5">
                      {j + 1}
                    </span>
                    <span className="text-muted-foreground">{inline(it)}</span>
                  </li>
                ))}
              </ol>
            );
          case "p":
            return <p key={i} className="text-sm text-muted-foreground leading-relaxed">{inline(b.text)}</p>;
        }
      })}
    </div>
  );
}

function cnCheck(checked: boolean): string {
  return [
    "inline-flex h-5 w-5 min-w-[20px] items-center justify-center rounded-md border mt-0.5 text-[11px] font-bold shrink-0",
    checked
      ? "border-[#66bb6a]/60 bg-[#66bb6a]/15 text-[#8fd494]"
      : "border-[#907521]/50 bg-[#0d1424] text-transparent",
  ].join(" ");
}
