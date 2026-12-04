
/**
 * Builds the course page view model from LMS catalogue data plus optional CMS copy.
 * Templates: E-book pages use the E-book template; everything else uses the
 * E-learning template (live sessions are a variant of it).
 *
 * Instructor / Author profiles are loaded dynamically from Vacademy.
 */

import {
  COURSE_DETAILS,
  type CourseDetailContent,
} from "@/content/course-details";

import { CATEGORIES } from "@/content/categories";
import { findSeriesForCourse } from "@/content/series";
import { getStream } from "@/content/streams";
import { coursePrice, isFree } from "@/lib/format";
import { localizeHref } from "@/lib/i18n/dictionary";

import {
  htmlToItems,
  htmlToParagraphs,
  htmlToText,
  textToParagraphs,
} from "@/lib/lms/html";

import type { LmsCourseDetail } from "@/lib/lms";
import type {
  CatalogCourse,
  CatalogFormat,
} from "@/lib/lms/types";

export type CourseTemplate = "e-learning" | "e-book";

export interface Fact {
  label: string;
  value: string;
}

export interface Lesson {
  title: string;
  type: string;
  minutes?: number;
  previewUrl?: string;
}

/**
 * Dynamic instructor / author profile from Vacademy.
 */
export interface InstructorProfile {
  name: string;
  subtitle?: string;
  bio?: string;
  image?: string;
}

export interface CourseTab {
  id: string;
  label: string;
  paragraphs?: string[];

  /** Sanitised LMS HTML, used for rich-text course descriptions. */
  html?: string;

  /** Language panel: text with an inline Devanagari name. */
  languageText?: {
    before: string;
    hindi?: string;
    after?: string;
  };

  lessons?: Lesson[];
  lessonsNote?: string;
  checklist?: string[];
  faq?: Array<{ q: string; a: string }>;

  /** Dynamic profiles from Vacademy. */
  instructors?: InstructorProfile[];
}

export interface CourseView {
  course: CatalogCourse;
  template: CourseTemplate;
  streamLabel: string;
  formatName: string;
  subtitle: string;
  heroImage: string;
  heroIsCover: boolean;
  previewVideoUrl?: string;

  /** previewVideoUrl is a YouTube / Vimeo player URL (iframe). */
  previewIsEmbed: boolean;

  facts: Fact[];
  price: string;
  free: boolean;
  priceNote?: string;
  ctaLabel: string;
  includesTitle: string;
  includes: Fact[];

  series: null | {
    name: string;
    steps: Array<{
      number: number;
      label: string;
      href: string | null;
      current: boolean;
    }>;
  };

  next: null | {
    title: string;
    meta: string;
    href: string;
  };

  tabs: CourseTab[];
  aboutTitle: string;
  related: CatalogCourse[];
}

const FORMAT_NAMES: Record<CatalogFormat, string> = {
  "e-learning": "Interactive E-learning",
  "e-books": "E-book",
  "live-sessions": "Live session",
  video: "Video",
  "short-film-animation": "Short film / Animation",
  "articles-essays": "Article / essay",
  merchandise: "Merchandise",
  "audio-book": "Audio Book",
};

/** Short format word used in the Next in the series section. */
const FORMAT_SHORT: Record<CatalogFormat, string> = {
  ...FORMAT_NAMES,
  "e-learning": "E-Learning",
};

function languageOf(course: CatalogCourse): string {
  // Each language edition is its own course unit.
  return course.languages[0] === "hi" ? "Hindi" : "English";
}

/** Ignore DEFAULT placeholders when displaying subject/module labels. */
const realName = (n: string | null) =>
  n && n.trim().toUpperCase() !== "DEFAULT" ? n : null;

/**
 * Converts duration in minutes into a readable format.
 *
 * Examples:
 * 45  -> 45m
 * 60  -> 1h
 * 90  -> 1h 30m
 * 120 -> 2h
 */
function formatDuration(minutes?: number | null): string | undefined {
  if (
    typeof minutes !== "number" ||
    !Number.isFinite(minutes) ||
    minutes <= 0
  ) {
    return undefined;
  }

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (hours && remainingMinutes) {
    return `${hours}h ${remainingMinutes}m`;
  }

  if (hours) {
    return `${hours}h`;
  }

  return `${remainingMinutes}m`;
}

