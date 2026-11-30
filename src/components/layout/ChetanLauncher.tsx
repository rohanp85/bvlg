"use client";

import { useState, useSyncExternalStore } from "react";
import styles from "./ChetanLauncher.module.css";

const SESSION_KEY = "bv:chetan-bubble-dismissed";

declare global {
  interface Window {
    /** Set by the Vacademy assistant widget script once it is configured and loaded. */
    VacademyAssistant?: { open: (opts?: { prompt?: string }) => void };
  }
}

/** Opens Chetan if the Vacademy widget is loaded. Returns false when it is not configured. */
export function openChetan(prompt?: string): boolean {
  if (typeof window !== "undefined" && window.VacademyAssistant) {
    window.VacademyAssistant.open(prompt ? { prompt } : undefined);
    return true;
  }
  return false;
}

const noopSubscribe = () => () => {};

function readDismissed(): boolean {
  try {
    return sessionStorage.getItem(SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

/**
 * Chetan launcher (Figma component, instance 124:1425). Fixed bottom-right, 24px from edges.
 * The chat panel itself is Vacademy's assistant widget (dev notes §5); it is not configured yet,
 * so the launcher is shown as unavailable rather than opening an invented panel.
 */
export function ChetanLauncher() {
  const dismissedEarlier = useSyncExternalStore(noopSubscribe, readDismissed, () => false);
  const available = useSyncExternalStore(noopSubscribe, () => Boolean(window.VacademyAssistant), () => false);
  const [dismissedNow, setDismissedNow] = useState(false);
  const bubble = !dismissedEarlier && !dismissedNow;

  function onClick() {
    if (!openChetan()) return;
    // dev notes: hide the speech bubble after first close in a session (avatar only).
    setDismissedNow(true);
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      /* storage unavailable */
    }
  }

  return (
    <div className={styles.launcher}>
      {bubble && (
        <div className={styles.bubble} aria-hidden="true">
          <p className={styles.title}>Ask Chetan</p>
          <p className={styles.sub}>Your AI learning guide</p>
        </div>
      )}
      <button
        type="button"
        className={styles.avatarBtn}
        onClick={onClick}
        aria-label={available ? "Ask Chetan, your AI learning guide" : "Ask Chetan (assistant not available yet)"}
        aria-disabled={!available}
        title={available ? undefined : "Chetan assistant is not configured yet"}
      >
        <span className={styles.avatar}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/figma/chetan-face.png" alt="" width={39.68} height={39.68} />
        </span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.dot} src="/figma/chetan-online-dot.svg" alt="" width={14} height={14} />
      </button>
    </div>
  );
}
