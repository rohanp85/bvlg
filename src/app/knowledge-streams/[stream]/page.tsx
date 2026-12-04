
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import KnowledgeStreamsPage from "@/components/knowledge-streams/KnowledgeStreamsPage";
import { STREAMS, type StreamSlug } from "@/content/streams";
import { translateTexts } from "@/lib/google-translate";
import { getLocalizedAlternates, getSiteLocale } from "@/lib/i18n/server";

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

  const isHindi = (await getSiteLocale()) === "hi";
  let title = `${selectedStream.shortEn} | Brahm Varchas Shiksha`;
  let description =
    selectedStream.detail?.body ??
    selectedStream.homeBlurb ??
    `Explore ${selectedStream.shortEn} at Brahm Varchas Shiksha.`;

  if (isHindi) {
    try {
      [title, description] = await translateTexts([title, description], {
        sourceLanguage: "en",
        targetLanguage: "hi",
      });
    } catch (error) {
      console.warn("[knowledge-stream] Hindi metadata translation unavailable.", error);
      title = `${selectedStream.nameHi} | ब्रह्मवर्चस शिक्षा`;
    }
  }

  return {
    title,
    description,
    alternates: await getLocalizedAlternates(`/knowledge-streams/${urlSlug}`),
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
