
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";
import { BlogCard } from "@/components/blogs/BlogCard";
import { CatalogCard } from "@/components/course/CatalogCard";
import { Arrow, ButtonLink } from "@/components/ui/Button";
import { getStream } from "@/content/streams";
import { formatInr, languagesLabel } from "@/lib/format";
import type { BlogPost } from "@/lib/blog/types";
import type { CatalogCourse } from "@/lib/lms/types";
import type { YouTubeVideo } from "@/lib/youtube";
import type { Podcast } from "@/lib/podcasts";
import type { SanityLiveSession } from "@/lib/live-sessions";

import { ResourceCard } from "./ResourceCard";
import styles from "./Resources.module.css";
import { useSiteLocale } from "@/lib/i18n/use-site-locale";

export interface ResourcesData {
  films: CatalogCourse[];
  youtubeVideos: YouTubeVideo[];
  podcasts: Podcast[];
  essays: CatalogCourse[];
  ebooks: CatalogCourse[];
  liveSessions: SanityLiveSession[];
  blogs: BlogPost[];
  /** "From a learning path" panel next to the essays; null if the path is missing */
  essayPath: {
    href: string;
    titleHi: string;
    titleEn: string;
  } | null;
}

/** Row sizes: videos, essays, e-books and blogs. */
const LIMIT = {
  films: 4,
  blogs: 2,
  essays: 3,
  ebooks: 4,
  live: 4,
  podcasts: 4,
};

const YOUTUBE_CHANNEL_URL =
  "https://www.youtube.com/@BrahmVarchasShiksha/videos";

const JUMPS = [
  ["films-videos", "Knowledge Videos"],
  ["blogs", "Blogs"],
  ["podcasts", "Podcasts"],
  ["articles-essays", "Article - Essays"],
  ["e-library", "e-Books"],
  ["live-sessions", "Live sessions"],
] as const;

function courseMatches(c: CatalogCourse, needle: string) {
  return `${c.title ?? ""} ${c.summary ?? ""} ${c.formatLabel ?? ""} ${getStream(
    c.stream,
  ).shortEn ?? ""}`
    .toLowerCase()
    .includes(needle);
}


export function ResourcesHubWithParams({
  data,
}: {
  data: ResourcesData;
}) {
  const params = useSearchParams();
  const query = params.get("q") ?? "";

  return <ResourcesHub key={query} data={data} q={query} />;
}


/**
 * Resources hub: latest long-form YouTube videos, blogs, essays and e-books.
 * The existing Animations & videos row uses YouTube content.
 * Search (?q=) filters the available rows.
 */
