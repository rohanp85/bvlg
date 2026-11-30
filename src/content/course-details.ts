/**
 * Course page copy that the CMS owns (dev notes: "'Who should do' and 'About the Instructor' from
 * CMS"; title, description, lessons, duration, price and language come from the LMS).
 *
 * Transcribed from the two designed course pages:
 *   124:3747 Course page – E-learning (Holistic Parenting Introduction)
 *   124:4235 Course page – E-book (SwasthaVritta)
 * Any course without an entry here is rendered from its catalogue data alone.
 */
export interface CourseDetailContent {
  /** Lead under the title (hero) */
  subtitle?: string;
  heroImage?: string;
  /** E-book covers sit on a parchment panel with multiply blending (Figma 124:4271). */
  heroIsCover?: boolean;
  previewVideoUrl?: string;
  /** Mode (e.g. "Self-paced") — E-learning template */
  mode?: string;
  duration?: string;
  instructor?: string;
  author?: string;
  /** Line under the price in the hero price box */
  priceNote?: string;
  description: string[];
  /**
   * Optional sections; a tab is shown only when its section has content. Layouts are the hidden tab
   * panels in Figma (124:3849 lessons, 124:3885 checklist, 124:3906 FAQ, 124:3918 instructor).
   * Lessons come from the LMS ("Lessons are listed from the course platform").
   */
  lessons?: Array<{ title: string; type: string; minutes?: number; previewUrl?: string }>;
  whoShould?: string[];
  faq?: Array<{ q: string; a: string }>;
  instructorBio?: string;
  tableOfContents?: Array<{ title: string; type: string; minutes?: number; previewUrl?: string }>;
  /** "You may also like" (dev notes: four cards from the same stream or path) */
  related?: string[];
}

export const COURSE_DETAILS: Record<string, CourseDetailContent> = {
  "holistic-parenting-introduction": {
    subtitle: "Introducing the timeless wisdom of Holistic Parenting for the families of today.",
    heroImage: "/figma/course-hero-hp-introduction.png",
    mode: "Self-paced",
    duration: "25 min",
    instructor: "Team Brahm Varchas",
    priceNote: "Start now, no payment needed",
    description: [
      "This free introduction opens the Holistic Parenting series. In about 25 minutes, it introduces the timeless wisdom of Holistic Parenting and shows how the series follows your child from birth to 20 years.",
    ],
    related: [
      "holistic-parenting-basic-premise",
      "holistic-parenting-0-to-5-years",
      "vedic-garbha-vigyan-encyclopedia",
      "rajaswala-paricharya",
    ],
  },
  "swasthavritta-ebook": {
    subtitle:
      "Principles of wellness for maintaining health. A Brahm Varchas E-book that explains every component of SwasthaVritta, and how to live it every day.",
    heroImage: "/figma/ebook-cover-swasthavritta.png",
    heroIsCover: true,
    author: "Brahm Varchas",
    priceNote: "Just for ₹51. Order now and enjoy reading.",
    description: [
      "There are many books that define health, wellness and a holistic lifestyle. But what do these terms actually mean? We have too many answers, but which is the right one?",
      "All of us agree that health is the backbone of our life. Even a little ill health can disrupt our daily routines and professional lives. In India, Ayurveda not only teaches us how to cure diseases, but also gives us profound knowledge on maintaining a healthy, holistic lifestyle through the concept of SwasthaVritta. It defines health and wellness in the true sense of the term.",
      "This SwasthaVritta E-book by Brahm Varchas beautifully explains all the components of SwasthaVritta, and how they can be implemented in our daily lives to maintain a healthy, balanced lifestyle.",
    ],
    related: ["vedic-garbha-vigyan-encyclopedia", "rajaswala-paricharya", "gurukul-shiksha", "rishi-intelligence"],
  },
};
