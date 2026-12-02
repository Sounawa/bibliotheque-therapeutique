import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

/**
 * POST /api/masterclasses/[slug]/lead — demande de réservation
 * body: { name, email, format: "individuel" | "groupe", preferredDate?, message? }
 */
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const body = (await req.json()) as {
      name?: string;
      email?: string;
      format?: string;
      preferredDate?: string;
      message?: string;
    };

    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();
    const format = body.format === "groupe" ? "groupe" : "individuel";

    if (name.length < 2) {
      return NextResponse.json({ error: "name" }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "email" }, { status: 400 });
    }

    const mc = await db.masterclass.findUnique({
      where: { slug },
      select: { slug: true },
    });
    if (!mc) return NextResponse.json({ error: "not found" }, { status: 404 });

    const lead = await db.mcLead.create({
      data: {
        masterclassSlug: slug,
        name: name.slice(0, 120),
        email: email.slice(0, 160),
        format,
        preferredDate: (body.preferredDate ?? "").trim().slice(0, 40) || null,
        message: (body.message ?? "").trim().slice(0, 2000) || null,
      },
    });

    return NextResponse.json({ ok: true, id: lead.id });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
