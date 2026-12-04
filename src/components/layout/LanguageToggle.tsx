
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./LanguageToggle.module.css";

/**
 * हिन्दी | EN toggle.
 * Each page maps to its counterpart under /hi/.
 */
export function LanguageToggle({
  tone = "header",
}: {
  tone?: "header" | "footer";
}) {
  const pathname = usePathname() ?? "/";

  const isHindi =
    pathname === "/hi" || pathname.startsWith("/hi/");

  const enPath = isHindi
    ? pathname.replace(/^\/hi/, "") || "/"
    : pathname;

  const hiPath = isHindi
    ? pathname
    : `/hi${pathname === "/" ? "" : pathname}`;

  return (
    <div
      className={`${styles.toggle} ${
        tone === "footer" ? styles.footer : ""
      }`}
      role="group"
      aria-label={isHindi ? "भाषा चुनें" : "Language"}
    >
      <Link
        href={hiPath}
        hrefLang="hi"
        lang="hi"
        className={`${styles.seg} ${styles.hi} ${
          !isHindi ? styles.highlight : ""
        }`}
        aria-current={isHindi ? "true" : undefined}
      >
        हिन्दी
      </Link>

      <Link
        href={enPath}
        hrefLang="en"
        className={`${styles.seg} ${
          isHindi ? styles.highlight : ""
        }`}
        aria-current={!isHindi ? "true" : undefined}
      >
        EN
      </Link>
    </div>
  );
}
