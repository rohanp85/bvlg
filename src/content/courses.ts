/**
 * Courses page content that the CMS manages (Figma 1:36). Flagship prices are never typed here: they
 * are filled from the LMS catalogue by course slug (`src/lib/catalog/flagship.ts`).
 */

export const POPULAR_SEARCHES = [
  { label: "Holistic Parenting", href: "/courses?q=Holistic%20Parenting" },
  { label: "Bhagwadgeeta", href: "/courses?q=Bhagwadgeeta" },
  { label: "Garbha Vigyan", href: "/courses?q=Garbha%20Vigyan" },
  { label: "Gurukul Education", href: "/courses?q=Gurukul" },
  { label: "Free", href: "/courses?price=free" },
];

export interface FlagshipSlide {
  eyebrow: string;
  title: string;
  titleHi?: string;
  text: string;
  /** CTA; `{price}` is replaced with the price of `priceSlug` from the LMS. */
  cta: { label: string; href: string };
  /** Catalogue course that must exist for the slide to show, and whose price fills `{price}`. */
  priceSlug?: string;
  /** `slug` steps take their note (price) from the LMS; steps without one keep their CMS note. */
  steps: Array<{ title: string; slug?: string; note?: string; free?: boolean }>;
}

/** Flagship carousel (dev notes: two slides, dots and arrows, no autoplay, swipe on mobile). */
export const FLAGSHIP_SLIDES: FlagshipSlide[] = [
  {
    eyebrow: "FLAGSHIP PROGRAM  ·  HEALTH | AYURVEDA",
    title: "Rajaswala Paricharya",
    titleHi: "रजस्वला परिचर्या",
    text: "Menstrual care and wellbeing, the Ayurvedic way. E-Learning with a live session, in English and Hindi.",
    cta: { label: "Enrol for {price}", href: "/courses/rajaswala-paricharya" },
    priceSlug: "rajaswala-paricharya",
    steps: [
      { title: "Rajaswala survey", note: "Free", free: true },
      { title: "E-Learning course", slug: "rajaswala-paricharya" },
      { title: "Live session", note: "Included" },
    ],
  },
  {
    eyebrow: "LEARNING PATH",
    title: "Holistic Parenting series",
    text: "Six E-learning courses that grow with your child, in English and Hindi. Start free, or at your child's age.",
    cta: { label: "Start the path", href: "/learning-paths/holistic-parenting" },
    priceSlug: "holistic-parenting-introduction",
    steps: [
      { title: "Introduction", slug: "holistic-parenting-introduction" },
      { title: "Basic premise", slug: "holistic-parenting-basic-premise" },
      { title: "0 to 5 years", slug: "holistic-parenting-0-to-5-years" },
      { title: "6 to 10 years", slug: "holistic-parenting-6-to-10-years" },
      { title: "11 to 15 years", slug: "holistic-parenting-11-to-15-years" },
      { title: "16 to 20 years", slug: "holistic-parenting-16-to-20-years" },
    ],
  },
];

export interface ComingSoonItem {
  streamHi: string;
  streamEn: string;
  titleHi: string;
  titleEn: string;
}

export const COMING_SOON: ComingSoonItem[] = [
  { streamHi: "शिक्षा", streamEn: "EDUCATION", titleHi: "छन्द शास्त्र व स्तोत्र प्रशिक्षण", titleEn: "Chhanda shastra and Stotra Training" },
  { streamHi: "शिक्षा", streamEn: "EDUCATION", titleHi: "संस्कृत भाषा शिक्षण", titleEn: "Sanskrit Language teaching" },
  { streamHi: "शिक्षा", streamEn: "EDUCATION", titleHi: "गणित", titleEn: "Indian Mathematics" },
  { streamHi: "शिक्षा", streamEn: "EDUCATION", titleHi: "वैदिक बाल शाला", titleEn: "Vedic Pre-school for children" },
];
