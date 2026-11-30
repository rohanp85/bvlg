
import Image from "next/image";
import { Arrow } from "@/components/ui/Button";
import styles from "./AppBanner.module.css";

export interface AppBannerProps {
  tone?: "light" | "dark";
  title?: string;
  text?: string;
  screen?: string;
  eyebrow?: string;
  comingSoon?: string;
}

export function AppBanner({
  tone = "light",
  title = "Brahm Varchas, now in your pocket.",
  text = "Take your courses, learning paths and live sessions with you, in English or Hindi.",
  screen = "/figma/app-screen-path.png",
  eyebrow = "BRAHM VARCHAS APP",
  comingSoon = "Coming soon",
}: AppBannerProps = {}) {
  const androidUrl = process.env.NEXT_PUBLIC_APP_STORE_URL_ANDROID;
  const iosUrl = process.env.NEXT_PUBLIC_APP_STORE_URL_IOS;

  return (
    <section
      className={`${styles.section} ${tone === "dark" ? styles.dark : ""}`}
      aria-labelledby="app-banner-title"
    >
      <div className={`wrap ${styles.wrapper}`}>
        <div className={styles.banner}>
          <div className={styles.phoneHolder} aria-hidden="true">
            <div className={styles.phone}>
              <span className={styles.notch} />

              <div className={styles.screen}>
                <span className={styles.screenImg}>
                  <Image
                    src={screen}
                    alt=""
                    fill
                    sizes="116px"
                    className={styles.img}
                  />
                </span>

                <span className={`${styles.line} ${styles.l1}`} />
                <span className={`${styles.line} ${styles.l2}`} />
                <span className={`${styles.line} ${styles.l3}`} />
                <span className={`${styles.line} ${styles.track}`} />
                <span className={`${styles.line} ${styles.progress}`} />
                <span className={styles.screenBtn} />
              </div>
            </div>
          </div>

          <div className={styles.copy}>
            <p className={styles.eyebrow}>{eyebrow}</p>

            <h2 id="app-banner-title" className={styles.title}>
              {title}
            </h2>

            <p className={styles.text}>{text}</p>
          </div>

          <div className={styles.downloads}>
            {androidUrl && (
              <a
                href={androidUrl}
                className={styles.storeBadge}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download Brahm Varchas from Google Play"
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className={styles.storeIcon}
                >
                  <path fill="#34A853" d="M3 2.5 14 12 3 21.5Z" />
                  <path fill="#4285F4" d="m3 2.5 13.5 7.2L14 12Z" />
                  <path fill="#FBBC04" d="m14 12 2.5 2.3L3 21.5Z" />
                  <path fill="#EA4335" d="m16.5 9.7 4.2 2.1c.8.4.8 1 0 1.4l-4.2 2.1L14 12Z" />
                </svg>

                <span className={styles.storeCopy}>
                  <span className={styles.storeSmall}>GET IT ON</span>
                  <span className={styles.storeName}>Google Play</span>
                </span>
              </a>
            )}

            {iosUrl && (
              <a
                href={iosUrl}
                className={styles.storeBadge}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download Brahm Varchas from the Apple App Store"
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className={styles.storeIcon}
                  fill="currentColor"
                >
                  <path d="M16.7 12.8c0-2 1.6-3 1.7-3.1a3.7 3.7 0 0 0-2.9-1.6c-1.2-.1-2.3.7-2.9.7-.6 0-1.5-.7-2.5-.7a3.9 3.9 0 0 0-3.3 2c-1.4 2.4-.4 5.9 1 7.8.7.9 1.4 1.9 2.4 1.8 1 0 1.4-.6 2.6-.6s1.6.6 2.6.6 1.7-.9 2.3-1.9c.8-1.1 1.1-2.2 1.1-2.3-.1 0-2.1-.8-2.1-2.7ZM14.8 6.8A3.7 3.7 0 0 0 15.7 4a3.8 3.8 0 0 0-2.5 1.3 3.5 3.5 0 0 0-.9 2.7 3.2 3.2 0 0 0 2.5-1.2Z" />
                </svg>

                <span className={styles.storeCopy}>
                  <span className={styles.storeSmall}>Download on the</span>
                  <span className={styles.storeName}>App Store</span>
                </span>
              </a>
            )}

            {!androidUrl && !iosUrl && (
              <span className={styles.comingSoon}>{comingSoon}</span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
