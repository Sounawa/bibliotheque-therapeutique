import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

/**
 * GET /api/formations/[code]/[level]/[num] — one formation episode content.
 * prev/next traversent les frontières de niveaux (fin de N1 → début de N2),
 * en suivant l'ordre complet des épisodes de la formation.
 */
export async function GET(
  _req: NextRequest,
  ctx: { params: Promise<{ code: string; level: string; num: string }> }
) {
  try {
    const { code, level, num } = await ctx.params;
    const n = parseInt(num);
    const ep = await db.formationEpisode.findFirst({
      where: { formationCode: code, level, num: n },
      include: { formation: { select: { code: true, name: true } } },
    });
    if (!ep) return NextResponse.json({ error: "not found" }, { status: 404 });

    // ordre complet de la formation : niveau asc, num asc
    const ordered = await db.formationEpisode.findMany({
      where: { formationCode: code },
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
