import Image from "next/image";
import Link from "next/link";
import { getStream } from "@/content/streams";
import { coursePrice, isRemote } from "@/lib/format";
import type { CourseSummary } from "@/lib/lms/types";
import styles from "./CourseCard.module.css";

/** Course Card component (Figma Home "Start Learning" cards, e.g. 124:649). Whole card is a link. */
export function CourseCard({ course, hindi = false }: { course: CourseSummary; hindi?: boolean }) {
  const stream = getStream(course.stream);
  return (
    <Link href={`${hindi ? "/hi" : ""}/courses/${course.slug}`} className={styles.card}>
      <div className={styles.media}>
        <Image
          src={course.image}
          unoptimized={isRemote(course.image)}
          alt=""
          fill
          sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 241px"
          className={styles.img}
        />
      </div>
      <div className={styles.body}>
        <p className={styles.streamRow}>
          <span className={styles.streamEn}>{stream.labelEn}</span>
          <span lang="hi" className={styles.streamHi} style={{ color: course.streamHiColor }}>
            {stream.nameHi}
          </span>
        </p>
        <h3 className={styles.title}>{course.title}</h3>
        <span className={styles.bar} style={{ background: course.accent ?? stream.accent }} aria-hidden="true" />
        <p className={styles.summary}>{course.summary}</p>
        {/* <span className={styles.spacer} /> */}
        <p className={styles.meta}>
          <span>{course.languages}</span>
          <span aria-hidden="true">·</span>
          <span>{course.format}</span>
        </p>
        <div className={styles.footer}>
          <span className={styles.price}>{coursePrice(course)}</span>
          <span className={styles.cta}>{hindi ? "पाठ्यक्रम देखें" : "View Course"}</span>
        </div>
      </div>
    </Link>
  );
}
