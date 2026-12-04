import "server-only";

import { cacheLife } from "next/cache";
import { sanityClient } from "@/lib/sanity";
import { fixturesAllowed } from "@/lib/lms";
import { DESIGN_FIXTURE_POSTS } from "./fixtures";
import type { BlogBlock, BlogInline, BlogPost } from "./types";
import { localizeHref } from "@/lib/i18n/dictionary";

export type { BlogBlock, BlogInline, BlogPost } from "./types";

type SanityImage = {
  assetUrl?: string;
  alt?: string;
};

type SanityChild = {
  text?: string;
  marks?: string[];
};

type SanityMark = {
  _key?: string;
  _type?: string;
  href?: string;
};

type SanityBodyBlock = {
  _type?: string;
  _key?: string;
  style?: string;
  children?: SanityChild[];
  markDefs?: SanityMark[];
  listItem?: string;
  assetUrl?: string;
  alt?: string;
  caption?: string;
};

type SanityPost = {
  _id: string;
  title?: string;
  slug?: string;
  excerpt?: string;
  author?: string;
  authorPhoto?: string;
  authorRole?: string;
  authorBio?: string;
  publishedAt?: string;
  language?: "en" | "hi";
  category?: string;
  featuredImage?: SanityImage;
  body?: SanityBodyBlock[];
  seoTitle?: string;
  seoDescription?: string;
  translationSlug?: string;
};

const POSTS_QUERY = `
  *[
    _type == "post" &&
    defined(slug.current) &&
    !(_id in path("drafts.**"))
  ] | order(publishedAt desc) {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    author,
    "authorPhoto": authorPhoto.asset->url,
    authorRole,
    authorBio,
    publishedAt,
    language,
    category,
    "featuredImage": {
      "assetUrl": featuredImage.asset->url,
      "alt": featuredImage.alt
    },
    "body": body[] {
      _type,
      _key,
      style,
      listItem,
      children[] {
        text,
        marks
      },
      markDefs[] {
        _key,
        _type,
        href
      },
      "assetUrl": asset->url,
      alt,
      caption
    },
    seoTitle,
    seoDescription,
    "translationSlug": translationSlug.current
  }
`;

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "");
}

function categoryLabel(category?: string): string | undefined {
  if (!category) return undefined;

  const labels: Record<string, string> = {
    education: "Education",
    "indian-knowledge-systems": "Indian Knowledge Systems",
    ayurveda: "Ayurveda",
    "culture-heritage": "Culture & Heritage",
    general: "General",
  };

  return labels[category] ?? category;
}

function convertInline(
  children: SanityChild[] = [],
  markDefs: SanityMark[] = [],
): BlogInline[] {
  const result: BlogInline[] = [];

  for (const child of children) {
    const text = child.text ?? "";

    const linkKey = child.marks?.find((mark) =>
      markDefs.some((definition) => definition._key === mark),
    );

    const linkDefinition = linkKey
      ? markDefs.find((definition) => definition._key === linkKey)
      : undefined;

    if (linkDefinition?.href) {
      result.push({
        type: "link",
        text,
        href: linkDefinition.href,
      });
    } else {
      result.push({
        type: "text",
        text,
      });
    }
  }

  return result;
}

function convertBody(body: SanityBodyBlock[] = []): BlogBlock[] {
  const result: BlogBlock[] = [];

  let listItems: string[] = [];
  let listType: "bullet" | "number" | undefined;

  const flushList = () => {
    if (listItems.length) {
      result.push({
        type: "list",
        items: listItems,
      });

      listItems = [];
      listType = undefined;
    }
  };

  for (const block of body) {
    if (block._type === "block") {
      const children = convertInline(
        block.children ?? [],
        block.markDefs ?? [],
      );

      const text = children.map((child) => child.text).join("");

      if (block.listItem === "bullet" || block.listItem === "number") {
        if (listType !== block.listItem) {
          flushList();
          listType = block.listItem;
        }

        listItems.push(text);
        continue;
      }

      flushList();

      if (
        block.style === "h2" ||
        block.style === "h3" ||
        block.style === "h4"
      ) {
        result.push({
          type: "h2",
          text,
          id: slugify(text) || block._key || "section",
        });
      } else if (block.style === "blockquote") {
        result.push({
          type: "pullquote",
          text,
        });
      } else {
        result.push({
          type: "p",
          text,
          children,
        });
      }
    } else if (block._type === "image" && block.assetUrl) {
      flushList();

      result.push({
        type: "figure",
        src: block.assetUrl,
        alt: block.alt ?? "",
        ...(block.caption ? { caption: block.caption } : {}),
      });
    }
  }

  flushList();

  return result;
}

function mapSanityPost(post: SanityPost): BlogPost {
  const thumbnail = post.featuredImage?.assetUrl ?? "";

  return {
    slug: post.slug ?? post._id,
    title: post.title ?? "Untitled blog",
    excerpt: post.excerpt ?? "",
    author: post.author ?? "Brahm Varchas Shiksha",
    ...(post.authorPhoto ? { authorPhoto: post.authorPhoto } : {}),
    ...(post.authorRole ? { authorRole: post.authorRole } : {}),
    ...(post.authorBio ? { authorBio: post.authorBio } : {}),
    date: post.publishedAt ?? null,
    language: post.language === "hi" ? "hi" : "en",
    category: categoryLabel(post.category),
    stream: post.category as BlogPost["stream"],
    thumbnail,
    featured: false,
    href: `/blogs/${post.slug ?? post._id}`,
    ...(thumbnail ? { leadImage: thumbnail } : {}),
    ...(post.translationSlug
      ? { translationSlug: post.translationSlug }
      : {}),
    body: convertBody(post.body),
  };
}

