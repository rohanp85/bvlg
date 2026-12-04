import "server-only";

import {
  translateText as googleTranslateText,
  translateTexts as googleTranslateTexts,
  type GoogleTranslationOptions,
} from "./client";
import {
  getCachedTranslation,
  setCachedTranslation,
} from "./cache";

export type { GoogleTranslationOptions };

export async function translateText(
  text: string,
  options: GoogleTranslationOptions
): Promise<string> {
  if (!text.trim()) return text;

  const mimeType = options.mimeType || "text/plain";
  const cached = getCachedTranslation(text, options.targetLanguage, mimeType);
  if (cached !== null) return cached;

  const translated = await googleTranslateText(text, options);
  setCachedTranslation(text, translated, options.targetLanguage, mimeType);
  return translated;
}

export async function translateTexts(
  texts: string[],
  options: GoogleTranslationOptions
): Promise<string[]> {
  const results = new Array<string>(texts.length);
  const missingTexts: string[] = [];
  const missingIndexes: number[] = [];
  const mimeType = options.mimeType || "text/plain";

  texts.forEach((text, index) => {
    if (!text.trim()) {
      results[index] = text;
      return;
    }

    const cached = getCachedTranslation(text, options.targetLanguage, mimeType);
    if (cached !== null) {
      results[index] = cached;
    } else {
      missingTexts.push(text);
      missingIndexes.push(index);
    }
  });

  if (missingTexts.length) {
    const translated = await googleTranslateTexts(missingTexts, options);
    translated.forEach((value, index) => {
      const original = missingTexts[index];
      const resultIndex = missingIndexes[index];
      results[resultIndex] = value;
      setCachedTranslation(original, value, options.targetLanguage, mimeType);
    });
  }

  return results;
}
