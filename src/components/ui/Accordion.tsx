"use client";

import { useId, useState, type ReactNode } from "react";
import styles from "./Accordion.module.css";

export interface AccordionItem {
  id?: string;
  q: ReactNode;
  a: ReactNode;
}

/**
 * FAQ accordion (Figma course FAQ panel 124:3906; same pattern on path / FAQ pages):
 * one item open at a time, aria-expanded on each header, content expands in place.
 */
export function Accordion({
  items,
  defaultOpen = null,
  className,
}: {
  items: AccordionItem[];
  defaultOpen?: number | null;
  className?: string;
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const base = useId();
  return (
    <div className={[styles.list, className].filter(Boolean).join(" ")}>
      {items.map((item, i) => {
        const isOpen = open === i;
        const headId = `${base}-h${i}`;
        const panelId = `${base}-p${i}`;
        return (
          <div key={item.id ?? i} id={item.id} className={styles.item}>
            <h3 className={styles.heading}>
              <button
                type="button"
                id={headId}
                className={styles.trigger}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span>{item.q}</span>
                <span className={styles.sign} aria-hidden="true">
                  {isOpen ? "−" : "+"}
                </span>
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={headId} hidden={!isOpen} className={styles.panel}>
              {item.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}
