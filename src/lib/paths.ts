/**
 * Resolves CMS learning paths against the LMS catalogue: titles and prices come from the LMS when the
 * course is published there; totals are computed from the steps (never typed in by hand).
 */
import { LEARNING_PATHS, pathHref, type LearningPath } from "@/content/paths";
import { getStream } from "@/content/streams";
import { formatInr } from "@/lib/format";
import type { CatalogCourse } from "@/lib/lms/types";

export interface PathStepView {
  number: number;
  title: string;
  titleIsHindi: boolean;
  short: string;
  /** True when the CMS gives a short stage name (e.g. "0 to 5 years") */
  hasShort: boolean;
  format: string;
  priceInr: number | null;
  free: boolean;
  comingSoon: boolean;
  /** "E-Learning · ₹251", "Animation · Free", "Coming soon" */
  meta: string;
  href: string | null;
  /** Available language-specific course pages, verified against the live catalogue. */
  languageHrefs?: { en?: string; hi?: string };
}

export interface PathView {
  path: LearningPath;
  href: string;
  /** "VIRTUE | CIVILISATION  ·  6 STEPS  ·  ENGLISH & HINDI" (rendered uppercase) */
  metaLine: string;
  steps: PathStepView[];
  total: string;
  totalNote: string;
  allFree: boolean;
  firstFree: boolean;
  firstStepHref: string | null;
}

const WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
const word = (n: number) => WORDS[n] ?? String(n);

export function buildPathView(path: LearningPath, catalogue: CatalogCourse[]): PathView {
  const bySlug = new Map(catalogue.map((c) => [c.slug, c]));
  const steps: PathStepView[] = path.steps.map((s, i) => {
    const englishCourse = s.slug ? bySlug.get(s.slug) : undefined;
    const hindiCourse = s.hindiSlug ? bySlug.get(s.hindiSlug) : undefined;
    // Prefer English for the displayed card details, but still link directly to Hindi if it is
    // the only published edition. Never offer a language that is absent from the catalogue.
    const course = englishCourse ?? hindiCourse;
    const languageHrefs = s.hindiSlug
      ? {
          ...(englishCourse ? { en: `/courses/${englishCourse.slug}` } : {}),
          ...(hindiCourse ? { hi: `/courses/${hindiCourse.slug}` } : {}),
        }
      : undefined;
    const priceInr = course ? course.priceInr : s.priceInr;
    const comingSoon = priceInr === null;
    const free = priceInr !== null && priceInr <= 0;
    return {
      number: i + 1,
      title: course?.title ?? s.title,
      titleIsHindi: course ? Boolean(course.titleIsHindi) : Boolean(s.titleIsHindi),
      short: s.short ?? s.title,
      hasShort: Boolean(s.short),
      format: s.format,
      priceInr,
      free,
      comingSoon,
      meta: comingSoon ? "Coming soon" : `${s.format} · ${formatInr(priceInr)}`,
      href: course ? `/courses/${course.slug}` : null,
      ...(languageHrefs && Object.keys(languageHrefs).length ? { languageHrefs } : {}),
    };
  });

  const available = steps.filter((s) => !s.comingSoon);
  const sum = available.reduce((t, s) => t + (s.priceInr ?? 0), 0);
  const allFree = available.length > 0 && available.every((s) => s.free) && available.length === steps.length;
  const firstFree = steps[0]?.free ?? false;
  const n = steps.length;

  let totalNote: string;
  if (allFree) totalNote = n > 1 ? "Every step is free" : "This step is free";
  else if (available.length < n) totalNote = "Total of available steps";
  else totalNote = `Total of all ${word(n)} steps`;

  const streams = path.streams.map((s) => getStream(s).shortEn).join(" + ");
  return {
    path,
    href: pathHref(path),
    metaLine: `${streams}  ·  ${n} step${n === 1 ? "" : "s"}  ·  ${path.languagesLabel}`,
    steps,
    total: allFree ? "Free" : formatInr(sum),
    totalNote,
    allFree,
    firstFree,
    firstStepHref: steps[0]?.href ?? null,
  };
}

export function buildAllPathViews(catalogue: CatalogCourse[]): PathView[] {
  return LEARNING_PATHS.map((p) => buildPathView(p, catalogue));
}
