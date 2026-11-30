
import { NextResponse } from "next/server";
import { getLatestYouTubeVideos } from "@/lib/youtube";

export async function GET() {
  try {
    const videos = await getLatestYouTubeVideos();

    return NextResponse.json(
      {
        videos: videos.slice(0, 12),
      },
      {
        headers: {
          "Cache-Control":
            "public, s-maxage=21600, stale-while-revalidate=86400",
        },
      }
    );
  } catch (error) {
    console.error("Failed to load YouTube videos:", error);

    return NextResponse.json(
      {
        error: "YouTube videos are temporarily unavailable.",
        videos: [],
      },
      {
        status: 503,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  }
}
