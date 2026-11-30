
import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { sanityClient } from "@/lib/sanity";
import { STREAMS } from "@/content/streams";

import { CATALOGUE_FIXTURES } from "./catalogue-fixtures";
import { DESIGN_FIXTURE_COURSES } from "./fixtures";

import {
  applySiteNaming,
  mapCatalogue,
  toCourseSummary,
  siteCategorySlug,
  categoryFromLevel,
  type MapReport,
} from "./map";

import type {
  CatalogResult,
  CourseListResult,
  CourseSummary,
} from "./types";

import {
  getCourse,
  getCourseOutline,
  listAllCourses,
  listStreams,
  readVacademyConfig,
  type VacCourseDetail,
  type VacOutline,
} from "./vacademy";

export type {
  CatalogCourse,
  CatalogResult,
  CourseSummary,
  CourseListResult,
} from "./types";

export { isVacademyConfigured } from "./vacademy";

/* ------------------------------------------------------------------ */
/* Fixtures                                                            */
/* ------------------------------------------------------------------ */

export function fixturesAllowed(): boolean {
  return (
    process.env.NODE_ENV !== "production" ||
    process.env.LMS_ALLOW_DESIGN_FIXTURES === "true"
  );
}

/* ------------------------------------------------------------------ */
/* Main Catalogue                                                      */
/* ------------------------------------------------------------------ */

export async function getCatalogue(): Promise<CatalogResult> {
  "use cache";

  cacheLife("minutes");
  cacheTag("lms-catalogue");

  const config = readVacademyConfig();

  if (config) {
    const report: MapReport = {
      unmappedStreams: new Set(),
      unmappedFormats: new Set(),
    };

    const courses = mapCatalogue(
      applySiteNaming(await listAllCourses(config)),
      report
    );

    if (report.unmappedStreams.size || report.unmappedFormats.size) {
      console.warn(
        `[lms] Vacademy courses not fully mapped. Streams left out: ${
          [...report.unmappedStreams].join(", ") || "none"
        }.` +
          ` Formats defaulted to e-learning: ${
            [...report.unmappedFormats].join(" | ") || "none"
          }.` +
          " See src/lib/lms/map.ts."
      );
    }

    return {
      source: "vacademy",
      courses,
      asOf: Date.now(),
      popularityKnown: false,
    };
  }

  return {
    source: "design-fixture",
    courses: fixturesAllowed() ? CATALOGUE_FIXTURES : [],
    asOf: Date.now(),
    popularityKnown: true,
  };
}

/* ------------------------------------------------------------------ */
/* Dynamic Course Categories                                           */
/* ------------------------------------------------------------------ */

export interface CourseFilterCategory {
  slug: string;
  nameHi: string;
  nameEn: string;
  count: number;
}

