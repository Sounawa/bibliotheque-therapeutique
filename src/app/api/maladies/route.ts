import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

/** GET /api/maladies — 27 maladies du cœur */
export async function GET(_req: NextRequest) {
  try {
    const maladies = await db.maladie.findMany({ orderBy: { num: "asc" } });
    return NextResponse.json(maladies);
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
