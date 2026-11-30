/**
 * Site-wide navigation, from Figma header (124:450), footer (124:1323) and
 * "DEV NOTES – Global navigation" (124:1440) navigation map.
 */

export const PRIMARY_NAV = [
  { label: "Courses", href: "/courses" },
  { label: "Learning Paths", href: "/learning-paths" },
  { label: "Resources", href: "/resources" },
  { label: "Blogs", href: "/blogs" },
  { label: "About Us", href: "/about" },
] as const;

export const FOOTER_GROUPS = [
  {
    title: "Explore",
    links: [
      { label: "Knowledge Streams", href: "/knowledge-streams" },
      { label: "Courses", href: "/courses" },
      { label: "Learning Paths", href: "/learning-paths" },
      { label: "Resources", href: "/resources" },
    ],
  },
  {
    title: "Learn",
    links: [
      { label: "E-books", href: "/courses?format=e-books" },
      { label: "Live sessions", href: "/courses?format=live-sessions" },
      { label: "Articles-essays", href: "/courses?format=articles-essays" },
      { label: "Short film / Animation", href: "/courses?format=short-film-animation" },
    ],
  },
  {
    title: "About",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Team", href: "/about#team" },
      { label: "Testimonials", href: "/testimonials" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "FAQ", href: "/faqs" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Use", href: "/terms-of-use" },
      { label: "Refund Policy", href: "/refund-policy" },
    ],
  },
] as const;

/**
 * Social profile URLs are not in the Figma file. Set them via environment variables;
 * an icon whose URL is not configured is not rendered (no dead links).
 */

export const SOCIAL_LINKS = [
  { name: "YouTube", icon: "/figma/social-youtube.svg",  target: "_blank", href: "https://www.youtube.com/@brahmvarchasshiksha" },
  { name: "Instagram", icon: "/figma/social-instagram.svg",  target: "_blank", href: "https://www.instagram.com/brahmvarchasshiksha" },
  { name: "Facebook", icon: "/figma/social-facebook.svg",  target: "_blank", href: "https://www.facebook.com/profile.php?id=100040195303676&mibextid=REkXMA" },
  { name: "X (Twitter)", icon: "/figma/social-twitter.svg",  target: "_blank", href: "https://twitter.com/BVShiksha" },
] as const;


/** Contact details (Figma Contact Us 124:5037 + dev notes navigation map). */
export const CONTACT = {
  email: "contactus@brahmvarchas.org",
  rpEmail: "rpcontact@brahmvarchas.org",
  whatsappDisplay: "+91 93116 83145",
  whatsappUrl: "https://wa.me/919311683145",
};

/** Contact page "Follow Brahm Varchas" chips (text marks as drawn in Figma). Rendered only when set. */
export const SOCIAL_CHIPS = [
  { mark: "f", name: "Facebook", href: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK },
  { mark: "X", name: "X (Twitter)", href: process.env.NEXT_PUBLIC_SOCIAL_TWITTER },
  { mark: "IG", name: "Instagram", href: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM },
  { mark: "in", name: "LinkedIn", href: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN },
  { mark: "YT", name: "YouTube", href: process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE },
] as const;

export const SITE = {
  name: "Brahm Varchas",
  tagline: "Translate Knowledge • Transform Society",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "A modern learning platform rooted in Bhartiya Knowledge Traditions, with structured learning journeys for today's learners.",
};
