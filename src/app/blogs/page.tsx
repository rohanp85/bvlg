import type { Metadata } from "next";
import { Suspense } from "react";
import { BlogBrowser, BlogBrowserWithParams } from "@/components/blogs/BlogBrowser";
import { cardOf, getBlogPosts, readMinutes } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blogs",
  description: "Reflections and essays from Brahm Varchas, in English and Hindi.",
  alternates: { languages: { en: "/blogs", hi: "/hi/blogs", "x-default": "/blogs" } },
};

/** Blogs listing (Figma 124:5435). Posts come from the blog CMS (Sanity, phase 2). */
export default async function BlogsPage() {
  const { posts: all } = await getBlogPosts();
  // The listing needs card fields only; the body stays on the server.
  const posts = all.map((p) => ({ ...cardOf(p), readMinutes: readMinutes(p) }));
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
