import Link from "next/link";
import { Fragment } from "react";
import styles from "./Breadcrumb.module.css";

export interface Crumb {
  label: string;
  /** Devanagari prefix shown before the label (e.g. "शिक्षा" Education) */
  labelHi?: string;
  href?: string;
}

/**
 * Breadcrumb ("Home  /  Courses"), 13/20 olive text. The last crumb is the current page.
 * Also emits BreadcrumbList structured data.
 */
export function Breadcrumb({ items, className }: { items: Crumb[]; className?: string }) {
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? "";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.labelHi ? `${c.labelHi} ${c.label}` : c.label,
      ...(c.href ? { item: `${site}${c.href}` } : {}),
    })),
  };
  return (
    <nav aria-label="Breadcrumb" className={[styles.crumbs, className].filter(Boolean).join(" ")}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ol>
        {items.map((c, i) => {
          const lastItem = i === items.length - 1;
          const text = c.labelHi ? (
            <>
              <span lang="hi">{c.labelHi}</span> {c.label}
            </>
          ) : (
            c.label
          );
          return (
            <Fragment key={`${c.label}-${i}`}>
              <li>
                {c.href && !lastItem ? (
                  <Link href={c.href} className={styles.link}>
                    {text}
                  </Link>
                ) : (
                  <span aria-current={lastItem ? "page" : undefined}>{text}</span>
                )}
              </li>
              {!lastItem && (
                <li aria-hidden="true" className={styles.sep}>
                  /
                </li>
              )}
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
