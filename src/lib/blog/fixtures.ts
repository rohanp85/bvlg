import type { BlogBlock, BlogPost } from "./types";

/**
 * DESIGN FIXTURES — not real posts. Used only in development / design-QA builds.
 * Listing cards from Figma "Blogs" (124:5435); the post body is the template text of
 * "Blog post – detail" (218:1360), kept verbatim (placeholders included).
 */
const PARA =
  "[Article paragraph: the main text of the post goes here. Body text is 18 px on a 32 px line height for comfortable reading.]";

const TEMPLATE_BODY: BlogBlock[] = [
  { type: "p", text: PARA },
  { type: "p", text: PARA },
  { type: "h2", text: "[Section heading]", id: "section-heading" },
  { type: "p", text: PARA },
  { type: "verse", lines: ["[Quoted verse, line one]", "[Quoted verse, line two]"], source: "[Source of the shloka]" },
  { type: "p", text: PARA },
  { type: "figure", src: "/figma/blog-featured.png", caption: "[Image caption]" },
  { type: "h2", text: "[Second section heading]", id: "second-section-heading" },
  { type: "p", text: PARA },
  { type: "pullquote", text: "[A powerful line from the post, highlighted.]" },
  { type: "list", items: ["[List point]", "[List point]", "[List point]"] },
  { type: "p", text: PARA },
];

const DETAIL = {
  leadImage: "/figma/course-narmada-darshan.png",
  imageCredit: "[Image credit]",
  body: TEMPLATE_BODY,
};

export const DESIGN_FIXTURE_POSTS: BlogPost[] = [
  {
    slug: "framing-the-facets-of-womens-empowerment",
    title: "Framing the facets of women's empowerment",
    excerpt: "[A two-line summary of the post, to be provided.]",
    author: "Anshu Dubey",
    authorRole: "Founder, Brahm Varchas",
    authorBio: "[One or two lines about the author, to be provided.]",
    authorPhoto: "/figma/team-anshu-dubey.png",
    date: null,
    category: "उपयोजित लेखन",
    tags: ["Women", "Society", "उपयोजित लेखन", "Blogs"],
    language: "en",
    thumbnail: "/figma/blog-featured.png",
    featured: true,
    href: "/blogs/framing-the-facets-of-womens-empowerment",
    ...DETAIL,
  },
  {
    slug: "kya-sahitya-yuva-man-ki-drishti-ko-gadh-sakta-hai",
    title: "क्या साहित्य युवा मन की दृष्टि को गढ़ सकता है?",
    titleIsHindi: true,
    excerpt: "[पोस्ट का दो पंक्तियों का सार।]",
    author: "Anshu Dubey",
    authorRole: "Founder, Brahm Varchas",
    authorPhoto: "/figma/team-anshu-dubey.png",
    date: null,
    stream: "education",
    language: "hi",
    thumbnail: "/figma/blog-thumb-1.png",
    href: "/blogs/kya-sahitya-yuva-man-ki-drishti-ko-gadh-sakta-hai",
    ...DETAIL,
  },
  ...(
    [
      ["en", 2, "health-ayurveda"],
      ["hi", 3, "virtue-civilisation"],
      ["en", 4, "scriptures-texts"],
      ["en", 5, "education"],
      ["hi", 6, "skills-craft"],
    ] as const
  ).map(([lang, n, stream]) => ({
    slug: `blog-post-${n}`,
    title: "Blog post title",
    excerpt: "A two-line excerpt from the post that invites the reader to continue.",
    author: "Author",
    date: null,
    stream,
    language: lang,
    thumbnail: `/figma/blog-thumb-${n}.png`,
    href: `/blogs/blog-post-${n}`,
    ...DETAIL,
  })),
];
