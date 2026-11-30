"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./Testimonials.module.css";

/** Featured video (Figma 124:5843): plays in a modal with captions (dev notes). */
export function VideoTestimonial({
  poster,
  videoUrl,
  captionsUrl,
  duration,
  label,
}: {
  poster: string;
  videoUrl: string;
  captionsUrl?: string;
  duration: string;
  label: string;
}) {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <>
      <button type="button" className={styles.video} onClick={() => setOpen(true)} aria-label={`Play video: ${label}`}>
        <Image src={poster} alt="" fill sizes="(max-width: 1023px) 100vw, 640px" className={styles.videoPoster} />
        <span className={styles.videoBadge}>Video testimonial  ·  {duration}</span>
        <span className={styles.play} aria-hidden="true">
          <svg width="24" height="28" viewBox="0 0 30 34">
            <path d="M28 15.27a2 2 0 0 1 0 3.46L4 32.6A2 2 0 0 1 1 30.86V3.14A2 2 0 0 1 4 1.4Z" fill="var(--c-rust)" />
          </svg>
        </span>
      </button>
      <dialog ref={dialog} className={styles.dialog} onClose={() => setOpen(false)} aria-label={label}>
        {open && (
          <video src={videoUrl} controls autoPlay playsInline className={styles.dialogVideo}>
            {captionsUrl && <track kind="captions" src={captionsUrl} srcLang="en" label="English" default />}
          </video>
        )}
        <button type="button" className={styles.dialogClose} onClick={() => setOpen(false)} aria-label="Close video">
          ✕
        </button>
      </dialog>
    </>
  );
}
