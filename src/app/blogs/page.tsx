import type { Metadata } from "next";
import { Suspense } from "react";
import { headers } from "next/headers";
import { BlogBrowser, BlogBrowserWithParams } from "@/components/blogs/BlogBrowser";
import { cardOf, getBlogPosts, readMinutes } from "@/lib/blog";
import { translateContentToHindi } from "@/lib/translation/content";

export const metadata: Metadata = {
  title: "Blogs",
  description: "Reflections and essays from Brahm Varchas, in English and Hindi.",
  alternates: { canonical: "/blogs" },
};

/** Blogs listing (Figma 124:5435). Posts come from the blog CMS (Sanity, phase 2). */
export default async function BlogsPage() {
  const isHindi = (await headers()).get("x-bv-locale") === "hi";
  const { posts: all } = await getBlogPosts();
  // The listing needs card fields only; the body stays on the server.
  const sourcePosts = all.map((p) => ({ ...cardOf(p), readMinutes: readMinutes(p) }));
  const posts = isHindi ? await translateContentToHindi(sourcePosts) : sourcePosts;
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
