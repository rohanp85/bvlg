"use client";

import { useEffect, useState } from "react";
import styles from "./BlogPost.module.css";

const TARGETS = [
  { key: "WA", name: "WhatsApp", url: (u: string, t: string) => `https://wa.me/?text=${encodeURIComponent(`${t} ${u}`)}` },
  { key: "f", name: "Facebook", url: (u: string) => `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(u)}` },
  {
    key: "X",
    name: "X",
    url: (u: string, t: string) => `https://twitter.com/intent/tweet?url=${encodeURIComponent(u)}&text=${encodeURIComponent(t)}`,
  },
  {
    key: "in",
    name: "LinkedIn",
    url: (u: string) => `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(u)}`,
  },
];

/**
 * Sticky share rail (Figma 218:1413). Dev notes: platform share URL with the post link in a new
 * tab; "Link" copies the URL and shows the toast "Link copied".
 */
export function ShareRail({ title, url }: { title: string; url: string }) {
  const [toast, setToast] = useState(false);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(false), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(new URL(url, window.location.href).toString());
      setToast(true);
    } catch {
      window.prompt("Copy this link", url);
    }
  };

  return (
    <div className={styles.share}>
      <p className={styles.shareLabel}>SHARE</p>
      {TARGETS.map((t) => (
        <a
          key={t.key}
          href={t.url(url, title)}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.shareBtn}
          aria-label={`Share on ${t.name}`}
        >
          {t.key}
        </a>
      ))}
      <button type="button" className={`${styles.shareBtn} ${styles.shareLink}`} onClick={copy} aria-label="Copy link">
        Link
      </button>
      <p className={`${styles.toast} ${toast ? styles.toastOn : ""}`} role="status" aria-live="polite">
        {toast ? "Link copied" : ""}
      </p>
    </div>
  );
}
