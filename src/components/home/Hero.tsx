"use client";

import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import styles from "./Hero.module.css";
import { useSiteLocale } from "@/lib/i18n/use-site-locale";

export interface HeroStat {
  value: string;
  label: string;
}

/** Figma 124:482 — Home hero. Stats are static CMS values (dev notes §1). */
export function Hero({ stats }: { stats: HeroStat[] }) {
  const { isHindi, t, href } = useSiteLocale();
  return (
    <section className={styles.section} aria-labelledby="home-hero-title">
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.copy}>
          <Eyebrow>{isHindi ? "भारतीय ज्ञान परंपराएँ" : "INDIAN KNOWLEDGE SYSTEMS"}</Eyebrow>
          <h1 id="home-hero-title" className={styles.title}>
            {/* Line breaks are authored in Figma (four separate lines). */}
            {isHindi ? <>ऐसा ज्ञान जो <br className={styles.br} /> भारतीय चिंतन को <br className={styles.br} /> समकालीन जीवन से <br className={styles.br} /> <span className={styles.accent}>जोड़ता है।</span></> : <>Knowledge that <br className={styles.br} /> connects <br className={styles.br} /> Bharatiya thought with <br className={styles.br} /> <span className={styles.accent}>contemporary life.</span></>}
          </h1>
          <p className={styles.lead}>
            {isHindi ? "शिक्षा, स्वास्थ्य, सभ्यता, ग्रंथों, कौशल और भारत के विविध आयामों में सुव्यवस्थित अध्ययन का अनुभव करें।" : "Explore structured learning across education, health, civilisation, texts, skills and the many dimensions of Bharat."}
          </p>
          <div className={styles.ctas}>
            <ButtonLink href={href("/courses")}>{isHindi ? "पाठ्यक्रम देखें" : "Explore Courses"}</ButtonLink>
            {/* <ButtonLink href="/knowledge-streams" variant="secondary">
              Explore Knowledge
            </ButtonLink> */}
          </div>
          <dl className={styles.stats}>
            {stats.map((s, i) => (
              <div key={s.label} className={styles.statGroup}>
                {i > 0 && <span className={styles.statDivider} aria-hidden="true" />}
                <div className={styles.stat}>
                  <dt className={styles.statLabel}>{isHindi ? ({ "Published Courses": "प्रकाशित पाठ्यक्रम", "Live sessions": "लाइव सत्र", "Active City Chapters": "सक्रिय शहर अध्याय" } as Record<string,string>)[s.label] ?? s.label : s.label}</dt>
                  <dd className={styles.statValue}>{s.value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
        <div className={styles.media}>
          {/* dev notes: decorative hero art; replacement "clean" image is pending from the client. */}
          <Image
            src="/figma/home-hero-lotus.png"
            alt=""
            fill
            preload
            sizes="(max-width: 1023px) 100vw, 520px"
            className={styles.img}
          />
        </div>
      </div>
    </section>
  );
}
