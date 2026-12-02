import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

/** GET /api/seances — 12 séances Qalb Salim */
export async function GET(_req: NextRequest) {
  try {
    const seances = await db.seance.findMany({ orderBy: { num: "asc" } });
    return NextResponse.json(seances);
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
