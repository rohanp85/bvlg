
"use client";

import {
  useRef,
  useSyncExternalStore,
  type KeyboardEvent,
  type ReactNode,
} from "react";

import DOMPurify from "isomorphic-dompurify";

import { Accordion } from "@/components/ui/Accordion";
import type { CourseTab } from "@/lib/course-detail";
import styles from "./CoursePage.module.css";
import { useSiteLocale } from "@/lib/i18n/use-site-locale";

const HASH_EVENT = "bv:hash";

function subscribe(cb: () => void) {
  window.addEventListener("hashchange", cb);
  window.addEventListener(HASH_EVENT, cb);

  return () => {
    window.removeEventListener("hashchange", cb);
    window.removeEventListener(HASH_EVENT, cb);
  };
}

function getInitials(name: string) {
  return name
    .replace(/^Team\s+/i, "")
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

/**
 * Sticky course tabs + details.
 * Instructor profiles are loaded dynamically from Vacademy.
 */
export function CourseTabs({
  tabs,
  aboutTitle,
  aside,
}: {
  tabs: CourseTab[];
  aboutTitle: string;
  aside: ReactNode;
}) {
  const { isHindi } = useSiteLocale();
  const hash = useSyncExternalStore(
    subscribe,
    () => window.location.hash.slice(1),
    () => "",
  );

  const active = tabs.find((t) => t.id === hash) ?? tabs[0];

  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  const select = (id: string) => {
    history.replaceState(null, "", `#${id}`);
    window.dispatchEvent(new Event(HASH_EVENT));
  };

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;

    e.preventDefault();

    const n =
      (i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) %
      tabs.length;

    refs.current[n]?.focus();
    select(tabs[n].id);
  };

  if (!active) return null;

  const isInstructorTab = active.id === "instructor";

  return (
    <>
      <div className={styles.tabsBar}>
        <div
          className={`wrap ${styles.tabsInner}`}
          role="tablist"
          aria-label={isHindi ? "पाठ्यक्रम का विवरण" : "Course details"}
        >
          {tabs.map((t, i) => {
            const on = t.id === active.id;

            return (
              <button
                key={t.id}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                id={`tab-${t.id}`}
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls={`panel-${t.id}`}
                tabIndex={on ? 0 : -1}
                className={`${styles.tab} ${
                  on ? styles.tabOn : ""
                }`}
                onClick={() => select(t.id)}
                onKeyDown={(e) => onKey(e, i)}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      <section className={styles.details}>
        <div className={`wrap ${styles.detailsInner}`}>
          <div
            id={`panel-${active.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${active.id}`}
            className={styles.panel}
            tabIndex={0}
          >
            {!isInstructorTab && (
              <h2 className={styles.panelTitle}>
                {active.id === "description"
                  ? aboutTitle
                  : active.label}
              </h2>
            )}

            {/* Description HTML with sanitization */}
            {active.html ? (
              <div
                className={styles.richContent}
                dangerouslySetInnerHTML={{
                  __html: DOMPurify.sanitize(active.html),
                }}
              />
            ) : (
              active.paragraphs?.map((p, i) => (
                <p key={i} className={styles.panelText}>
                  {p}
                </p>
              ))
            )}

            {/* Language information */}
            {active.languageText && (
              <p className={styles.panelText}>
                {active.languageText.before}

                {active.languageText.hindi && (
                  <span lang="hi">
                    {active.languageText.hindi}
                  </span>
                )}

                {active.languageText.after}
              </p>
            )}

            {/* Course content */}
            {active.lessonsNote && (
              <p className={styles.lessonsNote}>
                {active.lessonsNote}
              </p>
            )}

            {active.lessons && active.lessons.length > 0 && (
              <ol className={styles.lessons}>
                {active.lessons.map((l, i) => (
                  <li
                    key={`${i}-${l.title}`}
                    className={`${styles.lesson} ${
                      i === 0 ? styles.lessonFirst : ""
                    }`}
                  >
                    <span className={styles.lessonTitle}>
                      <span className={styles.lessonNum}>
                        {i + 1}
                      </span>

                      {l.title}
                    </span>

                    <span className={styles.lessonMeta}>
                      {l.previewUrl ? (
                        <a
                          href={l.previewUrl}
                          className={styles.lessonPreview}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {isHindi ? "पूर्वावलोकन" : "Preview"}
                        </a>
                      ) : (
                        l.type && <span>{l.type}</span>
                      )}

                      {l.minutes !== undefined && (
                        <span>{isHindi ? `${l.minutes} मिनट` : `${l.minutes} min`}</span>
                      )}
                    </span>
                  </li>
                ))}
              </ol>
            )}

            {/* Who should do this course */}
            {active.checklist && (
              <ul className={styles.checklist}>
                {active.checklist.map((item) => (
                  <li key={item}>
                    <img
                      src="/figma/icon-check-circle.svg"
                      alt=""
                      width={20}
                      height={20}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            )}

            {/* FAQ */}
            {active.faq && (
              <Accordion
                items={active.faq.map((f) => ({
                  q: f.q,
                  a: f.a,
                }))}
              />
            )}

            {/* Dynamic Instructor / Author profiles */}
            {active.instructors &&
              active.instructors.length > 0 && (
                <div className={styles.instructorList}>
                  {active.instructors.map((instructor, index) => (
                    <article
                      key={`${instructor.name}-${index}`}
                      className={styles.instructor}
                    >
                      <div className={styles.avatar}>
                        {instructor.image ? (
                          <img
                            src={instructor.image}
                            alt={instructor.name}
                            loading="lazy"
                          />
                        ) : (
                          <span aria-hidden="true">
                            {getInitials(instructor.name)}
                          </span>
                        )}
                      </div>

                      <div className={styles.instructorInfo}>
                        <p className={styles.instructorName}>
                          {instructor.name}
                        </p>

                        {instructor.subtitle && (
                          <p className={styles.instructorSubtitle}>
                            {instructor.subtitle}
                          </p>
                        )}

                        {instructor.bio && (
                          <div
                            className={styles.instructorBio}
                            dangerouslySetInnerHTML={{
                              __html: DOMPurify.sanitize(
                                instructor.bio,
                              ),
                            }}
                          />
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              )}
          </div>

          <div className={styles.aside}>
            {aside}
          </div>
        </div>
      </section>
    </>
  );
}
