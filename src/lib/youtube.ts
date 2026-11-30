
const YOUTUBE_API_BASE = "https://www.googleapis.com/youtube/v3";
const REVALIDATE_SECONDS = 6 * 60 * 60;

// Maximum long videos displayed in the Resources section.
const MAX_LONG_VIDEOS = 12;

// Videos up to 3 minutes are excluded as a practical Shorts filter.
const SHORTS_MAX_DURATION_SECONDS = 180;

export type YouTubeVideo = {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  publishedAt: string;
  durationSeconds: number;
  videoUrl: string;
  type: "video";
};

type YouTubeThumbnailSet = {
  high?: { url?: string };
  medium?: { url?: string };
  default?: { url?: string };
};

type YouTubeChannelResponse = {
  items?: Array<{
    contentDetails?: {
      relatedPlaylists?: {
        uploads?: string;
      };
    };
  }>;
};

type YouTubePlaylistResponse = {
  items?: Array<{
    snippet?: {
      publishedAt?: string;
      resourceId?: {
        videoId?: string;
      };
    };
    contentDetails?: {
      videoId?: string;
    };
  }>;
};

type YouTubeVideosResponse = {
  items?: Array<{
    id: string;
    contentDetails?: {
      duration?: string;
    };
    snippet?: {
      title?: string;
      description?: string;
      publishedAt?: string;
      thumbnails?: YouTubeThumbnailSet;
    };
  }>;
};

function getApiKey(): string {
  const key = process.env.YOUTUBE_API_KEY;

  if (!key) {
    throw new Error(
      "Missing YOUTUBE_API_KEY. Add it to your server environment variables."
    );
  }

  return key;
}

async function youtubeFetch<T>(
  endpoint: string,
  params: Record<string, string>
): Promise<T> {
  const url = new URL(`${YOUTUBE_API_BASE}/${endpoint}`);

  url.searchParams.set("key", getApiKey());

  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value);
  }

  const response = await fetch(url.toString(), {
    next: {
      revalidate: REVALIDATE_SECONDS,
    },
  });

  if (!response.ok) {
    const errorText = await response.text();

    console.error(
      `[YouTube API] ${endpoint} failed (${response.status}):`,
      errorText
    );

    throw new Error(
      `YouTube API request failed with status ${response.status}.`
    );
  }

  return (await response.json()) as T;
}

function parseDuration(duration: string): number {
  const match = duration.match(
    /^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/
  );

  if (!match) return 0;

  const hours = Number(match[1] || 0);
  const minutes = Number(match[2] || 0);
  const seconds = Number(match[3] || 0);

  return hours * 3600 + minutes * 60 + seconds;
}

function getThumbnail(
  thumbnails?: YouTubeThumbnailSet,
  videoId?: string
): string {
  return (
    thumbnails?.high?.url ??
    thumbnails?.medium?.url ??
    thumbnails?.default?.url ??
    (videoId
      ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
      : "")
  );
}

export async function getLatestYouTubeVideos(): Promise<YouTubeVideo[]> {
  const handle =
    process.env.YOUTUBE_CHANNEL_HANDLE || "@BrahmVarchasShiksha";

  // 1. Find the channel's uploads playlist.
  const channelData =
    await youtubeFetch<YouTubeChannelResponse>("channels", {
      part: "contentDetails",
      forHandle: handle.replace(/^@/, ""),
    });

  const uploadsPlaylistId =
    channelData.items?.[0]?.contentDetails?.relatedPlaylists?.uploads;

  if (!uploadsPlaylistId) {
    throw new Error(
      `Could not find the uploads playlist for ${handle}. Check YOUTUBE_CHANNEL_HANDLE.`
    );
  }

  // 2. Fetch the latest 50 uploads in playlist order.
  const playlistData =
    await youtubeFetch<YouTubePlaylistResponse>("playlistItems", {
      part: "snippet,contentDetails",
      playlistId: uploadsPlaylistId,
      maxResults: "50",
    });

  const uploadItems = playlistData.items ?? [];

  const videoIds = [
    ...new Set(
      uploadItems
        .map(
          (item) =>
            item.contentDetails?.videoId ??
            item.snippet?.resourceId?.videoId
        )
        .filter((id): id is string => Boolean(id))
    ),
  ];

  if (videoIds.length === 0) {
    return [];
  }

  // 3. Fetch duration, title, description and thumbnails.
  const details = await youtubeFetch<YouTubeVideosResponse>("videos", {
    part: "snippet,contentDetails",
    id: videoIds.join(","),
  });

  const detailsById = new Map(
    (details.items ?? []).map((video) => [video.id, video])
  );

  // 4. Exclude short-duration uploads and preserve latest-first order.
  const longVideos = videoIds.flatMap((id): YouTubeVideo[] => {
    const video = detailsById.get(id);

    if (!video?.snippet) {
      return [];
    }

    const snippet = video.snippet;
    const duration = parseDuration(
      video.contentDetails?.duration ?? ""
    );

    // Ignore live streams without a valid duration and short videos.
    if (duration <= SHORTS_MAX_DURATION_SECONDS) {
      return [];
    }

    return [
      {
        id,
        title: snippet.title ?? "YouTube video",
        description: snippet.description ?? "",
        thumbnail: getThumbnail(snippet.thumbnails, id),
        publishedAt: snippet.publishedAt ?? "",
        durationSeconds: duration,
        videoUrl: `https://www.youtube.com/watch?v=${id}`,
        type: "video",
      },
    ];
  });

  // The uploads playlist is newest-first; keep that order.
  return longVideos.slice(0, MAX_LONG_VIDEOS);
}
