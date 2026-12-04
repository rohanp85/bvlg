"use client";

import { useMemo, useState } from "react";
import { CourseCard } from "@/components/course/CourseCard";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { CourseSummary } from "@/lib/lms/types";
import styles from "./StartLearning.module.css";
import { useSiteLocale } from "@/lib/i18n/use-site-locale";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "popular", label: "Popular" },
  { key: "new", label: "New" },
  { key: "beginner", label: "For Beginners" },
] as const;

type FilterKey = (typeof FILTERS)[number]["key"];

/**
 * Figma 124:627 — "{isHindi ? "सीखना शुरू करें" : "Start Learning"}". Chips filter client-side (dev notes §3).
 * If the LMS cannot supply popularity/new/beginner data the chips are hidden.
 */
export function StartLearning({ courses, showFilters }: { courses: CourseSummary[]; showFilters: boolean }) {
  const { isHindi, href } = useSiteLocale();
  const [filter, setFilter] = useState<FilterKey>("all");
  const visible = useMemo(
    () => (filter === "all" ? courses : courses.filter((c) => c.tags.includes(filter))).slice(0, 4),
    [courses, filter],
  );

  return (
    <section className={styles.section} aria-labelledby="start-learning-title">
      <div className={`wrap-narrow ${styles.inner}`}>
        <div className={styles.head}>
          <Eyebrow>{isHindi ? "चुनिंदा पाठ्यक्रम" : "FEATURED COURSES"}</Eyebrow>
          <div className={styles.headRow}>
            <h2 id="start-learning-title" className={styles.title}>
              {isHindi ? "सीखना शुरू करें" : "Start Learning"}
            </h2>
            <p className={styles.lead}>
              {isHindi ? "भारतीय ज्ञान परंपराओं के ज्ञान को जानने, समझने और जीवन में अपनाने के लिए बनाए गए पाठ्यक्रम देखें।" : <>Explore courses designed to help you discover, <br className={styles.br} /> understand and apply knowledge from Indian <br className={styles.br} /> Knowledge Systems.</>}
            </p>
          </div>
        </div>

        {showFilters && courses.length > 0 && (
          <div className={styles.chips} role="group" aria-label={isHindi ? "पाठ्यक्रम फ़िल्टर करें" : "Filter courses"}>
            {FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                className={`${styles.chip} ${filter === f.key ? styles.chipActive : ""}`}
                aria-pressed={filter === f.key}
                onClick={() => setFilter(f.key)}
              >
                {isHindi ? ({ all: "सभी", popular: "लोकप्रिय", new: "नए", beginner: "शुरुआती" } as const)[f.key] : f.label}
              </button>
            ))}
          </div>
        )}

        {visible.length > 0 ? (
          <ul className={styles.grid}>
            {visible.map((c) => (
              <li key={c.slug}>
                <CourseCard course={c} />
              </li>
            ))}
          </ul>
        ) : (
          <p className={styles.empty} role="status">
            {courses.length === 0
              ? isHindi ? "पाठ्यक्रम जल्द ही यहाँ दिखाई देंगे।" : "Courses will appear here shortly."
              : isHindi ? "इस फ़िल्टर से मेल खाते पाठ्यक्रम अभी उपलब्ध नहीं हैं।" : "No courses match this filter yet."}
          </p>
        )}

        <div className={styles.more}>
          <ButtonLink href={href("/courses")} variant="secondary">
            {isHindi ? "सभी पाठ्यक्रम देखें" : "View All Courses"}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