/**
 * Creates instructor / author profiles from Vacademy.
 *
 * Priority:
 * 1. Vacademy authors (complete profile information).
 * 2. Vacademy instructors (name and profile image fallback).
 *
 * CMS instructor information is intentionally not used here.
 */
function getVacademyInstructorProfiles(
  lms: LmsCourseDetail | null,
): InstructorProfile[] {
  if (!lms) {
    return [];
  }

  const authors = lms.detail.authors ?? [];
  const instructors = lms.detail.instructors ?? [];

  const profiles: InstructorProfile[] = authors.length
    ? authors.map((author) => ({
        name: author.name,
        subtitle: author.subtitle ?? undefined,
        bio: htmlToText(author.bio_html ?? "") || undefined,
        image: author.image_url ?? undefined,
      }))
    : instructors.map((instructor) => ({
        name: instructor.name,
        image: instructor.image_url ?? undefined,
      }));

  return profiles.filter(
    (profile) => Boolean(profile.name?.trim()),
  );
}

/**
 * Course copy from the LMS record.
 * Title, description, lessons, duration, price and language come from the LMS.
 * Instructor and author names prioritize Vacademy over CMS.
 */
function fromLms(
  lms: LmsCourseDetail,
  cms: CourseDetailContent | undefined,
  language: string,
): CourseDetailContent {
  const d = lms.detail;

  const description = [
    ...(d.description_text
      ? textToParagraphs(d.description_text)
      : htmlToParagraphs(d.description_html)),
    ...(d.about_text
      ? textToParagraphs(d.about_text)
      : htmlToParagraphs(d.about_html)),
    ...htmlToParagraphs(d.why_learn_html),
  ];

  // Select the matching language level, with first-level fallback.
  const level =
    lms.outline?.levels.find((l) =>
      (l.level ?? "").toLowerCase().includes(language.toLowerCase()),
    ) ?? lms.outline?.levels[0];

  /** Convert Vacademy slide types into readable display labels. */
  const SLIDE_TYPE: Record<string, string> = {
    video: "Video",
    html_video: "Video",
    scorm: "Interactive (SCORM)",
    document: "PDF",
    audio: "Audio",
    quiz: "Quiz",
    question: "Question",
    assignment: "Assignment",
    assessment: "Test",
    video_question: "Video",
  };

  /**
   * Extract chapters and slides from Vacademy.
   * Normal chapters display their chapter name.
   * DEFAULT chapters display their slide names instead.
   */
  const lessons: Lesson[] =
    level?.subjects.flatMap((sub) =>
      sub.modules.flatMap((module) =>
        module.chapters.flatMap((chapter) => {
          const isDefault =
            chapter.name?.trim().toUpperCase() === "DEFAULT";

          if (isDefault) {
            return (chapter.slides ?? [])
              .filter((slide) => slide.name?.trim())
              .map((slide) => ({
                title: slide.name,
                type:
                  (slide.type &&
                    SLIDE_TYPE[slide.type.toLowerCase()]) ||
                  "",
              }));
          }

          if (!chapter.name?.trim()) {
            return [];
          }

          return [
            {
              title: chapter.name,
              type:
                realName(module.name) ??
                realName(sub.name) ??
                "",
            },
          ];
        }),
      ),
    ) ?? [];

  const author = d.authors?.[0];
  const instructor = d.instructors?.[0];

  // Vacademy is the primary source for author / instructor names.
  const person = author?.name ?? instructor?.name;

  const preview = d.preview_video;

  const faq = d.faqs
    .map((f) => ({
      q: f.question,
      a: htmlToText(f.answer_html),
    }))
    .filter((f) => f.q && f.a);

  const whoShould = htmlToItems(d.who_should_learn_html);

  return {
    ...cms,

    subtitle: cms?.subtitle ?? (d.subtitle || undefined),

    previewVideoUrl:
      preview?.embed_url ??
      (preview?.kind === "url" ? preview.url : undefined) ??
      cms?.previewVideoUrl,

    mode:
      d.mode === "live"
        ? "Live"
        : d.mode === "self_paced"
          ? "Self-paced"
          : cms?.mode,

    // Dynamic duration from Vacademy API.
    // Falls back to CMS duration if LMS duration is unavailable.
    duration:
      formatDuration(d.duration_minutes) ?? cms?.duration,

    description: description.length
      ? description
      : (cms?.description ?? []),

    // Use actual LMS lessons; don't show stale CMS lessons when the
    // Vacademy outline has no published content.
    lessons,

    tableOfContents: lessons,

    faq: faq.length ? faq : cms?.faq,

    whoShould: cms?.whoShould?.length
      ? cms.whoShould
      : whoShould,

    // Vacademy name takes priority over CMS instructor details.
    instructor: person ?? cms?.instructor,

    author: person ?? cms?.author,

    // Biography is sourced from Vacademy.
    instructorBio:
      htmlToText(author?.bio_html ?? "") || undefined,
  };
}

