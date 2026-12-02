import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

/** Ordre canonique d'affichage : musulman clinique → spirituel → universel clinique → pratiques → ados → enfants */
const ORDER: string[] = [
  "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K",
  "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U",
  "V", "W", "X", "Y", "Z", "AA", "AB", "AC", "AE", "AF", "AG",
  "AH", "AI", "AJ", "AK",
  "AD1", "AD2", "AD3", "AD4", "AD5", "AD6",
  "EN1", "EN2", "EN3", "EN4", "EN5", "EN6",
];

function parseDeroule(raw: string): { nom: string; duree: string; corps: string }[] {
  try {
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

/** GET /api/protocoles — 48 protocoles, tous avec déroulé complet */
export async function GET(_req: NextRequest) {
  try {
    const rows = await db.protocole.findMany();
    const protocoles = rows
      .map((r) => ({ ...r, deroule: parseDeroule(r.deroule) }))
      .sort((a, b) => {
        const ka = ORDER.indexOf(a.id);
        const kb = ORDER.indexOf(b.id);
        if (ka !== kb) return (ka === -1 ? 999 : ka) - (kb === -1 ? 999 : kb);
        return a.id.localeCompare(b.id, "fr", { numeric: true });
      });
    return NextResponse.json(protocoles);
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
