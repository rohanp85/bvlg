"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { CatalogCard } from "@/components/course/CatalogCard";
import { StreamIcon } from "@/components/layout/StreamIcon";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Arrow, Button } from "@/components/ui/Button";
import type { CourseFilterCategory } from "@/lib/lms";
import { COMING_SOON, FLAGSHIP_SLIDES, POPULAR_SEARCHES } from "@/content/courses";
import { STREAMS, getStream } from "@/content/streams";
import {
  AUDIENCE_OPTIONS,
  EMPTY_QUERY,
  FORMAT_OPTIONS,
  LANGUAGE_OPTIONS,
  PRICE_OPTIONS,
  SORT_OPTIONS,
  isUnfiltered,
  parseQuery,
  runQuery,
  toSearchString,
  toggleValue,
  type CatalogQuery,
  type FacetGroup,
  type SortKey,
} from "@/lib/catalog/query";
import type { CatalogCourse } from "@/lib/lms/types";
import { FilterPanel } from "./FilterPanel";
import { FlagshipCarousel } from "./FlagshipCarousel";
import { resolveFlagship } from "@/lib/catalog/flagship";
import styles from "./CourseCatalog.module.css";
import { useSiteLocale } from "@/lib/i18n/use-site-locale";

const PAGE_SIZE = 20; // dev notes: 9 per page, "Load more" appends 9
const SEARCH_DEBOUNCE_MS = 300;

interface Props {
  courses: CatalogCourse[];
  asOf: number;
  popularityKnown?: boolean;
  categories: CourseFilterCategory[];
  sidebarFooter?: ReactNode;
}

/** Live catalogue bound to the URL. Rendered inside <Suspense> because it reads search params. */
export function CourseCatalog(props: Props) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const query = useMemo(() => parseQuery(new URLSearchParams(params.toString())), [params]);
  const navigate = useCallback(
    (next: CatalogQuery) => router.replace(`${pathname}${toSearchString(next)}`, { scroll: false }),
    [router, pathname],
  );
  return <CatalogView {...props} query={query} onChange={navigate} />;
}

/** Same view with the default query and no URL binding — the prerendered (SEO) fallback. */
export function CourseCatalogFallback(props: Props) {
  return <CatalogView {...props} query={EMPTY_QUERY} onChange={() => {}} />;
}

function chipLabel(
  group: FacetGroup,
  value: string,
  categories: CourseFilterCategory[]
): string {
  const pick = (opts: Array<{ value: string; label: string }>) =>
    opts.find((o) => o.value === value)?.label ?? value;

  if (group === "price") return pick(PRICE_OPTIONS);
  if (group === "lang") return pick(LANGUAGE_OPTIONS);
  if (group === "format") return pick(FORMAT_OPTIONS);
  if (group === "audience") return pick(AUDIENCE_OPTIONS);

  return categories.find((c) => c.slug === value)?.nameEn ?? value;
}

