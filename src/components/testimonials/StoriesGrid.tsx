"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { TestimonialCard, type TestimonialView } from "./TestimonialCard";
import styles from "./Testimonials.module.css";

const PAGE = 6;

/** Masonry, 3 columns → 1 on mobile; "Load more" only when there are more than six (dev notes). */
export function StoriesGrid({ items }: { items: TestimonialView[] }) {
  const [limit, setLimit] = useState(PAGE);
  const shown = items.slice(0, limit);
  const cols: Array<Array<{ t: TestimonialView; i: number }>> = [[], [], []];
  shown.forEach((t, i) => cols[i % 3].push({ t, i }));
  return (
    <>
      <div className={styles.masonry}>
        {cols.map((col, c) => (
          <ul key={c} className={styles.col}>
            {col.map(({ t, i }) => (
              <li key={i} style={{ order: i }}>
                <TestimonialCard t={t} />
              </li>
            ))}
          </ul>
        ))}
      </div>
      {items.length > limit && (
        <Button variant="secondary" size="md" className={styles.more} onClick={() => setLimit((n) => n + PAGE)}>
          Load more stories
        </Button>
      )}
    </>
  );
}
