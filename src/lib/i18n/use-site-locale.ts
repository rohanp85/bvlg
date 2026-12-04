"use client";

import { usePathname } from "next/navigation";
import { useMemo } from "react";
import { localizeHref, stripLocalePrefix, translateLabel, type SiteLocale } from "./dictionary";

export function useSiteLocale() {
  const pathname = usePathname() ?? "/";
  const locale: SiteLocale = pathname === "/hi" || pathname.startsWith("/hi/") ? "hi" : "en";

  return useMemo(() => ({
    locale,
    isHindi: locale === "hi",
    t: (label: string) => translateLabel(label, locale),
    href: (href: string) => localizeHref(href, locale),
    basePath: stripLocalePrefix(pathname),
  }), [locale, pathname]);
}
