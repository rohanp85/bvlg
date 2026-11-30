import "server-only";
import type { CourseSummary } from "./types";

/**
 * DESIGN FIXTURES — not real catalogue data.
 *
 * These four courses are the cards shown on the Figma Home page ("Start Learning", 124:627).
 * They are used ONLY while the Vacademy integration is unconfigured, so the page can be built
 * and visually verified against the design. Prices, languages and tags here are the Figma
 * placeholders; the dev notes require live values from the LMS.
 */
export const DESIGN_FIXTURE_COURSES: CourseSummary[] = [
  {
    id: "",
    slug: "principles-of-wellness-for-maintaining-health",
    title: "Principles of wellness for maintaining health",
    summary: "Swasthavritta: the Ayurvedic principles of daily and seasonal living for lasting health.",
    stream: "health-ayurveda",
    streamHiColor: "var(--c-olive-text)",
    languages: "English",
    format: "E-Learning",
    priceInr: 101,
    image: "/figma/course-swasthavritta.png",
    tags: ["popular", "beginner"],
  },
  {
    id: "",
    slug: "holistic-parenting-0-to-5-years",
    title: "Holistic Parenting - 0 to 5 years",
    summary: "Nurturing the body, mind and sanskaras of your child in the first five years.",
    stream: "virtue-civilisation",
    accent: "var(--c-red)",
    streamHiColor: "var(--c-ochre-deep)",
    languages: "English & Hindi",
    format: "E-Learning",
    priceInr: 551,
    image: "/figma/course-holistic-parenting.png",
    tags: ["popular"],
  },
  {
    id: "",
    slug: "rishi-intelligence",
    title: "Rishi Intelligence",
    summary: "How the Rishis used Vedic knowledge responsibly, in harmony with nature.",
    stream: "scriptures-texts",
    streamHiColor: "var(--c-olive-text)",
    languages: "English",
    format: "E-book",
    priceInr: 121,
    image: "/figma/course-rishi-intelligence.png",
    tags: ["new"],
  },
  {
    id: "",
    slug: "martand-the-unforgotten-sun-temple",
    title: "Martand: The Unforgotten Sun Temple | Short Film",
    summary: "A short film on Kashmir's great Sun temple and the story its stones tell.",
    stream: "orbiting-bharat",
    streamHiColor: "var(--c-rust)",
    languages: "English & Hindi",
    format: "Animation",
    priceInr: 0,
    image: "/figma/course-martand.png",
    tags: ["new", "beginner"],
  },
];
