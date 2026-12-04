import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

/** Ordre canonique d'affichage : musulman clinique → spirituel → universel clinique → pratiques → ados → enfants */
const ORDER: string[] = [
  "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K",
  "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U",
  "V", "W", "X", "Y", "Z", "AA", "AB", "AC", "AE", "AF", "AG",
  "AH", "AI", "AJ", "AK", "AL", "AM", "AN", "AO", "AP", "AQ",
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

/** Refs parsées d'un champ verset composite — ex : "13:28, 9:40" → ["13:28", "9:40"] */
function parseVersetRefs(raw: string): string[] {
  return (raw ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter((s) => /^\d{1,3}:\d{1,3}(-\d{1,3})?$/.test(s));
}

/** GET /api/protocoles — 54 protocoles, tous avec déroulé complet + versets résolus */
export async function GET(_req: NextRequest) {
  try {
    const rows = await db.protocole.findMany();
    const versetTable = await db.verset.findMany();
    const byRef = new Map(versetTable.map((v) => [v.ref, v]));
    const protocoles = rows
      .map((r) => {
        const versetRefs = parseVersetRefs(r.verset);
        const versetItems = versetRefs
          .map((ref) => byRef.get(ref))
          .filter(Boolean)
          .map((v) => ({ ref: v!.ref, theme: v!.theme, arabic: v!.arabic, french: v!.french }));
        return { ...r, versetRefs, versetItems, deroule: parseDeroule(r.deroule) };
      })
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
