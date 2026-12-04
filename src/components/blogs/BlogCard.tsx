"use client";

import Image from "next/image";
import Link from "next/link";
import { StreamIcon } from "@/components/layout/StreamIcon";
import { getStream } from "@/content/streams";
import { isRemote } from "@/lib/format";
import type { BlogPost } from "@/lib/blog/types";
import styles from "./Blogs.module.css";
import { useSiteLocale } from "@/lib/i18n/use-site-locale";

const dateFmt = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" });

export const formatPostDate = (iso: string | null, locale = "en-IN") =>
  iso ? new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", year: "numeric" }).format(new Date(iso)) : "";

/** "By Anshu Dubey · 12 Oct 2026" (date omitted while unknown). */
export function byline(p: BlogPost, isHindi = false): string {
  return [
    `${isHindi ? "लेखक" : "By"} ${p.author}`,
    formatPostDate(p.date, isHindi ? "hi-IN" : "en-IN"),
  ].filter(Boolean).join("  ·  ");
}

/**
 * Blog Card component (Figma 528:841 instances: horizontal, square branded thumbnail, 8 px radius).
 * `showStream` adds the stream row used in "Keep reading" (Figma 218:1527).
 */
export function BlogCard({ post, showStream = false, tall = false }: { post: BlogPost; showStream?: boolean; tall?: boolean }) {
  const { isHindi, href } = useSiteLocale();
  const stream = showStream && post.stream ? getStream(post.stream) : null;
  const title = post.href ? <Link href={href(post.href)}>{post.title}</Link> : post.title;
  return (
    <article className={`${styles.card} ${tall ? styles.cardTall : ""}`}>
      <div className={styles.thumb}>
        <Image src={post.thumbnail} unoptimized={isRemote(post.thumbnail)} alt="" fill sizes="200px" />
        <span className={styles.pill}>{post.language === "hi" ? (isHindi ? "हिन्दी" : "Hindi") : (isHindi ? "अंग्रेज़ी" : "English")}</span>
      </div>
      <div className={styles.cardBody}>
        {stream && (
          <p className={styles.streamRow}>
            <StreamIcon stream={stream} size={22.4} />
            {isHindi ? stream.nameHi : stream.labelEn}
          </p>
        )}
        <h3 className={styles.cardTitle} lang={post.titleIsHindi ? "hi" : undefined}>
          {title}
        </h3>
        <p className={styles.excerpt} lang={post.language === "hi" ? "hi" : undefined}>
          {post.excerpt}
        </p>
        <span className={styles.cardRule} aria-hidden="true" />
        <p className={styles.cardMeta}>
          <span>{byline(post, isHindi)}</span>
          {post.href && (
            <Link href={href(post.href)} className={styles.read} aria-label={`${isHindi ? "पढ़ें" : "Read"}: ${post.title}`}>
              {isHindi ? "पढ़ें" : "Read"} →
            </Link>
          )}
        </p>
      </div>
    </article>
  );
}
