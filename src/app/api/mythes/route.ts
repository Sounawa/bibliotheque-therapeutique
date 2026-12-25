import { NextResponse } from "next/server";
import { readFile } from "fs/promises";
import path from "path";

/* Section « Casser les mythes » — source de vérité : data-source/casser-mythes/casser-mythes.json
 * (le miroir statique GitHub Pages lit public/data/casser-mythes.json ; cette route sert le mode serveur). */
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const p = path.join(process.cwd(), "data-source", "casser-mythes", "casser-mythes.json");
    const raw = await readFile(p, "utf-8");
    return NextResponse.json(JSON.parse(raw));
  } catch {
    return NextResponse.json({ section: null, items: [] });
  }
}
