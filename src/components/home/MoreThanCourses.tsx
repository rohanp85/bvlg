"use client";

import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import styles from "./MoreThanCourses.module.css";
import { useSiteLocale } from "@/lib/i18n/use-site-locale";

export interface FormatItem {
  title: string;
  text: string;
  image: string;
  href: string;
}

/** Figma 124:1136 — "{isHindi ? "पाठ्यक्रमों से आगे" : "More than Courses"}". Items link to /resources filtered by format (dev notes). */
export function MoreThanCourses({ items }: { items: FormatItem[] }) {
  const { isHindi, href } = useSiteLocale();
  return (
    <section className={styles.section} aria-labelledby="more-title">
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.head}>
          <h2 id="more-title" className={styles.title}>
            {isHindi ? "पाठ्यक्रमों से आगे" : "More than Courses"}
          </h2>
          <ButtonLink href={href("/resources")} variant="secondary">
            {isHindi ? "संसाधन देखें" : "Explore Resources"}
          </ButtonLink>
        </div>
        <ul className={styles.row}>
          {items.map((it, i) => (
            <li key={`${isHindi ? ({ "E-books": "ई-पुस्तकें", "Live sessions": "लाइव सत्र", "Article Eassy": "लेख और निबंध", Video: "वीडियो", Resources: "संसाधन" } as Record<string,string>)[it.title] ?? it.title : it.title}-${i}`} className={styles.item}>
              <Link href={href(it.href)} className={styles.card}>
                <span className={styles.media}>
                  <Image src={it.image} alt="" fill sizes="(max-width: 767px) 100vw, (max-width: 1023px) 33vw, 215px" className={styles.img} />
                </span>
                <span className={styles.body}>
                  <span className={styles.cardTitle}>{isHindi ? ({ "E-books": "ई-पुस्तकें", "Live sessions": "लाइव सत्र", "Article Eassy": "लेख और निबंध", Video: "वीडियो", Resources: "संसाधन" } as Record<string,string>)[it.title] ?? it.title : it.title}</span>
                  <span className={styles.text}>{isHindi ? ({ "Explore ancient Indian wisdom through insightful digital books.": "विचारपूर्ण डिजिटल पुस्तकों के माध्यम से प्राचीन भारतीय ज्ञान का अन्वेषण करें।", "Live sessions with Acharyas and educators.": "आचार्यों और शिक्षकों के साथ लाइव सत्र।", "Thought-provoking articles exploring knowledge, and perspectives.": "ज्ञान और विविध दृष्टिकोणों को सामने लाने वाले विचारोत्तेजक लेख।", "Watch engaging videos explaining important topics and concepts.": "महत्वपूर्ण विषयों और अवधारणाओं को समझाने वाले वीडियो देखें।", "Access valuable study materials, references, and learning resources.": "उपयोगी अध्ययन सामग्री, संदर्भ और शिक्षण संसाधन प्राप्त करें।" } as Record<string,string>)[it.text] ?? it.text : it.text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
