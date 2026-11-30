import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { getStaticHindiTranslation } from "@/lib/translation/hindi-dictionary";

const SARVAM_TRANSLATE_URL = "https://api.sarvam.ai/translate";
const MAX_MAYURA_INPUT_LENGTH = 950;

// Serialize cache misses so concurrent page requests do not burst the Sarvam API.
let sarvamRequestQueue: Promise<void> = Promise.resolve();
let sarvamCooldownUntil = 0;
async function runInSarvamQueue<T>(task: () => Promise<T>): Promise<T> {
  const run = async () => {
    // Keep a small gap between uncached requests to avoid burst rate limits.
    await wait(250);
    return task();
  };
  const current = sarvamRequestQueue.then(run, run);
  sarvamRequestQueue = current.then(() => undefined, () => undefined);
  return current;
}
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

type SarvamTranslateResponse = {
  translated_text?: string;
  request_id?: string | null;
  source_language_code?: string;
};

type TranslateOptions = {
  sourceLanguage?: "en-IN";
  targetLanguage?: "hi-IN";
};

function splitText(text: string, maxLength = MAX_MAYURA_INPUT_LENGTH): string[] {
  const normalized = text.trim();
  if (!normalized) return [];
  if (normalized.length <= maxLength) return [normalized];

  const chunks: string[] = [];
  let remaining = normalized;

  while (remaining.length > maxLength) {
    let splitAt = remaining.lastIndexOf(" ", maxLength);

    // Prefer a sentence boundary when one is reasonably close to the limit.
    const sentenceBoundary = Math.max(
      remaining.lastIndexOf(". ", maxLength),
      remaining.lastIndexOf("! ", maxLength),
      remaining.lastIndexOf("? ", maxLength),
      remaining.lastIndexOf("\n", maxLength)
    );

    if (sentenceBoundary > Math.floor(maxLength * 0.55)) {
      splitAt = sentenceBoundary + 1;
    }

    if (splitAt <= 0) splitAt = maxLength;

    chunks.push(remaining.slice(0, splitAt).trim());
    remaining = remaining.slice(splitAt).trim();
  }

  if (remaining) chunks.push(remaining);
  return chunks;
}

async function translateChunk(
  input: string,
  sourceLanguage: "en-IN",
  targetLanguage: "hi-IN"
): Promise<string> {
  "use cache";

  cacheLife("hours");
  cacheTag("sarvam-translations");

  const apiKey = process.env.SARVAM_API_KEY;
  if (!apiKey) {
    throw new Error(
      "SARVAM_API_KEY is missing. Add it to .env.local and restart the Next.js server."
    );
  }

  const data = await runInSarvamQueue(async () => {
    if (Date.now() < sarvamCooldownUntil) {
      throw new Error("Sarvam is temporarily rate-limited; skipping translation during cooldown.");
    }

    const response = await fetch(SARVAM_TRANSLATE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "api-subscription-key": apiKey,
      },
      body: JSON.stringify({
        input,
        source_language_code: sourceLanguage,
        target_language_code: targetLanguage,
        model: "mayura:v1",
        mode: "formal",
        numerals_format: "international",
      }),
    });

    if (!response.ok) {
      const errorBody = await response.text().catch(() => "");
      console.error("[sarvam] Translation request failed", {
        status: response.status,
        body: errorBody.slice(0, 500),
      });

      if (response.status === 429) {
        const retryAfter = Number(response.headers.get("retry-after"));
        // If Sarvam does not specify a reset time, pause calls for one minute
        // rather than making every queued text wait through repeated retries.
        const cooldownMs = Number.isFinite(retryAfter) && retryAfter > 0
          ? Math.min(retryAfter * 1000, 15 * 60 * 1000)
          : 60 * 1000;
        sarvamCooldownUntil = Date.now() + cooldownMs;
      }

      throw new Error(
        response.status === 403
          ? "Sarvam rejected the API key. Verify SARVAM_API_KEY."
          : response.status === 429
            ? "Sarvam rate limit reached. Translation paused temporarily."
            : `Sarvam translation failed with status ${response.status}.`
      );
    }

    return (await response.json()) as SarvamTranslateResponse;
  });

  if (!data.translated_text?.trim()) {
    throw new Error("Sarvam returned an empty translation.");
  }

  return data.translated_text.trim();
}

/**
 * Translate English website copy into Hindi on the server.
 * The original English value should always be retained as the fallback.
 */
export async function translateToHindi(
  text: string,
  options: TranslateOptions = {}
): Promise<string> {
  if (!text?.trim() || /[\u0900-\u097F]/.test(text)) return text;

  const staticTranslation = getStaticHindiTranslation(text);
  if (staticTranslation) return staticTranslation;

  // Never call the external translation API while Next.js is prerendering.
  // Static generation must be deterministic and must not exhaust API quotas.
  // The HindiPageTranslator handles uncached page copy after the page loads.
  if (process.env.NEXT_PHASE === "phase-production-build") return text;

  const sourceLanguage = options.sourceLanguage ?? "en-IN";
  const targetLanguage = options.targetLanguage ?? "hi-IN";
  const chunks = splitText(text);

  try {
    const translated = await Promise.all(
      chunks.map((chunk) =>
        translateChunk(chunk, sourceLanguage, targetLanguage)
      )
    );
    return translated.join(" ");
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    // A single 429 puts queued requests into cooldown. Avoid logging the same
    // expected cooldown failure for every string in the page.
    if (!/rate.?limit|cooldown/i.test(message)) {
      console.error("[sarvam] Translation failed; using English fallback.", error);
    }
    return text;
  }
}