export async function getCourseCategories(): Promise<CourseFilterCategory[]> {
  "use cache";

  cacheLife("minutes");
  cacheTag("lms-catalogue");

  const config = readVacademyConfig();

  if (!config) {
    return [];
  }

  // Fetch category structure and courses directly from Vacademy.
  const [{ streams }, allCourses] = await Promise.all([
    listStreams(config),
    listAllCourses(config),
  ]);

  const categoryMap = new Map<
    string,
    {
      slug: string;
      nameHi: string;
      nameEn: string;
    }
  >();

  // Existing website labels are fallbacks only.
  const siteCategoryBySlug = new Map(
    STREAMS.flatMap((stream) =>
      stream.categories.map((category) => [
        category.slug,
        {
          nameHi: category.nameHi,
          nameEn: category.nameEn,
        },
      ] as const)
    )
  );

  /**
   * Extract Hindi and English labels from API text.
   */
  const getHindiLabel = (...values: (string | null | undefined)[]) => {
    return (
      values.find(
        (value) =>
          value && /[\u0900-\u097F]/.test(value)
      ) ?? ""
    );
  };

  const getEnglishLabel = (...values: (string | null | undefined)[]) => {
    return (
      values.find(
        (value) =>
          value && /[A-Za-z]/.test(value)
      ) ?? ""
    );
  };

  /**
   * Add or update a category.
   *
   * Priority:
   * 1. Vacademy API labels
   * 2. Existing API labels
   * 3. Website labels as fallback
   * 4. Slug as final English fallback
   *
   * Unknown category slugs are preserved.
   */
  const addCategory = (
    rawSlug: string | null | undefined,
    nameHi?: string | null,
    nameEn?: string | null
  ) => {
    if (!rawSlug?.trim()) return;

    const slug =
      siteCategorySlug(rawSlug) ??
      categoryFromLevel(nameEn) ??
      categoryFromLevel(nameHi);

    if (!slug) return;

    const existing = categoryMap.get(slug);
    const siteCategory = siteCategoryBySlug.get(slug);

    const hindiLabel = getHindiLabel(
      nameHi,
      nameEn,
      existing?.nameHi,
      siteCategory?.nameHi
    );

    const englishLabel = getEnglishLabel(
      nameEn,
      nameHi,
      existing?.nameEn,
      siteCategory?.nameEn
    );

    categoryMap.set(slug, {
      slug,

      nameHi:
        hindiLabel ||
        existing?.nameHi ||
        siteCategory?.nameHi ||
        "",

      nameEn:
        englishLabel ||
        existing?.nameEn ||
        siteCategory?.nameEn ||
        slug.replace(/-/g, " "),
    });
  };

  /* -------------------------------------------------------------- */
  /* 1. Categories directly from Vacademy streams                   */
  /* -------------------------------------------------------------- */

  for (const stream of streams) {
    for (const category of stream.categories) {
      addCategory(
        category.slug,
        category.label,
        category.subtitle
      );
    }
  }

  /* -------------------------------------------------------------- */
  /* 2. Categories assigned directly to courses                    */
  /* -------------------------------------------------------------- */

  for (const course of allCourses) {
    if (course.category?.slug) {
      const label = course.category.label ?? "";

      addCategory(
        course.category.slug,
        getHindiLabel(label),
        getEnglishLabel(label)
      );
    }

    /* ------------------------------------------------------------ */
    /* 3. Known category names found in course tags                 */
    /* ------------------------------------------------------------ */

    for (const tag of course.tags) {
      const matchedCategory = categoryFromLevel(tag);

      if (matchedCategory) {
        addCategory(matchedCategory, tag, tag);
      }
    }

    /* ------------------------------------------------------------ */
    /* 4. Categories identified through batch/variant levels        */
    /* ------------------------------------------------------------ */

    for (const variant of course.variants) {
      const levelCategory = categoryFromLevel(variant.level);

      if (levelCategory) {
        addCategory(levelCategory);
      }
    }
  }

  /* -------------------------------------------------------------- */
  /* 5. Calculate counts from mapped Vacademy courses               */
  /* -------------------------------------------------------------- */

  const mappedCourses = mapCatalogue(
    applySiteNaming(allCourses)
  );

  const countMap = new Map<string, number>();

  for (const course of mappedCourses) {
    for (const categorySlug of course.categories) {
      countMap.set(
        categorySlug,
        (countMap.get(categorySlug) ?? 0) + 1
      );
    }
  }

  /* -------------------------------------------------------------- */
  /* 6. Return unique categories sorted by course count             */
  /* -------------------------------------------------------------- */

  return Array.from(categoryMap.values())
    .map((category) => ({
      ...category,
      count: countMap.get(category.slug) ?? 0,
    }))
    .sort((a, b) => b.count - a.count);
}

/* ------------------------------------------------------------------ */
/* Featured Courses                                                    */
/* ------------------------------------------------------------------ */

export async function getFeaturedCourses(): Promise<CourseListResult> {
  const config = readVacademyConfig();

  if (config) {
    const { courses } = await getCatalogue();

    return {
      source: "vacademy",
      courses: courses.slice(0, 4).map(toCourseSummary),
    };
  }

  return {
    source: "design-fixture",
    courses: fixturesAllowed() ? DESIGN_FIXTURE_COURSES : [],
  };
}

