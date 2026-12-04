import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

/** GET /api/versets?theme= — 111 versets, optionally filtered by theme */
export async function GET(req: NextRequest) {
  try {
    const theme = req.nextUrl.searchParams.get("theme");
    const versets = await db.verset.findMany({
      where: theme ? { theme } : undefined,
      orderBy: { id: "asc" },
    });
    const themes = await db.verset.findMany({
      select: { theme: true },
      distinct: ["theme"],
      orderBy: { theme: "asc" },
    });
    return NextResponse.json({ versets, themes: themes.map((t) => t.theme) });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
