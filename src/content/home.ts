/**
 * Home page content, transcribed from the Figma Home page (124:449).
 * Per the dev notes these are CMS-managed (Sanity) in production; this file is the seed/fallback.
 * Links follow "DEV NOTES – Home page" (124:1560).
 */
import type { PillarCard } from "@/components/home/BeginPillars";
import type { DiscoverItem } from "@/components/home/DiscoverBharat";
import type { ArticleTeaser } from "@/components/home/ExploreMore";
import type { FeaturedPathData } from "@/components/home/FeaturedPath";
import type { HeroStat } from "@/components/home/Hero";
import type { FormatItem } from "@/components/home/MoreThanCourses";

export const HERO_STATS: HeroStat[] = [
  { value: "30+", label: "Published Courses" },
  { value: "30+", label: "Live sessions" },
  { value: "3", label: "Active City Chapters" },
];

export const PILLARS: PillarCard[] = [
  {
    key: "learn",
    title: "Learn",
    icon: "/figma/icon-learn.svg",
    links: [
      { label: "Education", href: "/knowledge-streams/education" },
      { label: "Scriptures | Texts", href: "/knowledge-streams/scriptures-texts" },
      { label: "Orbiting Bharat", href: "/knowledge-streams/orbiting-bharat" },
      { label: "Skills | Craft", href: "/knowledge-streams/skills-craft" },
    ],
  },
  {
    key: "improve",
    title: "Improve",
    icon: "/figma/icon-improve.svg",
    links: [
      { label: "Holistic Parenting", href: "/learning-paths/holistic-parenting" },
      { label: "Health | Ayurveda", href: "/knowledge-streams/health-ayurveda/swasthavritta" },
      // Open item in the dev notes: destination TBC (no matching category yet).
      { label: "Self Awareness", href: "/learning-paths/womans-life-stages"},
    ],
  },
  {
    key: "explore",
    title: "Explore",
    icon: "/figma/icon-explore.svg",
    links: [
      { label: "Bhagwadgeeta", href: "/knowledge-streams/scriptures-texts/bhagvad-gita" },
      { label: "Ramayan", href: "/knowledge-streams/scriptures-texts/ramayan" },
      { label: "Ayurveda", href: "/knowledge-streams/education/ayurveda-subject-education" },
      { label: "India of temples", href: "/knowledge-streams/orbiting-bharat/india-of-temples" },
    ],
  },
];

export const FEATURED_PATH: FeaturedPathData = {
  eyebrow: "POPULAR PATH",
  title: "Holistic Parenting",
  description: "Discover the Indian knowledge of Panchkosha Development based Parenting from Birth through Adulthood.",
  href: "/learning-paths/holistic-parenting",
  stats: [
    { value: "6", label: "Stages" },
    { value: "18+", label: "Hours" },
    { value: "English & Hindi", label: "Language", small: true },
  ],
  // Step course slugs are confirmed against the LMS when the catalogue is connected.
  stages: [
    { kicker: "Introduction", title: "Holistic Parenting", image: "/figma/path-stage-1.png", href: "/#" },
    { kicker: "0 to 5 years", title: "Aahar & Vihar", subtitle: "Nourishment & Lifestyle", image: "/figma/path-stage-2.png", href: "#" },
    { kicker: "6 to 10 years", title: "Vyavahar", subtitle: "Conduct & Character", image: "/figma/path-stage-3.png", href: "#" },
    { kicker: "11 to 15 years", title: "Vichar", subtitle: "Thought & Reflection", image: "/figma/path-stage-4.png", href: "#" },
    { kicker: "16 to 20 years", title: "Maitri", subtitle: "Friendship & Community", image: "/figma/path-stage-5.png", href: "#" },
    { kicker: "21 to 25 years", title: "Aadarsh", subtitle: "Ideals & Purpose", image: "/figma/path-stage-6.png", href: "#" },
  ],
};