/* ------------------------------------------------------------------ */
/* Sanity Homepage Featured Courses                                    */
/* ------------------------------------------------------------------ */

interface SanityFeaturedCourse {
  courseId: string;
  isActive?: boolean;
  customTitle?: string;
  customDescription?: string;
  customThumbnailUrl?: string;
}

interface SanityHomeSettings {
  courses?: SanityFeaturedCourse[];
}

export async function getHomeFeaturedCourses(): Promise<CourseListResult> {
  "use cache";

  cacheLife("minutes");
  cacheTag("lms-catalogue", "home-featured-courses");

  const [catalogue, settings] = await Promise.all([
    getCatalogue(),

    sanityClient.fetch<SanityHomeSettings | null>(`
      *[_type == "homeFeaturedCourses"]
        | order(_updatedAt desc)[0] {
          courses[] {
            courseId,
            isActive,
            customTitle,
            customDescription,
            "customThumbnailUrl": customThumbnail.asset->url
          }
        }
    `),
  ]);

  // Preserve existing homepage behaviour if settings are not published.
  if (!settings) {
    return getFeaturedCourses();
  }

  const selectedCourses = (settings.courses ?? [])
    .filter((item) => item.isActive !== false && item.courseId)
    .slice(0, 4);

  const courses: CourseSummary[] = selectedCourses.flatMap((item) => {
    const catalogueCourse = catalogue.courses.find(
      (course) => course.id === item.courseId
    );

    // Ignore deleted, unpublished or unmapped Vacademy courses.
    if (!catalogueCourse) return [];

    const summary = toCourseSummary(catalogueCourse);

    return [
      {
        ...summary,
        title: item.customTitle?.trim() || summary.title,
        summary: item.customDescription?.trim() || summary.summary,
        image: item.customThumbnailUrl || summary.image,
      },
    ];
  });

  return {
    source: catalogue.source,
    courses,
  };
}

/* ------------------------------------------------------------------ */
/* Single Catalogue Course                                             */
/* ------------------------------------------------------------------ */

export async function getCatalogCourse(slugOrId: string) {
  const { courses } = await getCatalogue();

  return (
    courses.find((course) => course.slug === slugOrId) ??
    courses.find((course) => course.id && course.id === slugOrId) ??
    null
  );
}

/* ------------------------------------------------------------------ */
/* LMS Course Detail                                                   */
/* ------------------------------------------------------------------ */

export interface LmsCourseDetail {
  detail: VacCourseDetail;
  outline: VacOutline | null;
}


export async function getLmsCourseDetail(
  id: string
): Promise<LmsCourseDetail | null> {
  "use cache";

  cacheLife("minutes");
  cacheTag("lms-catalogue");

  const config = readVacademyConfig();

  if (!config || !id) return null;

  const [detailResult, outlineResult] = await Promise.allSettled([
    getCourse(config, id),
    getCourseOutline(config, id),
  ]);

  // If course detail fails, use the existing catalogue data.
  if (detailResult.status === "rejected") {
    console.warn(
      `[lms] Course detail unavailable for ${id}:`,
      detailResult.reason
    );

    return null;
  }

  const detail = detailResult.value;

  if (!detail) return null;

  // Outline is optional. Its failure should not break the course page.
  let outline: VacOutline | null = null;

  if (outlineResult.status === "fulfilled") {
    outline = outlineResult.value;
  } else {
    console.warn(
      `[lms] Course outline unavailable for ${id}:`,
      outlineResult.reason
    );
  }

  return {
    detail: applySiteNaming(detail),
    outline: applySiteNaming(outline),
  };
}


/* ------------------------------------------------------------------ */
/* Price                                                               */
/* ------------------------------------------------------------------ */

export function formatPrice(priceInr: number | null): string {
  if (priceInr === null) return "See price";
  if (priceInr <= 0) return "Free";

  return `₹${priceInr.toLocaleString("en-IN")}`;
}
