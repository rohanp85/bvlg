import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import styles from "./Hero.module.css";

export interface HeroStat {
  value: string;
  label: string;
}

/** Figma 124:482 — Home hero. Stats are static CMS values (dev notes §1). */
export function Hero({ stats, copy }: { stats: HeroStat[]; copy?: { eyebrow: string; lines: string[]; lead: string; cta: string } }) {
  return (
    <section className={styles.section} aria-labelledby="home-hero-title">
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.copy}>
          <Eyebrow>{copy?.eyebrow ?? "INDIAN KNOWLEDGE SYSTEMS"}</Eyebrow>
          <h1 id="home-hero-title" className={styles.title}>
            {copy ? copy.lines.map((line, index) => <span key={index}>{line}{index < copy.lines.length - 1 && <br className={styles.br} />}</span>) : (<>{/* Line breaks are authored in Figma (four separate lines). */}
            Knowledge that <br className={styles.br} />
            connects <br className={styles.br} />
            Bharatiya thought with <br className={styles.br} />
            <span className={styles.accent}>contemporary life.</span></>)}
          </h1>
          <p className={styles.lead}>
            {copy?.lead ?? "Explore structured learning across education, health, civilisation, texts, skills and the many dimensions of Bharat."}
          </p>
          <div className={styles.ctas}>
            <ButtonLink href="/courses">{copy?.cta ?? "Explore Courses"}</ButtonLink>
            {/* <ButtonLink href="/knowledge-streams" variant="secondary">
              Explore Knowledge
            </ButtonLink> */}
          </div>
          <dl className={styles.stats}>
            {stats.map((s, i) => (
              <div key={s.label} className={styles.statGroup}>
                {i > 0 && <span className={styles.statDivider} aria-hidden="true" />}
                <div className={styles.stat}>
                  <dt className={styles.statLabel}>{s.label}</dt>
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
