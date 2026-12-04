
import type { Metadata } from "next";
import { Suspense } from "react";

import {
  CourseCatalog,
  CourseCatalogFallback,
} from "@/components/courses/CourseCatalog";

import { SidebarAppCta } from "@/components/courses/SidebarAppCta";
import { getLocalizedAlternates, getSiteLocale } from "@/lib/i18n/server";
import { HelpBand } from "@/components/ui/HelpBand";

import {
  getCatalogue,
  getCourseCategories,
} from "@/lib/lms";

export async function generateMetadata(): Promise<Metadata> {
  const isHindi = (await getSiteLocale()) === "hi";
  return {
    title: isHindi ? "सभी पाठ्यक्रम" : "All courses",
    description: isHindi
      ? "छह ज्ञान धाराओं में ऑनलाइन पाठ्यक्रम, ई-पुस्तकें, लाइव सत्र, वीडियो और लघु फिल्में।"
      : "E-learning courses, E-books, live sessions, videos and short films across six knowledge streams, in English and Hindi.",
    alternates: await getLocalizedAlternates("/courses"),
  };
}

/** Figma "Courses – All Courses page" (1:36). */
export default async function CoursesPage() {
  const [
    { courses, asOf, popularityKnown },
    categories,
  ] = await Promise.all([
    getCatalogue(),
    getCourseCategories(),
  ]);

  const sidebar = <SidebarAppCta />;

  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: courses.map((course, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${process.env.NEXT_PUBLIC_SITE_URL ?? ""}/courses/${course.slug}`,
      name: course.title,
    })),
  };

  return (
    <>
      {courses.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(itemList),
          }}
        />
      )}

      {/* The unfiltered catalogue is prerendered for SEO.
          Filters and search hydrate from the URL. */}
      <Suspense
        fallback={
          <CourseCatalogFallback
            courses={courses}
            asOf={asOf}
            popularityKnown={popularityKnown}
            categories={categories}
            sidebarFooter={sidebar}
          />
        }
      >
        <CourseCatalog
          courses={courses}
          asOf={asOf}
          popularityKnown={popularityKnown}
          categories={categories}
          sidebarFooter={sidebar}
        />
      </Suspense>

      <HelpBand
        title="Not sure which course is right for you?"
        text="Answer one question about where you are in life and we'll suggest where to begin."
        primary={{
          label: "Find your path",
          href: "/learning-paths",
        }}
        secondary={{
          label: "Talk to us",
          href: "/contact",
        }}
      />
    </>
  );
}
