"use client";

import { useEffect, useState } from "react";
import styles from "./BlogPost.module.css";
import { useSiteLocale } from "@/lib/i18n/use-site-locale";

/** "On this page" with scroll-spy (Figma 218:1465). Items smooth-scroll to the heading anchors. */
export function PostToc({ items }: { items: Array<{ id: string; text: string }> }) {
  const { isHindi } = useSiteLocale();
  const [current, setCurrent] = useState(items[0]?.id ?? "");
  useEffect(() => {
    const update = () => {
      let id = items[0]?.id ?? "";
      for (const it of items) {
        const el = document.getElementById(it.id);
        if (el && el.getBoundingClientRect().top <= 160) id = it.id;
      }
      setCurrent(id);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [items]);

  return (
    <nav className={styles.toc} aria-labelledby="toc-title">
      <p id="toc-title" className={styles.sideEyebrow}>
        {isHindi ? "इस पृष्ठ पर" : "ON THIS PAGE"}
      </p>
      {items.map((it) => (
        <a
          key={it.id}
          href={`#${it.id}`}
          className={`${styles.tocItem} ${it.id === current ? styles.tocOn : ""}`}
          aria-current={it.id === current ? "location" : undefined}
          onClick={(e) => {
            const el = document.getElementById(it.id);
            if (!el) return;
            e.preventDefault();
            el.scrollIntoView({ behavior: "smooth", block: "start" });
            history.replaceState(null, "", `#${it.id}`);
          }}
        >
          {it.text}
        </a>
      ))}
    </nav>
  );
}
