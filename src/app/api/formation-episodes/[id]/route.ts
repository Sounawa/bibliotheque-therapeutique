import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

/** GET /api/formation-episodes/[id] — one formation episode by id (with formation name) */
export async function GET(_req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await ctx.params;
    const ep = await db.formationEpisode.findUnique({
      where: { id },
      include: { formation: { select: { code: true, name: true } } },
    });
    if (!ep) return NextResponse.json({ error: "not found" }, { status: 404 });

    // ordre complet de la formation : niveau asc, num asc (traverse les frontières de niveaux)
    const ordered = await db.formationEpisode.findMany({
      where: { formationCode: ep.formationCode },
      orderBy: [{ level: "asc" }, { num: "asc" }],
      select: { id: true, level: true, num: true, title: true },
    });
    const idx = ordered.findIndex((e) => e.id === ep.id);
    const prev = idx > 0 ? ordered[idx - 1] : null;
    const next = idx >= 0 && idx < ordered.length - 1 ? ordered[idx + 1] : null;

    return NextResponse.json({ ...ep, prev, next });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
