import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

/** JSON.parse protégé — un JSON invalide en base ne casse pas la liste entière. */
function safeJson<T>(raw: string, fallback: T): T {
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

/** GET /api/masterclasses — list without segment payload */
export async function GET(_req: NextRequest) {
  try {
    const mcs = await db.masterclass.findMany({
      orderBy: { order: "asc" },
      select: {
        slug: true, title: true, tagline: true, pillar: true, voie: true,
        pairSlug: true, audience: true,
        duration: true, price: true, priceGroupe: true, method: true, promise: true,
        outcomes: true, upsellFormation: true, order: true,
      },
    });
    return NextResponse.json(
      mcs.map((m) => ({
        ...m,
        outcomes: safeJson<string[]>(m.outcomes, []),
      }))
    );
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
