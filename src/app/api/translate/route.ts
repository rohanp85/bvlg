import { NextRequest, NextResponse } from "next/server";
import { translateToHindi } from "@/lib/translation/sarvam";

export const runtime = "nodejs";

const MAX_ITEMS = 40;
const MAX_LENGTH = 950;

export async function POST(request: NextRequest) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const texts = (body as { texts?: unknown })?.texts;

  if (
    !Array.isArray(texts) ||
    texts.length > MAX_ITEMS ||
    !texts.every((value) => typeof value === "string" && value.length <= MAX_LENGTH)
  ) {
    return NextResponse.json(
      { error: `Send an array of up to ${MAX_ITEMS} strings, each no longer than ${MAX_LENGTH} characters.` },
      { status: 400 }
    );
  }

  try {
    const translations = await Promise.all(texts.map((text) => translateToHindi(text)));
    return NextResponse.json({ translations }, {
      headers: { "Cache-Control": "private, max-age=3600" },
    });
  } catch (error) {
    console.error("[api/translate] Translation failed", error);
    return NextResponse.json({ error: "Translation service unavailable." }, { status: 502 });
  }
}
