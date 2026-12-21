import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

/** GET /api/therapies — liste des parcours de soin (8 : 4 sujets × 2 voies) */
export async function GET(_req: NextRequest) {
  try {
    const therapies = await db.therapie.findMany({ orderBy: { order: "asc" } });
    return NextResponse.json(
      therapies.map((t) => ({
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
        duration: t.duration,
        order: t.order,
      }))
    );
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
