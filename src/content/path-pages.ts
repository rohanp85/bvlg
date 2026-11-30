/**
 * Single learning path page content (CMS-managed). Figma "Learning Path – Holistic Parenting"
 * (124:2960) — dev notes: "Single path template. Every learning path uses this page structure with
 * its own content." Sections without content for a path are not rendered.
 *
 * Step course data (title, price) comes from the LMS; the journey order from the CMS
 * (src/content/paths.ts). Durations below are CMS copy until the LMS provides them.
 */
export interface PathPageContent {
  hero?: {
    eyebrow: string;
    titleLine: string;
    titleAccent: string;
    lead: string;
    facts: Array<{ value: string; label: string }>;
    image: string;
    note?: { title: string; text: string };
    startLabel: string;
  };
  ages?: {
    question: string;
    /** Option labels; `step` is the 0-based journey step it points to */
    options: Array<{ id: string; label: string; step: number; result: string; resultLink?: { text: string; slug: string } }>;
    defaultOption: string;
    footnote?: { before: string; link: { text: string; slug: string }; after: string };
  };
  founder?: {
    name: string;
    roles: string[];
    photo: string;
    eyebrow: string;
    title: string;
    paragraphs: string[];
    pull: { quote: string; sub: string };
    signature: string;
    partner?: { eyebrow: string; text?: string; linkLabel: string; href: string };
  };
  journey?: {
    title: string;
    lead?: string;
    recommended?: { step: number; label: string };
    /** Extra detail after format and languages, by step index (e.g. "25 min") */
    details?: Record<number, string>;
  };
  sources?: {
    eyebrow: string;
    titleLines: string[];
    aside: string[];
    stops: Array<{ hi: string; en: string; text: string; accent?: boolean }>;
  };
  changes?: {
    image: string;
    eyebrow: string;
    title: string;
    items: Array<{ text: string; accent: string }>;
    /** Real testimonial only (the Figma one is marked "sample, replace") */
    testimonial?: { quote: string; by: string };
  };
  pricing?: {
    eyebrow: string;
    title: string;
    bundle: {
      tag: string;
      title: string;
      text: string;
      includes: string[];
      cta: string;
      /** LMS bundle product id — "Bundle product in LMS" is an open item (dev notes) */
      lmsBundleId?: string;
    };
    single: { title: string; text: string; includes: string[]; cta: string };
  };
  faq?: { eyebrow: string; title: string; text: string; items: Array<{ q: string; a: string }> };
  related?: { title: string; slugs: string[] };
  closing?: { titleLines: string[]; text: string };
}

