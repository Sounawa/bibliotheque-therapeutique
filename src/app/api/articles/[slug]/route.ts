import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

/** GET /api/articles/[slug] — article HTML body */
export async function GET(_req: NextRequest, ctx: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await ctx.params;
    const article = await db.article.findUnique({
      where: { slug },
      select: { slug: true, section: true, title: true, lede: true, html: true },
    });
    if (!article) return NextResponse.json({ error: "not found" }, { status: 404 });
    return NextResponse.json(article);
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
