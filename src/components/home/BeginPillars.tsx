"use client";

import Link from "next/link";
import styles from "./BeginPillars.module.css";
import { useSiteLocale } from "@/lib/i18n/use-site-locale";

export interface PillarCard {
  key: "learn" | "improve" | "explore";
  title: string;
  icon: string;
  links: Array<{ label: string; href: string | null }>;
}

/** Figma 124:520 — "{isHindi ? "आप कहाँ से शुरुआत करना चाहेंगे?" : "Where would you like to begin?"}" with the three-pillar artwork. */
export function BeginPillars({ cards }: { cards: PillarCard[] }) {
  const { isHindi, href } = useSiteLocale();
  return (
    <section className={styles.section} aria-labelledby="begin-title">
      <div className={`wrap ${styles.head}`}>
        <h2 id="begin-title" className={styles.title}>
          {isHindi ? "आप कहाँ से शुरुआत करना चाहेंगे?" : "Where would you like to begin?"}
        </h2>
        <p className={styles.lead}>{isHindi ? "जिस विषय को आप सीखना, समझना या बेहतर बनाना चाहते हैं, उसके अनुसार ज्ञान का अन्वेषण करें।" : "Explore knowledge based on what you want to learn, understand or improve."}</p>
      </div>

      <div className={styles.scene}>
        <div className={styles.stage}>
          {/* Background artwork is decorative (dev notes §2). */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.bg} src="/figma/home-pillars-bg.png" alt="" />
          <div className={styles.vignette} aria-hidden="true" />
          <div className={styles.fade} aria-hidden="true" />
          <ul className={styles.cards}>
            {cards.map((card) => (
              <li key={card.key} className={`${styles.card} ${styles[card.key]}`}>
                <h3 className={styles.cardTitle}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={card.icon} alt="" width={18} height={18} />
                  {isHindi ? ({ learn: "सीखें", improve: "सुधारें", explore: "अन्वेषण करें" } as const)[card.key] : card.title}
                </h3>
                <ul className={styles.links}>
                  {card.links.map((l) =>
                    l.href ? (
                      <li key={l.label}>
                        <Link href={href(l.href)} className={styles.link}>
                          <span>{isHindi ? ({ Education: "शिक्षा", "Scriptures | Texts": "शास्त्र और ग्रंथ", "Orbiting Bharat": "भारत परिक्रमा", "Skills | Craft": "कौशल और शिल्प", "Holistic Parenting": "समग्र पालन-पोषण", "Health | Ayurveda": "स्वास्थ्य और आयुर्वेद", "Self Awareness": "आत्म-जागरूकता", Bhagwadgeeta: "भगवद्गीता", Ramayan: "रामायण", Ayurveda: "आयुर्वेद", "India of temples": "मंदिरों का भारत" } as Record<string,string>)[l.label] ?? l.label : l.label}</span>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src="/figma/icon-arrow-right-dark.svg" alt="" width={14} height={14} />
                        </Link>
                      </li>
                    ) : (
                      // Destination still to be confirmed by the client ("Self Awareness"), so not a link.
                      <li key={l.label}>
                        <span className={`${styles.link} ${styles.linkPending}`} aria-disabled="true">
                          <span>{l.label}</span>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src="/figma/icon-arrow-right-dark.svg" alt="" width={14} height={14} />
                        </span>
                      </li>
                    ),
                  )}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
