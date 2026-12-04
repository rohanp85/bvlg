import type { MetadataRoute } from "next";
import { LEARNING_PATHS } from "@/content/paths";
import { STREAMS, categoryHref } from "@/content/streams";
import { getBlogPosts } from "@/lib/blog";
import { getCatalogue } from "@/lib/lms";

/**
 * The /hi rewrite serves translated counterparts for the site's supported
 * shared routes. Do not emit alternates for query-only or external URLs.
 * Keep route collection centralized so every locale uses the same source set.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const configuredSite = process.env.NEXT_PUBLIC_SITE_URL;
  const site = (configuredSite || "https://brahmvarchas.org").replace(/\/$/, "");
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
    "/privacy-policy",
    "/terms-of-use",
    "/refund-policy",
    ...posts
      .filter((post) => post.href && post.body?.length)
      .map((post) => `/blogs/${post.slug}`),
    ...courses.map((course) => `/courses/${course.slug}`),
    ...LEARNING_PATHS.map((path) => `/learning-paths/${path.slug}`),
    ...STREAMS.flatMap((stream) =>
      stream.categories
        .filter((category) => category.live)
        .map((category) => categoryHref(stream.slug, category.slug)),
    ),
  ];

  const uniquePaths = [...new Set(paths)];
  return uniquePaths.flatMap((pathname) => {
    const englishUrl = `${site}${pathname}`;
    const hindiUrl = `${site}/hi${pathname === "/" ? "" : pathname}`;
    const languages = {
      en: englishUrl,
      hi: hindiUrl,
      "x-default": englishUrl,
    };

    return [
      { url: englishUrl, alternates: { languages } },
      { url: hindiUrl, alternates: { languages } },
    ];
  });
}
