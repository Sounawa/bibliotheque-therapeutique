import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

/** GET /api/cartes — 92 cartes d'états intérieurs (46 musulmanes + 46 universelles) */
export async function GET(_req: NextRequest) {
  try {
    const cartes = await db.carte.findMany({
      orderBy: { id: "asc" },
      select: {
        id: true,
        cat: true,
        arabe: true,
        nom: true,
        desc: true,
        combo: true,
        garde: true,
        versets: true,
        voie: true,
        paire: true,
        search: true,
      },
    });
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
