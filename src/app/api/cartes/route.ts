import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

/** GET /api/cartes — 46 cartes d'états intérieurs */
export async function GET(_req: NextRequest) {
  try {
    const cartes = await db.carte.findMany({ orderBy: { id: "asc" } });
    return NextResponse.json(
      cartes.map((c) => ({
        ...c,
        versets: JSON.parse(c.versets || "[]"),
      }))
    );
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
