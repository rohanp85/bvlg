"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function LocaleDocument() {
  const pathname = usePathname() ?? "/";
  const isHindi = pathname === "/hi" || pathname.startsWith("/hi/");

  useEffect(() => {
    document.documentElement.lang = isHindi ? "hi" : "en";
  }, [isHindi]);

  return null;
}
