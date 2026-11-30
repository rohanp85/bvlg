"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import styles from "./About.module.css";

/**
 * Brahm Varchas story video (Figma 124:2110). Dev notes: no auto pop-up; autoplay muted with
 * captions when scrolled into view; play/pause and unmute controls; poster = parampara artwork.
 * Until the film is supplied the designed "Video coming soon" poster is shown.
 */
export function StoryVideo({
  src,
  captions,
  poster,
  captionHi,
  meta,
  title,
}: {
  src?: string;
  captions?: string;
  poster: string;
  captionHi: string;
  meta: string;
  title: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.5 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  if (src) {
    return (
      <div className={styles.player}>
        <video ref={ref} className={styles.video} src={src} poster={poster} muted playsInline controls preload="metadata" aria-label={title}>
          {captions && <track kind="captions" src={captions} srcLang="en" label="English" default />}
        </video>
      </div>
    );
  }

  return (
    <div className={styles.player}>
      <Image src={poster} alt="" fill sizes="(max-width: 1100px) 100vw, 1000px" className={styles.poster} />
      <span className={styles.playerScrim} aria-hidden="true" />
      <span className={styles.play} aria-hidden="true">
        <svg width="30" height="34" viewBox="0 0 30 34">
          <path d="M28 15.27a2 2 0 0 1 0 3.46L4 32.6A2 2 0 0 1 1 30.86V3.14A2 2 0 0 1 4 1.4Z" fill="var(--c-rust)" />
        </svg>
      </span>
      <div className={styles.playerCaption}>
        <p lang="hi" className={styles.playerHi}>
          {captionHi}
        </p>
        <p className={styles.playerMeta}>Video coming soon  ·  {meta}</p>
      </div>
    </div>
  );
}
