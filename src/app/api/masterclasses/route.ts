import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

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
        outcomes: JSON.parse(m.outcomes) as string[],
      }))
    );
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
