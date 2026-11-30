import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import styles from "./FeaturedPath.module.css";

export interface PathStage {
  kicker: string;
  title: string;
  subtitle?: string;
  image: string;
  href: string;
}

export interface FeaturedPathData {
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  stats: Array<{ value: string; label: string; small?: boolean }>;
  stages: PathStage[];
}

/** Figma 124:910 — Featured Learning Path. Stage items link to each step's course page (dev notes §5). */
export function FeaturedPath({ path, copy }: { path: FeaturedPathData; copy?: { title: string; lead: string; explore: string } }) {
  return (
    <section className={styles.section} aria-labelledby="featured-path-title">
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.head}>
          <h2 id="featured-path-title" className={styles.title}>
            {copy?.title ?? "Featured Learning Path"}
          </h2>
          <p className={styles.lead}>{copy?.lead ?? "Dive deep into a curated learning sequence designed for transformative growth."}</p>
        </div>

        <div className={styles.card}>
          <div className={styles.cardTop}>
            <div className={styles.cardIntro}>
              <p className={styles.eyebrow}>{path.eyebrow}</p>
              <h3 className={styles.pathTitle}>{path.title}</h3>
              <p className={styles.pathDesc}>{path.description}</p>
            </div>
            <dl className={styles.stats}>
              {path.stats.map((s, i) => (
                <div key={s.label} className={styles.statGroup}>
                  {i > 0 && <span className={styles.statDivider} aria-hidden="true" />}
                  <div className={styles.stat}>
                    <dt className={styles.statLabel}>{s.label}</dt>
                    <dd className={`${styles.statValue} ${s.small ? styles.statValueSmall : ""}`}>{s.value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          <ol className={styles.stages}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={styles.line} src="/figma/path-organic-line.svg" alt="" aria-hidden="true" />
            {path.stages.map((stage, i) => (
              <li key={stage.title} className={styles.stage}>
                <Link href={stage.href} className={styles.stageLink}>
                  <span className={styles.stageArt}>
                    <Image src={stage.image} alt="" fill sizes="110px" className={styles.stageImg} />
                  </span>
                  <span className={`${styles.badge} ${i === 0 ? styles.badgeStart : ""}`}>
                    {i === 0 ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src="/figma/icon-play.svg" alt="" width={16} height={16} />
                    ) : (
                      <span className={styles.badgeNum}>{i + 1}</span>
                    )}
                  </span>
                  <span className={`${styles.stageText} ${i === path.stages.length - 1 ? styles.stageTextLast : ""}`}>
                    <span className={`${styles.kicker} ${i === 0 ? styles.kickerStart : ""}`}>{stage.kicker}</span>
                    <span className={styles.stageTitle}>{stage.title}</span>
                    {stage.subtitle && <span className={styles.stageSub}>{stage.subtitle}</span>}
                  </span>
                </Link>
              </li>
            ))}
          </ol>

          <div className={styles.cta}>
            <ButtonLink href={path.href} className={styles.ctaBtn}>
              {copy?.explore ?? "Explore"} {path.title}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
