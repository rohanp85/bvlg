
import "server-only";
import { sanityClient } from "@/lib/sanity";

export type Podcast = {
  _id: string;
  title: string;
  youtubeUrl: string;
  thumbnail: string | null;
  thumbnailAlt: string;
  publishedAt: string;
};

const PODCASTS_QUERY = `*[
  _type == "podcast" &&
  isActive == true &&
  defined(title) &&
  defined(youtubeUrl) &&
  defined(publishedAt) &&
  publishedAt <= now()
] | order(publishedAt desc) {
  _id,
  title,
  youtubeUrl,
  publishedAt,
  "thumbnail": thumbnail.asset->url,
  "thumbnailAlt": coalesce(thumbnail.alt, title)
}`;

export async function getPodcasts(): Promise<Podcast[]> {
  return sanityClient.fetch<Podcast[]>(
    PODCASTS_QUERY,
    {},
    { next: { revalidate: 300 } }
  );
}
