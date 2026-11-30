"use client";

import { useMemo, useState } from "react";
import { CourseCard } from "@/components/course/CourseCard";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { CourseSummary } from "@/lib/lms/types";
import styles from "./StartLearning.module.css";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "popular", label: "Popular" },
  { key: "new", label: "New" },
  { key: "beginner", label: "For Beginners" },
] as const;

type FilterKey = (typeof FILTERS)[number]["key"];

/**
 * Figma 124:627 — "Start Learning". Chips filter client-side (dev notes §3).
 * If the LMS cannot supply popularity/new/beginner data the chips are hidden.
 */
export function StartLearning({ courses, showFilters }: { courses: CourseSummary[]; showFilters: boolean }) {
  const [filter, setFilter] = useState<FilterKey>("all");
  const visible = useMemo(
    () => (filter === "all" ? courses : courses.filter((c) => c.tags.includes(filter))).slice(0, 4),
    [courses, filter],
  );

  return (
    <section className={styles.section} aria-labelledby="start-learning-title">
      <div className={`wrap-narrow ${styles.inner}`}>
        <div className={styles.head}>
          <Eyebrow>FEATURED COURSES</Eyebrow>
          <div className={styles.headRow}>
            <h2 id="start-learning-title" className={styles.title}>
              Start Learning
            </h2>
            <p className={styles.lead}>
              Explore courses designed to help you discover, <br className={styles.br} />
              understand and apply knowledge from Indian <br className={styles.br} />
              Knowledge Systems.
            </p>
          </div>
        </div>

        {showFilters && courses.length > 0 && (
          <div className={styles.chips} role="group" aria-label="Filter courses">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                className={`${styles.chip} ${filter === f.key ? styles.chipActive : ""}`}
                aria-pressed={filter === f.key}
                onClick={() => setFilter(f.key)}
              >
                {f.label}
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
              ? "Courses will appear here shortly."
              : "No courses match this filter yet."}
          </p>
        )}

        <div className={styles.more}>
          <ButtonLink href="/courses" variant="secondary">
            View All Courses
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
