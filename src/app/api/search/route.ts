import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

interface Hit {
  type: string;
  id: string;
  title: string;
  subtitle: string;
  snippet: string;
  route: string;
}

/** Build a snippet around the query match. */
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

/** GET /api/search?q= — global search across the whole library */
export async function GET(req: NextRequest) {
  try {
    const q = (req.nextUrl.searchParams.get("q") ?? "").trim();
    if (q.length < 2) return NextResponse.json({ hits: [], total: 0 });

    const [eps, mcs, feps, versets, ancrages, protocoles, cartes, maladies, seances, articles, livres, shows, forms] = await Promise.all([
      db.podcastEpisode.findMany({ where: { search: { contains: q } }, take: 12, include: { show: { select: { title: true } } } }),
      db.masterclass.findMany({ where: { search: { contains: q } }, take: 8 }),
      db.formationEpisode.findMany({ where: { search: { contains: q } }, take: 12, include: { formation: { select: { name: true } } } }),
      db.verset.findMany({ where: { search: { contains: q } }, take: 8 }),
      db.ancrage.findMany({ where: { search: { contains: q } }, take: 8 }),
      db.protocole.findMany({ where: { search: { contains: q } }, take: 8 }),
      db.carte.findMany({ where: { search: { contains: q } }, take: 10 }),
      db.maladie.findMany({ where: { search: { contains: q } }, take: 8 }),
      db.seance.findMany({ where: { search: { contains: q } }, take: 6 }),
      db.article.findMany({ where: { search: { contains: q } }, take: 6 }),
      db.livre.findMany({ where: { search: { contains: q } }, take: 6 }),
      db.podcastShow.findMany({ where: { OR: [{ title: { contains: q } }, { tagline: { contains: q } }] }, take: 4 }),
      db.formation.findMany({ where: { OR: [{ name: { contains: q } }, { promise: { contains: q } }] }, take: 4 }),
    ]);

    const mcHits = mcs.map((m) => ({
      type: "masterclass",
      id: m.slug,
      title: m.title,
      subtitle: `Masterclass · ${m.duration}h · ${m.price} € · ${m.pillar}`,
      snippet: snippet(m.promise, q, 140),
      route: `masterclass/${m.slug}`,
    }));

    const hits: Hit[] = [
      ...mcHits,
      ...shows.map((s) => ({
        type: "podcast",
        id: s.slug,
        title: s.title,
        subtitle: `Podcast · ${s.format}`,
        snippet: snippet(s.tagline, q, 140),
        route: `podcast-show/${s.slug}`,
      })),
      ...forms.map((f) => ({
        type: "formation",
        id: f.code,
        title: f.name,
        subtitle: `Formation · ${f.audience}`,
        snippet: snippet(f.promise, q, 140),
        route: `formation/${f.code}`,
      })),
      ...eps.map((e) => ({
        type: "podcast",
        id: e.id,
        title: `${e.code} · ${e.title}`,
        subtitle: e.show.title,
        snippet: snippet(e.script, q),
        route: `podcast/${e.id}`,
      })),
      ...feps.map((f) => ({
        type: "formation",
        id: f.id,
        title: f.title,
        subtitle: `${f.formation.name} · ${f.levelTitle}`,
        snippet: snippet(f.html, q),
        route: `formation-episode/${f.id}`,
      })),
      ...versets.map((v) => ({
        type: "verset",
        id: "v-" + String(v.id),
        title: v.ref,
        subtitle: `Verset · ${v.theme}`,
        snippet: snippet(v.french, q, 140),
        route: "versets",
      })),
      ...ancrages.map((a) => ({
        type: "ancrage",
        id: "a-" + String(a.id),
        title: a.ref,
        subtitle: `Ancrage universel · ${a.theme}`,
        snippet: snippet(a.texte, q, 140),
        route: "versets",
      })),
      ...protocoles.map((p) => ({
        type: "protocole",
        id: p.id,
        title: `${p.id} — ${p.nom}`,
        subtitle: `Protocole · ${p.famille}`,
        snippet: snippet(p.consigne, q, 140),
        route: "protocoles",
      })),
      ...cartes.map((c) => ({
        type: "carte",
        id: String(c.id),
        title: `${c.nom} ${c.arabe}`,
        subtitle: `Cartographie · ${c.cat}`,
        snippet: snippet(c.desc, q, 140),
        route: "cartographie",
      })),
      ...maladies.map((m) => ({
        type: "maladie",
        id: String(m.id),
        title: m.nom,
        subtitle: `Maladie du cœur · ${m.arabe}`,
        snippet: snippet(m.description, q, 140),
        route: "maladies",
      })),
      ...seances.map((s) => ({
        type: "seance",
        id: String(s.id),
        title: `Séance ${s.num} — ${s.titre}`,
        subtitle: "Séances · 2 cycles × 2 voies",
        snippet: snippet(s.html, q, 140),
        route: "seances",
      })),
      ...articles.map((a) => ({
        type: "article",
        id: a.slug,
        title: a.title,
        subtitle: "Lecture",
        snippet: snippet(a.html, q),
        route: `article/${a.slug}`,
      })),
      ...livres.map((l) => ({
        type: "livre",
        id: String(l.id),
        title: l.titre,
        subtitle: `Bibliothèque · ${l.cat}`,
        snippet: snippet(l.resume, q, 140),
        route: "bibliotheque",
      })),
    ];

    return NextResponse.json({ hits, total: hits.length });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
