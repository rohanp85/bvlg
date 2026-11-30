import Image from "next/image";
import Link from "next/link";
import styles from "./ExploreMore.module.css";

export interface ArticleTeaser {
  tag: string;
  tagStyle: "knowledge" | "stories" | "essays" | "updates";
  title: string;
  text: string;
  image: string;
  href: string;
}

/** Figma 124:1191 — "Explore More" (blog / resource teasers from the CMS). */
export function ExploreMore({ items }: { items: ArticleTeaser[] }) {
  return (
    <section className={styles.section} aria-labelledby="explore-more-title">
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.head}>
          <h2 id="explore-more-title" className={styles.title}>
            Explore More
          </h2>
          <Link href="/resources" className={styles.viewAll}>
            View All
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/figma/icon-arrow-view-all.svg" alt="" width={14} height={14} />
          </Link>
        </div>
        <ul className={styles.row}>
          {items.map((it) => (
            <li key={it.title}>
              <Link href={it.href} className={styles.card}>
                <span className={styles.media}>
                  <Image src={it.image} alt="" fill sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 270px" className={styles.img} />
                </span>
                <span className={styles.body}>
                  <span className={`${styles.tag} ${styles[it.tagStyle]}`}>{it.tag}</span>
                  <span className={styles.cardTitle}>{it.title}</span>
                  <span className={styles.text}>{it.text}</span>
                  <span className={styles.more}>
                    Read more
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/figma/icon-arrow-read-more.svg" alt="" width={11} height={11} />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
