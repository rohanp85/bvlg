"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Keep document language in sync with the visible /hi route.
 * This runs inside Suspense so the root layout stays compatible with
 * Next.js Cache Components and can keep its static shell.
 */
export function LocaleDocument() {
  const pathname = usePathname() ?? "/";
  const isHindi = pathname === "/hi" || pathname.startsWith("/hi/");

  useEffect(() => {
    document.documentElement.lang = isHindi ? "hi" : "en";
  }, [isHindi]);

  return null;
}