export const DISCOVER_FEATURE: DiscoverItem = {
  title: "Temples of Bharat",
  image: "/figma/temple-1.webp",
  href: "/blogs/varadrajperumaltemple",
  alt: "Carved stone temple facade at sunset",
};

export const DISCOVER_SIDE: DiscoverItem[] = [
  {
    label: "SHASTRA & GRANTH",
    title: "Bhagavad Gita: A Contemporary Reading",
    image: "/figma/mera-geeta.png",
    href: "/courses/geetayan",
    alt: "A young man reading a manuscript",
  },
  {
    label: "SHASTRA & GRANTH",
    title: "Ramayana Across Traditions",
    image: "/figma/ramat.png",
    href: "/blogs/there-is-no-one-superior-to-rama",
    alt: "A storyteller narrating to children",
  },
];

export const DISCOVER_BOTTOM: DiscoverItem[] = [
  { label: "VIGYAN", title: "Indian Astronomy & Timekeeping", image: "/figma/discover-astronomy.png", href: "/courses/tithi-darshika", alt: "Jantar Mantar sundial" },
  { label: "EDUCATION", title: "Gurukul: The Original Learning System", image: "/figma/gurukul-hms.png", href: "/blogs?q=gurukul", alt: "A guru teaching a student outdoors" },
  { label: "SKILLS | CRAFT", title: "Indian Sports & Physical Culture", image: "/figma/red-dis-play.png", href: "/blogs/rediscovering-play-the-power-of-bhartiya-games-and-wooden-toys-in-a-modern-world", alt: "Traditional wrestlers in a pit" },
  { label: "SHASTRA & GRANTH", title: "Vedic Literature: An Overview", image: "/figma/raghu-gds.png", href: "blogs/raghuveer-gadyam-in-modern-times-awakening-the-kshatra-spirit-and-swadharma-in-a-passive-age", alt: "Palm-leaf manuscripts in a library" },
];

export const FORMATS: FormatItem[] = [
  { title: "E-books", text: "Explore ancient Indian wisdom through insightful digital books.", image: "/figma/more-ebooks.png", href: "/resources#e-library" },
  { title: "Live sessions", text: "Live sessions with Acharyas and educators.", image: "/figma/more-live-sessions.png", href: "/resources#live-sessions" },
  { title: "Article Eassy", text: "Thought-provoking articles exploring knowledge, and perspectives.", image: "/figma/more-interactive.png", href: "/resources#articles-essays" },
  { title: "Video", text: "Watch engaging videos explaining important topics and concepts.", image: "/figma/more-video.png", href: "/resources#films-videos" },
  { title: "Resources", text: "Access valuable study materials, references, and learning resources.", image: "/figma/more-resources.png", href: "/resources" },
];

export const EXPLORE_MORE: ArticleTeaser[] = [
  {
    tag: "Knowledge",
    tagStyle: "knowledge",
    title: "What is Indian Knowledge\nSystem?",
    text: "An introduction to the foundations\nand scope of Indian Knowledge\nSystems.",
    image: "/figma/explore-iks.png",
    href: "/blogs/what-is-indian-knowledge-system",
  },
  {
    tag: "Stories",
    tagStyle: "stories",
    title: "The Acharya Who Taught\nWithout Words",
    text: "A story from the Gurukul tradition\nand the power of silence in learning.",
    image: "/figma/explore-acharya.png",
    href: "/blogs/the-acharya-who-taught-without-words",
  },
  {
    tag: "Articles-essays",
    tagStyle: "essays",
    title: "Ayurveda in Everyday Life",
    text: "Practical applications of Ayurvedic\nprinciples in modern daily routines.",
    image: "/figma/explore-ayurveda.png",
    href: "/blogs/ayurveda-in-everyday-life",
  },
  {
    tag: "Updates",
    tagStyle: "updates",
    title: "New Courses Launching Soon",
    text: "Upcoming courses across the Education, Health | Ayurveda and Virtue | Civilisation streams.",
    image: "/figma/explore-updates.png",
    href: "/blogs/new-courses-launching-soon",
  },
];
