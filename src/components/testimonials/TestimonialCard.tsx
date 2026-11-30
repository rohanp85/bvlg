import Link from "next/link";
import { StreamIcon } from "@/components/layout/StreamIcon";
import type { Stream } from "@/content/streams";
import styles from "./Testimonials.module.css";

export interface TestimonialView {
  quote: string;
  name: string;
  role: string;
  city: string;
  highlight?: boolean;
  course: { title: string; href: string | null; stream: Stream | null };
}

/** Figma component "Testimonial Card" (531:946…): quote, course tag, name, role · city. No photos. */
export function TestimonialCard({ t }: { t: TestimonialView }) {
  const tag = (
    <>
      {t.course.stream && <StreamIcon stream={t.course.stream} size={22.4} />}
      <span>{t.course.title}</span>
    </>
  );
  return (
    <figure className={`${styles.card} ${t.highlight ? styles.cardHi : ""}`}>
      <span className={styles.mark} aria-hidden="true">
        “
      </span>
      <blockquote className={styles.quote}>{t.quote}</blockquote>
      {t.course.href ? (
        <Link href={t.course.href} className={styles.tag}>
          {tag}
        </Link>
      ) : (
        <span className={styles.tag}>{tag}</span>
      )}
      <span className={styles.rule} aria-hidden="true" />
      <figcaption>
        <span className={styles.name}>{t.name}</span>
        <span className={styles.role}>
          {t.role}  ·  {t.city}
        </span>
      </figcaption>
    </figure>
  );
}
