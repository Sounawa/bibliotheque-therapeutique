import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

/** GET /api/livres — 26 livres de la bibliothèque */
export async function GET(_req: NextRequest) {
  try {
    const livres = await db.livre.findMany({ orderBy: { id: "asc" } });
    return NextResponse.json(livres);
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
