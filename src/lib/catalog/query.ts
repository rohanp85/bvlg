
/**
 * Courses page query model: URL <-> filter state, faceted filtering and sorting.
 *
 * Rules:
 * - OR within a filter group, AND across groups.
 * - Stream tabs set ?stream={slug}; All clears it.
 * - Search matches title, description and category.
 * - Categories support dynamic Vacademy slugs.
 * - Popular sorts by popularityRank.
 * - Bestseller = top 3 courses by popularityRank.
 * - New = courses published within the last 60 days.
 */

import { CATEGORIES } from "@/content/categories";
import { STREAMS, type StreamSlug } from "@/content/streams";
import type {
  CatalogAudience,
  CatalogCourse,
  CatalogFormat,
  CatalogLanguage,
} from "@/lib/lms/types";

export type SortKey =
  | "popular"
  | "newest"
  | "oldest"
  | "price-asc"
  | "price-desc"
  | "rating"
  | "name-asc"
  | "name-desc";

export type PriceKey = "free" | "paid";

export interface CatalogQuery {
  q: string;
  stream: StreamSlug | null;
  price: PriceKey[];
  lang: CatalogLanguage[];
  format: CatalogFormat[];
  category: string[];
  audience: CatalogAudience[];
  sort: SortKey;
  isNew: boolean;
  bestseller: boolean;
  under1000: boolean;
}

export type FacetGroup =
  | "price"
  | "lang"
  | "format"
  | "category"
  | "audience";

/* ----------------------------- Default query ----------------------------- */

export const EMPTY_QUERY: CatalogQuery = {
  q: "",
  stream: null,
  price: [],
  lang: [],
  format: [],
  category: [],
  audience: [],
  sort: "popular",
  isNew: false,
  bestseller: false,
  under1000: false,
};

/* ----------------------------- Filter options ----------------------------- */

export const FORMAT_OPTIONS: Array<{
  value: CatalogFormat;
  label: string;
}> = [
  { value: "e-learning", label: "Interactive, self-paced E-learning" },
  { value: "e-books", label: "E-books" },
  { value: "live-sessions", label: "Live sessions" },
  { value: "video", label: "Video" },
  { value: "short-film-animation", label: "Short film / Animation" },
  { value: "articles-essays", label: "Articles-essays" },
  { value: "merchandise", label: "Merchandise (in collaboration)" },
  { value: "audio-book", label: "Audio Book" },
];

export const PRICE_OPTIONS: Array<{
  value: PriceKey;
  label: string;
}> = [
  { value: "free", label: "Free" },
  { value: "paid", label: "Paid" },
];

export const LANGUAGE_OPTIONS: Array<{
  value: CatalogLanguage;
  label: string;
}> = [
  { value: "en", label: "English" },
  { value: "hi", label: "Hindi" },
];

export const AUDIENCE_OPTIONS: Array<{
  value: CatalogAudience;
  label: string;
}> = [
  { value: "parents", label: "Parents" },
  { value: "womens-health", label: "Women's health" },
  { value: "students", label: "Students" },
  { value: "teachers", label: "Teachers" },
];

/* ----------------------------- Sorting options ----------------------------- */

export const SORT_OPTIONS: Array<{
  value: SortKey;
  label: string;
  sentence: string;
}> = [
  {
    value: "newest",
    label: "Newest",
    sentence: "Sorted by newest",
  },
  {
    value: "oldest",
    label: "Oldest",
    sentence: "Sorted by oldest",
  },
  {
    value: "price-asc",
    label: "Price: Low to High",
    sentence: "Sorted by price, low to high",
  },
  {
    value: "price-desc",
    label: "Price: High to Low",
    sentence: "Sorted by price, high to low",
  },
  {
    value: "rating",
    label: "Rating",
    sentence: "Sorted by rating",
  },
  {
    value: "name-asc",
    label: "Name A-Z",
    sentence: "Sorted by name A-Z",
  },
  {
    value: "name-desc",
    label: "Name Z-A",
    sentence: "Sorted by name Z-A",
  },
  {
    value: "popular",
    label: "Most popular",
    sentence: "Sorted by popularity",
  },
];

const NEW_WINDOW_DAYS = 60;
const BESTSELLER_COUNT = 3;

/* ----------------------------- URL mapping ----------------------------- */

function list<T extends string>(
  params: URLSearchParams,
  key: string,
  allowed: readonly T[],
): T[] {
  const raw = params.get(key);

  if (!raw || raw === "all") return [];

  const allowedValues = new Set(allowed);

  return [...new Set(raw.split(","))]
    .map((value) => value.trim())
    .filter(
      (value): value is T => allowedValues.has(value as T),
    );
}

/**
 * Dynamic category parser.
 *
 * Unlike the old static CATEGORY_SLUGS list, this accepts
 * new valid category slugs coming from Vacademy.
 */
function dynamicCategoryList(
  params: URLSearchParams,
): string[] {
  const raw = params.get("category");

  if (!raw || raw === "all") return [];

  return [
    ...new Set(
      raw
        .split(",")
        .map((value) => value.trim().toLowerCase())
        .filter((value) =>
          /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value),
        ),
    ),
  ];
}

