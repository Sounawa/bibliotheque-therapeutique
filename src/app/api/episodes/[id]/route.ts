import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

/** GET /api/episodes/[id] — full podcast episode with script */
export async function GET(_req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await ctx.params;
    const ep = await db.podcastEpisode.findUnique({
      where: { id },
      include: {
        show: {
          select: { slug: true, title: true, product: true, motto: true, cover: true },
        },
      },
    });
    if (!ep) return NextResponse.json({ error: "not found" }, { status: 404 });
    // neighbours for prev/next navigation
    const prev = await db.podcastEpisode.findFirst({
      where: { showId: ep.showId, order: { lt: ep.order } },
      orderBy: { order: "desc" },
      select: { id: true, title: true },
    });
    const next = await db.podcastEpisode.findFirst({
      where: { showId: ep.showId, order: { gt: ep.order } },
      orderBy: { order: "asc" },
      select: { id: true, title: true },
    });
    return NextResponse.json({ ...ep, prev, next });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
