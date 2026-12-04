"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useSiteLocale } from "@/lib/i18n/use-site-locale";
import styles from "./About.module.css";

interface Card {
  question: string;
  answer?: string;
  image: string;
  link: { label: string; href: string };
}

/** "Curious yet?" flip cards (Figma 124:2079): tap/click reveals the answer side. */
export function FlipCards({ cards }: { cards: Card[] }) {\n  const { isHindi, href } = useSiteLocale();
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  const toggle = (i: number) =>
    setOpen((s) => {
      const n = new Set(s);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });

  return (
    <ul className={styles.flipGrid}>
      {cards.map((c, i) =>
        open.has(i) ? (
          <li key={c.question} className={styles.flipBack}>
            <div className={styles.flipBackImg}>
              <Image src={c.image} alt="" fill sizes="(max-width: 767px) 100vw, 368px" />
            </div>
            <div className={styles.flipBackBody}>
              <button
                type="button"
                className={styles.flipQ}
                aria-expanded="true"
                onClick={() => toggle(i)}
              >
                {c.question}
              </button>
              {c.answer ? (
                <p className={styles.flipA}>{c.answer}</p>
              ) : (
                <p className={styles.flipA}>{isHindi ? "इसका उत्तर इस पाठ्यक्रम के पहले पृष्ठ पर है।" : "The answer is the first page of this course."}</p>
              )}
              <span className={styles.flipSpacer} />
              <Link href={href(c.link.href)} className={styles.flipLink}>
                {c.link.label}&nbsp; <span aria-hidden="true">→</span>
              </Link>
            </div>
          </li>
        ) : (
          <li key={c.question} className={styles.flipFront}>
            <Image src={c.image} alt="" fill sizes="(max-width: 767px) 100vw, 368px" />
            <span className={styles.flipScrim} aria-hidden="true" />
            <div className={styles.flipFrontBody}>
              <p className={styles.flipEyebrow}>{isHindi ? "क्या आप जानते हैं?" : "Did you know?"}</p>
              <p className={styles.flipFrontQ}>{c.question}</p>
              <button type="button" className={styles.flipBtn} aria-expanded="false" onClick={() => toggle(i)}>
                {isHindi ? "उत्तर देखने के लिए दबाएँ" : "Tap to reveal"}&nbsp; <span aria-hidden="true">↻</span>
                <span className="sr-only">: {c.question}</span>
              </button>
            </div>
          </li>
        ),
      )}
    </ul>
  );
}
