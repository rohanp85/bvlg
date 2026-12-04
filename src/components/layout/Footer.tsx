"use client";

import Link from "next/link";
import { FOOTER_GROUPS, SITE, SOCIAL_LINKS } from "@/content/site";
import { LanguageToggle } from "./LanguageToggle";
import { NewsletterForm } from "./NewsletterForm";
import styles from "./Footer.module.css";
import { useSiteLocale } from "@/lib/i18n/use-site-locale";

/** Figma 124:1323 "Footer" — identical on every page. */
export function Footer() {
  const { t, href, isHindi } = useSiteLocale();
  const socials = SOCIAL_LINKS.filter((s) => Boolean(s.href));
  // dev notes §4: show the Subscribe form only when the email platform (LMS) is connected.
  const newsletterEnabled = Boolean(process.env.NEWSLETTER_SIGNUP_URL);

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.brandRow}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className={styles.brandLogo} src="/figma/footer-logo.png" alt="" width={73} height={70} />
              <p className={styles.brandName}>Brahm Varchas</p>
            </div>
            <div className={styles.brandCopy}>
              <p className={styles.brandText}>{isHindi ? "भारतीय ज्ञान परंपराओं पर आधारित आधुनिक शिक्षण मंच, जहाँ आज के शिक्षार्थियों के लिए सुव्यवस्थित अध्ययन यात्राएँ उपलब्ध हैं।" : SITE.description}</p>
              <p className={styles.brandTag}>{isHindi ? "ज्ञान का अनुवाद • समाज का रूपांतरण" : SITE.tagline}</p>
            </div>
          </div>

          <div className={styles.newsletter}>
            <h2 className={styles.newsTitle}>{t("Stay connected")}</h2>
            <p className={styles.newsText}>{t("Join us for new courses, knowledge resources, live sessions and occasional updates.")}</p>
           <NewsletterForm />
            <p className={styles.newsNote}>{t("No clutter. Just thoughtful updates from Brahm Varchas.")}</p>
            {socials.length > 0 && (
              <ul className={styles.socials}>
                {socials.map((s) => (
                  <li key={s.name}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className={styles.social} aria-label={`${s.name} (opens in a new tab)`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={s.icon} alt="" width={14} height={14} />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <hr className={styles.divider} />

        <nav className={styles.groups} aria-label="Footer">
          {FOOTER_GROUPS.map((g) => (
            <div key={g.title} className={styles.group}>
              <h2 className={styles.groupTitle}>{t(g.title)}</h2>
              <ul>
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link href={href(l.href)} className={styles.link}>
                      {t(l.label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <hr className={styles.divider} />

        <div className={styles.legal}>
        
<p className={styles.copy}>
  © 2026 Brahm Varchas. {isHindi ? "सर्वाधिकार सुरक्षित। डिज़ाइन एवं विकास:" : "All rights reserved. Design &amp; Developed by"}{" "}
  <a
    href="https://thewebconcepts.com/"
    target="_blank"
    rel="noopener noreferrer"
  >
    Webconcepts
  </a>
</p>

          <div className={styles.utility}>
            <LanguageToggle tone="footer" />
            <p className={styles.copy}>{isHindi ? "ज्ञान का अनुवाद → समाज का रूपांतरण" : "Translate Knowledge → Transform Society"}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
