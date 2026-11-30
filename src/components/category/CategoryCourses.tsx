"use client";

import { useState } from "react";
import { CatalogCard } from "@/components/course/CatalogCard";
import type { CatalogCourse } from "@/lib/lms/types";
import styles from "./CategoryPage.module.css";

type Lang = "all" | "hi" | "en";

/** "Courses and Knowledge Capsules" (Figma 124:4719): language chips filter All / Hindi / English. */
export function CategoryCourses({ courses }: { courses: CatalogCourse[] }) {
  const [lang, setLang] = useState<Lang>("all");
  const shown = lang === "all" ? courses : courses.filter((c) => c.languages.includes(lang));
  const chips: Array<{ id: Lang; label: string }> = [
    { id: "all", label: "All" },
    { id: "hi", label: "Hindi" },
    { id: "en", label: "English" },
  ];
  return (
    <section id="courses" className={styles.courses} aria-labelledby="courses-title">
      <div className={`wrap ${styles.coursesInner}`}>
        <div className={styles.coursesHead}>
          <h2 id="courses-title" className={styles.coursesTitle}>
            <span lang="hi" className={styles.coursesHi}>
              पाठ्यक्रम और ज्ञान पोटली
            </span>
            <span className={styles.coursesEn}>Courses and Knowledge Capsules</span>
          </h2>
          <div className={styles.langChips} role="group" aria-label="Filter by language">
            {chips.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`${styles.langChip} ${lang === c.id ? styles.langChipOn : ""}`}
                aria-pressed={lang === c.id}
                onClick={() => setLang(c.id)}
              >
                {c.label}
                {lang === c.id && ` · ${shown.length}`}
              </button>
            ))}
          </div>
        </div>
        {shown.length > 0 ? (
          <ul className={styles.grid}>
            {shown.map((c) => (
              <li key={c.slug}>
                <CatalogCard course={c} cta="buy" />
              </li>
            ))}
          </ul>
        ) : (
          <p className={styles.empty} role="status">
            No courses in this language yet.
          </p>
        )}
      </div>
    </section>
  );
}
