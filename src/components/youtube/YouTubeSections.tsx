
import Image from "next/image";
import Link from "next/link";
import styles from "./YouTubeSections.module.css";
import { getLatestYouTubeVideos } from "@/lib/youtube";

export const revalidate = 21600;

export default async function YouTubeSections() {
  let videos: Awaited<ReturnType<typeof getLatestYouTubeVideos>> = [];

  try {
    videos = await getLatestYouTubeVideos();
  } catch (error) {
    console.error("Unable to render YouTube videos:", error);
  }

  const latestVideos = videos.slice(0, 6);

  return (
    <div className={styles.youtubeSections}>
      <section
        className={styles.section}
        aria-labelledby="youtube-videos"
      >
        <div className={styles.sectionHeader}>
          <div>
            <p className={styles.eyebrow}>WATCH & LEARN</p>

            <h2 id="youtube-videos">Animations &amp; videos</h2>

            <p className={styles.description}>
              Explore the latest long-form videos from Brahm Varchas Shiksha.
            </p>
          </div>

          <Link
            className={styles.viewAll}
            href="https://www.youtube.com/@BrahmVarchasShiksha/videos"
            target="_blank"
            rel="noopener noreferrer"
          >
            See all videos ↗
          </Link>
        </div>

        {latestVideos.length > 0 ? (
          <div className={styles.videoGrid}>
            {latestVideos.map((video) => (
              <article
                className={styles.videoCard}
                key={video.id}
              >
                <Link
                  className={styles.thumbnailLink}
                  href={video.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Watch ${video.title} on YouTube`}
                >
                  <Image
                    src={video.thumbnail}
                    alt={video.title}
                    width={480}
                    height={270}
                    className={styles.thumbnail}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />

                  <span
                    className={styles.playIcon}
                    aria-hidden="true"
                  >
                    ▶
                  </span>
                </Link>

                <div className={styles.cardContent}>
                  <h3>
                    <Link
                      href={video.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {video.title}
                    </Link>
                  </h3>

                  <p>
                    {video.publishedAt
                      ? new Date(video.publishedAt).toLocaleDateString(
                          "en-IN",
                          {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                            timeZone: "Asia/Kolkata",
                          }
                        )
                      : "Latest upload"}
                  </p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className={styles.emptyState}>
            Videos are temporarily unavailable. Please visit our YouTube
            channel.
          </p>
        )}
      </section>
    </div>
  );
}
