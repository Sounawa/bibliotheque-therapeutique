import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

/** GET /api/formations/[code] — formation detail + episode index */
export async function GET(_req: NextRequest, ctx: { params: Promise<{ code: string }> }) {
  try {
    const { code } = await ctx.params;
    const formation = await db.formation.findUnique({
      where: { code },
      include: {
        episodes: {
          orderBy: [{ level: "asc" }, { num: "asc" }],
          select: { id: true, level: true, levelTitle: true, num: true, title: true },
        },
      },
    });
    if (!formation) return NextResponse.json({ error: "not found" }, { status: 404 });
    let levels: unknown = [];
    try { levels = JSON.parse(formation.levels); } catch { levels = []; }
    return NextResponse.json({ ...formation, levels });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
