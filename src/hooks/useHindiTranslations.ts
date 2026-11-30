"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * Fetches cached server-side Sarvam translations only on /hi routes.
 * If translation is unavailable, callers continue to display source English.
 */
export function useHindiTranslations<T extends readonly string[]>(source: T): string[] {
  const pathname = usePathname() ?? "/";
  const isHindi = pathname === "/hi" || pathname.startsWith("/hi/");
  const [translated, setTranslated] = useState<string[]>([]);

  useEffect(() => {
    let active = true;

    if (!isHindi) {
      setTranslated([]);
      return;
    }

    const controller = new AbortController();

    fetch("/api/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ texts: source }),
      signal: controller.signal,
    })
      .then(async (response) => {
        if (!response.ok) throw new Error("Translation request failed");
        return response.json() as Promise<{ translations?: unknown }>;
      })
      .then((data) => {
        if (
          active &&
          Array.isArray(data.translations) &&
          data.translations.length === source.length &&
          data.translations.every((item) => typeof item === "string")
        ) {
          setTranslated(data.translations as string[]);
        }
      })
      .catch((error: unknown) => {
        if (!(error instanceof Error && error.name === "AbortError")) {
          console.error("[i18n] Using English fallback", error);
        }
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [isHindi, source]);

  return isHindi && translated.length === source.length ? translated : [...source];
}
