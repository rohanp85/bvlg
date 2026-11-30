"use client";

import { useState, useSyncExternalStore } from "react";
import { activePromo } from "@/content/promo";
import styles from "./PromoTab.module.css";

const KEY = "bv:promo-closed";
const noop = () => () => {};

function readClosed(): boolean {
  try {
    return sessionStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
}

/**
 * Sticky right-edge "Special offer" tab (Figma 124:3525). Rendered only while an offer is active
 * (CMS toggle + dates); click expands the panel, close collapses it and is remembered for the session.
 */
export function PromoTab({ page }: { page: string }) {
  const promo = useSyncExternalStore(noop, () => activePromo(page, Date.now()), () => null);
  const startClosed = useSyncExternalStore(noop, readClosed, () => true);
  const [open, setOpen] = useState<boolean | null>(null);
  if (!promo) return null;
  const isOpen = open ?? !startClosed;

  const close = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* storage unavailable: closed for this view only */
    }
  };

  return (
    <div className={styles.root}>
      {isOpen ? (
        <div className={styles.panel} role="dialog" aria-labelledby="promo-title">
          <button type="button" className={styles.close} onClick={close} aria-label="Close offer">
            ✕
          </button>
          <p id="promo-title" className={styles.title}>
            {promo.title}
          </p>
          <p className={styles.text}>{promo.text}</p>
          <a href={promo.claimUrl} className={styles.claim}>
            {promo.claimLabel} →
          </a>
        </div>
      ) : (
        <button type="button" className={styles.tab} onClick={() => setOpen(true)} aria-expanded={false}>
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" focusable="false">
            <path
              d="M9.7 2.25H15a.75.75 0 0 1 .75.75v5.3a.75.75 0 0 1-.22.53l-6.75 6.75a.75.75 0 0 1-1.06 0L2.42 10.28a.75.75 0 0 1 0-1.06l6.75-6.75a.75.75 0 0 1 .53-.22Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <circle cx="12.4" cy="5.6" r="1.1" fill="currentColor" />
          </svg>
          Special offer
        </button>
      )}
    </div>
  );
}