export function buildCourseView(
  course: CatalogCourse,
  catalogue: CatalogCourse[],
  lms: LmsCourseDetail | null = null,
): CourseView {
  const cmsCopy: CourseDetailContent | undefined =
    COURSE_DETAILS[course.slug];

  const cms: CourseDetailContent | undefined = lms
    ? fromLms(lms, cmsCopy, languageOf(course))
    : cmsCopy;

  const template: CourseTemplate =
    course.format === "e-books" ? "e-book" : "e-learning";

  const stream = getStream(course.stream);
  const formatName = FORMAT_NAMES[course.format];
  const free = isFree(course);
  const language = languageOf(course);

  const categoryName = course.categories
    .map((s) => CATEGORIES.find((c) => c.slug === s)?.nameEn)
    .find(Boolean);

  const bySlug = new Map(catalogue.map((c) => [c.slug, c]));

  /*
   * Keep the original LMS HTML for the Description tab.
   * htmlToParagraphs() is still used for plain-text fallbacks and other
   * components that intentionally render plain text.
   *
   * The LMS HTML must be sanitised before being passed to the browser.
   */
  const descriptionHtml = lms
    ? [
        lms.detail.description_html,
        lms.detail.about_html,
        lms.detail.why_learn_html,
      ]
        .filter(
          (html): html is string =>
            typeof html === "string" && html.trim().length > 0,
        )
        .join("\n")
    : undefined;

  const facts: Fact[] = (
    template === "e-book"
      ? [
          { label: "Author", value: cms?.author ?? "" },
          { label: "Language", value: language },
          { label: "Format", value: formatName },
          { label: "Category", value: categoryName ?? "" },
        ]
      : [
          { label: "Mode", value: cms?.mode ?? "" },
          { label: "Language", value: language },
          { label: "Format", value: formatName },
          { label: "Duration", value: cms?.duration ?? "" },
        ]
  ).filter((f) => f.value);

  const includes: Fact[] = (
    template === "e-book"
      ? [
          { label: "Format", value: formatName },
          { label: "Language", value: language },
          { label: "Author", value: cms?.author ?? "" },
          { label: "Category", value: categoryName ?? "" },
        ]
      : [
          { label: "Format", value: formatName },
          { label: "Duration", value: cms?.duration ?? "" },
          { label: "Language", value: language },
          { label: "Instructor", value: cms?.instructor ?? "" },
        ]
  ).filter((f) => f.value);

  // Series navigation and Next in the series.
  // A series can contain Hindi and English editions. Only show steps
  // that match the language of the currently opened course.
  const found = findSeriesForCourse(course.slug);

  let series: CourseView["series"] = null;
  let next: CourseView["next"] = null;

  const currentLanguageCode =
    course.languages[0] ?? (language === "Hindi" ? "hi" : "en");

  const hasCurrentLanguage = (item: CatalogCourse) =>
    item.languages.includes(currentLanguageCode);

  const lmsSeries = lms?.detail.series;

  if (lmsSeries && lmsSeries.steps.length > 1) {
    const byId = new Map(
      catalogue
        .filter((c) => c.id)
        .map((c) => [c.id, c]),
    );

    // Filter the Vacademy series itself, not just the separate related list.
    const matchingLmsSteps = lmsSeries.steps.filter((st) => {
      const stepCourse = byId.get(st.course_id);
      return stepCourse
        ? hasCurrentLanguage(stepCourse)
        : st.current;
    });

    const matchingCourses = matchingLmsSteps.map((st) =>
      byId.get(st.course_id),
    );

    const index = matchingLmsSteps.findIndex((st) => st.current);

    if (matchingLmsSteps.length > 1) {
      series = {
        name: lmsSeries.name,
        steps: matchingLmsSteps.map((st, i) => ({
          number: i + 1,
          label: st.title,
          href: matchingCourses[i]
            ? `/courses/${matchingCourses[i]!.slug}`
            : null,
          current: st.current,
        })),
      };

      const nextCourse =
        index >= 0 ? matchingCourses[index + 1] : undefined;

      if (nextCourse) {
        next = {
          title: nextCourse.title,
          meta: `${FORMAT_SHORT[nextCourse.format]}  ·  ${coursePrice(nextCourse)}  ·  View`,
          href: `/courses/${nextCourse.slug}`,
        };
      }
    }
  } else if (found) {
    // Apply the same language rule to the local/CMS series fallback.
    // Keep unlisted CMS steps because their language cannot be inferred
    // from the catalogue; known courses must match the current language.
    const matchingFallbackSteps = found.series.steps.filter((step) => {
      if (step.slug === course.slug) return true;

      const stepCourse = bySlug.get(step.slug);
      return !stepCourse || hasCurrentLanguage(stepCourse);
    });

    const currentIndex = matchingFallbackSteps.findIndex(
      (step) => step.slug === course.slug,
    );

    if (matchingFallbackSteps.length > 1) {
      series = {
        name: found.series.name,
        steps: matchingFallbackSteps.map((step, i) => ({
          number: i + 1,
          label: step.label,
          href: bySlug.has(step.slug)
            ? `/courses/${step.slug}`
            : null,
          current: step.slug === course.slug,
        })),
      };

      const nextStep =
        currentIndex >= 0
          ? matchingFallbackSteps[currentIndex + 1]
          : undefined;
      const nextCourse = nextStep
        ? bySlug.get(nextStep.slug)
        : undefined;

      if (nextCourse) {
        next = {
          title: nextCourse.title,
          meta: `${FORMAT_SHORT[nextCourse.format]}  ·  ${coursePrice(nextCourse)}  ·  View`,
          href: `/courses/${nextCourse.slug}`,
        };
      }
    }
  }

  // Language tab content.
  const kind = template === "e-book" ? "E-book" : "course";

  const otherLang = language === "English" ? "Hindi" : "English";

  const languageText: CourseTab["languageText"] =
    course.hindiNote && language === "English"
      ? {
          before: `This ${kind} is in English. The Hindi ${kind}, `,
          hindi: course.hindiNote,
          after: ", is a separate course unit.",
        }
      : course.languages.length > 1
        ? {
            before: `This ${kind} is in ${language}. The ${otherLang} edition is a separate course unit.`,
          }
        : {
            before: `This ${kind} is in ${language}.`,
          };

  const lessons =
    template === "e-book"
      ? cms?.tableOfContents
      : cms?.lessons;

  // Vacademy instructor / author profiles.
  const instructorProfiles = getVacademyInstructorProfiles(lms);

  // Always show the content tab for every course.
  // If the LMS outline is empty or contains only DEFAULT placeholders,
  // show a clear empty state instead of hiding the tab.
  const tabs: CourseTab[] = [
    {
      id: "description",
      label: "Description",

      // Render the LMS HTML when available to preserve headings,
      // paragraphs, bold text and lists.
      html: descriptionHtml,

      // Fallback for CMS-only content or when HTML is unavailable.
      paragraphs: cms?.description ?? [course.summary],
    },

    {
      id: "content",
      label: "Table of Contents",
      lessons: lessons ?? [],
      lessonsNote: lessons?.length
        ? template === "e-book"
          ? undefined
          : "Lessons are listed from the course platform."
        : "Course content will be available soon.",
    },

    ...(template === "e-learning" && cms?.whoShould?.length
      ? [
          {
            id: "who",
            label: "Who should do this course",
            checklist: cms.whoShould,
          },
        ]
      : []),

    {
      id: "language",
      label: "Language",
      languageText,
    },

    ...(cms?.faq?.length
      ? [
          {
            id: "faq",
            label: "FAQ",
            faq: cms.faq,
          },
        ]
      : []),

    // Instructor / Author tab is created only when Vacademy
    // provides at least one valid author or instructor profile.
    ...(instructorProfiles.length > 0
      ? [
          {
            id: "instructor",
            label:
              template === "e-book"
                ? "Author | Facilitator"
                : "Author | Facilitator",
            instructors: instructorProfiles,
          },
        ]
      : []),
  ];

  const relatedSlugs =
    cms?.related ??
    catalogue
      .filter(
        (c) =>
          c.slug !== course.slug &&
          c.stream === course.stream &&
          hasCurrentLanguage(c),
      )
      .sort(
        (a, b) => a.popularityRank - b.popularityRank,
      )
      .map((c) => c.slug);

  const related = relatedSlugs
    .map((slug) => bySlug.get(slug))
    .filter(
      (c): c is CatalogCourse =>
        Boolean(c) &&
        c!.slug !== course.slug &&
        hasCurrentLanguage(c!),
    )
    .slice(0, 4);

  return {
    course,
    template,
    streamLabel: stream.shortEn,
    formatName,
    subtitle: cms?.subtitle ?? course.summary,
    heroImage: cms?.heroImage ?? course.image,
    heroIsCover: cms?.heroIsCover ?? false,
    previewVideoUrl: cms?.previewVideoUrl,

    previewIsEmbed: Boolean(
      lms?.detail.preview_video?.embed_url &&
        cms?.previewVideoUrl ===
          lms.detail.preview_video.embed_url,
    ),

    facts,
    price: coursePrice(course),
    free,

    priceNote:
      cms?.priceNote ??
      (free ? "Start now, no payment needed" : undefined),

    ctaLabel:
      course.availability &&
      course.availability !== "available"
        ? "Coming soon"
        : free
          ? "Get course for free"
          : template === "e-book"
            ? "Order now"
            : "Enrol now",

    includesTitle:
      template === "e-book"
        ? "THIS E-BOOK INCLUDES"
        : "THIS COURSE INCLUDES",

    includes,
    series,
    next,
    tabs,

    aboutTitle:
      template === "e-book"
        ? "About this E-book"
        : "About this course",

    related,
  };
}


