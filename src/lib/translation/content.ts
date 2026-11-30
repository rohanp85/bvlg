import "server-only";

import { translateToHindi } from "@/lib/translation/sarvam";

const NEVER_TRANSLATE_KEYS = new Set([
  "href", "url", "src", "slug", "id", "key", "sku", "email", "phone",
  "currency", "price", "amount", "date", "publishedAt", "videoId",
  "format", "language", "languages", "availability", "type", "status", "stream", "slug", "tags", "titleHi", "nameHi",
  "image", "artwork", "poster", "icon", "className", "target",
]);

/**
 * Recursively translate CMS/API/static content while preserving identifiers,
 * URLs, asset paths and commerce values. Use only with plain serializable data.
 * English remains the fallback when Sarvam is unavailable.
 */
export async function translateContentToHindi<T>(value: T): Promise<T> {
  async function visit(input: unknown, parentKey = ""): Promise<unknown> {
    if (typeof input === "string") {
      if (
        /[\\u0900-\\u097F]/.test(input) ||
        NEVER_TRANSLATE_KEYS.has(parentKey) ||
        /^(https?:\/\/|mailto:|tel:|\/)/i.test(input) ||
        /^[\w.+-]+@[\w.-]+\.[a-z]{2,}$/i.test(input)
      ) return input;

      return translateToHindi(input);
    }

    if (Array.isArray(input)) {
      return Promise.all(input.map((item) => visit(item)));
    }

    if (input && typeof input === "object") {
      const entries = await Promise.all(
        Object.entries(input as Record<string, unknown>).map(async ([key, child]) => [
          key,
          await visit(child, key),
        ] as const)
      );
      return Object.fromEntries(entries);
    }

    return input;
  }

  return (await visit(value)) as T;
}