/**
 * Fetch published blogs from Sanity.
 * Design fixtures remain available only when Sanity is not configured.
 */
export async function getBlogPosts(): Promise<{
  source: "sanity" | "design-fixture";
  posts: BlogPost[];
}> {
  "use cache";
  cacheLife("minutes");

  const sanityConfigured =
    Boolean(process.env.SANITY_PROJECT_ID) &&
    Boolean(process.env.SANITY_DATASET) &&
    Boolean(process.env.SANITY_API_VERSION);

  if (sanityConfigured) {
    const sanityPosts = await sanityClient.fetch<SanityPost[]>(
      POSTS_QUERY,
      {},
      { perspective: "published" },
    );

    return {
      source: "sanity",
      posts: sanityPosts.map(mapSanityPost),
    };
  }

  return {
    source: "design-fixture",
    posts: fixturesAllowed() ? DESIGN_FIXTURE_POSTS : [],
  };
}

export async function getBlogPost(
  slug: string,
): Promise<BlogPost | null> {
  const { posts } = await getBlogPosts();

  const normalizeSlug = (value: string) => {
    try {
      return decodeURIComponent(value).normalize("NFC");
    } catch {
      return value.normalize("NFC");
    }
  };

  const requestedSlug = normalizeSlug(slug);

  return (
    posts.find(
      (post) =>
        normalizeSlug(post.slug) === requestedSlug &&
        Boolean(post.body?.length),
    ) ?? null
  );
}

/** Card fields only; the body stays on the server. */
export function cardOf(post: BlogPost): BlogPost {
  const { body, ...card } = post;
  void body;
  return card;
}

/** Newest first; undated posts keep their CMS order after dated ones. */
export function newestFirst(posts: BlogPost[]): BlogPost[] {
  return [...posts].sort((a, b) =>
    (b.date ?? "").localeCompare(a.date ?? ""),
  );
}

/** Reading time from the body text (about 200 words a minute). */
export function readMinutes(post: BlogPost): number | undefined {
  if (post.readMinutes) return post.readMinutes;
  if (!post.body?.length) return undefined;

  const text = post.body
    .map((block) => {
      if (block.type === "list") return block.items.join(" ");
      if (block.type === "verse") return block.lines.join(" ");
      if ("text" in block) return block.text;
      return "";
    })
    .join(" ");

  const words = text.split(/\s+/).filter(Boolean).length;

  return Math.max(1, Math.round(words / 200));
}

/** Section headings for "On this page". */
export function headingsOf(body: BlogBlock[] = []) {
  return body.filter(
    (block): block is Extract<BlogBlock, { type: "h2" }> =>
      block.type === "h2",
  );
}

/**
 * Translate only reader-facing blog copy. Slugs, links, image URLs, block IDs,
 * dates and CMS identifiers remain unchanged.
 */
export async function translateBlogPostToHindi(post: BlogPost): Promise<BlogPost> {
  if (!post.body?.length) return post;
  if (post.language === "hi") {
    const localizedBody = post.body.map((block) => {
      if (block.type !== "p" || !block.children?.length) return block;
      return {
        ...block,
        children: block.children.map((child) =>
          child.type === "link"
            ? { ...child, href: localizeHref(child.href, "hi") }
            : { ...child },
        ),
      };
    });
    return { ...post, body: localizedBody };
  }

  const values: string[] = [post.title, post.excerpt];
  const slots: Array<(value: string) => void> = [];
  const translated: string[] = [];

  const add = (value: string, apply: (next: string) => void) => {
    if (!value.trim()) return;
    values.push(value);
    slots.push(apply);
  };

  const body = post.body.map((block) => {
    switch (block.type) {
      case "p": {
        if (block.children?.length) {
          const children = block.children.map((child) =>
            child.type === "link"
              ? { ...child, href: localizeHref(child.href, "hi") }
              : { ...child },
          );
          children.forEach((child, index) => add(child.text, (next) => { children[index].text = next; }));
          return { ...block, children, text: "" };
        }
        let text = block.text;
        add(block.text, (next) => { text = next; });
        return { ...block, get text() { return text; } };
      }
      case "h2":
      case "pullquote": {
        let text = block.text;
        add(block.text, (next) => { text = next; });
        return { ...block, get text() { return text; } };
      }
      case "verse": {
        const lines = [...block.lines];
        lines.forEach((line, index) => add(line, (next) => { lines[index] = next; }));
        let source = block.source;
        if (source) add(source, (next) => { source = next; });
        return { ...block, lines, get source() { return source; } };
      }
      case "list": {
        const items = [...block.items];
        items.forEach((item, index) => add(item, (next) => { items[index] = next; }));
        return { ...block, items };
      }
      case "figure": {
        let caption = block.caption;
        let alt = block.alt;
        if (caption) add(caption, (next) => { caption = next; });
        if (alt) add(alt, (next) => { alt = next; });
        return { ...block, get caption() { return caption; }, get alt() { return alt; } };
      }
    }
  });

  try {
    const { translateTexts } = await import("@/lib/google-translate");
    const output: string[] = [];
    for (let offset = 0; offset < values.length; offset += 100) {
      output.push(...await translateTexts(values.slice(offset, offset + 100), { targetLanguage: "hi", sourceLanguage: "en" }));
    }
    const title = output[0] ?? post.title;
    const excerpt = output[1] ?? post.excerpt;
    output.slice(2).forEach((value, index) => slots[index]?.(value));
    return { ...post, title, excerpt, language: "hi", body: body as BlogBlock[] };
  } catch (error) {
    console.warn("[blog] Hindi translation unavailable; showing source content.", error);
    return { ...post, body: body as BlogBlock[] };
  }
}
