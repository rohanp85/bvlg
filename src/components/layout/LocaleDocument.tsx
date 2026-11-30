"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function LocaleDocument() {
  const pathname = usePathname() ?? "/";

  useEffect(() => {
    const isHindi = pathname === "/hi" || pathname.startsWith("/hi/");
    document.documentElement.lang = isHindi ? "hi" : "en";
  }, [pathname]);

  return null;
}
