
/**
 * FAQs (CMS-managed; Figma "FAQs" 124:6119).
 *
 * Answers marked [To confirm] and the "How to" guide for the course
 * platform are open items — those questions are listed in PENDING_FAQS
 * and are not published until the client supplies the answers.
 *
 * Where Figma only kept the start of an answer in the layer name,
 * the published text stops at the last complete, confirmed sentence
 * (or reuses the same answer from another designed page).
 */

export interface FaqItem {
  q: string;

  /** Plain text; [link text](/href) is rendered as a link */
  a: string;

  /** Optional YouTube embed URL */
  video?: string;

  /** Optional image URL */
  image?: string;

  /** Optional image alt text */
  imageAlt?: string;
}

export interface FaqGroup {
  id: string;
  title: string;

  /** Topic card title */
  short: string;

  icon: string;

  /** "questions" or "guides" */
  unit: string;

  items: FaqItem[];
}

/** Introductory note displayed above the FAQ list */
export const FAQ_INTRO =
  "For help with subscribing, signing up, or purchasing Brahm Varchas courses, please watch our video tutorials. For other queries, check the FAQs below. If your question is still not answered, write to us at support@brahmvarchas.org.";

export const FAQ_GROUPS: FaqGroup[] = [
  {
    id: "getting-started",
    title: "Getting started",
    short: "Getting started",
    icon: "/figma/faq-getting-started.svg",
    unit: "questions",

    items: [
      {
        q: "How do I register from my mobile?",
        a: "You need to create an account before taking a course. Click on the Menu Icon (three horizontal lines) present on the top left of the Store Screen. From the opened menu, click on the Login/Register button. Click on Sign Up. Enter your email & password to register for an account.",
      },

      {
        q: "How do I subscribe with a Google Account?",
        a: "Watch Tutorial 1 below:",
        video:
          "https://www.youtube.com/embed/Lyy0gpzFM9M?rel=0",
      },

      {
        q: "How do I subscribe with an Email Account?",
        a: "Watch Tutorial 2 below:",
        video:
          "https://www.youtube.com/embed/_5M7XLBLfhE?rel=0",
      },

      {
        q: "How do I purchase a course?",
        a: "Watch Tutorial 3 below:",
        video:
          "https://www.youtube.com/embed/ORKQBrQ7OyE?rel=0",
      },

      {
        q: "How do I take a course?",
        a: "After you have purchased the course or used the access code of the course, the course will be added to your 'My Dashboard' section, under 'Active Courses'. Click on the image of the course and start learning. All your purchased courses will be available in 'Active Courses'.",
        image:
          "https://d502jbuhuh9wk.cloudfront.net/orgData/649ea4b5e4b0d42c193d1827/pages/assets/images/Gw0sgfaqhowto.png",
        imageAlt:
          "Step-by-step guide to opening a course from My Dashboard, in English and Hindi",
      },

      {
        q: "I am unable to access the course, what should I do?",
        a: "Please check whether you are using the same email which was used for purchasing / using the access code. Check for the course in your Active Courses section. If the course is still not available, please drop an email to support@brahmvarchas.org.",
      },

      {
        q: "I have issues with login, what should I do?",
        a: "You can click on the Forgot Password link to reset your password from the login screen. We will send the new password to your registered email address. Try to log in with the new password.\n\nIf the issue still persists, drop an email to support@brahmvarchas.org with the issue details.",
      },

      {
        q: "How do I give feedback on a course?",
        a: "Follow these 2 simple steps to share your feedback:",
        image:
          "https://d502jbuhuh9wk.cloudfront.net/orgData/649ea4b5e4b0d42c193d1827/pages/assets/images/Im5Jubreakingthemythofbreakingthemyth.jpg",
        imageAlt:
          "Two steps to leave a course review: open your course, then use the Add a review box",
      },
    ],
  },

  {
    id: "how-to",
    title: "How to: using the course platform",
    short: "How to",
    icon: "/figma/faq-how-to.svg",
    unit: "guides",
    items: [],
  },

  {
    id: "courses",
    title: "Courses & learning paths",
    short: "Courses & learning paths",
    icon: "/figma/faq-courses.svg",
    unit: "questions",

    items: [
      {
        q: "What formats do you offer?",
        a: "Interactive, self-paced E-learning, E-books, Live sessions, Video, Short film / Animation, Articles-essays, Audio Book, and Merchandise (in collaboration).",
      },

      // "Are there free courses?" is added by the page from the live catalogue.

      {
        q: "What is a learning path?",
        a: "A learning path is a set of courses in the right order, leading to one clear outcome. Begin at step one, often for free, and always know what comes next. [See all learning paths](/learning-paths).",
      },

      {
        q: "Can I start Holistic Parenting at my child's age?",
        a: "Yes. Begin with the free Introduction, then go straight to your child's stage. Earlier stages stay available whenever you want them. [See the Holistic Parenting path](/learning-paths/holistic-parenting).",
      },
    ],
  },

  {
    id: "payments",
    title: "Payments & refunds",
    short: "Payments & refunds",
    icon: "/figma/faq-payments.svg",
    unit: "questions",

    items: [
      {
        q: "How much do courses cost?",
        a: "Prices range from free to ₹1,500. E-books start at ₹51, and each course page shows its price.",
      },

      {
        q: "Can I pay from outside India?",
        a: "Yes. International prices are shown in US dollars.",
      },

      {
        q: "What is your refund policy?",
        a: "Please read our [Refund Policy](/refund-policy) for full details.",
      },
    ],
  },

  {
    id: "account",
    title: "Account & app",
    short: "Account & app",
    icon: "/figma/faq-account.svg",
    unit: "questions",

    items: [
      {
        q: "Is there a Brahm Varchas app?",
        a: "Yes, the Brahm Varchas app is available on both the Google Play Store and Apple App Store.",
      },
    ],
  },

  {
    id: "institutions",
    title: "For institutions",
    short: "For institutions",
    icon: "/figma/faq-institutions.svg",
    unit: "questions",

    items: [
      {
        q: "Do you work with schools and organisations?",
        a: "Yes. We conduct Rajaswala Paricharya (RP) workshops for schools, colleges, universities and corporates. Holistic Parenting for schools is in the making. Send a query from the [Contact page](/contact#rp-workshop).",
      },
    ],
  },
];

/** Designed questions waiting for the client's answers (not rendered). */
export const PENDING_FAQS = [
  "Do I need any prior knowledge?",
  "How do I register?",
  "How do I find and open my course?",
  "How do I move through a course?",
  "How do I access my course after buying?",
];

export const faqSlug = (q: string) =>
  q
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60);
