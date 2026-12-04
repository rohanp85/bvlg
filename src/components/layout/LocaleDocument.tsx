"use client";

/**
 * Kept as a compatibility shim for existing imports.
 * The root layout now emits the locale on the server so crawlers and the
 * initial HTML receive the correct lang attribute without waiting for JS.
 */
export function LocaleDocument() {
  return null;
}
