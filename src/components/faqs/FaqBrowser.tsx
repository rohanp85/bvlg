
"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  useEffect,
  useMemo,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";

import { openChetan } from "@/components/layout/ChetanLauncher";
import { Button, ButtonLink } from "@/components/ui/Button";
import { FAQ_INTRO, faqSlug, type FaqGroup } from "@/content/faqs";

import styles from "./Faqs.module.css";
import { useSiteLocale } from "@/lib/i18n/use-site-locale";

/** Escape for RegExp */
const esc = (s: string) =>
  s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function highlight(text: string, q: string): ReactNode {
  if (!q) return text;

  const parts = text.split(new RegExp(`(${esc(q)})`, "ig"));

  return parts.map((p, i) =>
    i % 2 ? <mark key={i}>{p}</mark> : p
  );
}

/** Renders "[text](/href)" links inside FAQ answers. */
function answer(text: string, q: string): ReactNode {
  const out: ReactNode[] = [];

  const re = /\[([^\]]+)\]\(([^)]+)\)/g;

  let last = 0;
  let m: RegExpExecArray | null;

  while ((m = re.exec(text))) {
    out.push(
      <span key={`t${last}`}>
        {highlight(text.slice(last, m.index), q)}
      </span>
    );

    out.push(
      <Link
        key={`l${m.index}`}
        href={m[2]}
        className={styles.answerLink}
      >
        {highlight(m[1], q)}
      </Link>
    );

    last = m.index + m[0].length;
  }

  out.push(
    <span key="end">
      {highlight(text.slice(last), q)}
    </span>
  );

  return out;
}

const plain = (s: string) =>
  s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

/** FAQ media renderer */
function FaqMedia({ item }: { item: FaqGroup["items"][number] }) {
  return (
    <>
      {item.video && (
        <div className={styles.mediaVideo}>
          <iframe
            src={item.video}
            title={item.q}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      )}

      {item.image && (
        <div className={styles.mediaImage}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.image}
            alt={item.imageAlt || item.q}
            loading="lazy"
          />
        </div>
      )}
    </>
  );
}

export function FaqBrowserWithParams({
  groups,
}: {
  groups: FaqGroup[];
}) {
  const params = useSearchParams();

  return (
    <FaqBrowser
      groups={groups}
      initialQuery={params.get("q") ?? ""}
    />
  );
}

/**
 * FAQs
 * Live search across all groups with highlighted matches.
 * Topic cards and sticky list scroll to a group.
 * One answer open per group.
 * #q-{slug} deep links open that question.
 */
