import Image from "next/image";
import { Arrow, Button } from "@/components/ui/Button";
import styles from "./SidebarAppCta.module.css";

/**
 * App card under the Courses filters (Figma 1:247). Same behaviour as the App banner:
 * "Coming soon" (disabled) until store URLs are configured (dev notes).
 */
export function SidebarAppCta() {
  const storeUrl = process.env.NEXT_PUBLIC_APP_STORE_URL_ANDROID ?? process.env.NEXT_PUBLIC_APP_STORE_URL_IOS;
  return (
    <aside className={styles.card} aria-labelledby="sidebar-app-title">
      <div className={styles.phone} aria-hidden="true">
        <span className={styles.notch} />
        <div className={styles.screen}>
          <span className={styles.shot}>
            <Image src="/figma/app-screen-path.png" alt="" fill sizes="80px" className={styles.img} />
          </span>
          <span className={`${styles.bar} ${styles.b1}`} />
          <span className={`${styles.bar} ${styles.b2}`} />
          <span className={`${styles.bar} ${styles.b3}`} />
          <span className={`${styles.bar} ${styles.track}`} />
          <span className={`${styles.bar} ${styles.progress}`} />
          <span className={styles.btn} />
        </div>
      </div>
      <div className={styles.copy}>
        <p className={styles.eyebrow}>BRAHM VARCHAS APP</p>
        <h2 id="sidebar-app-title" className={styles.title}>
          Your learning, in your pocket
        </h2>
        <p className={styles.text}>Pick up where you left off, and learn in English or Hindi wherever you are.</p>
      </div>
      {storeUrl ? (
        <a href={storeUrl} target="_blank" rel="noopener noreferrer" className={styles.cta}>
          Get the app&nbsp; <Arrow />
        </a>
      ) : (
        <Button variant="primaryDark" size="md" disabled className={styles.ctaDisabled}>
          Coming soon
        </Button>
      )}
    </aside>
  );
}
