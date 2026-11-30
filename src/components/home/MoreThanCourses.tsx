import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import styles from "./MoreThanCourses.module.css";

export interface FormatItem {
  title: string;
  text: string;
  image: string;
  href: string;
}

/** Figma 124:1136 — "More than Courses". Items link to /resources filtered by format (dev notes). */
export function MoreThanCourses({ items, copy }: { items: FormatItem[]; copy?: { title: string; cta: string } }) {
  return (
    <section className={styles.section} aria-labelledby="more-title">
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.head}>
          <h2 id="more-title" className={styles.title}>
            {copy?.title ?? "More than Courses"}
          </h2>
          <ButtonLink href="/resources" variant="secondary">
            {copy?.cta ?? "Explore Resources"}
          </ButtonLink>
        </div>
        <ul className={styles.row}>
          {items.map((it, i) => (
            <li key={`${it.title}-${i}`} className={styles.item}>
              <Link href={it.href} className={styles.card}>
                <span className={styles.media}>
                  <Image src={it.image} alt="" fill sizes="(max-width: 767px) 100vw, (max-width: 1023px) 33vw, 215px" className={styles.img} />
                </span>
                <span className={styles.body}>
                  <span className={styles.cardTitle}>{it.title}</span>
                  <span className={styles.text}>{it.text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
