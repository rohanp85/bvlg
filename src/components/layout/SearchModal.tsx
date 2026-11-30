
"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { STREAMS, streamHref } from "@/content/streams";
import { PRIMARY_NAV } from "@/content/site";
import styles from "./SearchModal.module.css";

interface SearchResult {
  title: string;
  summary: string;
  slug: string;
  stream: string;
  format: string;
}

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

function matchesQuery(value: string, query: string) {
  const terms = query.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
  const text = value.toLocaleLowerCase();
  return terms.every((term) => text.includes(term));
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [courses, setCourses] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const close = useCallback(() => {
    setQuery("");
    setCourses([]);
    setError("");
    onClose();
  }, [onClose]);

  const streams = useMemo(
    () =>
      STREAMS.filter((stream) =>
        matchesQuery(
          `${stream.nameHi} ${stream.shortEn} ${stream.labelEn} ${stream.slug}`,
          query,
        ),
      ),
    [query],
  );

  const pages = useMemo(() => {
    const allPages = [
      { label: "Home", href: "/" },
      ...PRIMARY_NAV.map((item) => ({
        label: item.label,
        href: item.href,
      })),
    ];

    return allPages.filter((page) =>
      matchesQuery(`${page.label} ${page.href}`, query),
    );
  }, [query]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 50);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, close]);

useEffect(() => {
  if (!open || query.trim().length < 2) {
    return;
  }

  const controller = new AbortController();

  const timer = window.setTimeout(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `/api/search?q=${encodeURIComponent(query.trim())}`,
        { signal: controller.signal },
      );

      if (!response.ok) {
        throw new Error("Search request failed");
      }

      const data = await response.json();
      setCourses(data.results ?? []);
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") {
        return;
      }

      setCourses([]);
      setError("Search is temporarily unavailable. Please try again.");
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  }, 300);

  return () => {
    window.clearTimeout(timer);
    controller.abort();
  };
}, [query, open]);

  if (!open) return null;

  const hasResults =
    streams.length > 0 || pages.length > 0 || courses.length > 0;

  return (
    <div
      className={styles.overlay}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <section
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-label="Search Brahm Varchas"
      >
        <div className={styles.searchHeader}>
          <svg
            className={styles.searchIcon}
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle cx="10.8" cy="10.8" r="6.8" />
            <path d="m16 16 5 5" />
          </svg>

          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => {
  setQuery(event.target.value);
  setCourses([]);
  setError("");
  setLoading(false);
}}
            placeholder="Search courses, streams and pages"
            aria-label="Search courses, streams and pages"
          />

          <button
            type="button"
            className={styles.closeButton}
            onClick={close}
            aria-label="Close search"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        <div className={styles.results}>
          {!query.trim() && (
            <p className={styles.instruction}>
              Type to search courses, streams and pages.
            </p>
          )}

          {query.trim().length === 1 && (
            <p className={styles.instruction}>
              Type at least 2 characters to search courses.
            </p>
          )}

          {streams.length > 0 && (
            <section className={styles.group}>
              <h3 className={styles.groupTitle}>KNOWLEDGE STREAMS</h3>

              <div className={styles.resultList}>
                {streams.map((stream) => (
                  <Link
                    key={stream.slug}
                    href={streamHref(stream.slug)}
                    className={styles.result}
                    onClick={close}
                  >
                    <span className={styles.resultIcon}>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <rect x="4" y="4" width="6" height="6" rx="1" />
                        <rect x="14" y="4" width="6" height="6" rx="1" />
                        <rect x="4" y="14" width="6" height="6" rx="1" />
                        <rect x="14" y="14" width="6" height="6" rx="1" />
                      </svg>
                    </span>

                    <span className={styles.resultText}>
                      <strong lang="hi">{stream.nameHi}</strong>
                      <span>{stream.shortEn}</span>
                    </span>

                    <span className={styles.arrow}>→</span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {pages.length > 0 && (
            <section className={styles.group}>
              <h3 className={styles.groupTitle}>PAGES</h3>

              <div className={styles.resultList}>
                {pages.map((page) => (
                  <Link
                    key={page.href}
                    href={page.href}
                    className={styles.result}
                    onClick={close}
                  >
                    <span className={styles.resultIcon}>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M6 3.5h8l4 4V21H6z" />
                        <path d="M14 3.5v5h5M9 13h6M9 16.5h6" />
                      </svg>
                    </span>

                    <span className={styles.resultText}>
                      <strong>{page.label}</strong>
                    </span>

                    <span className={styles.arrow}>→</span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {courses.length > 0 && (
            <section className={styles.group}>
              <h3 className={styles.groupTitle}>COURSES</h3>

              <div className={styles.resultList}>
                {courses.map((course) => (
                  <Link
                    key={course.slug}
                    href={`/courses/${course.slug}`}
                    className={styles.result}
                    onClick={close}
                  >
                    <span className={styles.resultIcon}>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5z" />
                        <path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20M8 7h8M8 10h6" />
                      </svg>
                    </span>

                    <span className={styles.resultText}>
                      <strong>{course.title}</strong>
                      <span>{course.summary}</span>
                      <small>{course.format}</small>
                    </span>

                    <span className={styles.arrow}>→</span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {loading && (
            <p className={styles.status}>Searching courses...</p>
          )}

          {error && <p className={styles.error}>{error}</p>}

          {query.trim().length >= 2 &&
            !loading &&
            !error &&
            !hasResults && (
              <div className={styles.noResults}>
                <p>No results found</p>
                <span>Try another keyword or course name.</span>
              </div>
            )}
        </div>
      </section>
    </div>
  );
}
