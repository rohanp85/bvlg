/**
 * Learning paths (CMS-managed; Figma "Learning Paths – list" 124:2372 and Path Card 263:298).
 *
 * A step points at an LMS course by slug. When the course is in the live catalogue, its title and
 * price come from the LMS and the step links to the course page. Otherwise the CMS fallback below is
 * shown, unlinked (a course that has not launched yet, or one not yet published on the LMS).
 */
import type { StreamSlug } from "./streams";

export type PathGoal =
  | "raise-child"
  | "health"
  | "shastras"
  | "temples"
  | "yathartha"
  | "rajaswala-paricharya";

export const PATH_GOALS: Array<{ id: PathGoal; label: string }> = [
  { id: "raise-child", label: "Raise my child" },
  { id: "health", label: "Care for my health" },
  { id: "shastras", label: "Read the shastras" },
  { id: "temples", label: "Discover India of temples" },
  { id: "yathartha", label: "Know Your True History" },
  { id: "rajaswala-paricharya", label: "Rajaswala Paricharya" },
];

export interface PathStep {
  /** LMS course slug (omit for a step that has no course yet) */
  slug?: string;
  /** Optional Hindi edition slug. The chooser is shown only when both catalogue records exist. */
  hindiSlug?: string;
  /** Short label used on the featured card's step row (e.g. "0 to 5 years") */
  short?: string;
  /** CMS fallback when the course is not in the catalogue */
  title: string;
  titleIsHindi?: boolean;
  /** Format word shown before the price ("E-Learning", "Animation", …) */
  format: string;
  /** CMS fallback price; null = coming soon */
  priceInr: number | null;
}

export interface LearningPath {
  slug: string;
  /** Title parts: a Devanagari part is rendered with lang="hi" */
  title: Array<{ text: string; hi?: boolean }>;
  /** Plain-text title for metadata / aria */
  titleText: string;
  summary: string;
  streams: StreamSlug[];
  languagesLabel: string;
  goals: PathGoal[];
  image: string;
  /** Image badge (Figma "Free badge") */
  badge?: string;
  featured?: boolean;
  steps: PathStep[];
}

