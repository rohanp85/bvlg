
"use client";

import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";

import {
  categoryHref,
  streamHref,
  type Stream,
} from "@/content/streams";

import { Arrow, ButtonLink } from "@/components/ui/Button";
import { StreamIcon } from "./StreamIcon";
import styles from "./MegaMenu.module.css";
import { useSiteLocale } from "@/lib/i18n/use-site-locale";

const STREAM_CATEGORY_ICONS: Record<string, string> = {
  "shastra-granth": "/figma/category-icon-shastra-granth.svg",
  "bharat-parikrama": "/figma/category-icon-bharat-parikrama.svg",
  shiksha: "/figma/category-icon-shiksha.svg",
  "health-ayurveda": "/figma/category-icon-health-ayurveda.svg",
  "virtue-civilisation": "/figma/category-icon-virtue-civilisation.svg",
  "skill-craft": "/figma/category-icon-skill-craft.svg",
};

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
    return "bharat-parikrama";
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
    return "skill-craft";
  }

  if (
    text.includes("shastra") ||
    text.includes("granth") ||
    text.includes("scripture") ||
    text.includes("text")
  ) {
    return "shastra-granth";
  }

  if (
    text.includes("shiksha") ||
    text.includes("education")
  ) {
    return "shiksha";
  }

  return "";
}

function CategoryIcon({ streamKey }: { streamKey: string }) {
  const iconSrc = STREAM_CATEGORY_ICONS[streamKey];

  if (!iconSrc) {
    return null;
  }

  return (
    <span className={styles.catIcon} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        key={iconSrc}
        src={iconSrc}
        alt=""
        width={32}
        height={32}
      />
    </span>
  );
}

export function MegaMenu({
  id,
  streams,
  onNavigate,
  onClose,
}: {
  id: string;
  streams: Stream[];
  onNavigate: () => void;
  onClose: () => void;
}) {
  const { t, href, isHindi } = useSiteLocale();
  const [activeSlug, setActiveSlug] = useState(
    () =>
      streams.find((stream) => stream.slug === "education")?.slug ??
      streams[0]?.slug ??
      ""
  );

  const tileRefs = useRef<Array<HTMLAnchorElement | null>>([]);

  const active =
    streams.find((stream) => stream.slug === activeSlug) ??
    streams[0];

  if (!active) {
    return null;
  }

  const liveCategories = active.categories.filter(
    (category) => category.live
  );

  const streamKey = getStreamKey(active);

  function onTileKeyDown(
    event: KeyboardEvent<HTMLAnchorElement>,
    index: number
  ) {
    if (
      event.key === "ArrowRight" ||
      event.key === "ArrowLeft"
    ) {
      event.preventDefault();

      const next =
        (index +
          (event.key === "ArrowRight" ? 1 : -1) +
          streams.length) %
        streams.length;

      tileRefs.current[next]?.focus();
      setActiveSlug(streams[next].slug);
    } else if (event.key === "Escape") {
      onClose();
    }
  }

  return (
    <div
      id={id}
      className={styles.panel}
      role="region"
      aria-label={isHindi ? "ज्ञान धाराएँ" : "Knowledge Streams"}
    >
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.topRow}>
          <p className={styles.eyebrow}>
            <span className={styles.rule} aria-hidden="true" />
            {isHindi ? "ज्ञान की छह धाराएँ" : "SIX STREAMS OF KNOWLEDGE"}
          </p>

          <Link
            href={href("/learning-paths")}
            className={styles.findPath}
            onClick={onNavigate}
          >
            {t("Not sure where to begin?")}&nbsp; {t("Find your path")}&nbsp;
            <Arrow />
          </Link>
        </div>

        <ul className={styles.tiles}>
          {streams.map((stream, index) => {
            const isActive = stream.slug === activeSlug;

            return (
              <li
                key={stream.slug}
                className={styles.tileItem}
              >
                <Link
                  ref={(element) => {
                    tileRefs.current[index] = element;
                  }}
                  href={href(streamHref(stream.slug))}
                  className={`${styles.tile} ${
                    isActive ? styles.tileActive : ""
                  }`}
                  onMouseEnter={() =>
                    setActiveSlug(stream.slug)
                  }
                  onFocus={() =>
                    setActiveSlug(stream.slug)
                  }
                  onKeyDown={(event) =>
                    onTileKeyDown(event, index)
                  }
                  onClick={onNavigate}
                >
                  <StreamIcon stream={stream} size={120} />

                  <span className={styles.tileHi} lang="hi">
                    {stream.nameHi}
                  </span>

                  {!isHindi && (
                    <span className={styles.tileEn}>
                      {stream.labelEn}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className={styles.detail} aria-live="polite">
          <div className={styles.detailIntro}>
            <div className={styles.detailHead}>
              <StreamIcon stream={active} size={56} />

              <p className={styles.detailName}>
                <span lang="hi">{active.nameHi}</span>

                <span className={styles.detailNameEn}>
                  {!isHindi && `  ·  ${active.shortEn}`}
                </span>
              </p>
            </div>

            {active.detail && (
              <>
                <p className={styles.detailHeadline}>
                  {isHindi ? t(active.detail.headline) : active.detail.headline}
                </p>

                <p className={styles.detailBody}>
                  {isHindi ? t(active.detail.body) : active.detail.body}
                </p>
              </>
            )}

            <ButtonLink
              href={href(streamHref(active.slug))}
              size="md"
              onClick={onNavigate}
            >
              {isHindi ? "देखें" : "Explore"} {isHindi ? active.nameHi : active.shortEn}&nbsp;
              <Arrow />
            </ButtonLink>
          </div>

          {liveCategories.length > 0 && (
            <div className={styles.categories}>
              <p className={styles.catHeading}>
                <span lang="hi" className={styles.deva}>
                  श्रेणी
                </span>

                {isHindi ? " · श्रेणियाँ" : `  ·  CATEGORIES IN ${active.shortEn.toUpperCase()}`}
              </p>

              <ul className={styles.catList}>
                {liveCategories.map((category) => (
                  <li key={category.slug}>
                    <Link
                      href={href(categoryHref(
                        active.slug,
                        category.slug
                      ))}
                      className={styles.catRow}
                      onClick={onNavigate}
                    >
                      <CategoryIcon streamKey={streamKey} />

                      <span className={styles.catText}>
                        <span className={styles.catTitle}>
                          <span
                            lang="hi"
                            className={styles.catTitleHi}
                          >
                            {category.nameHi}
                          </span>

                          {!isHindi && `  ${category.nameEn}`}
                        </span>

                        <span className={styles.catBlurb}>
                          {isHindi ? t(category.blurb) : category.blurb}
                        </span>
                      </span>

                      <span
                        className={styles.catArrow}
                        aria-hidden="true"
                      >
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
