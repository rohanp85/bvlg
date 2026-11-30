import "server-only";
import { CATEGORIES } from "@/content/categories";
import { STREAMS, type StreamSlug } from "@/content/streams";
import type {
  CatalogAudience,
  CatalogCourse,
  CatalogFormat,
  CatalogLanguage,
  CourseFormat,
  CourseSummary,
} from "./types";
import type { VacCourseSummary, VacFormat } from "./vacademy";
/* ------------------------------------------------------------------ */
/* Stream Mapping                                                      */
/* ------------------------------------------------------------------ */
export const LMS_STREAM_ALIASES: Record<string, StreamSlug> = {
  shastra: "scriptures-texts",
  bharat: "orbiting-bharat",
  shiksha: "education",
  swasthya: "health-ayurveda",
  dharma: "virtue-civilisation",
  kala: "skills-craft",
};
const STREAM_SLUGS = new Set<string>(
  STREAMS.map((stream) => stream.slug)
);
export function siteStreamSlug(
  lmsSlug: string | null | undefined
): StreamSlug | null {
  if (!lmsSlug) return null;
  const normalized = lmsSlug.trim().toLowerCase();
  const slug = LMS_STREAM_ALIASES[normalized] ?? normalized;
  return STREAM_SLUGS.has(slug)
    ? (slug as StreamSlug)
    : null;
}
/* ------------------------------------------------------------------ */
/* Category Mapping                                                    */
/* ------------------------------------------------------------------ */
export const LMS_CATEGORY_ALIASES: Record<string, string> = {
  "vedic-parenting": "holistic-parenting",
  gita: "bhagvad-gita",
  mandir: "india-of-temples",
  itihas: "true-history",
  "gurukul-shiksha": "gurukul-education",
  "ayurveda-shiksha": "ayurveda-subject-education",
  "vaidik-shikshan": "vedic-educational-methods",
  "katha-kathan": "story-telling",
  "bhartiya-khel": "indian-sports",
  khagol: "astronomy",
  chhanda: "chhanda-shastra",
  "traditional-arts": "handicraft",
  "traditional arts": "handicraft",
  handicrafts: "handicraft",
};
const LEVEL_CATEGORY_ALIASES: Record<string, string> = {
  "vedic parenting": "holistic-parenting",
  history: "true-history",
  bhagwadgeeta: "bhagvad-gita",
  "traditional arts": "handicraft",
  "पारंपरिक कलाएं": "handicraft",
};
/* ------------------------------------------------------------------ */
/* Website Category Lookup                                             */
/* ------------------------------------------------------------------ */
const CATEGORY_SLUGS = new Set<string>([
  ...CATEGORIES.map((category) => category.slug),
  ...STREAMS.flatMap((stream) =>
    stream.categories.map((category) => category.slug)
  ),
]);
const norm = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFC")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
const CATEGORY_BY_NAME = new Map<string, string>();
// Existing website categories.
for (const category of CATEGORIES) {
  CATEGORY_BY_NAME.set(norm(category.nameEn), category.slug);
  CATEGORY_BY_NAME.set(norm(category.nameHi), category.slug);
  CATEGORY_BY_NAME.set(norm(category.slug), category.slug);
}
// Categories belonging to website streams.
for (const stream of STREAMS) {
  for (const category of stream.categories) {
    CATEGORY_BY_NAME.set(norm(category.nameEn), category.slug);
    CATEGORY_BY_NAME.set(norm(category.nameHi), category.slug);
    CATEGORY_BY_NAME.set(norm(category.slug), category.slug);
  }
}
// Alternative category names.
for (const [name, slug] of Object.entries(LEVEL_CATEGORY_ALIASES)) {
  CATEGORY_BY_NAME.set(norm(name), slug);
}
for (const [alias, slug] of Object.entries(LMS_CATEGORY_ALIASES)) {
  CATEGORY_BY_NAME.set(norm(alias), slug);
}
/* ------------------------------------------------------------------ */
/* Category Slug Resolution                                            */
/* ------------------------------------------------------------------ */
export function siteCategorySlug(
  lmsSlug: string | null | undefined
): string | null {
  if (!lmsSlug) return null;
  const normalized = lmsSlug.trim().toLowerCase();
  const mapped =
    LMS_CATEGORY_ALIASES[normalized] ?? normalized;
  if (!mapped) return null;
  // Preserve known website categories.
  if (CATEGORY_SLUGS.has(mapped)) {
    return mapped;
  }
  // Preserve future Vacademy categories.
  // Only accept safe URL-friendly slugs.
  if (/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(mapped)) {
    return mapped;
  }
  return null;
}
export function categoryFromLevel(
  level: string | null | undefined
): string | null {
  if (!level) return null;
  const normalized = norm(level);
  return CATEGORY_BY_NAME.get(normalized) ?? null;
}
export function lmsCategorySlug(siteSlug: string): string {
  return (
    Object.entries(LMS_CATEGORY_ALIASES).find(
      ([, value]) => value === siteSlug
    )?.[0] ?? siteSlug
  );
}
/* ------------------------------------------------------------------ */
/* Category → Stream Ownership                                        */
/* ------------------------------------------------------------------ */
const STREAM_OF_CATEGORY = new Map<string, StreamSlug>();
for (const category of CATEGORIES) {
  STREAM_OF_CATEGORY.set(category.slug, category.stream);
}
for (const stream of STREAMS) {
  for (const category of stream.categories) {
    STREAM_OF_CATEGORY.set(category.slug, stream.slug);
  }
}
/* ------------------------------------------------------------------ */
/* Course Slug Overrides                                               */
/* ------------------------------------------------------------------ */
export const LMS_SLUG_OVERRIDES: Record<string, string> = {
  "2c01cac6-1ec3-493a-b962-34a4b9b6a5b3": "holistic-parenting-introduction",
  "ed29d0b5-9440-4e79-8091-d7642fd9a286": "holistic-parenting-basic-premise",
  "4374ca21-f979-4651-9fcc-38dc2a8683aa": "holistic-parenting-0-to-5-years",
  "42206d6a-28d1-47e3-aa34-9dc0756b3e56": "holistic-parenting-6-to-10-years",
  "c5ba28fb-9424-4712-8012-3e384f42c9d8": "holistic-parenting-11-to-15-years",
  "5e4163b0-59fd-4833-9cda-b0601352a4b0": "holistic-parenting-16-to-20-years",
  "c59a3aaf-f108-4567-a1a1-ff9231e83265": "swasthavritta-ebook",
  "46dd9295-0b6f-458a-be69-05edfe44f725": "gurukul-shiksha",
  "62bf0ed3-3183-40a5-8d7b-35946824f847": "tithi-darshika",
  "376ee0e7-4303-4ab7-ac57-179687cae8cf": "martand-the-unforgotten-sun-temple",
  // Hindi titles.
  "b593c9c3-4210-45e7-a1c0-58a4899910c6": "jyeshtheshwar-ek-prachin-shivalay",
  "8eb9a1f3-bf53-4e02-aaf0-8434a7b132f4": "maikalsuta-narmada-maiya-ke-darshan",
  "9027a9af-ea90-4c80-8d5c-06e81c2589f5": "martand-avismaraniya-surya-mandir",
  "686ced47-2f85-46e7-b982-5d5c106d1ccc": "dakshin-ki-ayodhya-madurantakam-eri-katha-ramar-mandir",
  "d9c4c1aa-9d5c-4b2e-baff-2a3a1739e572": "chennakeshava-mandir-somanathapura",
  "ff963293-951f-4b39-8ec6-fb343aeea37d": "vaidik-parenting-e-pustak",
  "1750f895-5219-4b51-903e-93d271694653": "swasth-rahne-ke-liye-swasthya-ke-siddhant",
  "3435365e-6a9e-4496-94d8-171fd71a2eb7": "garbha-vigyan-encyclopedia-hindi",
  "a104bc45-adc9-4698-a074-f61b61c4ad79": "gurukul-shiksha-hindi",
  "3a9646d4-8cc3-4b17-a751-d14ebe685704": "vaidik-parenting-moolbhoot-aadhar",
  "df27b404-848f-4528-896c-471d51983e7d": "vaidik-parenting-parichay",
  "1ea4e12f-5e01-4c69-bbaa-2b8ff9159d4a": "vaidik-parenting-0-5-varsh",
  "21e5a3d3-8794-43c7-bd58-f13439450b5d": "vaidik-parenting-6-10-varsh",
  "ea936600-3f6b-4e1b-8f8e-448e6784da7e": "vaidik-parenting-11-15-varsh",
  "1817b0b2-5096-4f05-a3f8-04b8a0abe2d0": "vaidik-parenting-16-20-varsh",
  "1e00c806-2eee-42bc-b8be-4070cb133c60": "swadheen-rashtra-ki-paradheen-mansikta",
  "463ec8e6-92f1-4c0e-945d-2670ae7d8f42": "kaashi",
  "ffa7f8d1-4f12-4373-8018-4a9decbc1624": "geetayan",
  "621f78e7-8d7e-4528-807e-ae4c18a99fb3": "gadar",
  "212026a8-8251-4315-ab08-b5c399d1ae16": "mitramela",
  "6c10d627-f232-4563-8c76-84eba4cfa712": "jhansi-files",
};
/* ------------------------------------------------------------------ */
/* Format Mapping                                                      */
/* ------------------------------------------------------------------ */
const FORMAT_RULES: Array<[RegExp, CatalogFormat]> = [
  [/e-?\s?learn/i, "e-learning"],
  [/e-?\s?book/i, "e-books"],
  [/audio/i, "audio-book"],
  [/live/i, "live-sessions"],
  [/film|animation/i, "short-film-animation"],
  [/video/i, "video"],
  [/article|essay/i, "articles-essays"],
  [/merch/i, "merchandise"],
];
export function siteFormats(
  formats: VacFormat[],
  tags: string[] = []
): CatalogFormat[] {
  const texts = formats.length
    ? formats.flatMap((format) => [
        `${format.key} ${format.label}`,
      ])
    : tags;
  const output: CatalogFormat[] = [];
  for (const text of texts) {
    const match = FORMAT_RULES.find(([regex]) => regex.test(text));
    if (match && !output.includes(match[1])) {
      output.push(match[1]);
    }
  }
  return output;
}
export const siteFormat = (
  formats: VacFormat[],
  tags: string[] = []
) => siteFormats(formats, tags)[0] ?? null;
const FORMAT_PILL: Record<CatalogFormat, string> = {
  "e-learning": "E-Learning",
  "e-books": "E-book",
  "live-sessions": "Live session",
  video: "Video",
  "short-film-animation": "Animation",
  "articles-essays": "Articles - essays",
  merchandise: "Merchandise",
  "audio-book": "Audio Book",
};
/* ------------------------------------------------------------------ */
/* Language Mapping                                                    */
/* ------------------------------------------------------------------ */
function siteLanguage(
  code: string,
  label: string
): CatalogLanguage | null {
  const text = `${code} ${label}`.toLowerCase();
  if (/\bhi\b|hindi|हिन्दी|हिंदी/.test(text)) return "hi";
  if (/\ben\b|english/.test(text)) return "en";
  return null;
}
/* ------------------------------------------------------------------ */
/* Audience Mapping                                                    */
/* ------------------------------------------------------------------ */
const AUDIENCE_TAG_MAP: Record<string, CatalogAudience> = {
  parents: "parents",
  "for parents": "parents",

  // norm() removes apostrophes and punctuation from Vacademy tags.
  "for women s health": "womens-health",
  "women s health": "womens-health",
  "womens health": "womens-health",
  "womens-health": "womens-health",

  students: "students",
  "for students": "students",

  teachers: "teachers",
  "for teachers": "teachers",
};

