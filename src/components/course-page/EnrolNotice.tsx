
"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import styles from "./CoursePage.module.css";

function subscribe(callback: () => void) {
  window.addEventListener("popstate", callback);

  return () => {
    window.removeEventListener("popstate", callback);
  };
}

function getSnapshot() {
  const params = new URLSearchParams(window.location.search);

  return params.get("enrol") === "unavailable";
}

function getServerSnapshot() {
  return false;
}

export function EnrolNotice() {
  const show = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  if (!show) return null;

  return (
    <p className={styles.notice} role="status">
      Online enrolment for this course opens soon. Please{" "}
      <Link
        href="/contact"
        className={styles.noticeLink}
      >
        contact us
      </Link>{" "}
      and we will help you enrol.
    </p>
  );
}
