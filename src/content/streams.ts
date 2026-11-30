/**
 * Knowledge streams and their categories.
 *
 * Source: Figma "Mega Menu – Knowledge Streams (Desktop)" (0:20) and Home "Explore the Knowledge" (124:777).
 * In production this comes from the CMS (Sanity). Only categories marked live are linked (dev notes).
 * Only the Education stream's categories are present in the Figma file; the other streams'
 * categories must be supplied by the client / CMS.
 */

export type StreamSlug =
  | "scriptures-texts"
  | "orbiting-bharat"
  | "education"
  | "health-ayurveda"
  | "virtue-civilisation"
  | "skills-craft";

export interface Category {
  slug: string;
  nameHi: string;
  nameEn: string;
  blurb: string;
  image: string;
  live: boolean;
}

export interface Stream {
  slug: StreamSlug;
  nameHi: string;
  labelEn: string;
  shortEn: string;
  accent: string;
  iconBg: string;
  iconBorder?: string;
  homeImage: string;
  homeBlurb: string;
  detail?: {
    headline: string;
    body: string;
  };
  categories: Category[];
}

export const STREAMS: Stream[] = [
  {
    slug: "scriptures-texts",
    nameHi: "शास्त्र व ग्रंथ",
    labelEn: "SCRIPTURES | TEXTS",
    shortEn: "Scriptures | Texts",
    accent: "var(--stream-shastra)",
    iconBg: "#463d2d",
    iconBorder: "#d9c28f",
    homeImage: "/figma/stream-shastra.png",
    homeBlurb: "Vedic texts, Upanishads, Ramayana, Mahabharata, Vastu Shastra and other texts.",
    detail: {
      headline: "Explore the Wisdom of India's Sacred Texts",
      body: "Discover India’s rich heritage of Shastras, Granthas and Vedic texts through structured study and reading, exploring the foundations of Bhartiya knowledge and philosophy.",
    },
    categories: [
      {
        slug: "method-of-reading-indian-texts",
        nameHi: "ग्रंथ पढ़ने की विधि",
        nameEn: "Method of reading Indian texts",
        blurb: "How shastriya texts are read and taught in the guru tradition",
        image: "/figma/method-of-reading-indian-texts.png",
        live: true,
      },
      {
        slug: "bhagvad-gita",
        nameHi: "भगवद्गीता",
        nameEn: "Bhagvad Gita",
        blurb: "Study, essence and practical application of the Gita",
        image: "/figma/bhagvad-gita.png",
        live: true,
      },
      {
        slug: "ramayan",
        nameHi: "रामायण",
        nameEn: "Ramayan",
        blurb: "Scriptural interpretations, characters and the ideals of Ramrajya",
        image: "/figma/category-ramayan.png",
        live: true,
      },
      {
        slug: "shastra-based-modern-literature",
        nameHi: "शास्त्र आधारित साहित्य",
        nameEn: "Shastra based modern literature",
        blurb: "E-books presenting Indian knowledge systems for today",
        image: "/figma/shastra-based-modern-literature.png",
        live: true,
      },
    ],
  },
  {
    slug: "orbiting-bharat",
    nameHi: "भारत परिक्रमा",
    labelEn: "ORBITING BHARAT",
    shortEn: "Orbiting Bharat",
    accent: "var(--stream-bharat)",
    iconBg: "#883000",
    homeImage: "/figma/stream-bharat.png",
    homeBlurb: "Temples, architecture, history, places and lesser known dimensions of Bharat.",
    detail: {
      headline: "Discover the Wonders of India's Heritage",
      body: "Explore Bharat’s rich architectural, historical and cultural heritage through its remarkable places, people and events, uncovering lesser-known insights into Indian architecture, science and history.",
    },
    categories: [
      {
        slug: "india-of-temples",
        nameHi: "मंदिरों का भारत",
        nameEn: "India of Temples",
        blurb: "Known and unknown, existing and lost temples of Bharat",
        image: "/figma/india-of-temples.png",
        live: true,
      },
      {
        slug: "true-history",
        nameHi: "यथार्थ इतिहास",
        nameEn: "True history Series",
        blurb: "Bharat's history through authentic sources and historical evidence",
        image: "/figma/true-history.png",
        live: true,
      },
    ],
  },
  {
    slug: "education",
    nameHi: "शिक्षा",
    labelEn: "EDUCATION",
    shortEn: "Education",
    accent: "var(--stream-shiksha)",
    iconBg: "#ff0000",
    homeImage: "/figma/stream-shiksha.png",
    homeBlurb: "Indian approaches to learning, Gurukul education and teaching methods.",
    detail: {
      headline: "Learn the Indian way of learning.",
      body: "Subjects arranged in their shastriya order of study, from language and applied sciences to arts and education, as taught in the gurukul parampara.",
    },
    categories: [
      {
        slug: "gurukul-education",
        nameHi: "गुरुकुल शिक्षा/ भारतीय शिक्षा",
        nameEn: "Gurukul Education / Indian Education",
        blurb: "How the gurukul educated the whole person",
        image: "/figma/gurukul-education.png",
        live: true,
      },
      {
        slug: "ayurveda-subject-education",
        nameHi: "आयुर्वेद विषय शिक्षा",
        nameEn: "Ayurveda subject education",
        blurb: "Ayurveda taught as a subject of study",
        image: "/figma/ayurveda-subject-education.png",
        live: true,
      },
      {
        slug: "vedic-educational-methods",
        nameHi: "वैदिक शिक्षण पद्धतियाँ",
        nameEn: "Vedic educational methods",
        blurb: "Classroom methods from Vedic pedagogy",
        image: "/figma/vedic-educational-methods.png",
        live: true,
      },
      {
        slug: "story-telling",
        nameHi: "कथा कथन",
        nameEn: "Story Telling",
        blurb: "Teaching values through Bharat's stories",
        image: "/figma/story-telling.png",
        live: true,
      },
      {
        slug: "indian-sports",
        nameHi: "भारतीय खेल",
        nameEn: "Indian Sports",
        blurb: "Traditional games and physical culture of Bharat",
        image: "/figma/indian-sports.png",
        live: true,
      },
      {
        slug: "astronomy",
        nameHi: "खगोल",
        nameEn: "Astronomy",
        blurb: "Bharat's sciences of the sky and time",
        image: "/figma/astronomy.png",
        live: true,
      },
      
{
  slug: "chhanda-shastra",
  nameHi: "छन्द शास्त्र",
  nameEn: "Chhanda Shastra",
  blurb: "The science of Vedic meter, rhythm, chanting and oral transmission.",
  image: "/figma/chhanda-shastra.png",
  live: true,
},

    ],
  },
  {
    slug: "health-ayurveda",
    nameHi: "स्वास्थ्य व आयुर्वेद",
    labelEn: "HEALTH | AYURVEDA",
    shortEn: "Health | Ayurveda",
    accent: "var(--stream-swasthya)",
    iconBg: "#6f7a4d",
    homeImage: "/figma/stream-swasthya.png",
    homeBlurb: "Ayurveda, Swasthavritta, Garbha Vigyan and Indian life sciences.",
    detail: {
      headline: "Embrace Ayurveda for a Healthier, Balanced Life.",
      body: "Explore India's timeless medical and life sciences to bring Ayurvedic wisdom into modern living, supporting a balanced, healthy and vibrant lifestyle.",
    },
    categories: [
      {
        slug: "swasthavritta",
        nameHi: "स्वस्थ वृत्त",
        nameEn: "SwasthaVritta",
        blurb: "Ayurveda's lifestyle to attain health",
        image: "/figma/swasthavritta.png",
        live: true,
      },
      {
        slug: "garbha-vigyan",
        nameHi: "गर्भ विज्ञान",
        nameEn: "Garbha Vigyan",
        blurb: "Prenatal care, childbirth and postnatal care",
        image: "/figma/garbha-vigyan.png",
        live: true,
      },
    ],
  },
  {
    slug: "virtue-civilisation",
    nameHi: "धर्म | संस्कृति",
    labelEn: "VIRTUE | CIVILISATION",
    shortEn: "Virtue | Civilisation",
    accent: "var(--stream-dharma)",
    iconBg: "#82b74b",
    homeImage: "/figma/stream-dharma.png",
    homeBlurb: "Values, traditions, rituals, sanskaras and civilisational knowledge.",
    detail: {
      headline: "Discover the Values That Shape Indian Civilisation",
      body: "Explore India's dharmic traditions, scientific practices, rituals and sanskaras to understand the cultural, ethical and civilisational foundations of Bhartiya life.",
    },
    categories: [
      {
        slug: "holistic-parenting",
        nameHi: "वैदिक पेरेंटिंग",
        nameEn: "Holistic Parenting",
        blurb: "Raising children from birth to adulthood, the Bhartiya way",
        image: "/figma/vedic-parenting.png",
        live: true,
      },
    ],
  },
  {
    slug: "skills-craft",
    nameHi: "कला | शिल्प",
    labelEn: "SKILLS | CRAFT",
    shortEn: "Skills | Craft",
    accent: "var(--stream-kala)",
    iconBg: "#cc7722",
    homeImage: "/figma/stream-kala.png",
    homeBlurb: "Traditional arts, crafts, music, dance and creative practices.",
    detail: {
      headline: "Discover the Timeless Arts and Crafts of Bharat",
      body: "Explore Bharat’s rich heritage of traditional skills, handicrafts, music and dance, celebrating creative practices and craftsmanship passed down through generations.",
    },
    categories: [
      {
        slug: "handicraft",
        nameHi: "हस्तकला",
        nameEn: "Handicraft",
        blurb: "History, techniques and significance of Indian handicrafts",
        image: "/figma/handicraft.png",
        live: true,
      },
    ],
  },
];

export const HOME_STREAM_ORDER: StreamSlug[] = [
  "education",
  "health-ayurveda",
  "virtue-civilisation",
  "orbiting-bharat",
  "scriptures-texts",
  "skills-craft",
];

export function getStream(slug: StreamSlug): Stream {
  const stream = STREAMS.find((item) => item.slug === slug);

  if (!stream) {
    throw new Error(`Unknown stream ${slug}`);
  }

  return stream;
}

export const streamHref = (slug: StreamSlug) =>
  `/knowledge-streams/${slug}`;

export const categoryHref = (
  stream: StreamSlug,
  category: string
) => `/knowledge-streams/${stream}/${category}`;

export function getCategory(
  streamSlug: StreamSlug,
  categorySlug: string
): Category | undefined {
  const stream = STREAMS.find(
    (item) => item.slug === streamSlug
  );

  return stream?.categories.find(
    (category) => category.slug === categorySlug
  );
}
