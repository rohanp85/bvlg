
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { PRIMARY_NAV } from "@/content/site";
import {
  STREAMS,
  streamHref,
  categoryHref,
  type Stream,
} from "@/content/streams";

import { ButtonLink } from "@/components/ui/Button";
import { LanguageToggle } from "./LanguageToggle";
import { MegaMenu } from "./MegaMenu";
import { SearchModal } from "./SearchModal";
import { StreamIcon } from "./StreamIcon";

import styles from "./Header.module.css";
import { useHindiTranslations } from "@/hooks/useHindiTranslations";

const HEADER_COPY = ["Knowledge Streams", "Open search", "Login", "Become a member", "Close menu", "Open menu", "Explore"] as const;
const PRIMARY_NAV_COPY = PRIMARY_NAV.map((item) => item.label);

const OPEN_DELAY = 150;
const CLOSE_DELAY = 300;

const STREAM_CATEGORY_ICONS: Record<string, string> = {
  "shastra-granth": "/figma/category-icon-shastra-granth.svg",
  "bharat-parikrama": "/figma/category-icon-bharat-parikrama.svg",
  shiksha: "/figma/category-icon-shiksha.svg",
  "health-ayurveda": "/figma/category-icon-health-ayurveda.svg",
  "virtue-civilisation": "/figma/category-icon-virtue-civilisation.svg",
  "skill-craft": "/figma/category-icon-skill-craft.svg",
};

