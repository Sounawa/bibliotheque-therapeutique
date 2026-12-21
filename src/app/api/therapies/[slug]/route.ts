import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

interface TSeance {
  num: number;
  titre: string;
  duree: string;
  html: string;
  devoir: string;
}

/** JSON.parse protégé — un JSON invalide en base ne casse pas la route entière. */
function safeJson<T>(raw: string, fallback: T): T {
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

/** GET /api/therapies/[slug] — détail d'un parcours avec ses séances */
export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const t = await db.therapie.findUnique({ where: { slug } });
    if (!t) return NextResponse.json({ error: "not-found" }, { status: 404 });
    const seances = safeJson<TSeance[]>(t.seances || "[]", []);
    const pair = t.pairSlug
      ? await db.therapie.findUnique({ where: { slug: t.pairSlug } })
      : null;
    return NextResponse.json({
      slug: t.slug,
      sujet: t.sujet,
      titre: t.titre,
      accroche: t.accroche,
      voie: t.voie,
      pairSlug: t.pairSlug ?? null,
      protocoleId: t.protocoleId,
      masterclassSlug: t.masterclassSlug ?? null,
      podcastSlug: t.podcastSlug ?? null,
      promise: t.promise,
      forWho: t.forWho,
      duration: t.duration,
      order: t.order,
      seances,
      pair: pair ? { slug: pair.slug, titre: pair.titre, voie: pair.voie } : null,
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
