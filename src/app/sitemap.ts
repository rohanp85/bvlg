import type { MetadataRoute } from "next";
import { LEARNING_PATHS } from "@/content/paths";
import { STREAMS, categoryHref } from "@/content/streams";
import { getBlogPosts } from "@/lib/blog";
import { getCatalogue } from "@/lib/lms";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const [{ courses }, { posts }] = await Promise.all([getCatalogue(), getBlogPosts()]);
  const paths = [
    "/",
    "/courses",
    "/learning-paths",
    "/about",
    "/contact",
    "/faqs",
    "/testimonials",
    "/blogs",
    "/resources",
    ...posts.filter((p) => p.href && p.body?.length).map((p) => `/blogs/${p.slug}`),
    ...courses.map((c) => `/courses/${c.slug}`),
    ...LEARNING_PATHS.map((p) => `/learning-paths/${p.slug}`),
    ...STREAMS.flatMap((s) => s.categories.filter((c) => c.live).map((c) => categoryHref(s.slug, c.slug))),
  ];
  const uniquePaths = [...new Set(paths)];
  return uniquePaths.flatMap((p) => {
    const canonical = `${site}${p}`;
    const hindi = `${site}/hi${p === "/" ? "" : p}`;
    const languages = { en: canonical, hi: hindi, "x-default": canonical };
    return [
      { url: canonical, alternates: { languages } },
      { url: hindi, alternates: { languages } },
    ];
  });
}
