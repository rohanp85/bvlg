"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./CoursePage.module.css";

/**
 * "Watch preview" pill (Figma 124:3784) — opens the preview video in a modal (dev notes).
 * `embed` = a YouTube / Vimeo player URL from the LMS (iframe); otherwise a direct video file.
 */
export function PreviewButton({ videoUrl, title, embed = false }: { videoUrl: string; title: string; embed?: boolean }) {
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
      <button type="button" className={styles.preview} onClick={() => setOpen(true)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/figma/icon-play-small.svg" alt="" width={10} height={12} />
        Watch preview
      </button>
      <dialog
        ref={dialog}
        className={styles.videoDialog}
        aria-label={`${title}: preview`}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === dialog.current && setOpen(false)}
      >
        {open && embed && (
          <iframe
            className={styles.video}
            src={videoUrl}
            title={`${title}: preview`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            style={{ aspectRatio: "16 / 9", border: 0 }}
          />
        )}
        {open && !embed && (
          <video className={styles.video} src={videoUrl} controls autoPlay playsInline>
            <track kind="captions" />
          </video>
        )}
        <button type="button" className={styles.videoClose} onClick={() => setOpen(false)} aria-label="Close preview">
          ×
        </button>
      </dialog>
    </>
  );
}
