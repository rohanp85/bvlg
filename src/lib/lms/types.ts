
import type { StreamSlug } from "@/content/streams";

export type CourseFormat =
  | "E-Learning"
  | "E-book"
  | "live-online"
  | "Animation"
  | "Live session"
  | (string & {});

export interface CourseSummary {
  /** LMS course id (Vacademy). Empty for design fixtures. */
  id: string;
  slug: string;
  title: string;
  summary: string;
  stream: StreamSlug;
  /** Colour of the short bar under the title; defaults to the stream accent. */
  accent?: string;
  /** Colour of the Devanagari stream name on the card. */
  streamHiColor?: string;
  languages: string;
  format: CourseFormat;
  /** Price in whole rupees; 0 means free; null = not on sale / hidden. Always taken from the LMS in production. */
  priceInr: number | null;
  priceFrom?: boolean;
  availability?: "available" | "coming_soon" | "not_started" | "closed";
  image: string;
  tags: Array<"popular" | "new" | "beginner">;
}

export type LmsSource = "vacademy" | "design-fixture";

export interface CourseListResult {
  source: LmsSource;
  courses: CourseSummary[];
}

/* ------------------------------------------------------------------ */
/* Catalogue (Courses page, course pages, category pages)              */
/* ------------------------------------------------------------------ */

/** Filter values for the FORMAT group (Figma 1:165). Also used in /courses?format=… links. */
export type CatalogFormat =
  | "e-learning"
  | "e-books"
  | "live-sessions"
  | "video"
  | "short-film-animation"
  | "articles-essays"
  | "merchandise"
  | "audio-book";

export type CatalogLanguage = "en" | "hi";

export type CatalogAudience =
  | "parents"
  | "womens-health"
  | "students"
  | "teachers";

export interface CatalogCourse {
  /** LMS course id (Vacademy). Empty for design fixtures. */
  id: string;
  slug: string;
  title: string;
  /** Title written in Devanagari (used instead of `title` when the course is Hindi-only). */
  titleIsHindi?: boolean;
  summary: string;
  /** Optional Devanagari note shown after the language chips (e.g. the Hindi course name). */
  hindiNote?: string;
  stream: StreamSlug;
  /** Category slugs (see content/categories.ts). */
  categories: string[];
  format: CatalogFormat;
  /** Text on the format pill over the image, exactly as authored ("E-Learning · Live"). */
  formatLabel: string;
  languages: CatalogLanguage[];
  audiences: CatalogAudience[];

  /**
   * Whole rupees; 0 = free. Authoritative value always comes from the LMS.
   * null = no price to show: not on sale yet (`availability`) or prices hidden by the institute.
   */
  priceInr: number | null;

  /** Higher list price to show struck through (LMS `compare_at_amount`). */
  comparePriceInr?: number | null;

  /** Editions on sale have different prices: show "From" the lowest. */
  priceFrom?: boolean;

  /** LMS availability; absent for design fixtures (treated as available). */
  availability?: "available" | "coming_soon" | "not_started" | "closed";

  /** Hosted LMS course page where enrolment, cart and checkout happen. Used exactly as returned. */
  enrolUrl?: string | null;

  image: string;

  /**
   * Enrolment rank, 1 = most enrolled (dev notes: Popular = sort by enrolments). The Vacademy
   * catalogue API has no enrolment counts, so for live data this is the catalogue's own order and
   * `CatalogResult.popularityKnown` is false.
   */
  popularityRank: number;

  /** ISO date the course was published (dev notes: New = last 60 days). */
  publishedAt: string;

  /**
   * Verified live-session date for the Resources page.
   * Null or undefined means no verified date is available and the UI should show "TBA".
   * This is separate from publishedAt, which is the course creation/publication date.
   */
  sessionDate?: string | null;
}

export interface CatalogResult {
  source: LmsSource;
  courses: CatalogCourse[];

  /** When this catalogue snapshot was taken (ms). Used for "New" (last 60 days) so it is stable per cache entry. */
  asOf: number;

  /** True only when `popularityRank` reflects enrolments (fixtures); drives "Most popular" and "Bestseller". */
  popularityKnown: boolean;
}
