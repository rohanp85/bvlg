"use client";

import Link from "next/link";
import type { PathPageContent } from "@/content/path-pages";
import { useAge } from "./AgeContext";
import styles from "./PathPage.module.css";

type Ages = NonNullable<PathPageContent["ages"]>;

/** Age selector (Figma 124:3024). Choosing an age highlights the matching journey step and scrolls to it. */
export function AgeSelector({ ages }: { ages: Ages }) {
  const { age, setAge } = useAge();
  const current = ages.options.find((o) => o.id === age);

  const choose = (id: string, step: number) => {
    setAge(id);
    const el = document.getElementById(`step-${step + 1}`);
    if (el) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    }
  };

  return (
    <section id="child-stage" className={styles.ages} aria-labelledby="ages-title">
      <div className={`wrap ${styles.agesInner}`}>
        <div className={styles.agesRow}>
          <h2 id="ages-title" className={styles.agesTitle}>
            {ages.question}
          </h2>
          <div className={styles.ageChips} role="group" aria-labelledby="ages-title">
            {ages.options.map((o) => (
              <button
                key={o.id}
                type="button"
                className={`${styles.ageChip} ${o.id === age ? styles.ageChipOn : ""}`}
                aria-pressed={o.id === age}
                onClick={() => choose(o.id, o.step)}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>
        {current && (
          <p className={styles.ageResult} role="status">
            <span aria-hidden="true" className={styles.ageTick}>
              ✓
            </span>
            <span>{current.result}</span>
          </p>
        )}
        {ages.footnote && (
          <p className={styles.ageNote}>
            {ages.footnote.before}
            <Link href={`/courses/${ages.footnote.link.slug}`} className={styles.ageNoteLink}>
              {ages.footnote.link.text}
            </Link>
            {ages.footnote.after}
          </p>
        )}
      </div>
    </section>
  );
}
