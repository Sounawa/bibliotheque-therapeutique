import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

/** GET /api/ancrages?theme= — corpus d'ancrages universels (60 citations réelles), optionally filtered by theme */
export async function GET(req: NextRequest) {
  try {
    const theme = req.nextUrl.searchParams.get("theme");
    const ancrages = await db.ancrage.findMany({
      where: theme ? { theme } : undefined,
      orderBy: { id: "asc" },
    });
    const themes = await db.ancrage.findMany({
      select: { theme: true },
      distinct: ["theme"],
      orderBy: { theme: "asc" },
    });
    return NextResponse.json({ ancrages, themes: themes.map((t) => t.theme) });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