export function ResourcesHub({
  data,
  q,
}: {
  data: ResourcesData;
  q: string;
}) {
  const { isHindi, href } = useSiteLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [text, setText] = useState(q);
  const [podcastCount, setPodcastCount] = useState(LIMIT.podcasts);

  const needle = q.trim().toLowerCase();

  // useEffect(() => {
  //   setText(q);
  //   setPodcastCount(LIMIT.podcasts);
  // }, [q]);

  const pick = <T,>(
    list: T[] | null | undefined,
    match: (item: T) => boolean,
    limit: number,
  ): T[] => {
    const safeList = Array.isArray(list) ? list : [];
    return (needle ? safeList.filter(match) : safeList).slice(0, limit);
  };

  const youtubeVideos = pick(
    data.youtubeVideos ?? [],
    (video) =>
      `${video.title ?? ""} ${video.description ?? ""}`.toLowerCase().includes(needle),
    LIMIT.films,
  );

  const podcastList = Array.isArray(data.podcasts) ? data.podcasts : [];
  const podcasts = podcastList.filter((podcast) =>
  (podcast.title ?? "").toLowerCase().includes(needle)
);
  const visiblePodcasts = podcasts.slice(0, podcastCount);

  const liveSessionList = Array.isArray(data.liveSessions) ? data.liveSessions : [];
  const live = liveSessionList.filter((session) =>
    `${session.title ?? ""} ${session.description ?? ""} ${session.category ?? ""} ${session.language ?? ""}`.toLowerCase().includes(needle),
  );

  const blogs = pick(
    data.blogs,
    (post) => `${post.title ?? ""} ${post.excerpt ?? ""}`.toLowerCase().includes(needle),
    LIMIT.blogs,
  );

  const essays = pick(
    data.essays,
    (course) => courseMatches(course, needle),
    LIMIT.essays,
  );

  const ebooks = pick(
    data.ebooks,
    (course) => courseMatches(course, needle),
    LIMIT.ebooks,
  );


  const nothing =
    !youtubeVideos.length &&
    !podcasts.length &&
    !blogs.length &&
    !essays.length &&
    !ebooks.length &&
    !live.length;

  const ebookFrom = Math.min(
    ...(Array.isArray(data.ebooks) ? data.ebooks : [])
      .map((course) => course.priceInr ?? Infinity)
      .filter((price) => price > 0),
  );

  const ebookLangs = languagesLabel([
    ...new Set(
      (Array.isArray(data.ebooks) ? data.ebooks : []).flatMap(
        (course) => course.languages ?? [],
      ),
    ),
  ]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const value = text.trim();

    router.replace(
      value ? `${pathname}?q=${encodeURIComponent(value)}` : pathname,
      { scroll: false },
    );
  };

  const jumpTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    history.replaceState(null, "", `#${id}`);
  };

  const visible: Record<string, boolean> = {
    "films-videos": youtubeVideos.length > 0,
    podcasts: true,
    blogs: blogs.length > 0,
    "articles-essays": essays.length > 0,
    "e-library": ebooks.length > 0,
    "live-sessions": true,
  };

  return (
    <>
      <section className={styles.hero} aria-labelledby="resources-title">
        <div className={styles.lotus} aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/figma/blogs-lotus.png" alt="" />
        </div>

        <div className={`wrap ${styles.heroInner}`}>
          <nav aria-label={isHindi ? "नेविगेशन क्रम" : "Breadcrumb"} className={styles.crumbs}>
            <Link href={href("/")}>{isHindi ? "मुख्य पृष्ठ" : "Home"}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{isHindi ? "संसाधन" : "Resources"}</span>
          </nav>

          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>{isHindi ? "निःशुल्क संसाधन" : "FREE RESOURCES"}</p>

            <h1 id="resources-title" className={styles.h1}>
              {isHindi ? "संसाधन" : "Resources"}
            </h1>

            <p className={styles.lead}>
              {isHindi ? "ज्ञानवर्धक वीडियो, ब्लॉग, पॉडकास्ट, लेख-निबंध और ई-पुस्तकों का अन्वेषण करें।" : "Explore Knowledge Videos, Blogs, Podcasts, Articles - Essays and e-Books."}
            </p>
          </div>

          <form
            role="search"
            className={styles.search}
            onSubmit={submit}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/figma/icon-search-18.svg"
              alt=""
              width={18}
              height={18}
            />

            <label htmlFor="resources-q" className="sr-only">
              {isHindi ? "संसाधन खोजें" : "Search resources"}
            </label>

            <input
              id="resources-q"
              type="search"
              className={styles.searchInput}
              placeholder={isHindi ? "वीडियो, ब्लॉग, पॉडकास्ट, निबंध और ई-पुस्तकें खोजें" : "Search videos, blogs, podcasts, essays and e-Books"}
              value={text}
              onChange={(event) => setText(event.target.value)}
            />

            <button type="submit" className={styles.searchBtn}>
              {isHindi ? "खोजें" : "Search"}
            </button>
          </form>

          <div
            className={styles.jumps}
            role="navigation"
            aria-label={isHindi ? "अनुभाग पर जाएँ" : "Jump to a section"}
          >
            <span className={styles.jumpLabel}>{isHindi ? "यहाँ जाएँ:" : "Jump to:"}</span>

            {JUMPS.filter(([id]) => visible[id]).map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className={styles.jump}
                onClick={(event) => {
                  event.preventDefault();
                  jumpTo(id);
                }}
              >
                {isHindi ? ({
                  "Knowledge Videos": "ज्ञानवर्धक वीडियो",
                  Blogs: "लेख",
                  Podcasts: "पॉडकास्ट",
                  "Article - Essays": "लेख और निबंध",
                  "e-Books": "ई-पुस्तकें",
                  "Live sessions": "लाइव सत्र",
                }[label] ?? label) : label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {needle && (
        <p className={`wrap ${styles.searchNote}`} role="status">
          {nothing ? (
            <>
              {isHindi ? `“${q}” से मेल नहीं मिला।` : `Nothing matches “${q}”.`}{" "}
              <Link
                href={pathname}
                scroll={false}
                onClick={() => setText("")}
              >
                {isHindi ? "खोज हटाएँ" : "Clear the search"}
              </Link>
            </>
          ) : (
            <>
              {isHindi ? `“${q}” से मेल खाते संसाधन दिखाए जा रहे हैं।` : `Showing resources that match “${q}”.`}{" "}
              <Link
                href={pathname}
                scroll={false}
                onClick={() => setText("")}
              >
                {isHindi ? "खोज हटाएँ" : "Clear"}
              </Link>
            </>
          )}
        </p>
      )}

      {/* Existing Animations & videos section — now powered by YouTube */}
      {youtubeVideos.length > 0 && (
        <Row
          id="films-videos"
          tone="white"
          eyebrow={isHindi ? "वीडियो" : "VIDEO"}
          title={isHindi ? "ज्ञानवर्धक वीडियो" : "Knowledge Videos"}
          text={isHindi ? "हिन्दी और अंग्रेज़ी में निःशुल्क देखें।" : "Free to watch, in Hindi and English."}
          link={{
            href: YOUTUBE_CHANNEL_URL,
            label: isHindi ? "सभी देखें" : "See all",
            external: true,
          }}
        >
          <ul className={styles.grid4}>
            {youtubeVideos.map((video) => {
              const videoHref = video.videoUrl;

              return (
                <li key={video.id} className={styles.youtubeCard}>
                  <Link
                    href={videoHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.youtubeThumbnailLink}
                    aria-label={isHindi ? `YouTube पर ${video.title} देखें` : `Watch ${video.title} on YouTube`}
                  >
                    <Image
                      src={video.thumbnail}
                      alt={video.title}
                      width={480}
                      height={270}
                      className={styles.youtubeThumbnail}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />

                    <span
                      className={styles.youtubePlay}
                      aria-hidden="true"
                    >
                      ▶
                    </span>
                  </Link>

                  <div className={styles.youtubeContent}>
                    <h3 className={styles.youtubeTitle}>
                      <Link
                        href={videoHref}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {video.title}
                      </Link>
                    </h3>

                    {/* <p className={styles.youtubeDescription}>
                      {video.description ||
                        "Watch this video from Brahm Varchas Shiksha."}
                    </p> */}

                    <div className={styles.youtubeFooter}>
                      <span className={styles.youtubeType}>
                        {isHindi ? "वीडियो" : "Video"}
                      </span>

                      <Link
                        href={videoHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.youtubeWatchLink}
                      >
                        {isHindi ? "निःशुल्क देखें →" : "Watch free →"}
                      </Link>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </Row>
      )}

     
      {blogs.length > 0 && (
        <Row
          id="blogs"
          tone="cream"
          eyebrow={
            <>
              {isHindi ? "लेख · उपयोजित लेखन" : <>BLOGS · <span lang="hi">उपयोजित लेखन</span></>}
            </>
          }
          title={isHindi ? "ब्लॉग" : "Blogs"}
          text={isHindi ? "ब्रह्मवर्चस टीम के विचार और अनुभव।" : "Reflections from the Brahm Varchas team."}
          link={{ href: href("/blogs"), label: isHindi ? "सभी लेख पढ़ें" : "Read all blogs" }}
        >
          <ul className={styles.grid2}>
            {blogs.map((post) => (
              <li key={post.slug}>
                <BlogCard post={post} tall />
              </li>
            ))}
          </ul>
        </Row>
      )}
<Row
  id="podcasts"
  tone="white"
  eyebrow={isHindi ? "खुले संवाद" : "OPEN INTERACTIONS"}
  title={isHindi ? "संवाद में ब्रह्मवर्चस" : "Brahm Varchas in Conversation"}
  text={isHindi ? "भारतीय ज्ञान प्रणालियों और पद्धतियों पर पूर्वपक्ष एवं विस्तृत चर्चाएँ" : "Purva Paksha and detailed discussions on Bhartiya knowledge systems and methods"}
>
  {visiblePodcasts.length > 0 ? (
    <ul className={styles.grid4}>
      {visiblePodcasts.map((podcast) => (
        <li key={podcast._id} className={styles.youtubeCard}>
          <Link
            href={podcast.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.youtubeThumbnailLink}
            aria-label={isHindi ? `${podcast.title} सुनें` : `Listen to ${podcast.title}`}
          >
            {podcast.thumbnail ? (
              <Image
                src={podcast.thumbnail}
                alt={podcast.thumbnailAlt || podcast.title}
                width={480}
                height={270}
                className={styles.youtubeThumbnail}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={getYouTubeThumbnail(podcast.youtubeUrl)}
                alt={podcast.title}
                width={480}
                height={270}
                className={styles.youtubeThumbnail}
              />
            )}

            <span className={styles.youtubePlay} aria-hidden="true">
              ▶
            </span>
          </Link>

          <div className={styles.youtubeContent}>
            <h3 className={styles.youtubeTitle}>
              <Link
                href={podcast.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {podcast.title || "Untitled podcast"}
              </Link>
            </h3>

            <div className={styles.youtubeFooter}>
              <span className={styles.youtubeType}>{isHindi ? "पॉडकास्ट" : "Podcast"}</span>

              <Link
                href={podcast.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.youtubeWatchLink}
              >
                {isHindi ? "अभी सुनें" : "Listen now"} →
              </Link>
            </div>
          </div>
        </li>
      ))}
    </ul>
  ) : (
    <p className={styles.lead}>
      {needle
        ? (isHindi ? "आपकी खोज से कोई पॉडकास्ट मेल नहीं खाता।" : "No podcasts match your search.")
        : (isHindi ? "पॉडकास्ट जल्द यहाँ उपलब्ध होंगे।" : "Podcasts will be available here soon.")}
    </p>
  )}

  {podcastCount < podcasts.length && (
    <div className={styles.loadMoreWrap}>
      <button
        type="button"
        className={styles.loadMoreButton}
        onClick={() =>
          setPodcastCount((count) => count + LIMIT.podcasts)
        }
      >
        {isHindi ? "और पॉडकास्ट दिखाएँ" : "Load more"}
      </button>
    </div>
  )}
</Row>
      {essays.length > 0 && (
        <Row
          id="articles-essays"
          tone="white"
          eyebrow={isHindi ? "लेख और निबंध" : "ARTICLE - ESSAYS"}
          title={isHindi ? "लेख और निबंध" : "Article - Essays"}
          text={isHindi ? "हमारे पाठ्यक्रमों और अध्ययन यात्राओं से निःशुल्क निबंध।" : "Free essays from our courses and learning paths."}
          link={{
            href: href("/courses?format=articles-essays&price=free"),
            label: isHindi ? "सभी देखें" : "See all",
          }}
        >
          <ul className={styles.grid4}>
            {essays.map((course) => (
              <li key={course.slug}>
                <ResourceCard course={course} />
              </li>
            ))}

            {data.essayPath && !needle && (
              <li className={styles.pathPanel}>
                <p className={styles.panelEyebrow}>{isHindi ? "अध्ययन यात्रा से" : "FROM A LEARNING PATH"}</p>

                <p className={styles.panelTitle}>
                  <span lang="hi">{data.essayPath.titleHi}</span>
                  {!isHindi && ` · ${data.essayPath.titleEn}`}
                </p>

                <p className={styles.panelText}>
                  {isHindi
                    ? "ये निबंध एक निःशुल्क अध्ययन यात्रा में दो निःशुल्क लघु फिल्मों के साथ शामिल हैं।"
                    : "These essays sit alongside two free short films in a free learning path."}
                </p>

                <Link
                  href={href(data.essayPath.href)}
                  className={styles.rowLink}
                >
                  {isHindi ? "अध्ययन यात्रा देखें" : "View the path"}&nbsp; →
                </Link>
              </li>
            )}
          </ul>
        </Row>
      )}
      {ebooks.length > 0 && (
        <Row
          id="e-library"
          tone="cream"
          eyebrow={isHindi ? "ई-पुस्तकालय" : "E-LIBRARY"}
          title={isHindi ? "ई-पुस्तकें" : "e-Books"}
          text={
            [
              {
                "English & Hindi": isHindi ? "हिंदी और अंग्रेज़ी में" : "In Hindi and English",
                Hindi: isHindi ? "हिंदी में" : "In Hindi",
                English: isHindi ? "अंग्रेज़ी में" : "In English",
              }[ebookLangs] ?? "",
              Number.isFinite(ebookFrom)
                ? (isHindi ? `${formatInr(ebookFrom)} से` : `from ${formatInr(ebookFrom)}`)
                : "",
            ]
              .filter(Boolean)
              .join(", ") + "."
          }
          link={{
            href: href("/courses?format=e-books"),
            label: isHindi ? "सभी ई-पुस्तकें देखें" : "See all E-books",
          }}
        >
          <ul className={styles.grid4}>
            {ebooks.map((course) => (
              <li key={course.slug}>
                <CatalogCard course={course} />
              </li>
            ))}
          </ul>
        </Row>
      )}

        
      <Row
          id="live-sessions"
          tone="cream"
          eyebrow={isHindi ? "लाइव सत्र" : "LIVE SESSIONS"}
          title={isHindi ? "हमारे शिक्षकों के साथ लाइव सीखें" : "Learn live with our teachers"}
          text={isHindi ? "कार्यशालाएँ और गहन शिक्षण सत्र। तिथियाँ प्रत्येक सत्र के पृष्ठ पर घोषित की जाती हैं।" : "Workshops and learning intensives. Dates are announced on each session page."}
         
        >
          {live.length > 0 ? (
            <ul className={styles.liveList}>
              {live.map((session) => (
              <li key={session._id} className={styles.liveRow}>
                <span className={styles.liveDate}>
                  <span className={styles.liveDateLabel}>{isHindi ? "तिथियाँ" : "DATES"}</span>
                  <span className={styles.liveDateValue}>{session.sessionDate || (isHindi ? "शीघ्र घोषित होंगी" : "TBA")}</span>
                </span>
                <span className={styles.liveMain}>
                  <span className={styles.liveStream}>{session.category}</span>
                  <span className={styles.liveTitle}>{session.title}</span>
                  <span className={styles.liveMeta}>{[(isHindi ? "लाइव सत्र" : "Live session"), session.language].filter(Boolean).join(" · ")}</span>
                </span>
                <span className={styles.livePrice}>{session.priceInr === 0 ? (isHindi ? "निःशुल्क" : "Free") : formatInr(session.priceInr)}</span>
                <ButtonLink href={href(session.detailsUrl)} variant="secondary" size="md" aria-label={isHindi ? `${session.title} का विवरण देखें` : `View details: ${session.title}`}>
                  {isHindi ? "विवरण देखें" : "View details"}&nbsp; <Arrow />
                </ButtonLink>
              </li>
              ))}
            </ul>
          ) : (
            <p className={styles.lead}>
              {needle
                ? (isHindi ? "आपकी खोज से कोई लाइव सत्र मेल नहीं खाता।" : "No live sessions match your search.")
                : (isHindi ? "नए लाइव सत्रों की घोषणा यहाँ की जाएगी।" : "New live sessions will be announced here soon.")}
            </p>
          )}
        </Row>

      <section
        className={styles.bridge}
        aria-labelledby="bridge-title"
      >
        <div className={`wrap ${styles.bridgeInner}`}>
          <div className={styles.bridgeCopy}>
            <p className={styles.bridgeEyebrow}>{isHindi ? "और गहराई से जानने के लिए तैयार हैं?" : "READY TO GO DEEPER?"}</p>

            <h2 id="bridge-title" className={styles.bridgeTitle}>
              {isHindi ? "एक अध्ययन यात्रा चुनें।" : "Follow a learning path."}
            </h2>

            <p className={styles.bridgeText}>
              {isHindi ? "सही क्रम में पाठ्यक्रम, जिनमें अधिकांश की शुरुआत निःशुल्क चरण से होती है।" : "Courses in the right order, most beginning with a free step."}
            </p>
          </div>

          <div className={styles.bridgeBtns}>
            <ButtonLink
              href={href("/learning-paths")}
              variant="primaryDark"
              size="lg"
            >
              {isHindi ? "अध्ययन यात्राएँ देखें" : "Explore learning paths"}
            </ButtonLink>

            <ButtonLink
              href={href("/courses")}
              variant="secondaryDark"
              size="lg"
            >
              {isHindi ? "सभी पाठ्यक्रम देखें" : "Browse all courses"}
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}

function getYouTubeThumbnail(url: string): string {
  const fallback = "/images/podcast-placeholder.jpg";

  try {
    const parsed = new URL(url);
    const host = parsed.hostname.toLowerCase();
    let id = parsed.searchParams.get("v");

    if (!id && host === "youtu.be") {
      id = parsed.pathname.split("/").filter(Boolean)[0] ?? null;
    }

    if (!id && [
      "youtube.com",
      "www.youtube.com",
      "m.youtube.com",
      "youtube-nocookie.com",
      "www.youtube-nocookie.com",
    ].includes(host)) {
      const parts = parsed.pathname.split("/").filter(Boolean);
      const routeIndex = parts.findIndex((part) =>
        ["shorts", "embed", "live", "v"].includes(part),
      );
      if (routeIndex >= 0) id = parts[routeIndex + 1] ?? null;
    }

    return id
      ? `https://i.ytimg.com/vi/${encodeURIComponent(id)}/hqdefault.jpg`
      : fallback;
  } catch {
    return fallback;
  }
}

function Row({
  id,
  tone,
  eyebrow,
  title,
  text,
  link,
  children,
}: {
  id: string;
  tone: "white" | "cream";
  eyebrow: ReactNode;
  title: string;
  text: string;
    link?: {
    href: string;
    label: string;
    external?: boolean;
  };
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`${styles.row} ${
        tone === "cream" ? styles.cream : ""
      }`}
      aria-labelledby={`${id}-title`}
    >
      <div className={`wrap ${styles.rowInner}`}>
        <div className={styles.rowHead}>
          <div className={styles.rowCopy}>
            <p className={styles.eyebrow}>{eyebrow}</p>

            <h2 id={`${id}-title`} className={styles.h2}>
              {title}
            </h2>

            <p className={styles.lead}>{text}</p>
          </div>

                   {link && (
            link.external ? (
              <a
                href={link.href}
                className={styles.rowLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label}&nbsp; →
              </a>
            ) : (
              <Link href={link.href} className={styles.rowLink}>
                {link.label}&nbsp; →
              </Link>
            )
          )}
        </div>

        {children}
      </div>
    </section>
  );
}
