import Image from "next/image";
import { isRemote } from "@/lib/format";
import Link from "next/link";
import { StreamIcon } from "@/components/layout/StreamIcon";
import { getStream } from "@/content/streams";
import { coursePrice, isFree } from "@/lib/format";
import type { CatalogCourse } from "@/lib/lms/types";
import styles from "./CatalogCard.module.css";

/** Free-course CTA wording by format, as authored on the Figma "Start free" cards. */
function ctaLabel(course: CatalogCourse, cta: "view" | "buy"): string {
  if (!isFree(course)) {
    if (cta === "view" || course.priceInr === null) return "View course";
    // Category page cards (Figma 124:4731): "Buy E-book"
    return course.format === "e-books" ? "Buy E-book" : "Enrol now";
  }
  if (course.format === "short-film-animation" || course.format === "video") return "Watch free";
  if (course.format === "articles-essays") return "Read free";
  return "Start free";
}

/**
 * Catalogue "Course Card" component (Figma component 232:15, e.g. instances 1:295 and 1:390).
 * One card per course; EN / Hindi chips show the available editions. Whole card is the link.
 */
export function CatalogCard({
  course,
  priority = false,
  cta = "view",
}: {
  course: CatalogCourse;
  priority?: boolean;
  cta?: "view" | "buy";
}) {
  const stream = getStream(course.stream);
  const free = isFree(course);
  return (
    <Link href={`/courses/${course.slug}`} className={styles.card}>
      <div className={styles.media}>
        <Image
          src={course.image}
          unoptimized={isRemote(course.image)}
          alt=""
          fill
          preload={priority}
          sizes="(max-width: 767px) 100vw, (max-width: 1279px) 45vw, 264px"
          className={styles.img}
        />
        <div className={`${styles.pills} ${free ? "" : styles.pillsEnd}`}>
          {free && <span className={styles.badge}>Free</span>}
          <span className={styles.formatPill}>{course.formatLabel}</span>
        </div>
      </div>
      <div className={styles.body}>
        <p className={styles.streamRow}>
          <StreamIcon stream={stream} size={24} />
          <span>{stream.labelEn}</span>
        </p>
        <h3 className={styles.title} lang={course.titleIsHindi ? "hi" : undefined}>
          {course.title}
        </h3>
        <p className={styles.summary}>{course.summary}</p>
        <div className={styles.meta}>
          {course.languages.includes("en") && <span className={`${styles.lang} ${styles.langEn}`}>English</span>}
          {course.languages.includes("hi") && <span className={styles.lang}>Hindi</span>}
          {course.hindiNote && (
            <span className={styles.hindiNote} lang="hi">
              {course.hindiNote}
            </span>
          )}
        </div>
        <span className={styles.divider} aria-hidden="true" />
        <div className={styles.priceRow}>
          <span className={`${styles.price} ${free ? styles.priceFree : ""}`}>{coursePrice(course)}</span>
          <span className={styles.cta}>
            {ctaLabel(course, cta)}&nbsp;{" "}
            <span className={styles.arrow} aria-hidden="true">
              →
            </span>
          </span>
        </div>
      </div>
    </Link>
  );
}
