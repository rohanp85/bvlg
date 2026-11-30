"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FOOTER_GROUPS } from "@/content/site";
import { useHindiTranslations } from "@/hooks/useHindiTranslations";
import styles from "./Footer.module.css";

const SOURCE_COPY = FOOTER_GROUPS.flatMap((group) => [
  group.title,
  ...group.links.map((link) => link.label),
]);

export function FooterNavigation() {
  const pathname = usePathname() ?? "/";
  const isHindi = pathname === "/hi" || pathname.startsWith("/hi/");
  const localizeHref = (href: string) =>
    isHindi ? `/hi${href === "/" ? "" : href}` : href;
  const copy = useHindiTranslations(SOURCE_COPY);

  let index = 0;

  return (
    <nav className={styles.groups} aria-label={isHindi ? "पादलेख" : "Footer"}>
      {FOOTER_GROUPS.map((group) => {
        const title = copy[index++] ?? group.title;
        return (
          <div key={group.title} className={styles.group}>
            <h2 className={styles.groupTitle}>{title}</h2>
            <ul>
              {group.links.map((link) => {
                const label = copy[index++] ?? link.label;
                return (
                  <li key={link.href}>
                    <Link href={localizeHref(link.href)} className={styles.link}>
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </nav>
  );
}
