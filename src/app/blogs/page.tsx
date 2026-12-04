import type { Metadata } from "next";
import { Suspense } from "react";
import { BlogBrowser, BlogBrowserWithParams } from "@/components/blogs/BlogBrowser";
import { cardOf, getBlogPosts, readMinutes } from "@/lib/blog";
import { getLocalizedAlternates, getSiteLocale, translateStructuredDataToHindi } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const isHindi = (await getSiteLocale()) === "hi";
  return {
    title: isHindi ? "लेख" : "Blogs",
    description: isHindi
      ? "ब्रह्मवर्चस के विचार, लेख और भारतीय ज्ञान परंपराओं पर आधारित निबंध।"
      : "Reflections and essays from Brahm Varchas, in English and Hindi.",
    alternates: await getLocalizedAlternates("/blogs"),
  };
}

/** Blogs listing (Figma 124:5435). Posts come from the blog CMS (Sanity, phase 2). */
export default async function BlogsPage() {
  const { posts: all } = await getBlogPosts();
  // The listing needs card fields only; the body stays on the server.
  let posts = all.map((p) => ({ ...cardOf(p), readMinutes: readMinutes(p) }));
  if (await getSiteLocale() === "hi") {
    posts = await translateStructuredDataToHindi(posts);
  }
  return (
    <Suspense
      fallback={
        <BlogBrowser posts={posts} initial={{ q: "", stream: "", lang: "", sort: "newest", page: 1, tag: "", author: "" }} />
      }
    >
      <BlogBrowserWithParams posts={posts} />
    </Suspense>
  );
}
