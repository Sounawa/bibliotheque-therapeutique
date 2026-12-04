import { NextRequest, NextResponse } from "next/server";
import { buildMasterclassPdf, MC_PDF_DOCS, type McPdfDoc } from "@/lib/mc-pdf";

/**
 * GET /api/masterclasses/[slug]/pdf?doc=livret|guide|logistique|vente
 * Génère à la volée le PDF demandé du kit animateur (pdf-lib, runtime nodejs).
 * Réponse : bytes PDF, Content-Type application/pdf, téléchargement forcé
 * via Content-Disposition (slug + doc, ex. mc-anxiete-presence-apaisante-livret.pdf).
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const doc = req.nextUrl.searchParams.get("doc") ?? "";

    if (!MC_PDF_DOCS.includes(doc as McPdfDoc)) {
      return NextResponse.json(
        { error: "unknown doc", docs: MC_PDF_DOCS },
        { status: 400 }
      );
    }

    const bytes = await buildMasterclassPdf(slug, doc as McPdfDoc);
    if (!bytes) {
      return NextResponse.json({ error: "not found" }, { status: 404 });
    }

    // slug déjà en ascii (généré par seed) — fallback de sécurité pour
    // Content-Disposition (RFC 5987) si un caractère hors ascii apparaissait.
    const filename = `${slug}-${doc}.pdf`;
    const asciiName = filename.replace(/[^\x20-\x7e]/g, "_").replace(/"/g, "");

    return new NextResponse(Buffer.from(bytes), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${asciiName}"; filename*=UTF-8''${encodeURIComponent(filename)}`,
        "Cache-Control": "no-store",
      },
    });
  } catch (e) {
    console.error("[mc-pdf] generation failed:", e);
    return NextResponse.json({ error: "pdf generation failed" }, { status: 500 });
  }
}
