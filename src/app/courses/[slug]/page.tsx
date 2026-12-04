
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { Suspense } from "react";
import { headers } from "next/headers";
import { CourseTabs } from "@/components/course-page/CourseTabs";
import { EnrolForm } from "@/components/course-page/EnrolForm";
import { EnrolNotice } from "@/components/course-page/EnrolNotice";
import { PreviewButton } from "@/components/course-page/PreviewButton";
import { CatalogCard } from "@/components/course/CatalogCard";
import { AppBanner } from "@/components/home/AppBanner";
import { StreamIcon } from "@/components/layout/StreamIcon";

import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Arrow } from "@/components/ui/Button";

import { getStream } from "@/content/streams";
import { buildCourseView, translateCourseViewToHindi } from "@/lib/course-detail";
import { getCatalogue, getLmsCourseDetail } from "@/lib/lms";
import { isRemote } from "@/lib/format";
import { getLocalizedAlternates } from "@/lib/i18n/server";

import styles from "@/components/course-page/CoursePage.module.css";

export const instant = false;

/**
 * Generate static course routes from the LMS catalogue.
 */
export async function generateStaticParams() {
  const { courses } = await getCatalogue();

  return courses.length
    ? courses.map((course) => ({
        slug: course.slug,
      }))
    : [{ slug: "__none__" }];
}

/**
 * Load course data from the catalogue and Vacademy.
 */
async function load(slug: string) {
  const { courses } = await getCatalogue();

  const course = courses.find((item) => item.slug === slug);

  if (!course) {
    return null;
  }

  const lms = course.id
    ? await getLmsCourseDetail(course.id)
    : null;

  const view = buildCourseView(course, courses, lms);

  return {
    view,
    lms,
  };
}

/**
 * Course page SEO metadata.
 */
export async function generateMetadata({
  params,
}: PageProps<"/courses/[slug]">): Promise<Metadata> {
  const { slug } = await params;

  const loaded = await load(slug);

  if (!loaded) {
    return {};
  }

  const { view, lms } = loaded;
  const isHindi = (await headers()).get("x-site-locale") === "hi";
  const localizedView = isHindi ? await translateCourseViewToHindi(view) : view;

  const title = localizedView.course.title;
  const description = isHindi
    ? localizedView.subtitle
    : lms?.detail.seo.description || view.subtitle;
  const image = lms?.detail.seo.image_url || view.heroImage;

  return {
    title,
    description,
    alternates: await getLocalizedAlternates(`/courses/${slug}`),
    openGraph: {
      title,
      description,
      images: [image],
    },
  };
}

/**
 * Course detail page.
 *
 * Figma:
 * Course page – E-learning (124:3747)
 * Course page – E-book (124:4235)
 */
