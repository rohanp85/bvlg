import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CategoryCourses } from "@/components/category/CategoryCourses";
import styles from "@/components/category/CategoryPage.module.css";
import { HandicraftProducts } from "@/components/handicraft/HandicraftProducts";
import { IndianSports } from "@/components/indian-sports/IndianSports";
import { AppBanner } from "@/components/home/AppBanner";
import { StreamIcon } from "@/components/layout/StreamIcon";
import { PathCard } from "@/components/paths/PathCard";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ButtonLink } from "@/components/ui/Button";

import { CATEGORY_PAGES } from "@/content/category-pages";
import { getPath } from "@/content/paths";
import {
  STREAMS,
  categoryHref,
  streamHref,
  type StreamSlug,
} from "@/content/streams";

import { getCatalogue } from "@/lib/lms";
import { buildPathView } from "@/lib/paths";
import { getLocalizedAlternates, HindiContent } from "@/lib/i18n/server";

export const instant = false;

function find(streamSlug: string, categorySlug: string) {
  const stream = STREAMS.find((s) => s.slug === streamSlug);

  const category = stream?.categories.find(
    (c) => c.slug === categorySlug && c.live
  );

  return stream && category ? { stream, category } : null;
}

export function generateStaticParams() {
  return STREAMS.flatMap((s) =>
    s.categories
      .filter((c) => c.live)
      .map((c) => ({
        stream: s.slug,
        category: c.slug,
      }))
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/knowledge-streams/[stream]/[category]">): Promise<Metadata> {
  const { stream: s, category: c } = await params;

  const found = find(s, c);

  if (!found) {
    return {
      title: "Category not found",
      robots: {
        index: false,
      },
    };
  }

  const content = CATEGORY_PAGES[c];

  return {
    title: `${found.category.nameEn} | ${found.stream.shortEn}`,
    description: content?.lead ?? found.category.blurb,
    alternates: await getLocalizedAlternates(
      categoryHref(found.stream.slug as StreamSlug, c),
    ),
  };
}

/**
 * Category page.
 * Only live content is displayed.
 */
export default async function CategoryPage({
  params,
}: PageProps<"/knowledge-streams/[stream]/[category]">) {
  const { stream: s, category: c } = await params;

  const found = find(s, c);

  if (!found) notFound();

  const { stream, category } = found;

  const content = CATEGORY_PAGES[c];

  const { courses } = await getCatalogue();

  const inCategory = courses
    .filter((x) => x.categories.includes(c))
    .sort((a, b) => a.popularityRank - b.popularityRank);

  const others = stream.categories.filter(
    (x) => x.live && x.slug !== c
  );

  const path = content?.pathSlug
    ? getPath(content.pathSlug)
    : undefined;

  const pathView = path
    ? buildPathView(path, courses)
    : null;

  // Skills & Craft > Handicraft
  const isHandicraft =
    stream.slug === "skills-craft" &&
    category.slug === "handicraft";

  // Education > Indian Sports
  const isIndianSports =
    stream.slug === "education" &&
    category.slug === "indian-sports";

  return (
    <HindiContent>
    <>
      {/* Category Hero */}
      <section
        className={styles.hero}
        aria-labelledby="category-title"
      >
        <div className={`wrap ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <Breadcrumb
              items={[
                {
                  label: "Home",
                  href: "/",
                },
                {
                  label: "Knowledge Streams",
                  href: "/knowledge-streams",
                },
                {
                  label: stream.shortEn,
                  labelHi: stream.nameHi,
                  href: streamHref(stream.slug),
                },
                {
                  label: category.nameEn.split(" / ")[0],
                  href: categoryHref(stream.slug, c),
                },
              ]}
            />

            <div className={styles.streamRow}>
              <StreamIcon stream={stream} size={56} />

              <p className={styles.streamText}>
                <span className={styles.streamName}>
                  <span lang="hi">{stream.nameHi}</span>
                  {"  ·  "}
                  {stream.labelEn}
                </span>

                <span className={styles.streamKind}>
                  Category
                </span>
              </p>
            </div>

            <h1
              id="category-title"
              className={styles.h1}
            >
              <span
                lang="hi"
                className={styles.h1Hi}
              >
                {category.nameHi}
              </span>

              <span className={styles.h1En}>
                {category.nameEn}
              </span>
            </h1>

            <p className={styles.lead}>
              {content?.lead ?? category.blurb}
            </p>

            {(inCategory.length > 0 || pathView) && (
              <div className={styles.heroActions}>
                {inCategory.length > 0 && (
                  <ButtonLink href="#courses">
                    See courses&nbsp;
                    <span aria-hidden="true">↓</span>
                  </ButtonLink>
                )}

                {pathView && (
                  <ButtonLink
                    href={pathView.href}
                    variant="secondary"
                  >
                    {category.nameEn.split(" / ")[0]} learning path
                  </ButtonLink>
                )}
              </div>
            )}
          </div>

          <div className={styles.heroImage}>
            <Image
              src={category.image}
              alt={category.nameEn}
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 500px"
            />
          </div>
        </div>
      </section>

      {/* About Category */}
      {content?.about && (
        <section
          className={styles.about}
          aria-labelledby="about-title"
        >
          <div className={`wrap ${styles.aboutInner}`}>
            <div className={styles.aboutSide}>
              <h2
                id="about-title"
                className={styles.moreEyebrow}
              >
                About this category
              </h2>

              {content.about.pull && (
                <p className={styles.pull}>
                  {content.about.pull}
                </p>
              )}
            </div>

            <div className={styles.aboutBody}>
              <p className={styles.aboutIntro}>
                {content.about.intro}
              </p>

              {content.about.body && (
                <p className={styles.aboutText}>
                  {content.about.body}
                </p>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Handicraft Products — only Skills & Craft > Handicraft */}
      {isHandicraft && <HandicraftProducts />}

      {/* Indian Sports — only Education > Indian Sports */}
      {isIndianSports && <IndianSports />}

      {/* Category Courses */}
      {inCategory.length > 0 && (
        <CategoryCourses courses={inCategory} />
      )}

      {/* Other Categories */}
      {others.length > 0 && (
        <section
          className={styles.more}
          aria-labelledby="more-title"
        >
          <div className={`wrap ${styles.moreInner}`}>
            <div className={styles.moreHead}>
              <StreamIcon stream={stream} size={40} />

              <div className={styles.moreText}>
                <p className={styles.moreEyebrow}>
                  More in{" "}
                  <span lang="hi">{stream.nameHi}</span>
                  {"  ·  "}
                  {stream.labelEn}
                </p>

                <h2
                  id="more-title"
                  className={styles.moreTitle}
                >
                  Other categories in this stream
                </h2>
              </div>
            </div>

            <ul className={styles.chips}>
              {others.map((o) => (
                <li key={o.slug}>
                  <Link
                    href={categoryHref(stream.slug, o.slug)}
                    className={styles.chip}
                  >
                    <span
                      lang="hi"
                      className={styles.chipHi}
                    >
                      {o.nameHi}
                    </span>

                    <span className={styles.chipEn}>
                      {o.nameEn}
                    </span>

                    <span
                      className={styles.chipArrow}
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Learning Path */}
      {pathView && (
        <section
          className={styles.path}
          aria-labelledby="cat-path-title"
        >
          <div className={`wrap ${styles.pathInner}`}>
            <h2
              id="cat-path-title"
              className={styles.pathTitle}
            >
              Follow it as a learning path
            </h2>

            <div className={styles.pathRow}>
              <PathCard view={pathView} />

              <aside
                className={styles.why}
                aria-label="Why follow the path?"
              >
                <p className={styles.whyTitle}>
                  Why follow the path?
                </p>

                {content?.pathWhy && (
                  <p className={styles.whyText}>
                    {content.pathWhy}
                  </p>
                )}

                <Link
                  href="/learning-paths"
                  className={styles.whyLink}
                >
                  View all learning paths&nbsp;
                  <span aria-hidden="true">→</span>
                </Link>
              </aside>
            </div>
          </div>
        </section>
      )}

      {/* App Banner */}
      <AppBanner
        tone="dark"
        title="Walk your path, one step at a time, from your phone."
        text="Open your next step wherever you are, and learn in English or Hindi."
        screen="/figma/app-screen-path.png"
      />
    </>
    </HindiContent>
  );
}