
"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import styles from "./CoursePage.module.css";
import { useSiteLocale } from "@/lib/i18n/use-site-locale";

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
  const { isHindi, href } = useSiteLocale();
  const show = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  if (!show) return null;

  return (
    <p className={styles.notice} role="status">
      {isHindi ? "इस पाठ्यक्रम के लिए ऑनलाइन नामांकन जल्द शुरू होगा। कृपया " : "Online enrolment for this course opens soon. Please "}
      <Link
        href={href("/contact")}
        className={styles.noticeLink}
      >
        {isHindi ? "संपर्क करें" : "contact us"}
      </Link>{" "}
      {isHindi ? " और हम नामांकन में आपकी सहायता करेंगे।" : " and we will help you enrol."}
    </p>
  );
}
