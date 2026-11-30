
import type { Metadata } from "next";
import { Suspense } from "react";
import { headers } from "next/headers";

import {
  CourseCatalog,
  CourseCatalogFallback,
} from "@/components/courses/CourseCatalog";

import { SidebarAppCta } from "@/components/courses/SidebarAppCta";
import { HelpBand } from "@/components/ui/HelpBand";

import {
  getCatalogue,
  getCourseCategories,
} from "@/lib/lms";
import { translateContentToHindi } from "@/lib/translation/content";

export const metadata: Metadata = {
  title: "All courses",
  description:
    "E-learning courses, E-books, live sessions, videos and short films across six knowledge streams, in English and Hindi.",
  alternates: {
    canonical: "/courses",
  },
};

/** Figma "Courses – All Courses page" (1:36). */
async function CoursesContent() {
  const locale = (await headers()).get("x-bv-locale");
  const isHindi = locale === "hi";

  const [
    { courses: sourceCourses, asOf, popularityKnown },
    sourceCategories,
  ] = await Promise.all([
    getCatalogue(),
    getCourseCategories(),
  ]);

  const [courses, categories] = isHindi
    ? await Promise.all([
        translateContentToHindi(sourceCourses),
        translateContentToHindi(sourceCategories),
      ])
    : [sourceCourses, sourceCategories];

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
        title={isHindi ? await translateContentToHindi("Not sure which course is right for you?") : "Not sure which course is right for you?"}
        text={isHindi ? await translateContentToHindi("Answer one question about where you are in life and we'll suggest where to begin.") : "Answer one question about where you are in life and we'll suggest where to begin."}
        primary={{
          label: isHindi ? await translateContentToHindi("Find your path") : "Find your path",
          href: "/learning-paths",
        }}
        secondary={{
          label: isHindi ? await translateContentToHindi("Talk to us") : "Talk to us",
          href: "/contact",
        }}
      />
    </>
  );
}


/** Keep request-time locale access inside a Suspense boundary for Cache Components. */
export default function CoursesPage() {
  return (
    <Suspense fallback={<CourseCatalogFallback courses={[]} asOf={null} popularityKnown={false} categories={[]} />}>
      <CoursesContent />
    </Suspense>
  );
}
