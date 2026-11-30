"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import styles from "./PathPage.module.css";

/**
 * Shown after "Get the full path" while the LMS bundle product / checkout is not configured
 * (?enrol=unavailable). Inferred state: say so plainly rather than pretend to sell the bundle.
 */
export function PathNotice() {
  const params = useSearchParams();
  if (params.get("enrol") !== "unavailable") return null;
  return (
    <p className={styles.notice} role="status">
      The full path can&apos;t be bought online just yet. You can start free with the Introduction today, or{" "}
      <Link href="/contact" className={styles.noticeLink}>
        contact us
      </Link>{" "}
      and we will help you enrol.
    </p>
  );
}
