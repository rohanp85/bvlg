
import type { StreamSlug } from "@/content/streams";

/** Inline text and links inside Sanity rich-text paragraphs. */
export type BlogInline =
  | { type: "text"; text: string }
  | { type: "link"; text: string; href: string };

/**
 * Article body blocks (Figma 218:1425 "Article (720)":
 * paragraph, H2 section, shloka, figure, pull quote, list).
 */
export type BlogBlock =
  | { type: "p"; text: string; children?: BlogInline[] }
  | { type: "h2"; text: string; id: string }
  | { type: "verse"; lines: string[]; source?: string }
  | { type: "figure"; src: string; caption?: string; alt?: string }
  | { type: "pullquote"; text: string }
  | { type: "list"; items: string[] };

export interface BlogPost {
  slug: string;
  title: string;
  titleIsHindi?: boolean;
  excerpt: string;
  author: string;

  /** Line under the author's name ("Founder, Brahm Varchas"). */
  authorRole?: string;
  authorBio?: string;
  authorPhoto?: string;

  /** ISO date; null in design fixtures. */
  date: string | null;

  readMinutes?: number;
  stream?: StreamSlug;

  /** Eyebrow category label, e.g. "उपयोजित लेखन". */
  category?: string;

  language: "en" | "hi";
  thumbnail: string;
  featured?: boolean;

  /** Post page URL; null when the post has no page. */
  href: string | null;

  /** Detail page (Figma 218:1360). */
  leadImage?: string;
  imageCredit?: string;
  tags?: string[];
  body?: BlogBlock[];

  /** Slug of the human translation in the other language, if one exists. */
  translationSlug?: string;
}
