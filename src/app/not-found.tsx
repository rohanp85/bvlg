import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

/** 404 (not designed in Figma; inferred from the Help band and hero styles). */
export default function NotFound() {
  return (
    <section className={styles.wrap} aria-labelledby="nf-title">
      <div className={`wrap ${styles.inner}`}>
        <p className={styles.eyebrow}>Page not found</p>
        <h1 id="nf-title" className={styles.title}>
          This page isn&apos;t here.
        </h1>
        <p className={styles.text}>
          It may have moved, or it is not published yet. Try the courses, the learning paths, or write to us.
        </p>
        <div className={styles.actions}>
          <ButtonLink href="/courses">Explore courses</ButtonLink>
          <ButtonLink href="/learning-paths" variant="secondary">
            Learning paths
          </ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Contact us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
