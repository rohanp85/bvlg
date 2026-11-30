
import "server-only";
import { sanityClient } from "@/lib/sanity";

export type SanityLiveSession = {
  _id: string;
  title: string;
  description: string;
  category: string;
  sessionDate: string;
  language: string;
  priceInr: number;
  detailsUrl: string;
  publishedAt: string;
};

const LIVE_SESSIONS_QUERY = `*[
  _type == "liveSession" &&
  isActive == true &&
  defined(title) &&
  defined(category) &&
  defined(detailsUrl) &&
  defined(publishedAt) &&
  publishedAt <= now()
] | order(publishedAt desc) {
  _id,
  title,
  description,
  category,
  sessionDate,
  language,
  priceInr,
  detailsUrl,
  publishedAt
}`;

export async function getLiveSessions(): Promise<SanityLiveSession[]> {
  return sanityClient.fetch<SanityLiveSession[]>(
    LIVE_SESSIONS_QUERY,
    {},
    { next: { revalidate: 300 } }
  );
}
