
import Image from "next/image";
import { StreamIcon } from "@/components/layout/StreamIcon";
import { ButtonLink } from "@/components/ui/Button";
import { getStream } from "@/content/streams";
import { formatInr } from "@/lib/format";
import type { PathView } from "@/lib/paths";
import { PathTitle } from "./PathTitle";
import styles from "./FeaturedPath.module.css";
import { CourseLanguageLink } from "./CourseLanguageLink";

/** Featured path card (Figma 124:2506). */
export function FeaturedPath({ view }: { view: PathView }) {
  const { path, steps } = view;
  const first = steps[0];

  const note = view.allFree
    ? view.totalNote
    : `${view.totalNote}, bought individually.${
        first?.free ? ` ${first.short} is free.` : ""
      }`;

  return (
    <article className={styles.card} aria-labelledby="featured-path-title">
      <div className={styles.media}>
        <Image
          src={path.image}
          alt=""
          fill
          sizes="(max-width: 1023px) 100vw, 400px"
          className={styles.img}
        />

        {path.badge && (
          <span className={styles.badge}>{path.badge}</span>
        )}
      </div>

      <div className={styles.body}>
        <div className={styles.meta}>
          {path.streams.map((s) => (
            <StreamIcon
              key={s}
              stream={getStream(s)}
              size={32}
            />
          ))}

          <p className={styles.metaText}>{view.metaLine}</p>
        </div>

        <h2
          id="featured-path-title"
          className={styles.title}
        >
          <PathTitle path={path} />
        </h2>

        <p className={styles.text}>{path.summary}</p>

        <ol className={styles.steps}>
          {steps.map((s, i) => (
            <li key={s.number} className={styles.step}>
              <span className={styles.head}>
                <span
                  className={`${styles.num} ${
                    i === 0 ? styles.numFirst : ""
                  }`}
                  aria-hidden="true"
                >
                  {s.number}
                </span>

                {i < steps.length - 1 && (
                  <span
                    className={styles.line}
                    aria-hidden="true"
                  />
                )}
              </span>

              <span className={styles.label}>
                <span className="sr-only">
                  Step {s.number}:{" "}
                </span>
                {s.short}
              </span>

              <span
                className={`${styles.price} ${
                  s.free ? styles.priceFree : ""
                }`}
              >
                {s.comingSoon
                  ? "Coming soon"
                  : formatInr(s.priceInr ?? 0)}
              </span>
            </li>
          ))}
        </ol>

        <div className={styles.footer}>
          <div className={styles.totalBlock}>
            {/* <p className={styles.total}>{view.total}</p> */}
            <p className={styles.note}>{note}</p>
          </div>

          <div className={styles.actions}>
            <ButtonLink
              href={view.href}
              variant="secondary"
              className={`${styles.btn} ${styles.btnSecondary}`}
            >
              View path
            </ButtonLink>

            {view.firstStepHref && (
              <CourseLanguageLink
                href={first?.href ?? view.firstStepHref}
                languageHrefs={first?.languageHrefs}
                variant="primary"
                className={`${styles.btn} ${styles.btnPrimary}`}
              >
                {first?.free
                  ? "Start free step"
                  : "Start step one"}
              </CourseLanguageLink>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
