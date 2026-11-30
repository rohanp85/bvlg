"use client";

import { useEffect, useState } from "react";
import styles from "./BlogPost.module.css";

/** Reading progress bar, sticky under the header (Figma 218:1393). Tracks the article body. */
export function ReadingProgress({ targetId }: { targetId: string }) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const el = document.getElementById(targetId);
    if (!el) return;
    const update = () => {
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight * 0.5;
      const done = Math.min(Math.max(-r.top + window.innerHeight * 0.25, 0), Math.max(total, 1));
      setProgress(total > 0 ? done / total : 1);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [targetId]);
  return (
    <div className={styles.progress} aria-hidden="true">
      <span className={styles.progressBar} style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}
