"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";
import { StreamIcon } from "@/components/layout/StreamIcon";
import { Button, ButtonLink, Arrow } from "@/components/ui/Button";
import { STREAMS, getStream, type StreamSlug } from "@/content/streams";
import type { BlogPost } from "@/lib/blog/types";
import { BlogCard, formatPostDate } from "./BlogCard";
import styles from "./Blogs.module.css";
import { useSiteLocale } from "@/lib/i18n/use-site-locale";

const STREAM_SLUGS = STREAMS.map((x) => x.slug);
const PER_PAGE = 6;

export interface Query {
  q: string;
  stream: StreamSlug | "";
  lang: "" | "en" | "hi";
  sort: "newest" | "oldest";
  page: number;
  tag: string;
  author: string;
}

function parse(p: URLSearchParams): Query {
  const stream = p.get("stream") ?? "";
  const lang = p.get("lang") ?? "";

  return {
    q: p.get("q") ?? "",
    stream: (STREAM_SLUGS as string[]).includes(stream)
      ? (stream as StreamSlug)
      : "",
    lang: lang === "en" || lang === "hi" ? lang : "",
    sort: p.get("sort") === "oldest" ? "oldest" : "newest",
    page: Math.max(1, Number.parseInt(p.get("page") ?? "1", 10) || 1),
    tag: p.get("tag") ?? "",
    author: p.get("author") ?? "",
  };
}

function toSearch(q: Query): string {
  const p = new URLSearchParams();

  if (q.q) p.set("q", q.q);
  if (q.stream) p.set("stream", q.stream);
  if (q.lang) p.set("lang", q.lang);
  if (q.sort !== "newest") p.set("sort", q.sort);
  if (q.page > 1) p.set("page", String(q.page));
  if (q.tag) p.set("tag", q.tag);
  if (q.author) p.set("author", q.author);

  const s = p.toString();
  return s ? `?${s}` : "";
}

function meta(p: BlogPost, isHindi: boolean): string {
  return [
    isHindi ? `${p.author} द्वारा` : `By ${p.author}`,
    formatPostDate(p.date),
    p.readMinutes ? isHindi ? `${p.readMinutes} मिनट का पठन` : `${p.readMinutes} min read` : "",
  ]
    .filter(Boolean)
    .join("  ·  ");
}

function MaybeLink({
  href,
  className,
  children,
}: {
  href: string | null;
  className?: string;
  children: ReactNode;
}) {
  return href ? (
    <Link href={href} className={className}>
      {children}
    </Link>
  ) : (
    <span className={className}>{children}</span>
  );
}

export function BlogBrowserWithParams({
  posts,
}: {
  posts: BlogPost[];
}) {
  const params = useSearchParams();

  return (
    <BlogBrowser
      posts={posts}
      initial={parse(new URLSearchParams(params.toString()))}
    />
  );
}

/**
 * Blogs listing:
 * - The newest dated post is automatically featured.
 * - The featured post is excluded from the Latest Posts grid.
 * - Search, stream, language, tag, author, sorting and pagination are supported.
 */