export default async function CoursePage({
  params,
}: PageProps<"/courses/[slug]">) {
  const { slug } = await params;

  const loaded = await load(slug);

  if (!loaded) {
    // Support old links using Vacademy course IDs.
    const { courses } = await getCatalogue();

    const byId = courses.find(
      (course) => course.id && course.id === slug,
    );

    if (byId) {
      permanentRedirect(`/courses/${byId.slug}`);
    }

    notFound();
  }

  const { lms } = loaded;
  const requestHeaders = await headers();
  const isHindi = requestHeaders.get("x-site-locale") === "hi";
  const view = isHindi
    ? await translateCourseViewToHindi(loaded.view)
    : loaded.view;

  const { course } = view;

  const stream = getStream(course.stream);

  const site =
    process.env.NEXT_PUBLIC_SITE_URL ?? "";

  /**
   * Schema.org structured data.
   * Use Vacademy's structured data when available.
   * The course page URL always points to our website.
   */
  const jsonLd =
    lms?.detail.structured_data &&
    Object.keys(lms.detail.structured_data).length
      ? {
          ...lms.detail.structured_data,
          url: `${site}/courses/${course.slug}`,
        }
      : {
          "@context": "https://schema.org",

          "@type":
            view.template === "e-book"
              ? "Book"
              : "Course",

          name: course.title,
          description: view.subtitle,
          url: `${site}/courses/${course.slug}`,

          inLanguage:
            course.languages[0] === "hi"
              ? "hi"
              : "en",

          ...(view.template === "e-book"
            ? {
                bookFormat:
                  "https://schema.org/EBook",

                author: {
                  "@type": "Organization",
                  name: "Brahm Varchas",
                },
              }
            : {
                provider: {
                  "@type": "Organization",
                  name: "Brahm Varchas",
                  sameAs: site || undefined,
                },
              }),

          ...(course.priceInr !== null
            ? {
                offers: {
                  "@type": "Offer",
                  price: course.priceInr,
                  priceCurrency: "INR",
                  availability:
                    "https://schema.org/InStock",

                  url:
                    course.enrolUrl ??
                    `${site}/courses/${course.slug}`,
                },
              }
            : {}),
        };

  /**
   * Course enrolment card.
   */
  const enrolCard = (
    <div className={styles.enrolCard} id="enrol">
      <p
        className={`${styles.cardPrice} ${
          view.free ? styles.priceFree : ""
        }`}
      >
        {view.price}
      </p>

      <EnrolForm
        slug={course.slug}
        label={view.ctaLabel}
      />

      <EnrolNotice />

      <span
        className={styles.rule}
        aria-hidden="true"
      />

      <p className={styles.cardEyebrow}>
        {view.includesTitle}
      </p>

      <dl className={styles.includes}>
        {view.includes.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>

      {view.next && (
        <Link
          href={view.next.href}
          className={styles.next}
        >
          <span className={styles.cardEyebrow}>
            {isHindi ? "श्रृंखला में अगला" : "NEXT IN THE SERIES"}
          </span>

          <span className={styles.nextTitle}>
            {view.next.title}
          </span>

          <span className={styles.nextMeta}>
            {view.next.meta}&nbsp;
            <Arrow />
          </span>
        </Link>
      )}
    </div>
  );

  return (
    <>
      {/* Schema.org structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(
            /</g,
            "\\u003c",
          ),
        }}
      />

      {/* Breadcrumb */}
      <div className={styles.crumbBar}>
        <div className="wrap">
          <Breadcrumb
            items={[
              {
                label: isHindi ? "मुख्य पृष्ठ" : "Home",
                href: isHindi ? "/hi" : "/",
              },
              {
                label: isHindi ? "पाठ्यक्रम" : "Courses",
                href: isHindi ? "/hi/courses" : "/courses",
              },
              {
                label: view.streamLabel,
                href: isHindi
                  ? `/hi/courses?stream=${course.stream}`
                  : `/courses?stream=${course.stream}`,
              },
              {
                label: course.title,
              },
            ]}
          />
        </div>
      </div>

      {/* Course hero section */}
      <section
        className={styles.hero}
        aria-labelledby="course-title"
      >
        <div className={`wrap ${styles.heroInner}`}>
          {/* Course image */}
          <div
            className={`${styles.media} ${
              view.heroIsCover
                ? styles.mediaCover
                : ""
            }`}
          >
            <Image
              src={view.heroImage}
              unoptimized={isRemote(view.heroImage)}
              alt={
                view.heroIsCover
                  ? isHindi ? `${course.title} ई-पुस्तक कवर` : `${course.title} E-book cover`
                  : ""
              }
              fill
              preload
              sizes="(max-width: 1023px) 100vw, 520px"
              className={styles.mediaImg}
            />

            {view.previewVideoUrl && (
              <PreviewButton
                videoUrl={view.previewVideoUrl}
                embed={view.previewIsEmbed}
                title={course.title}
              />
            )}
          </div>

          {/* Course information */}
          <div className={styles.heroCopy}>
            <p className={styles.streamRow}>
              <StreamIcon
                stream={stream}
                size={28.8}
              />

              <span className={styles.streamLabel}>
                {view.streamLabel}
              </span>

              <span className={styles.formatPill}>
                {view.formatName}
              </span>
            </p>

            <h1
              id="course-title"
              className={styles.title}
              lang={
                course.titleIsHindi
                  ? "hi"
                  : undefined
              }
            >
              {course.title}
            </h1>

            <p className={styles.subtitle}>
              {view.subtitle}
            </p>

            {/* Course facts */}
            {view.facts.length > 0 && (
              <dl className={styles.facts}>
                {view.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className={styles.fact}
                  >
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            {/* Course price and enrolment */}
            <div className={styles.priceBox}>
              <div className={styles.priceText}>
                <p
                  className={`${styles.heroPrice} ${
                    view.free
                      ? styles.priceFree
                      : ""
                  }`}
                >
                  {view.price}
                </p>

                {view.priceNote && (
                  <p className={styles.priceNote}>
                    {view.priceNote}
                  </p>
                )}
              </div>

              <EnrolForm
                slug={course.slug}
                label={view.ctaLabel}
                className={styles.heroCta}
              />
            </div>

            {/* Course series navigation */}
            {view.series && (
              <nav
                className={styles.series}
                aria-label={isHindi ? `${view.series.name} श्रृंखला` : `${view.series.name} series`}
              >
                <p className={styles.seriesTitle}>
                  {isHindi
                    ? `${view.series.name} श्रृंखला का भाग`
                    : `PART OF THE ${view.series.name.toUpperCase()}${
                    /\bseries$/i.test(view.series.name)
                      ? ""
                      : " SERIES"
                  }`}
                </p>

                <ol className={styles.seriesChips}>
                  {view.series.steps.map((step) => (
                    <li key={step.number}>
                      {step.current ? (
                        <span
                          className={`${styles.chip} ${styles.chipOn}`}
                          aria-current="page"
                        >
                          {`${step.number}  ${step.label}`}
                        </span>
                      ) : step.href ? (
                        <Link
                          href={step.href}
                          className={styles.chip}
                        >
                          {`${step.number}  ${step.label}`}
                        </Link>
                      ) : (
                        <span
                          className={`${styles.chip} ${styles.chipSoon}`}
                          title={isHindi ? "जल्द आ रहा है" : "Coming soon"}
                        >
                          {`${step.number}  ${step.label}`}
                        </span>
                      )}
                    </li>
                  ))}
                </ol>
              </nav>
            )}
          </div>
        </div>
      </section>

      {/* Course description, content, language and other tabs */}
      <Suspense fallback={null}>
  <CourseTabs
    tabs={view.tabs}
    aboutTitle={view.aboutTitle}
    aside={enrolCard}
  />
</Suspense> 

      {/* Related courses */}
      {view.related.length > 0 && (
        <section
          className={styles.related}
          aria-labelledby="related-title"
        >
          <div
            className={`wrap ${styles.relatedInner}`}
          >
            <div className={styles.relatedHead}>
              <h2
                id="related-title"
                className={styles.relatedTitle}
              >
                {isHindi ? "आपको ये भी पसंद आ सकते हैं" : "You may also like"}
              </h2>

              <Link
                href={isHindi ? "/hi/courses" : "/courses"}
                className={styles.relatedLink}
              >
                {isHindi ? "सभी पाठ्यक्रम देखें" : "View all courses"}&nbsp;
                <Arrow />
              </Link>
            </div>

            <ul className={styles.relatedGrid}>
              {view.related.map((relatedCourse) => (
                <li key={relatedCourse.slug}>
                  <CatalogCard course={relatedCourse} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* App banner */}
      <AppBanner
        tone="dark"
        title={isHindi ? "अपने फ़ोन से, एक-एक कदम आगे बढ़ते हुए अपनी अध्ययन यात्रा जारी रखें।" : "Walk your path, one step at a time, from your phone."}
        text={isHindi ? "जहाँ भी हों, अगला चरण खोलें और हिंदी या अंग्रेज़ी में सीखें।" : "Open your next step wherever you are, and learn in English or Hindi."}
        screen="/figma/app-screen-path.png"
      />
    </>
  );
}