/**
 * Translate learner-facing LMS/CMS course copy for the /hi route.
 * Identifiers, URLs, prices, dates, language codes and media metadata are
 * deliberately excluded from translation.
 */
export async function translateCourseViewToHindi(view: CourseView): Promise<CourseView> {
  const values: string[] = [];
  const setters: Array<(value: string) => void> = [];
  const add = (value: string | undefined, set: (value: string) => void) => {
    if (typeof value !== "string" || !value.trim()) return;
    values.push(value);
    setters.push(set);
  };

  const course = { ...view.course };
  add(course.title, (value) => { course.title = value; });
  add(course.summary, (value) => { course.summary = value; });

  let streamLabel = view.streamLabel;
  let formatName = view.formatName;
  let subtitle = view.subtitle;
  let ctaLabel = view.ctaLabel;
  let includesTitle = view.includesTitle;
  let aboutTitle = view.aboutTitle;
  add(streamLabel, (value) => { streamLabel = value; });
  add(formatName, (value) => { formatName = value; });
  add(subtitle, (value) => { subtitle = value; });
  add(ctaLabel, (value) => { ctaLabel = value; });
  add(includesTitle, (value) => { includesTitle = value; });
  add(aboutTitle, (value) => { aboutTitle = value; });

  const facts = view.facts.map((fact) => {
    const item = { ...fact };
    add(item.label, (value) => { item.label = value; });
    add(item.value, (value) => { item.value = value; });
    return item;
  });
  const includes = view.includes.map((fact) => {
    const item = { ...fact };
    add(item.label, (value) => { item.label = value; });
    add(item.value, (value) => { item.value = value; });
    return item;
  });

  const series = view.series ? {
    ...view.series,
    name: view.series.name,
    steps: view.series.steps.map((step) => {
      const item = {
        ...step,
        href: step.href ? localizeHref(step.href, "hi") : null,
      };
      add(item.label, (value) => { item.label = value; });
      return item;
    }),
  } : null;
  if (series) add(series.name, (value) => { series.name = value; });

  const next = view.next
    ? { ...view.next, href: localizeHref(view.next.href, "hi") }
    : null;
  if (next) {
    add(next.title, (value) => { next.title = value; });
    add(next.meta, (value) => { next.meta = value; });
  }

  const tabs = view.tabs.map((tab) => {
    const item: CourseTab = {
      ...tab,
      paragraphs: tab.paragraphs ? [...tab.paragraphs] : undefined,
      lessons: tab.lessons?.map((lesson) => ({ ...lesson })),
      checklist: tab.checklist ? [...tab.checklist] : undefined,
      faq: tab.faq?.map((entry) => ({ ...entry })),
      instructors: tab.instructors?.map((person) => ({ ...person })),
    };
    add(item.label, (value) => { item.label = value; });
    item.paragraphs?.forEach((paragraph, index) =>
      add(paragraph, (value) => { item.paragraphs![index] = value; })
    );
    item.lessons?.forEach((lesson) => {
      add(lesson.title, (value) => { lesson.title = value; });
      add(lesson.type, (value) => { lesson.type = value; });
    });
    if (item.lessonsNote) add(item.lessonsNote, (value) => { item.lessonsNote = value; });
    item.checklist?.forEach((entry, index) =>
      add(entry, (value) => { item.checklist![index] = value; })
    );
    item.faq?.forEach((entry) => {
      add(entry.q, (value) => { entry.q = value; });
      add(entry.a, (value) => { entry.a = value; });
    });
    item.instructors?.forEach((person) => {
      add(person.subtitle, (value) => { person.subtitle = value; });
      add(person.bio, (value) => { person.bio = value; });
    });
    if (item.languageText) {
      add(item.languageText.before, (value) => { item.languageText!.before = value; });
      add(item.languageText.after, (value) => { item.languageText!.after = value; });
    }
    return item;
  });

  try {
    const { translateTexts, translateText } = await import("@/lib/google-translate");
    const translated: string[] = [];
    for (let offset = 0; offset < values.length; offset += 100) {
      translated.push(...await translateTexts(values.slice(offset, offset + 100), {
        sourceLanguage: "en",
        targetLanguage: "hi",
      }));
    }
    translated.forEach((value, index) => setters[index]?.(value));

    const translatedTabs = await Promise.all(tabs.map(async (tab, index) => {
      if (!tab.html?.trim()) return tab;
      try {
        const translatedHtml = await translateText(tab.html, {
          sourceLanguage: "en",
          targetLanguage: "hi",
          mimeType: "text/html",
        });
        return {
          ...tab,
          html: translatedHtml.replace(
            /\bhref=(["'])(\/(?!\/)[^"']*)\1/gi,
            (_match, quote: string, href: string) => `href=${quote}${localizeHref(href, "hi")}${quote}`,
          ),
        };
      } catch (error) {
        console.warn("[course] HTML translation unavailable for tab", index, error);
        return {
          ...tab,
          html: tab.html?.replace(
            /\bhref=(["'])(\/(?!\/)[^"']*)\1/gi,
            (_match, quote: string, href: string) => `href=${quote}${localizeHref(href, "hi")}${quote}`,
          ),
        };
      }
    }));

    return {
      ...view,
      course,
      streamLabel,
      formatName,
      subtitle,
      ctaLabel,
      includesTitle,
      aboutTitle,
      facts,
      includes,
      series,
      next,
      tabs: translatedTabs,
    };
  } catch (error) {
    console.warn("[course] Hindi translation unavailable; showing source content.", error);
    const fallbackTabs = view.tabs.map((tab) => ({
      ...tab,
      html: tab.html?.replace(
        /\bhref=(["'])(\/(?!\/)[^"']*)\1/gi,
        (_match, quote: string, href: string) => `href=${quote}${localizeHref(href, "hi")}${quote}`,
      ),
    }));
    return { ...view, series, next, tabs: fallbackTabs };
  }
}
