import Image from "next/image";
import Link from "next/link";
import styles from "./DiscoverBharat.module.css";

export interface DiscoverItem {
  title: string;
  label?: string;
  image: string;
  href: string;
  alt: string;
}

/**
 * Figma 124:1074 — "Discover Bharat" mosaic. Each tile links to a blog post or resource
 * (dev notes: per item). Item data comes from the CMS.
 */
export function DiscoverBharat({ feature, side, bottom, copy }: { feature: DiscoverItem; side: DiscoverItem[]; bottom: DiscoverItem[]; copy?: { title: string; lead: string } }) {
  return (
    <section className={styles.section} aria-labelledby="discover-title">
      <div className={styles.outer}>
        <div className={styles.panel}>
          <div className={styles.inner}>
            <div className={styles.head}>
              <h2 id="discover-title" className={styles.title}>
                {copy?.title ?? "Discover Bharat"}
              </h2>
              <p className={styles.lead}>
                {copy?.lead ?? "Explore the architecture, texts, sciences, traditions, people and stories that shaped Bharat."}
              </p>
            </div>

            <div className={styles.topGrid}>
              <Link href={feature.href} className={`${styles.tile} ${styles.feature}`} aria-label={feature.title}>
                <Image src={feature.image} alt={feature.alt} fill sizes="(max-width: 1023px) 100vw, 590px" className={styles.img} />
                <span className={styles.gradFeature} aria-hidden="true" />
              </Link>
              <div className={styles.sideCol}>
                {side.map((it) => (
                  <Link key={it.title} href={it.href} className={`${styles.tile} ${styles.side}`}>
                    <Image src={it.image} alt={it.alt} fill sizes="(max-width: 1023px) 100vw, 390px" className={styles.img} />
                    <span className={styles.gradSide} aria-hidden="true" />
                    <span className={styles.caption}>
                      {it.label && <span className={styles.labelBold}>{it.label}</span>}
                      <span className={styles.capTitle}>{it.title}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className={styles.bottomRow}>
              {bottom.map((it) => (
                <Link key={it.title} href={it.href} className={`${styles.tile} ${styles.small}`}>
                  <Image src={it.image} alt={it.alt} fill sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 233px" className={styles.img} />
                  <span className={styles.gradSmall} aria-hidden="true" />
                  <span className={styles.caption}>
                    {it.label && <span className={styles.labelPlain}>{it.label}</span>}
                    <span className={styles.capTitle}>{it.title}</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
