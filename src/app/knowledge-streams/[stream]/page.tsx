
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import KnowledgeStreamsPage from "@/components/knowledge-streams/KnowledgeStreamsPage";
import { STREAMS, type StreamSlug } from "@/content/streams";

export const instant = false;

/**
 * Public URL slug -> actual slug in src/content/streams.ts.
 * Both currently use the same slugs.
 */
const STREAM_SLUG_ALIASES: Record<string, StreamSlug> = {
  "scriptures-texts": "scriptures-texts",
  "orbiting-bharat": "orbiting-bharat",
  education: "education",
  "health-ayurveda": "health-ayurveda",
  "virtue-civilisation": "virtue-civilisation",
  "skills-craft": "skills-craft",
};

type Props = {
  params: Promise<{
    stream: string;
  }>;
};

/**
 * Generate a page for each public stream URL.
 */
export function generateStaticParams() {
  return Object.keys(STREAM_SLUG_ALIASES).map((stream) => ({
    stream,
  }));
}

/**
 * Generate SEO metadata for the selected stream.
 */
export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { stream: urlSlug } = await params;
  const actualSlug = STREAM_SLUG_ALIASES[urlSlug];

  const selectedStream = STREAMS.find(
    (item) => item.slug === actualSlug
  );

  if (!selectedStream) {
    return {
      title: "Stream Not Found | Brahm Varchas Shiksha",
      description: "The requested knowledge stream could not be found.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return {
    title: `${selectedStream.shortEn} | Brahm Varchas Shiksha`,
    description:
      selectedStream.detail?.body ??
      selectedStream.homeBlurb ??
      `Explore ${selectedStream.shortEn} at Brahm Varchas Shiksha.`,
    alternates: {
      canonical: `/knowledge-streams/${urlSlug}`,
    },
  };
}

/**
 * Render the stream selected by the URL.
 */
export default async function StreamPage({ params }: Props) {
  const { stream: urlSlug } = await params;
  const actualSlug = STREAM_SLUG_ALIASES[urlSlug];

  if (!actualSlug) {
    notFound();
  }

  const selectedStream = STREAMS.find(
    (item) => item.slug === actualSlug
  );

  if (!selectedStream) {
    notFound();
  }

  return (
    <KnowledgeStreamsPage
      selectedStreamSlug={selectedStream.slug}
    />
  );
}
