import type { StreamSlug } from "./streams";

/**
 * Category list used by the Courses page CATEGORY filter (Figma 1:201), category pages and
 * mega menu links. Names are exactly as authored in Figma. Managed in the CMS in production.
 *
 * The Figma filter says "Show all 12 categories" but only names 6 of them; the four other Education
 * categories come from the mega menu. The remaining two are not in the design and must come from the
 * client / CMS.
 */
export interface CategoryRef {
  slug: string;
  stream: StreamSlug;
  nameHi: string;
  nameEn: string;
}

export const CATEGORIES: CategoryRef[] = [
  { slug: "holistic-parenting", stream: "virtue-civilisation", nameHi: "वैदिक पेरेंटिंग", nameEn: "Holistic Parenting" },
  { slug: "swasthavritta", stream: "health-ayurveda", nameHi: "स्वस्थ वृत्त", nameEn: "SwasthaVritta" },
  { slug: "india-of-temples", stream: "orbiting-bharat", nameHi: "मंदिरों का भारत", nameEn: "India of temples" },
  { slug: "indian-sports", stream: "education", nameHi: "भारतीय खेल", nameEn: "Indian Sports" },
  { slug: "garbha-vigyan", stream: "health-ayurveda", nameHi: "गर्भ विज्ञान", nameEn: "Garbha Vigyan" },
  {
    slug: "gurukul-education",
    stream: "education",
    nameHi: "गुरुकुल शिक्षा/ भारतीय शिक्षा",
    nameEn: "Gurukul Education / Indian Education",
  },
  { slug: "ayurveda-subject-education", stream: "education", nameHi: "आयुर्वेद विषय शिक्षा", nameEn: "Ayurveda subject education" },
  { slug: "vedic-educational-methods", stream: "education", nameHi: "वैदिक शिक्षण पद्धतियाँ", nameEn: "Vedic educational methods" },
  { slug: "story-telling", stream: "education", nameHi: "कथा कथन", nameEn: "Story Telling" },
  { slug: "astronomy", stream: "education", nameHi: "खगोल", nameEn: "Astronomy" },
];

export function getCategory(slug: string): CategoryRef | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