export function BlogBrowser({
  posts,
  initial,
}: {
  posts: BlogPost[];
  initial: Query;
}) {
  const { isHindi, href } = useSiteLocale();
  const router = useRouter();
  const pathname = usePathname();

  const [query, setQueryState] = useState<Query>(initial);
  const [text, setText] = useState(initial.q);

  const setQuery = (next: Partial<Query>, resetPage = true) => {
    const q = {
      ...query,
      ...next,
      ...(resetPage ? { page: 1 } : {}),
    };

    setQueryState(q);
    router.replace(`${pathname}${toSearch(q)}`, { scroll: false });
  };

  const needle = query.q.trim().toLowerCase();

  // Apply all active filters.
  const matches = posts.filter(
    (p) =>
      (!query.stream || p.stream === query.stream) &&
      (!query.lang || p.language === query.lang) &&
      (!query.tag || (p.tags ?? []).includes(query.tag)) &&
      (!query.author || p.author === query.author) &&
      (!needle ||
        p.title.toLowerCase().includes(needle) ||
        p.excerpt.toLowerCase().includes(needle)),
  );

  // Sort filtered posts according to the selected order.
  const sorted = [...matches].sort((a, b) => {
    const d = (b.date ?? "").localeCompare(a.date ?? "");
    return query.sort === "newest" ? d : -d;
  });

  // Automatically select the newest dated post from all posts.
  // The Featured section is shown only on the unfiltered blog listing.
  const hasActiveFilters = Boolean(
    needle || query.stream || query.lang || query.tag || query.author,
  );

  const featured = !hasActiveFilters
    ? [...posts]
        .filter((p) => Boolean(p.date))
        .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""))[0]
    : undefined;

  // Avoid showing the featured article again in the Latest Posts grid.
  const list = featured
    ? sorted.filter((p) => p.slug !== featured.slug)
    : sorted;

  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
  const page = Math.min(query.page, pages);
  const shown = list.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const filtering = Boolean(
    needle || query.stream || query.lang || query.tag || query.author,
  );

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setQuery({ q: text.trim() });
  };

  return (
    <>
      <section className={styles.hero} aria-labelledby="blogs-title">
        <div className={styles.lotus} aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/figma/blogs-lotus.png" alt="" />
        </div>

        <div className={`wrap ${styles.heroInner}`}>
          <nav aria-label="Breadcrumb" className={styles.crumbs}>
            <Link href={href("/")}>{isHindi ? "मुख्य पृष्ठ" : "Home"}</Link>
            <span aria-hidden="true">/</span>
            <Link href={href("/resources")}>{isHindi ? "संसाधन" : "Resources"}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{isHindi ? "ब्लॉग" : "Blogs"}</span>
          </nav>

          <div className={styles.heroRow}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>
                <span lang="hi">ब्लॉग</span>
                {"  ·  "}{isHindi ? "ब्लॉग" : "Blogs"}
              </p>

              <h1 id="blogs-title" className={styles.h1}>
                Blogs
              </h1>

              <p className={styles.lead}>
                Reflections and essays from Brahm Varchas, in English and Hindi.
              </p>
            </div>

            <form role="search" className={styles.search} onSubmit={submit}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/figma/icon-search-18.svg"
                alt=""
                width={18}
                height={18}
              />

              <label htmlFor="blog-q" className="sr-only">
                Search blogs
              </label>

              <input
                id="blog-q"
                type="search"
                className={styles.searchInput}
                placeholder="Search blogs"
                value={text}
                onChange={(e) => setText(e.target.value)}
              />

              <Button type="submit" size="md" className={styles.searchBtn}>
                Search
              </Button>
            </form>
          </div>

          <div className={styles.filters}>
            <div
              className={styles.chips}
              role="group"
              aria-label="Filter by knowledge stream"
            >
              <button
                type="button"
                className={`${styles.chip} ${styles.chipAll} ${
                  !query.stream ? styles.chipOn : ""
                }`}
                aria-pressed={!query.stream}
                onClick={() => setQuery({ stream: "" })}
              >
                All
              </button>

              {STREAM_SLUGS.map((slug) => {
                const st = getStream(slug);
                const on = query.stream === slug;

                return (
                  <button
                    key={slug}
                    type="button"
                    className={`${styles.chip} ${
                      on ? styles.chipOn : ""
                    }`}
                    aria-pressed={on}
                    onClick={() => setQuery({ stream: on ? "" : slug })}
                  >
                    <StreamIcon stream={st} size={28.8} />
                    {st.shortEn}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {featured && (
        <section className={styles.featured} aria-labelledby="featured-post">
          <div className={`wrap ${styles.featuredInner}`}>
            <p className={styles.eyebrow}>Featured</p>

            <article className={styles.featuredCard}>
              <div className={styles.featuredImg}>
                {featured.thumbnail ? (
                  <Image
                    src={featured.thumbnail}
                    alt={featured.title}
                    fill
                    priority
                    sizes="(max-width: 1023px) 100vw, 400px"
                  />
                ) : (
                  <div
                    className={styles.featuredPlaceholder}
                    aria-hidden="true"
                  />
                )}
              </div>

              <div className={styles.featuredBody}>
                <p className={styles.postEyebrow}>
                  Blogs
                  {featured.category && (
                    <>
                      {"  ·  "}
                      <span lang="hi">{featured.category}</span>
                    </>
                  )}
                  {"  ·  "}
                  {featured.language === "hi" ? "Hindi" : "English"}
                </p>

                <h2
                  id="featured-post"
                  className={styles.featuredTitle}
                  lang={featured.titleIsHindi ? "hi" : undefined}
                >
                  <MaybeLink href={featured.href}>
                    {featured.title}
                  </MaybeLink>
                </h2>

                <p className={styles.featuredExcerpt}>{featured.excerpt}</p>

                <p className={styles.meta}>{meta(featured, isHindi)}</p>

                {featured.href && (
                  <ButtonLink
                    href={featured.href}
                    size="md"
                    className={styles.readBtn}
                  >
                    Read the blog <Arrow />
                  </ButtonLink>
                )}
              </div>
            </article>
          </div>
        </section>
      )}

      <section className={styles.latest} aria-labelledby="latest-title">
        <div className={`wrap ${styles.latestInner}`}>
          <div className={styles.latestHead}>
            <h2 id="latest-title" className={styles.h2}>
              {query.tag
                ? `Tagged “${query.tag}”`
                : query.author
                  ? `Posts by ${query.author}`
                  : filtering
                    ? "Matching posts"
                    : "Latest posts"}
            </h2>

            <div className={styles.latestTools}>
              <div className={styles.langs} role="group" aria-label="Language">
                {(
                  [
                    ["", "All languages"],
                    ["en", "English"],
                    ["hi", "हिन्दी"],
                  ] as const
                ).map(([v, label]) => (
                  <button
                    key={v || "all"}
                    type="button"
                    lang={v === "hi" ? "hi" : undefined}
                    className={`${styles.lang} ${
                      query.lang === v ? styles.langOn : ""
                    }`}
                    aria-pressed={query.lang === v}
                    onClick={() => setQuery({ lang: v })}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <label className={styles.sort}>
                <span className="sr-only">Sort</span>
                <select
                  value={query.sort}
                  onChange={(e) =>
                    setQuery({
                      sort: e.target.value === "oldest" ? "oldest" : "newest",
                    })
                  }
                >
                  <option value="newest">Sort: Newest first</option>
                  <option value="oldest">Sort: Oldest first</option>
                </select>
              </label>
            </div>
          </div>

          <p className="sr-only" aria-live="polite">
            {list.length} {list.length === 1 ? "post" : "posts"}
          </p>

          {shown.length > 0 ? (
            <ul className={styles.grid}>
              {shown.map((p) => (
                <li key={p.slug}>
                  <BlogCard post={p} />
                </li>
              ))}
            </ul>
          ) : (
            <div className={styles.empty} role="status">
              {posts.length === 0 ? (
                <p>
                  Our blog is moving to its new home. Posts will appear here
                  soon.
                </p>
              ) : (
                <>
                  <p>No posts match these filters.</p>

                  <Button
                    variant="secondary"
                    size="md"
                    onClick={() => {
                      setText("");
                      setQuery({
                        q: "",
                        stream: "",
                        lang: "",
                        tag: "",
                        author: "",
                      });
                    }}
                  >
                    Clear filters
                  </Button>
                </>
              )}
            </div>
          )}

          {pages > 1 && (
            <nav className={styles.pages} aria-label="Pagination">
              <button
                type="button"
                className={styles.pageBtn}
                disabled={page <= 1}
                onClick={() => setQuery({ page: page - 1 }, false)}
                aria-label="Previous page"
              >
                ←
              </button>

              {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  type="button"
                  className={`${styles.pageBtn} ${
                    n === page ? styles.pageOn : ""
                  }`}
                  aria-current={n === page ? "page" : undefined}
                  onClick={() => setQuery({ page: n }, false)}
                >
                  {n}
                </button>
              ))}

              <button
                type="button"
                className={styles.pageBtn}
                disabled={page >= pages}
                onClick={() => setQuery({ page: page + 1 }, false)}
                aria-label="Next page"
              >
                →
              </button>
            </nav>
          )}
        </div>
      </section>
    </>
  );
}
