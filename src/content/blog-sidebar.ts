/**
 * Blog post sidebar call-to-action (Figma 218:1456). Dev notes: "an event CTA (CMS-swappable:
 * upcoming live session, new course, or offer; hidden if none)".
 *
 * Points at a course in the LMS catalogue; title, languages and link come from the catalogue.
 * Set to null to hide the card. The card is also hidden when the course is not in the catalogue.
 */
export interface BlogSidebarCta {
  eyebrow: string;
  courseSlug: string;
  button: string;
}

// export const BLOG_SIDEBAR_CTA: BlogSidebarCta | null = {
//   eyebrow: "UPCOMING LIVE SESSION",
//   courseSlug: "tithi-darshika",
//   button: "Register",
// };

export const BLOG_SIDEBAR_CTA: BlogSidebarCta | null = null;