function getStreamKey(stream: Stream): string {
  const text = [
    stream.slug,
    stream.shortEn,
    stream.labelEn,
    stream.nameHi,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  if (
    text.includes("bharat") ||
    text.includes("parikrama") ||
    text.includes("orbiting")
  ) {
    return "bharat-parikrama";
  }

  if (text.includes("health") || text.includes("ayurveda")) {
    return "health-ayurveda";
  }

  if (
    text.includes("virtue") ||
    text.includes("civilisation") ||
    text.includes("civilization") ||
    text.includes("sanskriti")
  ) {
    return "virtue-civilisation";
  }

  if (
    text.includes("skill") ||
    text.includes("craft") ||
    text.includes("kala") ||
    text.includes("shilp")
  ) {
    return "skill-craft";
  }

  if (
    text.includes("shastra") ||
    text.includes("granth") ||
    text.includes("scripture") ||
    text.includes("text")
  ) {
    return "shastra-granth";
  }

  if (text.includes("shiksha") || text.includes("education")) {
    return "shiksha";
  }

  return "";
}

function MobileCategoryIcon({
  streamKey,
}: {
  streamKey: string;
}) {
  const iconSrc = STREAM_CATEGORY_ICONS[streamKey];

  if (!iconSrc) return null;

  return (
    <span className={styles.mobileCategoryIcon} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={iconSrc} alt="" width={34} height={34} />
    </span>
  );
}

export function Header() {
  const pathname = usePathname() ?? "/";
  const isHindi = pathname === "/hi" || pathname.startsWith("/hi/");
  const localizeHref = (href: string) => isHindi ? `/hi${href === "/" ? "" : href}` : href;
  const copy = useHindiTranslations(HEADER_COPY);
  const primaryNavCopy = useHindiTranslations(PRIMARY_NAV_COPY);

  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerStreamsOpen, setDrawerStreamsOpen] = useState(false);
  const [activeMobileStream, setActiveMobileStream] = useState<string | null>(
    null
  );

  const [searchOpen, setSearchOpen] = useState(false);

  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  const clearTimer = useCallback(() => {
    if (timer.current) {
      clearTimeout(timer.current);
    }

    timer.current = null;
  }, []);

  const closeMega = useCallback(
    (returnFocus = false) => {
      clearTimer();
      setMegaOpen(false);

      if (returnFocus) {
        triggerRef.current?.focus();
      }
    },
    [clearTimer]
  );

  // Header shadow on scroll.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Close menus when route changes.
  // useEffect(() => {
  //   clearTimer();
  //   setMegaOpen(false);
  //   setDrawerOpen(false);
  //   setDrawerStreamsOpen(false);
  //   setActiveMobileStream(null);
  //   setSearchOpen(false);
  // }, [pathname, clearTimer]);

  // Desktop mega menu keyboard and outside click.
  useEffect(() => {
    if (!megaOpen) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMega(true);
      }
    };

    const onDown = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        closeMega();
      }
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);

    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [megaOpen, closeMega]);

  // Lock body scroll while mobile drawer is open.
  useEffect(() => {
    if (!drawerOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDrawerOpen(false);
        setDrawerStreamsOpen(false);
        setActiveMobileStream(null);
      }
    };

    document.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [drawerOpen]);

  const scheduleOpen = () => {
    clearTimer();

    timer.current = setTimeout(() => {
      setMegaOpen(true);
    }, OPEN_DELAY);
  };

  const scheduleClose = () => {
    clearTimer();

    timer.current = setTimeout(() => {
      setMegaOpen(false);
    }, CLOSE_DELAY);
  };

  const routePath = isHindi ? pathname.replace(/^\\/hi/, "") || "/" : pathname;
  const isActive = (href: string) =>
    routePath === href || routePath.startsWith(`${href}/`);

  const streamsActive = routePath.startsWith("/knowledge-streams");

  const loginHref = `/api/auth/login?returnTo=${encodeURIComponent(pathname)}`;

  const closeDrawer = () => {
    setDrawerOpen(false);
    setDrawerStreamsOpen(false);
    setActiveMobileStream(null);
  };

  const openSearch = () => {
    closeMega();
    closeDrawer();
    setSearchOpen(true);
  };

  return (
    <>
      {/* ================= HEADER ================= */}

      <header
        ref={headerRef}
        className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}
      >
        <div className={`wrap ${styles.bar}`}>
          {/* Logo */}
          <Link
            href={localizeHref("/")}
            className={styles.logo}
            aria-label="Brahm Varchas — home"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/figma/logo.png"
              alt="Brahm Varchas"
              width={48}
              height={48}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className={styles.nav} aria-label="Primary">
            <div
              className={styles.megaWrap}
              onMouseEnter={scheduleOpen}
              onMouseLeave={scheduleClose}
            >
              <button
                ref={triggerRef}
                type="button"
                className={`${styles.navLink} ${
                  megaOpen || streamsActive ? styles.navLinkActive : ""
                }`}
                aria-expanded={megaOpen}
                aria-controls="mega-menu"
                onClick={() => {
                  if (megaOpen) {
                    closeMega();
                  } else {
                    clearTimer();
                    setMegaOpen(true);
                  }
                }}
              >
                {copy[0]}

                {megaOpen && (
                  <svg
                    className={styles.chevron}
                    width="10"
                    height="6"
                    viewBox="0 0 10 6"
                    aria-hidden="true"
                  >
                    <path
                      d="M1 5l4-4 4 4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}

                {megaOpen && (
                  <span
                    className={styles.underline}
                    aria-hidden="true"
                  />
                )}
              </button>
            </div>

            {PRIMARY_NAV.map((item) => (
              <Link
                key={item.href}
                href={localizeHref(item.href)}
                className={`${styles.navLink} ${
                  isActive(item.href) ? styles.navLinkActive : ""
                }`}
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                {primaryNavCopy[PRIMARY_NAV.indexOf(item)] ?? item.label}
              </Link>
            ))}
          </nav>

          {/* Header Actions */}
          <div className={styles.actions}>
            <button
              type="button"
              className={styles.iconBtn}
              aria-label={copy[1]}
              aria-expanded={searchOpen}
              onClick={openSearch}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/figma/icon-search.svg"
                alt=""
                width={18}
                height={18}
              />
            </button>

            <LanguageToggle />

            <a
              href={loginHref}
              className={`${styles.navLink} ${styles.desktopOnly}`}
            >
              {copy[2]}
            </a>

            <ButtonLink
              href={localizeHref("/membership")}
              size="sm"
              className={styles.desktopOnly}
            >
              {copy[3]}
            </ButtonLink>

            <button
              type="button"
              className={styles.burger}
              aria-label={drawerOpen ? copy[4] : copy[5]}
              aria-expanded={drawerOpen}
              aria-controls="mobile-drawer"
              onClick={() => {
                if (drawerOpen) {
                  closeDrawer();
                } else {
                  closeMega();
                  setDrawerOpen(true);
                }
              }}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>

        {/* Desktop Mega Menu */}
        {megaOpen && (
          <div
            onMouseEnter={clearTimer}
            onMouseLeave={scheduleClose}
          >
            <MegaMenu
              id="mega-menu"
              streams={STREAMS}
              isHindi={isHindi}
              onNavigate={() => closeMega()}
              onClose={() => closeMega(true)}
            />
          </div>
        )}
      </header>

      {/* Desktop Mega Menu Overlay */}
      {megaOpen && (
        <div
          className={styles.dim}
          aria-hidden="true"
          onClick={() => closeMega()}
        />
      )}

      {/* ================= MOBILE DRAWER ================= */}

      <div
        id="mobile-drawer"
        className={`${styles.drawer} ${
          drawerOpen ? styles.drawerOpen : ""
        }`}
        hidden={!drawerOpen}
      >
        <nav aria-label="Mobile">
          <ul className={styles.drawerList}>
            {/* Knowledge Streams */}
            <li>
              <button
                type="button"
                className={styles.drawerItem}
                aria-expanded={drawerStreamsOpen}
                onClick={() => {
                  setDrawerStreamsOpen((value) => !value);
                  setActiveMobileStream(null);
                }}
              >
                {copy[0]}

                <svg
                  className={`${styles.drawerChevron} ${
                    drawerStreamsOpen ? styles.drawerChevronOpen : ""
                  }`}
                  width="12"
                  height="8"
                  viewBox="0 0 10 6"
                  aria-hidden="true"
                >
                  <path
                    d="M1 1l4 4 4-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {/* Streams list */}
              {drawerStreamsOpen && (
                <ul className={styles.drawerSub}>
                  {STREAMS.map((stream) => {
                    const isExpanded =
                      activeMobileStream === stream.slug;

                    const liveCategories = stream.categories.filter(
                      (category) => category.live
                    );

                    const streamKey = getStreamKey(stream);

                    return (
                      <li
                        key={stream.slug}
                        className={styles.mobileStreamGroup}
                      >
                        {/* Stream accordion button */}
                        <button
                          type="button"
                          className={`${
                            styles.drawerSubItem
                          } ${styles.mobileStreamActive} ${
                            isExpanded ? styles.streamExpanded : ""
                          }`}
                          aria-expanded={isExpanded}
                          onClick={() => {
                            setActiveMobileStream(
                              isExpanded ? null : stream.slug
                            );
                          }}
                        >
                          <StreamIcon stream={stream} size={44} />

                          <span className={styles.mobileStreamName}>
                            <span lang="hi">{stream.nameHi}</span>
                            <span>{stream.labelEn}</span>
                          </span>

                          <svg
                            className={`${styles.drawerChevron} ${
                              isExpanded
                                ? styles.drawerChevronOpen
                                : ""
                            }`}
                            width="12"
                            height="8"
                            viewBox="0 0 10 6"
                            aria-hidden="true"
                          >
                            <path
                              d="M1 1l4 4 4-4"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </button>

                        {/* Categories */}
                        {isExpanded && (
                          <ul className={styles.mobileCategoryList}>
                            {liveCategories.map((category) => (
                              <li key={category.slug}>
                                <Link
                                  href={localizeHref(categoryHref(
                                    stream.slug,
                                    category.slug
                                  ))}
                                  className={styles.mobileCategoryLink}
                                  onClick={closeDrawer}
                                >
                                  <span
                                    className={styles.mobileCategoryIcon}
                                    aria-hidden="true"
                                  >
                                    {STREAM_CATEGORY_ICONS[streamKey] && (
                                      // eslint-disable-next-line @next/next/no-img-element
                                      <img
                                        src={STREAM_CATEGORY_ICONS[streamKey]}
                                        alt=""
                                        width={34}
                                        height={34}
                                      />
                                    )}
                                  </span>

                                  <span className={styles.mobileCategoryNames}>
                                    <span lang="hi">
                                      {category.nameHi}
                                    </span>
                                    <span>
                                      {category.nameEn}
                                    </span>
                                  </span>
                                </Link>
                              </li>
                            ))}

                            {/* Explore button after categories */}
                            <li>
                              <Link
                                href={localizeHref(streamHref(stream.slug))}
                                className={styles.mobileExploreLink}
                                onClick={closeDrawer}
                              >
                                Explore {stream.shortEn}
                                <span aria-hidden="true">→</span>
                              </Link>
                            </li>
                          </ul>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </li>

            {/* Other navigation links */}
            {PRIMARY_NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={styles.drawerItem}
                  onClick={closeDrawer}
                >
                  {item.label}
                </Link>
              </li>
            ))}

            {/* Login */}
            <li>
              <a
                href={loginHref}
                className={styles.drawerItem}
                onClick={closeDrawer}
              >
                Login
              </a>
            </li>
          </ul>

          <ButtonLink
            href="/membership"
            size="lg"
            className={styles.drawerCta}
          >
            {copy[3]}
          </ButtonLink>
        </nav>
      </div>

      {/* ================= SEARCH MODAL ================= */}

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
      />
    </>
  );
}