function getCourseAudiences(tags: string[]): CatalogAudience[] {
  const audiences = tags
    .map((tag) => norm(tag))
    .map((tag) => AUDIENCE_TAG_MAP[tag])
    .filter(
      (audience): audience is CatalogAudience => Boolean(audience)
    );

  return [...new Set(audiences)];
}

const DEVANAGARI = /[ऀ-ॿ]/;
const LATIN = /[A-Za-z]/;
/* ------------------------------------------------------------------ */
/* Course Slugs                                                        */
/* ------------------------------------------------------------------ */
export function slugify(title: string): string {
  return title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/g, "");
}
const shortId = (id: string) =>
  id
    .replace(/[^A-Za-z0-9]/g, "")
    .slice(-8)
    .toLowerCase();
/* ------------------------------------------------------------------ */
/* Mapping Report                                                      */
/* ------------------------------------------------------------------ */
export interface MapReport {
  unmappedStreams: Set<string>;
  unmappedFormats: Set<string>;
}
/* ------------------------------------------------------------------ */
/* Catalogue Mapper                                                    */
/* ------------------------------------------------------------------ */
export function mapCatalogue(
  list: VacCourseSummary[],
  report?: MapReport
): CatalogCourse[] {
  const output: CatalogCourse[] = [];
  const used = new Set<string>();
  list.forEach((course, index) => {
    /*
     * Categories are taken from the actual Vacademy category field.
     * Tags are not treated as categories because tags can contain
     * language, format and audience values.
     */
    const categoryCandidates = [
      siteCategorySlug(course.category?.slug),
      categoryFromLevel(course.category?.label),
      ...course.variants.map((variant) =>
        categoryFromLevel(variant.level)
      ),
    ];
    const categories = [
      ...new Set(
        categoryCandidates.filter(
          (slug): slug is string => Boolean(slug)
        )
      ),
    ];
    // Resolve stream from Vacademy or known category ownership.
    const stream =
      siteStreamSlug(course.stream?.slug) ??
      categories
        .map((category) => STREAM_OF_CATEGORY.get(category))
        .find((value): value is StreamSlug => Boolean(value)) ??
      null;
    if (!stream) {
      report?.unmappedStreams.add(
        `${course.stream?.slug ?? "(no stream)"}: ${course.title}`
      );
      return;
    }
    // Format mapping.
    const formats = siteFormats(course.formats, course.tags);
    const format = formats[0];
    if (!format) {
      report?.unmappedFormats.add(
        `${course.title} [${course.tags.join(",") || "no tags"}]`
      );
    }
    // Language mapping.
    const declared = course.languages
      .map((language) =>
        siteLanguage(language.code, language.label)
      )
      .filter(
        (language): language is CatalogLanguage =>
          Boolean(language)
      );
    const languages: CatalogLanguage[] = declared.length
      ? [...new Set(declared)]
      : [
          DEVANAGARI.test(course.title) &&
          !LATIN.test(course.title)
            ? "hi"
            : "en",
        ];
    // Audience mapping from Vacademy tags.
    const audiences = getCourseAudiences(course.tags);
    // Stable course slug.
    let slug =
      LMS_SLUG_OVERRIDES[course.id] ??
      (LATIN.test(course.title) ? slugify(course.title) : "");
    if (!slug || used.has(slug)) {
      slug = slug
        ? `${slug}-${shortId(course.id)}`
        : shortId(course.id) || course.id;
    }
    used.add(slug);
    const price = course.price;
    output.push({
      id: course.id,
      slug,
      title: course.title,
      titleIsHindi:
        DEVANAGARI.test(course.title) &&
        !LATIN.test(course.title),
      summary: course.subtitle ?? "",
      stream,
      categories,
      format: format ?? "e-learning",
      formatLabel: formats
        .map((item) => FORMAT_PILL[item])
        .join(" · "),
      languages,
      audiences,
      priceInr: price ? Math.round(price.amount) : null,
      comparePriceInr: price?.compare_at_amount ?? null,
      priceFrom: price?.varies ?? false,
      availability: course.availability,
      enrolUrl: course.url,
      image: course.image_url ?? "/course-placeholder.svg",
      popularityRank: index + 1,
      publishedAt: course.created_at ?? "",
    });
  });
  return output;
}
/* ------------------------------------------------------------------ */
/* Homepage Summary                                                    */
/* ------------------------------------------------------------------ */
const HOME_FORMAT: Partial<Record<CatalogFormat, CourseFormat>> = {
  "e-learning": "E-Learning",
  "e-books": "E-book",
  "short-film-animation": "Animation",
  "live-sessions": "Live session",
};
export function toCourseSummary(
  course: CatalogCourse
): CourseSummary {
  return {
    id: course.id,
    slug: course.slug,
    title: course.title,
    summary: course.summary,
    stream: course.stream,
    languages:
      course.languages
        .map((language) =>
          language === "hi" ? "Hindi" : "English"
        )
        .join(" & ") || "",
    format:
      HOME_FORMAT[course.format] ??
      (course.formatLabel as CourseFormat),
    priceInr: course.priceInr,
    priceFrom: course.priceFrom,
    availability: course.availability,
    image: course.image,
    tags: [],
  };
}
/* ------------------------------------------------------------------ */
/* Website Naming                                                      */
/* ------------------------------------------------------------------ */
const SITE_NAMING: Array<[RegExp, string]> = [
  [/\bVedic Parenting\b/g, "Holistic Parenting"],
];
const UNTOUCHED_KEYS = new Set([
  "id",
  "course_id",
  "url",
  "image_url",
  "canonical_url",
  "embed_url",
  "slug",
  "code",
]);
export function applySiteNaming<T>(
  value: T,
  key = ""
): T {
  if (typeof value === "string") {
    if (UNTOUCHED_KEYS.has(key)) return value;
    return SITE_NAMING.reduce(
      (result, [regex, replacement]) =>
        result.replace(regex, replacement),
      value as string
    ) as T;
  }
  if (Array.isArray(value)) {
    return value.map((item) =>
      applySiteNaming(item, key)
    ) as T;
  }
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(
        ([property, item]) => [
          property,
          applySiteNaming(item, property),
        ]
      )
    ) as T;
  }
  return value;
}