const STREAM_SLUGS = STREAMS.map((stream) => stream.slug);

const SORT_KEYS = new Set<SortKey>(
  SORT_OPTIONS.map((option) => option.value),
);

export function parseQuery(params: URLSearchParams): CatalogQuery {
  const stream = params.get("stream");
  const sort = params.get("sort");

  return {
    q: (params.get("q") ?? "").slice(0, 120),

    stream:
      stream && (STREAM_SLUGS as string[]).includes(stream)
        ? (stream as StreamSlug)
        : null,

    // No price filter is selected by default.
    price: params.has("price")
      ? list(params, "price", ["free", "paid"] as const)
      : [],

    lang: list(params, "lang", ["en", "hi"] as const),

    format: list(
      params,
      "format",
      FORMAT_OPTIONS.map((option) => option.value),
    ),

    // Dynamic category slugs are accepted here.
    category: dynamicCategoryList(params),

    audience: list(
      params,
      "for",
      AUDIENCE_OPTIONS.map((option) => option.value),
    ),

    sort:
      sort && SORT_KEYS.has(sort as SortKey)
        ? (sort as SortKey)
        : "popular",

    isNew: params.get("new") === "1",
    bestseller: params.get("bestseller") === "1",
    under1000: params.get("under") === "1000",
  };
}

export function toSearchString(query: CatalogQuery): string {
  const params = new URLSearchParams();

  if (query.q) params.set("q", query.q);

  if (query.stream) params.set("stream", query.stream);

  if (query.price.length) {
    params.set("price", query.price.join(","));
  }

  if (query.lang.length) {
    params.set("lang", query.lang.join(","));
  }

  if (query.format.length) {
    params.set("format", query.format.join(","));
  }

  if (query.category.length) {
    params.set("category", query.category.join(","));
  }

  if (query.audience.length) {
    params.set("for", query.audience.join(","));
  }

  if (query.sort !== "popular") {
    params.set("sort", query.sort);
  }

  if (query.isNew) params.set("new", "1");

  if (query.bestseller) params.set("bestseller", "1");

  if (query.under1000) params.set("under", "1000");

  const search = params.toString();

  return search ? `?${search}` : "";
}

/* ----------------------------- View state ----------------------------- */

export function isUnfiltered(query: CatalogQuery): boolean {
  return (
    !query.q &&
    !query.stream &&
    !query.price.length &&
    !query.lang.length &&
    !query.format.length &&
    !query.category.length &&
    !query.audience.length &&
    !query.isNew &&
    !query.bestseller &&
    !query.under1000
  );
}

/* ----------------------------- New courses ----------------------------- */

export function isNewCourse(
  course: CatalogCourse,
  now: number,
): boolean {
  const published = Date.parse(course.publishedAt);

  return (
    Number.isFinite(published) &&
    now >= published &&
    now - published <= NEW_WINDOW_DAYS * 86_400_000
  );
}

/* ----------------------------- Bestseller logic ----------------------------- */

function bestsellerSlugs(
  courses: CatalogCourse[],
): Set<string> {
  return new Set(
    [...courses]
      .sort(
        (a, b) => a.popularityRank - b.popularityRank,
      )
      .slice(0, BESTSELLER_COUNT)
      .map((course) => course.slug),
  );
}

/* ----------------------------- Search ----------------------------- */

function matchesSearch(
  course: CatalogCourse,
  query: string,
): boolean {
  const needle = query.trim().toLowerCase();

  if (!needle) return true;

  const categoryText = course.categories
    .map((slug) => {
      const category = CATEGORIES.find(
        (item) => item.slug === slug,
      );

      // Include dynamic slugs even if they are not in static CATEGORIES.
      return category
        ? `${category.nameEn} ${category.nameHi} ${slug.replace(/-/g, " ")}`
        : slug.replace(/-/g, " ");
    })
    .join(" ");

  const searchableText = `
    ${course.title}
    ${course.summary}
    ${course.hindiNote ?? ""}
    ${categoryText}
  `.toLowerCase();

  return needle
    .split(/\s+/)
    .every((word) => searchableText.includes(word));
}

/* ----------------------------- Matching ----------------------------- */

interface MatchContext {
  now: number;
  bestsellers: Set<string>;
}

