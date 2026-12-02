import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import crypto from "crypto";

export const dynamic = "force-dynamic";

const CACHE_DIR = path.join(process.cwd(), "public", "tts-cache");

/** Ensure cache dir exists. */
function ensureCache() {
  if (!fs.existsSync(CACHE_DIR)) fs.mkdirSync(CACHE_DIR, { recursive: true });
}

/**
 * POST /api/tts — { text, voice?, speed? } → audio/wav
 * Text is limited to 1000 chars (client chunks longer scripts).
 * Files are cached by content hash for instant replay.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const text: string = (body.text ?? "").trim().slice(0, 1000);
    const voice: string = body.voice ?? "xiaochen";
    const speed: number = Math.min(2, Math.max(0.5, Number(body.speed) || 1));

    if (!text) {
      return NextResponse.json({ error: "text required" }, { status: 400 });
    }

    ensureCache();
    const hash = crypto.createHash("sha1").update(`${voice}|${speed}|${text}`).digest("hex");
    const cached = path.join(CACHE_DIR, `${hash}.wav`);
    if (fs.existsSync(cached) && fs.statSync(cached).size > 44) {
      const buf = fs.readFileSync(cached);
      return new NextResponse(new Uint8Array(buf), {
        status: 200,
        headers: { "Content-Type": "audio/wav", "Cache-Control": "public, max-age=31536000, immutable" },
      });
    }

    const ZAI = (await import("z-ai-web-dev-sdk")).default;
    const zai = await ZAI.create();
    const response = await zai.audio.tts.create({
      input: text,
      voice,
      speed,
      response_format: "wav",
      stream: false,
    });
    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(new Uint8Array(arrayBuffer));

    if (buffer.length < 100) {
      return NextResponse.json({ error: "tts produced empty audio" }, { status: 502 });
    }

    try {
      fs.writeFileSync(cached, buffer);
    } catch (writeErr) {
      console.error("cache write failed", writeErr);
    }

    return new NextResponse(new Uint8Array(buffer), {
      status: 200,
      headers: { "Content-Type": "audio/wav", "Cache-Control": "public, max-age=31536000, immutable" },
    });
  } catch (e) {
    console.error("TTS error:", e);
    return NextResponse.json({ error: "tts failed" }, { status: 500 });
  }
}
