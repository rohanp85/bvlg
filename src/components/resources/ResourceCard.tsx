import Image from "next/image";
import Link from "next/link";
import { StreamIcon } from "@/components/layout/StreamIcon";
import { getStream } from "@/content/streams";
import { coursePrice, isRemote, languagesLabel } from "@/lib/format";
import type { CatalogCourse } from "@/lib/lms/types";
import styles from "./Resources.module.css";

const WATCH = new Set(["short-film-animation", "video"]);

/** Type pill text, as on the Figma Resource Card (269:524). */
function typeLabel(c: CatalogCourse): string {
  if (c.format === "short-film-animation") return "Animation";
  if (c.format === "video") return "Video";
  if (c.format === "articles-essays") return "Articles - essays";
  return c.formatLabel;
}

/**
 * Resource Card component (Figma 269:523 instances in "Resources – v3 (hub)"): free films, videos
 * and essays from the LMS. The whole card links to the course page (the resource page).
 */
export function ResourceCard({ course }: { course: CatalogCourse }) {
  const stream = getStream(course.stream);
  const watch = WATCH.has(course.format);
  const meta = [languagesLabel(course.languages), coursePrice(course)].filter(Boolean).join(" · ");
  return (
    <Link href={`/courses/${course.slug}`} className={styles.rcard}>
      <span className={styles.rimage}>
        <Image src={course.image} unoptimized={isRemote(course.image)} alt="" fill sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 270px" />
        <span className={styles.typePill}>
          {watch && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src="/figma/icon-type-play.svg" alt="" width={8} height={10} />
          )}
          {typeLabel(course)}
        </span>
      </span>
      <span className={styles.rbody}>
        <span className={styles.rstream}>
          <StreamIcon stream={stream} size={22.4} />
          {stream.labelEn}
        </span>
        <span className={styles.rtitle} lang={course.titleIsHindi ? "hi" : undefined}>
          {course.title}
        </span>
        {course.summary && <span className={styles.rsummary}>{course.summary}</span>}
        <span className={styles.rfoot}>
          <span>{meta}</span>
          <span className={styles.rcta}>{watch ? "Watch free →" : "Read free →"}</span>
        </span>
      </span>
    </Link>
  );
}
