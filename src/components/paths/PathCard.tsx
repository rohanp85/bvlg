import Image from "next/image";
import Link from "next/link";
import { StreamIcon } from "@/components/layout/StreamIcon";
import { Arrow, ButtonLink } from "@/components/ui/Button";
import { getStream } from "@/content/streams";
import type { PathView } from "@/lib/paths";
import { PathTitle } from "./PathTitle";
import { CourseLanguageLink } from "./CourseLanguageLink";
import styles from "./PathCard.module.css";
import { useSiteLocale } from "@/lib/i18n/use-site-locale";

/** Figma component "Path Card" (263:298). */
export function PathCard({
  view,
  headingLevel = 3,
}: {
  view: PathView;
  headingLevel?: 2 | 3;
}) {
  const { path } = view;
  const { isHindi, href } = useSiteLocale();
  const H = `h${headingLevel}` as const;

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <Image
          src={path.image}
          alt=""
          fill
          sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 564px"
          className={styles.img}
        />

        {path.badge && !path.featured && (
          <span className={styles.badge}>
            {isHindi
              ? path.badge === "Most popular path" ? "सबसे लोकप्रिय अध्ययन यात्रा"
                : path.badge === "All steps free" ? "सभी चरण निःशुल्क"
                : path.badge === "Step 1 is free" ? "पहला चरण निःशुल्क"
                : path.badge
              : path.badge}
          </span>
        )}
      </div>

      <div className={styles.body}>
        <div className={styles.meta}>
          {path.streams.map((s) => (
            <StreamIcon key={s} stream={getStream(s)} size={28} />
          ))}

          <p className={styles.metaText}>{view.metaLine}</p>
        </div>

        <H className={styles.title}>
          <Link href={href(view.href)} className={styles.titleLink}>
            <PathTitle path={path} />
          </Link>
        </H>

        <p className={styles.text}>{path.summary}</p>

        <ol className={styles.steps}>
          {view.steps.map((s) => (
            <li key={s.number} className={styles.step}>
              <span className={styles.num} aria-hidden="true">
                {s.number}
              </span>

              <span
                className={`${styles.stepTitle} ${
                  s.comingSoon ? styles.stepMuted : ""
                }`}
                lang={s.titleIsHindi ? "hi" : undefined}
              >
                <span className="sr-only">{isHindi ? `चरण ${s.number}: ` : `Step ${s.number}: `}</span>

                {s.href ? (
                  <CourseLanguageLink
  href={s.href}
  languageHrefs={s.languageHrefs}
  variant="secondary"
  className={styles.stepTextLink}
>
  {s.title}
</CourseLanguageLink>
                ) : (
                  s.title
                )}
              </span>

              <span
                className={`${styles.stepMeta} ${
                  s.free ? styles.stepFree : ""
                } ${
                  view.allFree && s.number === 1
                    ? styles.stepFreeFirst
                    : ""
                }`}
              >
                {s.meta}
              </span>
            </li>
          ))}
        </ol>

        <div className={styles.spacer} />

        <div className={styles.footer}>
          <div>
            <p className={styles.total}>{view.total}</p>
            <p className={styles.note}>{view.totalNote}</p>
          </div>

          <ButtonLink
            href={view.href}
            variant="secondary"
            size="md"
            aria-label={isHindi ? `अध्ययन यात्रा देखें: ${path.titleText}` : `View path: ${path.titleText}`}
          >
            {isHindi ? "अध्ययन यात्रा देखें" : "View path"} <Arrow />
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}