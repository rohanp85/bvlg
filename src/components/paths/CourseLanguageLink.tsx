"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ButtonLink } from "@/components/ui/Button";
import styles from "./CourseLanguageLink.module.css";

type LanguageHrefs = {
  en?: string;
  hi?: string;
};

export function CourseLanguageLink({
  href,
  languageHrefs,
  variant = "primary",
  className,
  children,
}: {
  href?: string | null;
  languageHrefs?: LanguageHrefs;
  variant?: "primary" | "secondary";
  className?: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  const englishHref = languageHrefs?.en;
  const hindiHref = languageHrefs?.hi;

  const hasEnglish = Boolean(englishHref);
  const hasHindi = Boolean(hindiHref);
  const hasBothLanguages = hasEnglish && hasHindi;

  const triggerClassName = [
    styles.clTrigger,
    variant === "primary" ? styles.clPrimary : styles.clSecondary,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  // If only one language exists, navigate directly to that course.
  if (!hasBothLanguages) {
    const directHref = englishHref ?? hindiHref ?? href ?? null;

    if (directHref) {
      return (
        <ButtonLink
          href={directHref}
          size="md"
          variant={variant}
          className={className}
        >
          {children}
        </ButtonLink>
      );
    }

    // Do not pass an undefined URL to Next.js Link.
    return (
      <button
        type="button"
        className={triggerClassName}
        disabled
        aria-disabled="true"
      >
        {children}
      </button>
    );
  }

  // Both languages are available: ask the user to choose first.
  return (
    <>
      <button
        type="button"
        className={triggerClassName}
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        {children}
      </button>

      {open && (
        <div
          className={styles.clOverlay}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setOpen(false);
            }
          }}
        >
          <section
            className={styles.clDialog}
            role="dialog"
            aria-modal="true"
            aria-labelledby="course-language-title"
          >
            <button
              type="button"
              className={styles.clClose}
              aria-label="Close language selection"
              onClick={() => setOpen(false)}
            >
              ×
            </button>

            <p className={styles.clEyebrow}>COURSE LANGUAGE</p>

            <h2 id="course-language-title">
              Choose your language
            </h2>

            <p className={styles.clDescription}>
              Select the language in which you want to study this course.
            </p>

            <div className={styles.clOptions}>
              <a
                className={styles.clOption}
                href={englishHref}
              >
                <span>English</span>
                <span aria-hidden="true">→</span>
              </a>

              <a
                className={styles.clOption}
                href={hindiHref}
              >
                <span>
                  हिन्दी <small>Hindi</small>
                </span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </section>
        </div>
      )}
    </>
  );
}