export function FaqBrowser({
  groups,
  initialQuery,
}: {
  groups: FaqGroup[];
  initialQuery: string;
}) {
  const { isHindi, href } = useSiteLocale();
  const router = useRouter();
  const pathname = usePathname();

  const [query, setQuery] = useState(initialQuery);
  const q = query.trim();

  const live = useMemo(
    () => groups.filter((g) => g.items.length > 0),
    [groups]
  );

  const [open, setOpen] = useState<Record<string, string | null>>(
    () =>
      Object.fromEntries(
        live.map((g) => [g.id, faqSlug(g.items[0].q)])
      )
  );

  const [active, setActive] = useState(live[0]?.id ?? "");

  const filtered = useMemo(() => {
    if (!q) return live;

    const needle = q.toLowerCase();

    return live
      .map((g) => ({
        ...g,
        items: g.items.filter(
          (it) =>
            it.q.toLowerCase().includes(needle) ||
            plain(it.a).toLowerCase().includes(needle)
        ),
      }))
      .filter((g) => g.items.length > 0);
  }, [live, q]);

  const total = filtered.reduce(
    (n, g) => n + g.items.length,
    0
  );

  // Deep link: #q-{slug} opens that question.
  useEffect(() => {
    const apply = () => {
      const h = decodeURIComponent(
        window.location.hash.slice(1)
      );

      if (!h.startsWith("q-")) return;

      const slug = h.slice(2);

      const g = live.find((x) =>
        x.items.some((it) => faqSlug(it.q) === slug)
      );

      if (!g) return;

      setOpen((o) => ({ ...o, [g.id]: slug }));

      requestAnimationFrame(() =>
        document
          .getElementById(h)
          ?.scrollIntoView({ block: "center" })
      );
    };

    apply();

    window.addEventListener("hashchange", apply);

    return () =>
      window.removeEventListener("hashchange", apply);
  }, [live]);

  // Scroll spy
  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;

      let current = filtered[0]?.id ?? "";

      for (const g of filtered) {
        const el = document.getElementById(g.id);

        if (
          el &&
          el.getBoundingClientRect().top <= 140
        ) {
          current = g.id;
        }
      }

      setActive(current);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);

      if (raf) cancelAnimationFrame(raf);
    };
  }, [filtered]);

  const submit = (e: FormEvent) => {
    e.preventDefault();

    router.replace(
      q
        ? `${pathname}?q=${encodeURIComponent(q)}`
        : pathname,
      { scroll: false }
    );

    document
      .getElementById("faq-results")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  };

  const counts = (g: FaqGroup) =>
    `${g.items.length} ${
      g.items.length === 1
        ? g.unit.replace(/s$/, "")
        : g.unit
    }`;

  return (
    <>
      <section
        className={styles.hero}
        aria-labelledby="faq-title"
      >
        <div className={`wrap ${styles.heroInner}`}>
          <div className={styles.heroHead}>
            <nav
              aria-label={isHindi ? "नेविगेशन क्रम" : "Breadcrumb"}
              className={styles.crumbs}
            >
              <Link href={href("/")}>{isHindi ? "मुख्य पृष्ठ" : "Home"}</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{isHindi ? "अक्सर पूछे जाने वाले प्रश्न" : "FAQs"}</span>
            </nav>

            <p className={styles.eyebrow}>
              {isHindi ? "अक्सर पूछे जाने वाले प्रश्न" : "Frequently asked questions"}
            </p>

            <h1
              id="faq-title"
              className={styles.h1}
            >
              {isHindi ? "हम आपकी कैसे सहायता कर सकते हैं?" : "How can we help?"}
            </h1>
          </div>

          <form
            role="search"
            className={styles.search}
            onSubmit={submit}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/figma/icon-search-20.svg"
              alt=""
              width={20}
              height={20}
            />

            <label
              htmlFor="faq-q"
              className="sr-only"
            >
              Search the FAQs
            </label>

            <input
              id="faq-q"
              type="search"
              className={styles.searchInput}
              placeholder={isHindi ? 'प्रश्न खोजें, जैसे "रिफंड" या "हिन्दी"' : 'Search a question, e.g. "refund" or "Hindi"'}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoComplete="off"
            />

            <Button
              type="submit"
              size="md"
              className={styles.searchBtn}
            >
              Search
            </Button>
          </form>

          <ul className={styles.topics}>
            {live.map((g) => (
              <li key={g.id}>
                <a
                  href={`#${g.id}`}
                  className={`${styles.topic} ${
                    active === g.id ? styles.topicOn : ""
                  }`}
                >
                  <span
                    className={styles.topicIcon}
                    aria-hidden="true"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={g.icon}
                      alt=""
                      width={24}
                      height={24}
                    />
                  </span>

                  <span className={styles.topicTitle}>
                    {g.short}
                  </span>

                  <span className={styles.topicCount}>
                    {counts(g)}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="faq-results"
        className={styles.body}
        aria-label={isHindi ? "प्रश्न और उत्तर" : "Questions and answers"}
      >
        <div className={`wrap ${styles.bodyInner}`}>
          <aside className={styles.side}>
            <nav
              className={styles.nav}
              aria-labelledby="faq-topics"
            >
              <p
                id="faq-topics"
                className={styles.navLabel}
              >
                Topics
              </p>

              <ul>
                {live.map((g) => (
                  <li key={g.id}>
                    <a
                      href={`#${g.id}`}
                      className={`${styles.navItem} ${
                        active === g.id ? styles.navOn : ""
                      }`}
                      aria-current={
                        active === g.id
                          ? "location"
                          : undefined
                      }
                    >
                      {g.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* <ChetanCard /> */}
          </aside>

          <div className={styles.groups}>
            <p
              className="sr-only"
              aria-live="polite"
            >
              {q
                ? `${total} ${
                    total === 1 ? "result" : "results"
                  } for ${q}`
                : ""}
            </p>

            {!q && (
              <p className={styles.intro}>
                For help with subscribing, signing up, or
                purchasing Brahm Varchas courses, please
                watch our <strong>video tutorials</strong>.
                For other queries, check the FAQs below.
                If your question is still not answered,
                write to us at{" "}
                <a href="mailto:support@brahmvarchas.org">
                  support@brahmvarchas.org
                </a>.
              </p>
            )}

            {total === 0 ? (
              <div className={styles.noResults}>
                <h2 className={styles.groupTitle}>
                  {isHindi ? `“${q}” के लिए कोई परिणाम नहीं मिला` : `No results for “${q}”`}
                </h2>

                <p className={styles.noResultsText}>
                  Try another word, ask Chetan, or write
                  to our team.
                </p>

                <div className={styles.noResultsActions}>
                  <Button
                    size="md"
                    variant="primary"
                    onClick={() =>
                      openChetan(`FAQ: ${q}`) ||
                      router.push("/contact")
                    }
                  >
                    Ask Chetan
                  </Button>

                  <ButtonLink
                    href={href("/contact")}
                    size="md"
                    variant="secondary"
                  >
                    Contact us
                  </ButtonLink>
                </div>
              </div>
            ) : (
              filtered.map((g) => (
                <div
                  key={g.id}
                  id={g.id}
                  className={styles.group}
                >
                  <h2 className={styles.groupTitle}>
                    {g.title}
                  </h2>

                  <ul className={styles.items}>
                    {g.items.map((it) => {
                      const slug = faqSlug(it.q);

                      const isOpen = q
                        ? true
                        : open[g.id] === slug;

                      return (
                        <li
                          key={slug}
                          id={`q-${slug}`}
                          className={`${styles.item} ${
                            isOpen ? styles.itemOpen : ""
                          }`}
                        >
                          <h3 className={styles.itemH}>
                            <button
                              type="button"
                              className={styles.itemBtn}
                              aria-expanded={isOpen}
                              aria-controls={`a-${slug}`}
                              onClick={() =>
                                setOpen((o) => ({
                                  ...o,
                                  [g.id]:
                                    o[g.id] === slug
                                      ? null
                                      : slug,
                                }))
                              }
                            >
                              <span>
                                {highlight(it.q, q)}
                              </span>

                              <span
                                className={styles.sign}
                                aria-hidden="true"
                              >
                                {isOpen ? "−" : "+"}
                              </span>
                            </button>
                          </h3>

                          <div
                            id={`a-${slug}`}
                            className={styles.answer}
                            hidden={!isOpen}
                          >
                            <div className={styles.answerText}>
                              {answer(it.a, q)}
                            </div>

                            <FaqMedia item={it} />
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    </>
  );
}

// function ChetanCard() {
//   const router = useRouter();

//   return (
//     <div className={styles.chetan}>
//       <span
//         className={styles.chetanAvatar}
//         aria-hidden="true"
//       >
//         {/* eslint-disable-next-line @next/next/no-img-element */}
//         <img
//           src="/figma/chetan-face.png"
//           alt=""
//           width={44}
//           height={44}
//         />
//       </span>

//       <p className={styles.chetanTitle}>
//         Ask Chetan
//       </p>

//       <p className={styles.chetanText}>
//         Our AI assistant can help you find answers and
//         courses.
//       </p>

//       <Button
//         size="md"
//         variant="primaryDark"
//         className={styles.chetanBtn}
//         onClick={() => {
//           if (!openChetan()) router.push("/contact");
//         }}
//       >
//         Chat with Chetan
//       </Button>
//     </div>
//   );
// }