export const PATH_PAGES: Record<string, PathPageContent> = {
  "holistic-parenting": {
    hero: {
      eyebrow: "Learning path  ·  Birth to 20 years",
      titleLine: "The first gurukul",
      titleAccent: "is your home.",
      lead: "Holistic Parenting is a series of six E-learning courses that grows with your child, from the first breath to the first steps into adult life. Each stage brings the insight of our shastras into the everyday moments of raising a child.",
      facts: [
        { value: "6", label: "steps" },
        { value: "0 to 20", label: "years covered" },
        { value: "English · Hindi", label: "your language" },
        { value: "Step 1", label: "is free" },
      ],
      image: "/figma/path-featured-holp.webp",
      note: {
        title: "Stories at bedtime, food by the season, a rhythm to the day.",
        text: "Our grandparents parented with reasons. This path gives them back to you.",
      },
      startLabel: "Start free: the Introduction",
    },
    ages: {
      question: "How old is your child?",
      defaultOption: "0-5",
      options: [
        {
          id: "expecting",
          label: "Expecting",
          step: 1,
          result:
            "Start with the Vedic Garbha Vigyan (Encyclopedia) E-book, then begin here with the free Holistic Parenting Introduction and the Basic premise.",
          resultLink: { text: "Vedic Garbha Vigyan (Encyclopedia)", slug: "vedic-garbha-vigyan-encyclopedia" },
        },
        {
          id: "0-5",
          label: "0 to 5 years",
          step: 2,
          result:
            "Begin with the free Holistic Parenting Introduction and the Basic premise, then go to Holistic Parenting - 0 to 5 years. Earlier steps stay available anytime.",
        },
        {
          id: "6-10",
          label: "6 to 10 years",
          step: 3,
          result:
            "Begin with the free Holistic Parenting Introduction and the Basic premise, then go to Holistic Parenting - 6 to 10 years. Earlier steps stay available anytime.",
        },
        {
          id: "11-15",
          label: "11 to 15 years",
          step: 4,
          result:
            "Begin with the free Holistic Parenting Introduction and the Basic premise, then go to Holistic Parenting - 11 to 15 years. Earlier steps stay available anytime.",
        },
        {
          id: "16-20",
          label: "16 to 20 years",
          step: 5,
          result:
            "Begin with the free Holistic Parenting Introduction and the Basic premise, then go to Holistic Parenting - 16 to 20 years. Earlier steps stay available anytime.",
        },
      ],
      footnote: {
        before: "Expecting? Start with the ",
        link: { text: "Vedic Garbha Vigyan (Encyclopedia)", slug: "garbha-vigyan-encyclopedia-hindi" },
        after: " E-book, then continue here.",
      },
    },
    founder: {
      name: "Anshu Dubey",
      roles: ["Founder, Brahm Varchas", "Curriculum Framework Designer"],
      photo: "/figma/founder-anshu-dubey.png",
      eyebrow: "A note from our founder",
      title: "Why we built this path",
      paragraphs: [
        "Every parent wants a child who is healthy, kind and strong from within. Bharat's Kutumb once kept alive the applied science of nurturing children, passing it from one generation to the next.",
        "Over time, that chain weakned. Some practices remained, others were lost, and our lives and lifestyles changed.",
        "In the 1970s, Guruwaraya Pt. Vishwanath Datar Shastri ji recognised this growing void. Through years of tapasya and refinement, he structured the timeless knowledge of the ideal family systems, which has sustained Bhartiya civilisation for over 10,000 years into practical sutras and upa-sutras .","At Sanskruti Arya Gurukulam, Acharya Mehulbhai conceptualised these 100 sutras as Vedic Parenting, making this knowledge accessible for everyday family life.", "The Holistic Parenting learning path is based on this framework. Explore Acharya Mehulbhai's video course through the link on the left.",
        "With the guidance of Gurus and Acharyas, we bring shastric wisdom into family life, one stage at a time.",
      ],
      pull: {
        quote:
          "The right balance of love and discipline leads to holistic development of the mind, intellect and soul",
         sub: "",
      },
      signature: "Vishwanth Guruji",
      partner: {
        eyebrow: "Sanskruti Arya Gurukulam",
        // Box text "to be provided" by the client (open item) — rendered once supplied.
        linkLabel: "Watch their video course",
        href: "https://sanskrutiaryagurukulam.classx.co.in/new-courses/2-pc4-2",
      },
    },
    journey: {
      title: "Six courses, one path.",
      lead: "From the free Introduction to 16 to 20 years, in English and Hindi. Begin at the step that fits your child's age.",
      recommended: { step: 1, label: "Recommended start for parents-to-be and all family members" },
      details: { 0: "25 min", 1: "6 episodes, one each day", 2: "about 4 hours" },
    },
    sources: {
      eyebrow: "Where every lesson comes from",
      titleLines: ["Nothing here is invented.", "Everything here is translated."],
      aside: ["This is Setu Prayas, our bridge effort:", "the original form is kept, the language is made new."],
      stops: [
        { hi: "शास्त्र व ग्रंथ", en: "The shastras", text: "Primary texts on health, sanskaras and family life" },
        { hi: "गुरु", en: "Gurus & Acharyas", text: "Reviewed and guided by Sanskriti Arya Gurukulum" },
        { hi: "सेतु", en: "Brahm Varchas", text: "Structured into clear, bilingual lessons" },
        { hi: "गृह", en: "Your home", text: "Practised in the small moments of every day", accent: true },
      ],
    },
    changes: {
      image: "/figma/path-hp-news.webp",
      eyebrow: "What changes at home",
      title: "Small shifts, lived every day, add up to a different childhood.",
      items: [
        { text: "Mornings with rhythm, ", accent: "not rush." },
        { text: "Stories and play ", accent: "in place of screens." },
        { text: "Discipline that comes from values, ", accent: "not fear." },
        { text: "Food, sleep and seasons ", accent: "that support growth." },
        { text: "A child who knows ", accent: "who they are and where they come from." },
      ],
    },
    pricing: {
      eyebrow: "Choose how you walk the path",
      title: "Begin free. Continue your way.",
      bundle: {
        tag: "Complete series",
        title: "The full path",
        text: "All six steps in one purchase.",
        includes: [
          "Introduction, Basic premise and four age stages",
          "Access that grows with your child",
          "English and Hindi versions",
        ],
        cta: "Get the full path",
      },
      single: {
        title: "One step at a time",
        text: "Start free with the Introduction, then add the stage you need.",
        includes: [
          "Free Introduction to begin",
          "Buy only your child's current stage",
          "Upgrade to the full path anytime",
          "English and Hindi versions",
        ],
        cta: "Start free",
      },
    },
    faq: {
      eyebrow: "Questions parents ask",
      title: "Before you begin",
      text: "More questions about the path? See the FAQ page.",
      // The design also lists "Do I need any prior knowledge?", "How long do I have access?" and
      // "Is this religious instruction?" without answers; they are added once the client supplies them.
      items: [
        {
          q: "Can I start at my child's current age?",
          a: "Yes. Begin with the free Introduction, then go straight to your child's stage. Earlier stages stay available whenever you want them.",
        },
        {
          q: "Is the path available in Hindi?",
          a: "Every step is available in English and in Hindi. You choose your language on the course page.",
        },
      ],
    },
    related: { title: "Families on this path also take", slugs: ["womans-life-stages", "gurukul-education"] },
    closing: { titleLines: ["Your child's journey", "can begin today."], text: "The first step is free, in English or Hindi." },
  },
};
