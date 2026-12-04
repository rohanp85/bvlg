"use client";

import { ButtonLink } from "@/components/ui/Button";
import styles from "./MemberBand.module.css";
import { useSiteLocale } from "@/lib/i18n/use-site-locale";

const BENEFITS = [
  { icon: "/figma/icon-book-open.svg", title: "LEARN ANYTIME", text: "Courses and learning paths", width: 236 },
  { icon: "/figma/icon-compass.svg", title: "EXPLORE KNOWLEDGE", text: "Resources rooted in Indian Knowledge Systems", width: 377 },
  { icon: "/figma/icon-users.svg", title: "JOIN THE COMMUNITY", text: "Be part of a growing learning movement", width: 331 },
];

/** Figma 124:1287 — "{isHindi ? "ब्रह्मवर्चस के सदस्य बनें" : "Become a Brahm Varchas Member"}" dark band. */
export function MemberBand() {
  const { isHindi, href } = useSiteLocale();
  return (
    <section className={styles.section} aria-labelledby="member-title">
      <div className={styles.inner}>
        <p className={styles.eyebrow}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/figma/dot-green.svg" alt="" width={8} height={8} />
          {isHindi ? "इस यात्रा से जुड़ें" : "JOIN THE JOURNEY"}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/figma/dot-green.svg" alt="" width={8} height={8} />
        </p>
        <h2 id="member-title" className={styles.title}>
          {isHindi ? "ब्रह्मवर्चस के सदस्य बनें" : "Become a Brahm Varchas Member"}
        </h2>
        <p className={styles.lead}>
          {isHindi ? "पाठ्यक्रमों, अध्ययन यात्राओं और ज्ञान संसाधनों तक असीमित पहुँच पाएँ। भारतीय ज्ञान परंपराओं की प्रामाणिक शिक्षा का समर्थन करें।" : "Unlock unlimited access to courses, learning paths, and knowledge resources. Support authentic Indian Knowledge Systems education."}
        </p>
        <ul className={styles.benefits}>
          {BENEFITS.map((b, i) => (
            <li key={b.title} className={styles.benefitItem}>
              {i > 0 && <span className={styles.divider} aria-hidden="true" />}
              <div className={styles.benefit} style={{ width: b.width }}>
                <p className={styles.benefitTitle}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={b.icon} alt="" width={16} height={16} />
                  {b.title}
                </p>
                <p className={styles.benefitText}>{isHindi ? ({ "Courses and learning paths": "पाठ्यक्रम और अध्ययन यात्राएँ", "Resources rooted in Indian Knowledge Systems": "भारतीय ज्ञान परंपराओं पर आधारित संसाधन", "Be part of a growing learning movement": "बढ़ते शिक्षण अभियान का हिस्सा बनें" } as Record<string,string>)[b.text] ?? b.text : b.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className={styles.actions}>
          <ButtonLink href={href("/membership")} variant="primaryDark">
            {isHindi ? "सदस्यता देखें" : "Explore Membership"}
          </ButtonLink>
          <ButtonLink href={href("/knowledge-streams")} variant="secondaryDark">
            {isHindi ? "ज्ञान का अन्वेषण करें" : "Explore Knowledge"}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