function CatalogView({
  courses,
  asOf: now,
  popularityKnown = true,
  categories,
  sidebarFooter,
  query,
  onChange,
}: Props & { query: CatalogQuery; onChange: (q: CatalogQuery) => void }) {
  const { isHindi, href } = useSiteLocale();
  const view = useMemo(() => runQuery(courses, query, now), [courses, query, now]);
  const unfiltered = isUnfiltered(query);
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [sheetOpen, setSheetOpen] = useState(false);

  // Reset paging whenever the result set changes.
  const resultKey = toSearchString(query);
  const [lastKey, setLastKey] = useState(resultKey);
  if (resultKey !== lastKey) {
    setLastKey(resultKey);
    setLimit(PAGE_SIZE);
  }

  /* ---------- search (debounced, kept in ?q=) ---------- */
  const [term, setTerm] = useState(query.q);
  const [lastQ, setLastQ] = useState(query.q);
  if (query.q !== lastQ) {
    setLastQ(query.q);
    setTerm(query.q);
  }
  const debounce = useRef<ReturnType<typeof setTimeout> | null>(null);
  const queryRef = useRef(query);
  useEffect(() => {
    queryRef.current = query;
  }, [query]);
  const pushSearch = (value: string) => {
    if (debounce.current) clearTimeout(debounce.current);
    onChange({ ...queryRef.current, q: value.trim() });
  };
  const onTermChange = (value: string) => {
    setTerm(value);
    if (debounce.current) clearTimeout(debounce.current);
    debounce.current = setTimeout(() => pushSearch(value), SEARCH_DEBOUNCE_MS);
  };
  useEffect(() => () => {
    if (debounce.current) clearTimeout(debounce.current);
  }, []);

  /* ---------- sheet: lock scroll, close on Esc ---------- */
  useEffect(() => {
    if (!sheetOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSheetOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [sheetOpen]);

  const toggle = (group: FacetGroup, value: string) => onChange(toggleValue(query, group, value));
  const clearAll = () => onChange({ ...EMPTY_QUERY, sort: query.sort });
  const setSort = (sort: SortKey) => onChange({ ...query, sort });

  const activeChips: Array<{ key: string; label: string; remove: () => void }> = [];
  if (query.q) activeChips.push({ key: "q", label: `“${query.q}”`, remove: () => onChange({ ...query, q: "" }) });
  if (query.stream)
    activeChips.push({ key: "stream", label: getStream(query.stream).shortEn, remove: () => onChange({ ...query, stream: null }) });
  (["price", "lang", "format", "category", "audience"] as FacetGroup[]).forEach((g) =>
    (query[g] as string[]).forEach((v) =>
      activeChips.push({ key: `${g}:${v}`, label: chipLabel(g, v, categories), remove: () => toggle(g, v) }),
    ),
  );
  if (query.isNew) activeChips.push({ key: "new", label: isHindi ? "नया" : "New", remove: () => onChange({ ...query, isNew: false }) });
  if (query.bestseller)
    activeChips.push({ key: "best", label: isHindi ? "बेस्टसेलर" : "Bestsellers", remove: () => onChange({ ...query, bestseller: false }) });
  if (query.under1000)
    activeChips.push({ key: "under", label: isHindi ? "₹1,000 से कम" : "Under ₹1,000", remove: () => onChange({ ...query, under1000: false }) });

const sortOptions = SORT_OPTIONS;


const quick = [
  {
    key: "popular",
    label: isHindi ? "लोकप्रिय" : "Popular",
    on: popularityKnown && query.sort === "popular",
    toggle: () => setSort("popular"),
  },
  {
    key: "new",
    label: "New",
    on: query.isNew,
    toggle: () => onChange({ ...query, isNew: !query.isNew }),
  },
  {
    key: "free",
    label: isHindi ? "निःशुल्क" : "Free",
    on: query.price.includes("free"),
    toggle: () => toggle("price", "free"),
  },
  {
    key: "best",
    label: "Bestsellers",
    on: query.bestseller,
    toggle: () =>
      onChange({ ...query, bestseller: !query.bestseller }),
  },
  {
    key: "hindi",
    label: isHindi ? "हिन्दी" : "Hindi",
    on: query.lang.includes("hi"),
    toggle: () => toggle("lang", "hi"),
  },
  {
    key: "english",
    label: isHindi ? "अंग्रेज़ी" : "English",
    on: query.lang.includes("en"),
    toggle: () => toggle("lang", "en"),
  },
  {
    key: "under",
    label: "Under ₹1,000",
    on: query.under1000,
    toggle: () =>
      onChange({ ...query, under1000: !query.under1000 }),
  },
].filter(
  (q) => popularityKnown || (q.key !== "popular" && q.key !== "best"),
);


  const flagship = useMemo(() => resolveFlagship(FLAGSHIP_SLIDES, courses), [courses]);
const freeCourses = courses
  .filter((c) => c.priceInr === 0)
  .sort((a, b) => {
    const dateA = Date.parse(a.publishedAt);
    const dateB = Date.parse(b.publishedAt);

    // Courses without a valid date appear after dated courses.
    if (Number.isNaN(dateA)) return 1;
    if (Number.isNaN(dateB)) return -1;

    return dateB - dateA;
  });
  const visible = view.results.slice(0, limit);
  const sortSentence = sortOptions.find((s) => s.value === query.sort)?.sentence;
  const sortLabel = sortOptions.find((s) => s.value === query.sort)?.label;
  const streamCount = STREAMS.length;

  return (
    <>
      {/* Hero + Search (Figma 1:69) */}
      <section className={styles.hero} aria-labelledby="courses-title">
        <div className={`wrap ${styles.heroInner}`}>
          <Breadcrumb items={[{ label: isHindi ? "मुख्य पृष्ठ" : "Home", href: href("/") }, { label: isHindi ? "पाठ्यक्रम" : "Courses" }]} />
          <div className={styles.heroRow}>
            <div className={styles.heroCopy}>
              <h1 id="courses-title" className={styles.h1}>
                {isHindi ? "सभी पाठ्यक्रम" : "All courses"}
              </h1>
              <p className={styles.lead}>
                {isHindi ? "छह ज्ञान धाराओं में ई-लर्निंग पाठ्यक्रम, ई-पुस्तकें, लाइव सत्र, वीडियो और लघु फिल्में।" : "E-learning courses, E-books, live sessions, videos and short films across six knowledge streams, in"}
                {isHindi ? "हिन्दी और अंग्रेज़ी में।" : "English and Hindi."}
              </p>
            </div>
            <dl className={styles.heroStats}>
              <div>
                <dt>{isHindi ? "पाठ्यक्रम और संसाधन" : "courses & resources"}</dt>
                <dd>{courses.length}</dd>
              </div>
              <div>
                <dt>{isHindi ? "ज्ञान धाराएँ" : "knowledge streams"}</dt>
                <dd>{streamCount}</dd>
              </div>
            </dl>
          </div>
          <form
            className={styles.search}
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              pushSearch(term);
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/figma/icon-search-20.svg" alt="" width={20} height={20} />
            <label htmlFor="course-search" className="visually-hidden">
              {isHindi ? "पाठ्यक्रम खोजें" : "Search courses"}
            </label>
            <input
              id="course-search"
              type="search"
              className={styles.searchInput}
              placeholder={isHindi ? "पाठ्यक्रम, विषय या शिक्षक खोजें, जैसे “पालन-पोषण”, “गीता”, “आयुर्वेद”" : "Search courses, topics or teachers, e.g. “parenting”, “Gita”, “Ayurveda”"}
              value={term}
              onChange={(e) => onTermChange(e.target.value)}
              autoComplete="off"
            />
            <Button type="submit" size="md">
              Search
            </Button>
          </form>
          <div className={styles.popular}>
            <span className={styles.popularLabel}>{isHindi ? "लोकप्रिय:" : "Popular:"}</span>
            {POPULAR_SEARCHES.map((p) => (
              <Link key={p.label} href={p.href} className={styles.popularChip} scroll={false}>
                {p.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stream tabs (sticky, Figma 1:101) */}
      <nav className={styles.tabs} aria-label={isHindi ? "ज्ञान धाराएँ" : "Knowledge streams"}>
        <div className={`wrap ${styles.tabsInner}`}>
          <button
            type="button"
            className={`${styles.tab} ${!query.stream ? styles.tabActive : ""}`}
            aria-current={!query.stream ? "true" : undefined}
            onClick={() => onChange({ ...query, stream: null })}
          >
            <span className={styles.allIcon} aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/figma/icon-all-courses.svg" alt="" width={22} height={22} />
            </span>
            <span className={styles.tabHi} lang="hi">
              सभी
            </span>
            <span className={styles.tabEn}>{`${isHindi ? "सभी पाठ्यक्रम" : "All courses"}  ·  ${view.streamCounts.all ?? 0}`}</span>
          </button>
          {STREAMS.map((s) => {
            const active = query.stream === s.slug;
            return (
              <button
                key={s.slug}
                type="button"
                className={`${styles.tab} ${active ? styles.tabActive : ""}`}
                aria-current={active ? "true" : undefined}
                onClick={() => onChange({ ...query, stream: s.slug })}
              >
                <StreamIcon stream={s} size={56} />
                <span className={styles.tabHi} lang="hi">
                  {s.nameHi}
                </span>
                <span className={styles.tabEn}>{`${s.shortEn}  ·  ${view.streamCounts[s.slug] ?? 0}`}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Main (Figma 1:135) */}
      <div className={styles.main}>
        <div className={`wrap ${styles.mainInner}`}>
          <div className={styles.left}>
            <div
              id="course-filters"
              className={`${styles.sheet} ${sheetOpen ? styles.sheetOpen : ""}`}
              role={sheetOpen ? "dialog" : undefined}
              aria-modal={sheetOpen ? true : undefined}
              aria-label={sheetOpen ? "Filters" : undefined}
            >
              <FilterPanel
  query={query}
  counts={view.counts}
  categories={categories}
  onToggle={toggle}
  onClear={clearAll}
/>
              <div className={styles.sheetActions}>
                <Button onClick={() => setSheetOpen(false)} className={styles.sheetDone}>
                  Show {view.results.length} {view.results.length === 1 ? "result" : "results"}
                </Button>
              </div>
            </div>
            {sheetOpen && <div className={styles.scrim} aria-hidden="true" onClick={() => setSheetOpen(false)} />}
            <div className={styles.sidebarFooter}>{sidebarFooter}</div>
          </div>

          <div className={styles.results}>
            {/* Toolbar (1:265) */}
            <div className={styles.toolbar}>
              <div className={styles.toolbarLeft}>
                <p className={styles.showing} aria-live="polite">
                  Showing {view.results.length} {view.results.length === 1 ? "course" : "courses"}
                </p>
                {activeChips.length === 0 ? (
                  <span className={styles.chip}>{isHindi ? "सभी ज्ञान धाराएँ" : "All streams"}</span>
                ) : (
                  activeChips.map((c) => (
                    <button key={c.key} type="button" className={`${styles.chip} ${styles.chipRemovable}`} onClick={c.remove}>
                      {c.label}
                      <span aria-hidden="true" className={styles.chipX}>
                        ×
                      </span>
                      <span className="visually-hidden">{isHindi ? "फ़िल्टर हटाएँ" : "Remove filter"}</span>
                    </button>
                  ))
                )}
              </div>
              <div className={styles.toolbarRight}>
                <button
                  type="button"
                  className={styles.filtersBtn}
                  aria-controls="course-filters"
                  aria-expanded={sheetOpen}
                  onClick={() => setSheetOpen(true)}
                >
                  Filters
                </button>
                <label className={styles.sort}>
                  <span aria-hidden="true">Sort: {sortLabel}</span>
                  <span aria-hidden="true" className={styles.caret}>
                    ▾
                  </span>
                  <select
                    className={styles.sortSelect}
                    value={query.sort}
                    onChange={(e) => setSort(e.target.value as SortKey)}
                    aria-label={isHindi ? "पाठ्यक्रम क्रमबद्ध करें" : "Sort courses"}
                  >
                    {sortOptions.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>

            {/* Quick filters (1:274) */}
            <div className={styles.quick} role="group" aria-label="Quick filters">
              <span className={styles.quickLabel}>{isHindi ? "त्वरित फ़िल्टर:" : "Quick filters:"}</span>
              {quick.map((q) => (
                <button
                  key={q.key}
                  type="button"
                  className={`${styles.quickChip} ${q.on ? styles.quickOn : ""}`}
                  aria-pressed={q.on}
                  onClick={q.toggle}
                >
                  {q.on ? `✓  ${q.label}` : q.label}
                </button>
              ))}
            </div>

            {/* Start free + flagship path: only on the unfiltered view (dev notes) */}
            {unfiltered && freeCourses.length > 0 && (
              <section className={styles.block} aria-labelledby="start-free-title">
                <div className={styles.blockHead}>
                  <div>
                    <h2 id="start-free-title" className={styles.blockTitle}>
                      New here? Start free
                    </h2>
                    <p className={styles.blockText}>Try a free E-learning course, film or article before you enrol.</p>
                  </div>
                  <Link href={href("/courses?price=free")} className={styles.blockLink} scroll={false}>
                    See all {freeCourses.length} free&nbsp; <Arrow />
                  </Link>
                </div>
                <ul className={styles.grid}>
                  {freeCourses.slice(0, 3).map((c) => (
                    <li key={c.slug}>
                      <CatalogCard course={c} />
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {unfiltered && flagship.length > 0 && <FlagshipCarousel slides={flagship} />}

            {/* All courses grid (1:385) */}
            <section className={styles.block} aria-labelledby="all-courses-title">
              <div className={styles.blockHead}>
                <h2 id="all-courses-title" className={styles.blockTitle}>
                  {unfiltered ? "All courses" : "Results"}
                </h2>
                <p className={styles.sortNote}>{sortSentence}</p>
              </div>
              {visible.length > 0 ? (
                <>
                  <ul className={styles.grid}>
                    {visible.map((c, i) => (
                      <li key={c.slug}>
                        <CatalogCard course={c} priority={i < 3} />
                      </li>
                    ))}
                  </ul>
                  <div className={styles.more}>
                    {view.results.length > limit && (
                      <Button variant="secondary" onClick={() => setLimit((n) => n + PAGE_SIZE)}>
                        Load more courses
                      </Button>
                    )}
                    <p className={styles.moreNote}>
                      Showing {visible.length} of {view.results.length}
                    </p>
                  </div>
                </>
              ) : (
                <div className={styles.empty} role="status">
                  <p className={styles.emptyTitle}>
                    {courses.length === 0 ? "Courses will appear here shortly." : "No courses match these filters"}
                  </p>
                  {courses.length > 0 && (
                    <Button variant="secondary" onClick={clearAll}>
                      Clear filters
                    </Button>
                  )}
                </div>
              )}
            </section>

            {/* Coming soon (1:405). "Notify me" stays hidden until email capture exists (dev notes). */}
            {unfiltered && COMING_SOON.length > 0 && (
              <section className={styles.block} aria-labelledby="coming-soon-title">
                <div>
                  <h2 id="coming-soon-title" className={styles.blockTitle}>
                    Coming soon
                  </h2>
                  <p className={`${styles.blockText} ${styles.mutedText}`}>Be the first to know when these open.</p>
                </div>
                <ul className={styles.soonGrid}>
                  {COMING_SOON.map((c) => (
                    <li key={c.titleEn} className={styles.soonCard}>
                      <p className={styles.soonStream}>
                        <span lang="hi">{c.streamHi}</span>
                        {`  ·  ${c.streamEn}`}
                      </p>
                      <p className={styles.soonTitle}>
                        <span lang="hi">{c.titleHi}</span>
                        <br />
                        {c.titleEn}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
