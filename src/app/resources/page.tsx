
import type { Metadata } from "next";
import { Suspense } from "react";
import { headers } from "next/headers";

import {
  ResourcesHubWithParams,
  type ResourcesData,
} from "@/components/resources/ResourcesHub";

import { getPath } from "@/content/paths";
import { cardOf, getBlogPosts, newestFirst } from "@/lib/blog";
import { getCatalogue } from "@/lib/lms";
import { getLatestYouTubeVideos } from "@/lib/youtube";
import { getPodcasts } from "@/lib/podcasts";
import { getLiveSessions } from "@/lib/live-sessions";

import type { CatalogCourse } from "@/lib/lms/types";
import { translateContentToHindi } from "@/lib/translation/content";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Free films, videos, essays, blogs and podcasts from Brahm Varchas, with E-books and live sessions to go deeper.",
  alternates: {
    canonical: "/resources",
  },
};

const byRank = (a: CatalogCourse, b: CatalogCourse) =>
  a.popularityRank - b.popularityRank;

// All dynamic data fetching happens inside this component.
async function ResourcesContent() {
  const isHindi = (await headers()).get("x-bv-locale") === "hi";
  const [
    { courses },
    { posts },
    youtubeVideos,
    podcasts,
    liveSessions,
  ] = await Promise.all([
    getCatalogue(),
    getBlogPosts(),

    getLatestYouTubeVideos().catch((error) => {
      console.error(
        "[resources] Could not load YouTube videos:",
        error
      );
      return [];
    }),

    getPodcasts().catch((error) => {
      console.error(
        "[resources] Could not load Sanity podcasts:",
        error
      );
      return [];
    }),

    getLiveSessions().catch((error) => {
      console.error(
        "[resources] Could not load Sanity live sessions:",
        error
      );
      return [];
    }),
  ]);

  const open = courses
    .filter((course) => course.availability !== "closed")
    .sort(byRank);

  const free = open.filter(
    (course) => course.priceInr === 0
  );

  const path = getPath("india-of-temples");

  const data: ResourcesData = {
    films: free.filter(
      (course) =>
        course.format === "short-film-animation" ||
        course.format === "video"
    ),

    youtubeVideos,

    podcasts,

    essays: free.filter(
      (course) => course.format === "articles-essays"
    ),

    ebooks: open.filter(
      (course) => course.format === "e-books"
    ),

    liveSessions,

    blogs: newestFirst(
      posts.filter((post) => post.href)
    ).map(cardOf),

    essayPath: path
      ? {
          href: `/learning-paths/${path.slug}`,
          titleHi:
            path.title.find((title) => title.hi)?.text ?? "",
          titleEn:
            path.title
              .find((title) => !title.hi)
              ?.text.replace(/^\s*·\s*/, "") ?? "",
        }
      : null,
  };

  const localizedData = isHindi ? await translateContentToHindi(data) : data;
  return <ResourcesHubWithParams data={localizedData} />;
}

export default function ResourcesPage() {
  return (
    <Suspense
      fallback={
        <main aria-busy="true" aria-label="Loading resources">
          <p>Loading resources...</p>
        </main>
      }
    >
      <ResourcesContent />
    </Suspense>
  );
}
