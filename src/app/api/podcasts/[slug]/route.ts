import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

/** GET /api/podcasts/[slug] — show meta + episode list (titles, no scripts) */
export async function GET(_req: NextRequest, ctx: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await ctx.params;
    const show = await db.podcastShow.findUnique({
      where: { slug },
      select: {
        id: true, slug: true, product: true, title: true, arabic: true, tagline: true,
        motto: true, format: true, cover: true, sections: true, introHtml: true, order: true,
      },
    });
    if (!show) return NextResponse.json({ error: "not found" }, { status: 404 });
    const episodes = await db.podcastEpisode.findMany({
      where: { showId: show.id },
      orderBy: { order: "asc" },
      select: { id: true, code: true, num: true, title: true, audience: true, meta: true, order: true },
    });
    let sections: string[] = [];
    try { sections = JSON.parse(show.sections); } catch { sections = []; }
    return NextResponse.json({ ...show, sections, episodes });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