export const LEARNING_PATHS: LearningPath[] = [
  {
    slug: "holistic-parenting",
    title: [{ text: "Holistic Parenting series" }],
    titleText: "Holistic Parenting series",
    summary:
      "Raise a grounded, confident child with values that last a lifetime. The path grows with your child, one stage at a time.",
    streams: ["virtue-civilisation"],
    languagesLabel: "English & Hindi",
    goals: ["raise-child"],
    image: "/figma/path-featured-holp.webp",
    badge: "Most popular path",
    featured: true,
    steps: [
      {
        slug: "holistic-parenting-introduction",
        hindiSlug: "vaidik-parenting-parichay",
        short: "Introduction",
        title: "Holistic Parenting Introduction",
        format: "E-Learning",
        priceInr: 0,
      },
      {
        slug: "holistic-parenting-basic-premise",
        hindiSlug: "vaidik-parenting-moolbhoot-aadhar",
        short: "Basic premise",
        title: "Holistic Parenting - Basic premise",
        format: "E-Learning",
        priceInr: 551,
      },
      {
        slug: "holistic-parenting-0-to-5-years",
        hindiSlug: "vaidik-parenting-0-5-varsh",
        short: "0 to 5 years",
        title: "Holistic Parenting - 0 to 5 years",
        format: "E-Learning",
        priceInr: 551,
      },
      {
        slug: "holistic-parenting-6-to-10-years",
        hindiSlug: "vaidik-parenting-6-10-varsh",
        short: "6 to 10 years",
        title: "Holistic Parenting - 6 to 10 years",
        format: "E-Learning",
        priceInr: 251,
      },
      {
        slug: "holistic-parenting-11-to-15-years",
        hindiSlug: "vaidik-parenting-11-15-varsh",
        short: "11 to 15 years",
        title: "Holistic Parenting - 11 to 15 years",
        format: "E-Learning",
        priceInr: 251,
      },
      {
        slug: "holistic-parenting-16-to-20-years",
        hindiSlug: "vaidik-parenting-16-20-varsh",
        short: "16 to 20 years",
        title: "Holistic Parenting - 16 to 20 years",
        format: "E-Learning",
        priceInr: 251,
      },
    ],
  },
  {
    slug: "womans-life-stages",
    title: [{ text: "A woman's life stages" }],
    titleText: "A woman's life stages",
    summary:
      "Care for your body and your child through each stage: menstruation, pregnancy and early motherhood.",
    streams: ["health-ayurveda", "virtue-civilisation"],
    languagesLabel: "English & Hindi",
    goals: ["health", "raise-child"],
    image: "/figma/path-womans-life.webp",
    steps: [
      {
        slug: "rajaswala-paricharya",
        title: "Rajaswala Paricharya",
        format: "E-Learning",
        priceInr: 251,
      },
      {
        slug: "vedic-garbha-vigyan-encyclopedia",
        title: "Vedic Garbha Vigyan (Encyclopedia)",
        format: "E-book",
        priceInr: 251,
      },
      {
        slug: "holistic-parenting-0-to-5-years",
        title: "Holistic Parenting - 0 to 5 years",
        format: "E-Learning",
        priceInr: 551,
      },
    ],
  },
  {
    slug: "india-of-temples",
    title: [{ text: "मंदिरों का भारत", hi: true }, { text: "  ·  India of temples" }],
    titleText: "मंदिरों का भारत · India of temples",
    summary: "Journey through Bharat's temples and sacred rivers, in film and essay.",
    streams: ["orbiting-bharat"],
    languagesLabel: "Hindi & English",
    goals: ["temples"],
    image: "/figma/path-india-of-temples.png",
    badge: "All steps free",
    steps: [
      {
        slug: "martand-the-unforgotten-sun-temple",
        title: "Martand: The Unforgotten Sun Temple | Short Film",
        format: "Animation",
        priceInr: 0,
      },
      {
        slug: "jyeshtheshwar-ek-prachin-shivalay",
        title: "ज्येष्ठेश्वर - एक प्राचीन शिवालय",
        titleIsHindi: true,
        format: "Animation",
        priceInr: 0,
      },
      {
        slug: "maikalsuta-narmada-maiya-ke-darshan",
        title: "मैकलसुता नर्मदा मैया के दर्शन",
        titleIsHindi: true,
        format: "Articles - essays",
        priceInr: 0,
      },
    ],
  },
  {
    slug: "first-steps-in-scriptures",
    title: [{ text: "First steps in Scriptures | Texts" }],
    titleText: "First steps in Scriptures | Texts",
    summary:
      "Begin with the Gita, then go deeper through modern writing and a live intensive.",
    streams: ["scriptures-texts"],
    languagesLabel: "English",
    goals: ["shastras"],
    image: "/figma/path-scriptures.png",
    badge: "Step 1 is free",
    steps: [
      {
        slug: "rishi-intelligence",
        title: "Rishi Intelligence",
        format: "E-book",
        priceInr: 121,
      },
      {
        slug: "geetayan",
        title: "गीतायन",
        format: "E-book",
        priceInr: 51,
      },
      {
        slug: "gita-natyam",
        title: "Gita Natyam",
        format: "E-book",
        priceInr: 1500,
      },
    ],
  },
  {
    slug: "true-history",
    title: [{ text: "यथार्थ इतिहास | True History" }],
    titleText: "यथार्थ इतिहास | True History",
    summary:
      "Explore Bharat's history through authentic sources, historical evidence, and the lives of revolutionaries who shaped India's freedom struggle.",
    streams: ["education"],
    languagesLabel: "Hindi",
    goals: ["yathartha"],
    image: "/figma/true-history.png",
    steps: [
      {
        slug: "jhansi-files",
        title: "झाँसी फाइल्स",
        format: "E-book",
        priceInr: 151,
      },
      {
        slug: "kaashi",
        title: "काशी",
        format: "E-book",
        priceInr: 121,
      },
      {
        slug: "gadar",
        title: "गदर",
        format: "E-book",
        priceInr: 121,
      },
      {
        slug: "mitramela",
        title: "मित्रमेला",
        format: "E-book",
        priceInr: 121,
      },
    ],
  },
  {
    slug: "rajaswala-paricharya",
    title: [{ text: "Rajaswala Paricharya" }],
    titleText: "Rajaswala Paricharya",
    summary:
      "Explore Rajaswala Paricharya and the traditional Ayurvedic perspective on menstrual health and women's well-being.",
    streams: ["health-ayurveda"],
    languagesLabel: "English & Hindi",
    goals: ["rajaswala-paricharya"],
    image: "/figma/path-womans-life.webp",
    steps: [
      {
        slug: "rajaswala-paricharya",
        title: "Rajaswala Paricharya",
        format: "E-Learning",
        priceInr: 251,
      },
    ],
  },
];

export function getPath(slug: string): LearningPath | undefined {
  return LEARNING_PATHS.find((p) => p.slug === slug);
}

export const pathHref = (p: LearningPath) => `/learning-paths/${p.slug}`;
