
"use client";

import Link from "next/link";

import {
  STREAMS,
  streamHref,
  categoryHref,
  type Stream,
} from "@/content/streams";

import { ButtonLink, Arrow } from "@/components/ui/Button";
import { StreamIcon } from "@/components/layout/StreamIcon";
import { useSiteLocale } from "@/lib/i18n/use-site-locale";

import styles from "./KnowledgeStreamsPage.module.css";

const CATEGORY_ICONS: Record<string, string> = {
  "shastra-granth": "/figma/category-icon-shastra-granth.svg",
  "scriptures-texts": "/figma/category-icon-shastra-granth.svg",

  "bharat-parikrama": "/figma/category-icon-bharat-parikrama.svg",
  "orbiting-bharat": "/figma/category-icon-bharat-parikrama.svg",

  shiksha: "/figma/category-icon-shiksha.svg",
  education: "/figma/category-icon-shiksha.svg",

  "health-ayurveda": "/figma/category-icon-health-ayurveda.svg",
  "virtue-civilisation": "/figma/category-icon-virtue-civilisation.svg",

  "skill-craft": "/figma/category-icon-skill-craft.svg",
  "skills-craft": "/figma/category-icon-skill-craft.svg",
};

/**
 * Use the actual stream slug from src/content/streams.ts.
 * Do not convert it to a different slug.
 */
function getPublicStreamHref(streamSlug: string): string {
  return streamHref(streamSlug as Stream["slug"]);
}

/**
 * Resolve the category icon for the current stream.
 */
function getStreamKey(stream: Stream): string {
  const text = [
    stream.slug,
    stream.shortEn,
    stream.labelEn,
    stream.nameHi,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  if (
    text.includes("bharat") ||
    text.includes("parikrama") ||
    text.includes("orbiting")
  ) {
    return "orbiting-bharat";
  }

  if (text.includes("health") || text.includes("ayurveda")) {
    return "health-ayurveda";
  }

  if (
    text.includes("virtue") ||
    text.includes("civilisation") ||
    text.includes("civilization") ||
    text.includes("sanskriti")
  ) {
    return "virtue-civilisation";
  }

  if (
    text.includes("skill") ||
    text.includes("craft") ||
    text.includes("kala") ||
    text.includes("shilp")
  ) {
    return "skills-craft";
  }

  if (
    text.includes("shastra") ||
    text.includes("granth") ||
    text.includes("scripture") ||
    text.includes("text")
  ) {
    return "scriptures-texts";
  }

  if (text.includes("shiksha") || text.includes("education")) {
    return "education";
  }

  return "";
}

function CategoryIcon({ streamKey }: { streamKey: string }) {
  const src = CATEGORY_ICONS[streamKey];

  if (!src) return null;

  return (
    <span className={styles.categoryIcon} aria-hidden="true">
      <img src={src} alt="" width={32} height={32} />
    </span>
  );
}

export default function KnowledgeStreamsPage({
  selectedStreamSlug,
}: {
  selectedStreamSlug?: string;
}) {
  /**
   * Stream detail pages receive their actual slug from
   * src/app/knowledge-streams/[stream]/page.tsx.
   *
   * The main /knowledge-streams listing defaults to Education.
   */
  const { isHindi, href, t } = useSiteLocale();
  const active =
    STREAMS.find((stream) => stream.slug === selectedStreamSlug) ??
    (selectedStreamSlug
      ? undefined
      : STREAMS.find((stream) => stream.slug === "education")) ??
    STREAMS[0];

  if (!active) return null;

  const categories = active.categories.filter(
    (category) => category.live
  );

  const streamKey = getStreamKey(active);

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <div className={styles.topRow}>
          <p className={styles.eyebrow}>
            <span className={styles.rule} aria-hidden="true" />
{isHindi ? "ज्ञान की छह धाराएँ" : "SIX STREAMS OF KNOWLEDGE"}
          </p>
        </div>

        {/* Six knowledge streams */}
        <div className={styles.streamGrid}>
          {STREAMS.map((stream) => {
            const isActive = stream.slug === active.slug;

            return (
              <Link
                key={stream.slug}
                href={href(getPublicStreamHref(stream.slug))}
                className={`${styles.streamTile} ${
                  isActive ? styles.streamTileActive : ""
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                <StreamIcon stream={stream} size={120} />

                <span className={styles.streamNameHi} lang="hi">
                  {stream.nameHi}
                </span>

                <span className={styles.streamNameEn}>
                  {stream.labelEn}
                </span>
              </Link>
            );
          })}
        </div>

        {/* Selected stream details */}
        <section className={styles.detail} aria-live="polite">
          <div className={styles.intro}>
            <div className={styles.detailHead}>
              <StreamIcon stream={active} size={56} />

              <p className={styles.detailName}>
                <span lang="hi">{active.nameHi}</span>
                <span className={styles.detailNameEn}>
                  {" · "}
                  {isHindi ? active.nameHi : active.shortEn}
                </span>
              </p>
            </div>

            {active.detail && (
              <>
                <h1 className={styles.headline}>
                  {isHindi ? t(active.detail.headline) : active.detail.headline}
                </h1>

                <p className={styles.body}>
                  {isHindi ? t(active.detail.body) : active.detail.body}
                </p>
              </>
            )}

            {/* <ButtonLink
              href={getPublicStreamHref(active.slug)}
              size="md"
            >
              Explore {active.shortEn}&nbsp; <Arrow />
            </ButtonLink> */}
          </div>

          {/* Categories for the selected stream */}
          <div className={styles.categories}>
            <p className={styles.categoryHeading}>
              <span lang="hi" className={styles.devanagari}>
                श्रेणी
              </span>
              {isHindi ? " · " + active.shortEn + " की श्रेणियाँ" : " · CATEGORIES IN " + active.shortEn.toUpperCase()}
            </p>

            {categories.length > 0 ? (
              <ul className={styles.categoryList}>
                {categories.map((category) => (
                  <li key={category.slug}>
                    <Link
                      href={href(categoryHref(active.slug, category.slug))}
                      className={styles.categoryRow}
                    >
                      <CategoryIcon streamKey={streamKey} />

                      <span className={styles.categoryText}>
                        <span className={styles.categoryTitle}>
                          <span
                            lang="hi"
                            className={styles.categoryTitleHi}
                          >
                            {category.nameHi}
                          </span>
                          {" "}
                          {isHindi ? "" : category.nameEn}
                        </span>

                        <span className={styles.categoryBlurb}>
                          {isHindi ? t(category.blurb) : category.blurb}
                        </span>
                      </span>

                      <span
                        className={styles.categoryArrow}
                        aria-hidden="true"
                      >
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className={styles.emptyMessage}>
                {isHindi ? "इस ज्ञान धारा की अध्ययन सामग्री देखने के लिए आगे बढ़ें।" : "Explore this stream to discover its learning content."}
              </p>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