function matches(
  course: CatalogCourse,
  query: CatalogQuery,
  context: MatchContext,
  skip?: FacetGroup | "stream",
): boolean {
  if (!matchesSearch(course, query.q)) return false;

  if (
    skip !== "stream" &&
    query.stream &&
    course.stream !== query.stream
  ) {
    return false;
  }

  if (skip !== "price" && query.price.length) {
    const priceType: PriceKey =
      course.priceInr === 0 ? "free" : "paid";

    if (!query.price.includes(priceType)) return false;
  }

  if (
    skip !== "lang" &&
    query.lang.length &&
    !query.lang.some((language) =>
      course.languages.includes(language),
    )
  ) {
    return false;
  }

  if (
    skip !== "format" &&
    query.format.length &&
    !query.format.includes(course.format)
  ) {
    return false;
  }

  if (
    skip !== "category" &&
    query.category.length &&
    !query.category.some((category) =>
      course.categories.includes(category),
    )
  ) {
    return false;
  }

  if (
    skip !== "audience" &&
    query.audience.length &&
    !query.audience.some((audience) =>
      course.audiences.includes(audience),
    )
  ) {
    return false;
  }

  if (query.isNew && !isNewCourse(course, context.now)) {
    return false;
  }

  if (
    query.bestseller &&
    !context.bestsellers.has(course.slug)
  ) {
    return false;
  }

  if (
    query.under1000 &&
    (course.priceInr === null || course.priceInr >= 1000)
  ) {
    return false;
  }

  return true;
}

/* ----------------------------- Sorting logic ----------------------------- */

const priceKey = (course: CatalogCourse): number =>
  course.priceInr ?? Number.POSITIVE_INFINITY;

type CourseWithRating = CatalogCourse & {
  rating?: number | null;
};

function sortCourses(
  courses: CatalogCourse[],
  sort: SortKey,
): CatalogCourse[] {
  const result = [...courses];

  switch (sort) {
    case "newest":
      return result.sort((a, b) => {
        const dateA = Date.parse(a.publishedAt);
        const dateB = Date.parse(b.publishedAt);

        return (
          (Number.isFinite(dateB) ? dateB : -Infinity) -
          (Number.isFinite(dateA) ? dateA : -Infinity)
        );
      });

    case "oldest":
      return result.sort((a, b) => {
        const dateA = Date.parse(a.publishedAt);
        const dateB = Date.parse(b.publishedAt);

        return (
          (Number.isFinite(dateA) ? dateA : Infinity) -
          (Number.isFinite(dateB) ? dateB : Infinity)
        );
      });

    case "price-asc":
      return result.sort(
        (a, b) => priceKey(a) - priceKey(b),
      );

    case "price-desc":
      return result.sort((a, b) => {
        const priceA = priceKey(a);
        const priceB = priceKey(b);

        // Courses without prices stay at the end.
        if (!Number.isFinite(priceA)) return 1;
        if (!Number.isFinite(priceB)) return -1;

        return priceB - priceA;
      });

    case "rating":
      return result.sort((a, b) => {
        const ratingA =
          (a as CourseWithRating).rating ?? -1;
        const ratingB =
          (b as CourseWithRating).rating ?? -1;

        return ratingB - ratingA;
      });

    case "name-asc":
      return result.sort((a, b) =>
        a.title.localeCompare(b.title, undefined, {
          sensitivity: "base",
        }),
      );

    case "name-desc":
      return result.sort((a, b) =>
        b.title.localeCompare(a.title, undefined, {
          sensitivity: "base",
        }),
      );

    case "popular":
    default:
      return result.sort(
        (a, b) => a.popularityRank - b.popularityRank,
      );
  }
}

/* ----------------------------- Catalogue result ----------------------------- */

export interface CatalogResultView {
  results: CatalogCourse[];

  counts: Record<
    FacetGroup,
    Record<string, number>
  >;

  streamCounts: Record<string, number>;
}

export function runQuery(
  courses: CatalogCourse[],
  query: CatalogQuery,
  now: number,
): CatalogResultView {
  const context: MatchContext = {
    now,
    bestsellers: bestsellerSlugs(courses),
  };

  const filteredCourses = courses.filter((course) =>
    matches(course, query, context),
  );

  const results = sortCourses(
    filteredCourses,
    query.sort,
  );

  const counts: CatalogResultView["counts"] = {
    price: {},
    lang: {},
    format: {},
    category: {},
    audience: {},
  };

  const facet = (
    group: FacetGroup,
    valuesOf: (course: CatalogCourse) => string[],
  ) => {
    for (const course of courses) {
      if (!matches(course, query, context, group)) {
        continue;
      }

      for (const value of valuesOf(course)) {
        counts[group][value] =
          (counts[group][value] ?? 0) + 1;
      }
    }
  };

  facet("price", (course) => [
    course.priceInr === 0 ? "free" : "paid",
  ]);

  facet("lang", (course) => course.languages);

  facet("format", (course) => [course.format]);

  facet("category", (course) => course.categories);

  facet("audience", (course) => course.audiences);

  const streamCounts: Record<string, number> = {
    all: 0,
  };

  for (const course of courses) {
    if (!matches(course, query, context, "stream")) {
      continue;
    }

    streamCounts.all += 1;

    streamCounts[course.stream] =
      (streamCounts[course.stream] ?? 0) + 1;
  }

  return {
    results,
    counts,
    streamCounts,
  };
}

/* ----------------------------- Toggle filters ----------------------------- */

export function toggleValue<G extends FacetGroup>(
  query: CatalogQuery,
  group: G,
  value: string,
): CatalogQuery {
  const current = query[group] as string[];

  const next = current.includes(value)
    ? current.filter((item) => item !== value)
    : [...current, value];

  return {
    ...query,
    [group]: next,
  };
}
