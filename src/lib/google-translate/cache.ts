import "server-only";

type CacheEntry = {
  value: string;
  expiresAt: number;
};

const MAX_ENTRIES = 3000;
const DEFAULT_TTL_MS = 1000 * 60 * 60 * 24 * 7;
const cache = new Map<string, CacheEntry>();

function makeKey(language: string, mimeType: string, text: string): string {
  return language + "::" + mimeType + "::" + text;
}

export function getCachedTranslation(
  text: string,
  language = "hi",
  mimeType = "text/plain"
): string | null {
  const key = makeKey(language, mimeType, text);
  const entry = cache.get(key);

  if (!entry) return null;
  if (entry.expiresAt <= Date.now()) {
    cache.delete(key);
    return null;
  }

  // Refresh insertion order so frequently used entries remain in the map.
  cache.delete(key);
  cache.set(key, entry);
  return entry.value;
}

export function setCachedTranslation(
  text: string,
  translatedText: string,
  language = "hi",
  mimeType = "text/plain",
  ttlMs = DEFAULT_TTL_MS
): void {
  const key = makeKey(language, mimeType, text);

  if (cache.has(key)) cache.delete(key);
  cache.set(key, {
    value: translatedText,
    expiresAt: Date.now() + ttlMs,
  });

  while (cache.size > MAX_ENTRIES) {
    const oldestKey = cache.keys().next().value;
    if (!oldestKey) break;
    cache.delete(oldestKey);
  }
}

export function clearTranslationCache(): void {
  cache.clear();
}
