import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

/** GET /api/formations — all formations */
export async function GET(_req: NextRequest) {
  try {
    const formations = await db.formation.findMany({
      orderBy: { order: "asc" },
      include: { _count: { select: { episodes: true } } },
    });
    return NextResponse.json(
      formations.map((f) => ({ ...f, episodeCount: f._count.episodes, _count: undefined }))
    );
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
