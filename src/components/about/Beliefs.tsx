"use client";

import { useId, useState } from "react";
import styles from "./About.module.css";
import { useSiteLocale } from "@/lib/i18n/use-site-locale";

/**
 * "What we believe" accordion (Figma 124:2015): one item open at a time, aria-expanded on each
 * header. An item becomes expandable once its longer text ("more") is supplied; until then it is
 * shown as a static row (no control that does nothing).
 */
export function Beliefs({ items }: { items: Array<{ title: string; text: string; more?: string }> }) {
  const { isHindi } = useSiteLocale();
  const first = items.findIndex((i) => i.more);
  const [open, setOpen] = useState<number | null>(first >= 0 ? first : null);
  const base = useId();
  return (
    <ol className={styles.beliefs}>
      {items.map((it, i) => {
        const isOpen = open === i && Boolean(it.more);
        const num = String(i + 1).padStart(2, "0");
        const head = (
          <>
            <span className={styles.beliefNum}>{num}</span>
            <span className={styles.beliefCopy}>
              <span className={styles.beliefTitle}>{it.title}</span>
              <span className={styles.beliefText}>{it.text}</span>
            </span>
          </>
        );
        return (
          <li key={it.title} className={`${styles.belief} ${isOpen ? styles.beliefOpen : ""}`}>
            {it.more ? (
              <>
                <h3 className={styles.beliefH}>
                  <button
                    type="button"
                    className={styles.beliefRow}
                    aria-label={isHindi ? `${it.title} ${isOpen ? "कम दिखाएँ" : "और पढ़ें"}` : `${it.title} ${isOpen ? "Show less" : "Read more"}`}
                    aria-expanded={isOpen}
                    aria-controls={`${base}-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    {head}
                    <span className={`${styles.beliefSign} ${isOpen ? styles.beliefSignOn : ""}`} aria-hidden="true">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                </h3>
                <div id={`${base}-${i}`} hidden={!isOpen} className={styles.beliefMore}>
                  {it.more}
                </div>
              </>
            ) : (
              <h3 className={styles.beliefH}>
                <span className={styles.beliefRow}>{head}</span>
              </h3>
            )}
          </li>
        );
      })}
    </ol>
  );
}
