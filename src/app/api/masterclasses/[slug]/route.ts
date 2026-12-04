import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

interface MCSegment {
  t: string;
  title: string;
  objective: string;
  content: string;
}

/** JSON.parse protégé — un JSON invalide en base ne casse pas la route entière. */
function safeJson<T>(raw: string, fallback: T): T {
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

/** GET /api/masterclasses/[slug] — full detail with segments + upsell formation name */
export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const m = await db.masterclass.findUnique({ where: { slug } });
    if (!m) return NextResponse.json({ error: "not found" }, { status: 404 });

    const formation = await db.formation.findUnique({
      where: { code: m.upsellFormation },
      select: { name: true },
    });

    const pair = m.pairSlug
      ? await db.masterclass.findUnique({ where: { slug: m.pairSlug }, select: { slug: true, title: true, voie: true } })
      : null;

    return NextResponse.json({
      slug: m.slug,
      title: m.title,
      tagline: m.tagline,
      pillar: m.pillar,
      voie: m.voie,
      pair: pair ? { slug: pair.slug, title: pair.title, voie: pair.voie } : null,
      audience: m.audience,
      duration: m.duration,
      price: m.price,
      priceGroupe: m.priceGroupe,
      method: m.method,
      promise: m.promise,
      outcomes: safeJson<string[]>(m.outcomes, []),
      forWho: m.forWho,
      segments: safeJson<MCSegment[]>(m.segments, []),
      bonus: safeJson<string[]>(m.bonus, []),
      upsellFormation: m.upsellFormation,
      upsellNote: m.upsellNote,
      upsellFormationName: formation?.name ?? null,
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
