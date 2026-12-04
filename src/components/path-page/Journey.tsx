"use client";

import type { PathPageContent } from "@/content/path-pages";
import { Arrow } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { formatInr } from "@/lib/format";
import type { PathView } from "@/lib/paths";
import { useAge } from "./AgeContext";
import styles from "./PathPage.module.css";
import { CourseLanguageLink } from "@/components/paths/CourseLanguageLink";
import { useSiteLocale } from "@/lib/i18n/use-site-locale";

type JourneyContent = NonNullable<PathPageContent["journey"]>;

/** The journey (Figma 124:3061): numbered spine with one card per step. */
export function Journey({
  view,
  journey,
  ages,
}: {
  view: PathView;
  journey: JourneyContent;
  ages?: PathPageContent["ages"];
}) {
  const { isHindi } = useSiteLocale();
  const { age } = useAge();
  const target = ages?.options.find((o) => o.id === age)?.step ?? 0;
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section className={styles.journey} aria-labelledby="journey-title">
      <div className={`wrap ${styles.journeyInner}`}>
        <header className={styles.centerHead}>
          <Eyebrow rule={false}>{isHindi ? "अध्ययन यात्रा" : "The journey"}</Eyebrow>
          <h2 id="journey-title" className={styles.h2}>
            {journey.title}
          </h2>
          {journey.lead && <p className={styles.centerLead}>{journey.lead}</p>}
        </header>
        <ol className={styles.stages}>
          {view.steps.map((s, i) => {
            const recommended = journey.recommended?.step === i;
            const highlighted = Boolean(ages) && i === target;
            const primary = i <= target;
            const detail = journey.details?.[i];
            const meta = [s.format, view.path.languagesLabel, detail].filter(Boolean).join("  ·  ");
            return (
              <li key={s.number} id={`step-${s.number}`} className={styles.stage}>
                <div className={styles.stageLabel}>
                  <span className={styles.stageNum}>{isHindi ? `चरण ${pad(s.number)}` : `Step ${pad(s.number)}`}</span>
                  <span className={styles.stageName}>{s.hasShort ? s.short : s.format || "Coming soon"}</span>
                </div>
                <div className={styles.spine} aria-hidden="true">
                  <span className={`${styles.spineLine} ${i === 0 ? styles.spineHidden : ""}`} />
                  <span className={`${styles.spineDot} ${recommended ? styles.spineDotOn : ""}`}>{pad(s.number)}</span>
                  <span
                    className={`${styles.spineLine} ${styles.spineGrow} ${i === view.steps.length - 1 ? styles.spineHidden : ""}`}
                  />
                </div>
                <div className={styles.stageCardWrap}>
                  <div
                    className={`${styles.stepCard} ${recommended ? styles.stepCardRec : ""} ${highlighted ? styles.stepCardHi : ""}`}
                    aria-current={highlighted ? "step" : undefined}
                  >
                    {recommended && journey.recommended && (
                      <span className={styles.recTag}>{journey.recommended.label}</span>
                    )}
                    <h3 className={styles.stepTitle} lang={s.titleIsHindi ? "hi" : undefined}>
                      {s.title}
                    </h3>
                    <div className={styles.stepRule} />
                    <div className={styles.stepFoot}>
                      <p className={styles.stepPriceRow}>
                        <span className={`${styles.stepPrice} ${s.free ? styles.stepPriceFree : ""}`}>
                          {s.comingSoon ? (isHindi ? "जल्द आ रहा है" : "Coming soon") : formatInr(s.priceInr ?? 0)}
                        </span>
                        <span className={styles.stepMeta}>{meta}</span>
                      </p>
                      {s.href ? (
                        <CourseLanguageLink
                          href={s.href}
                          languageHrefs={s.languageHrefs}
                          variant={primary ? "primary" : "secondary"}
                          className={styles.stepLanguageButton}
                        >
                          {s.free ? (isHindi ? "निःशुल्क शुरू करें" : "Start free") : (isHindi ? "इस चरण में नामांकन करें" : "Enrol in this step")} <Arrow />
                        </CourseLanguageLink>
                      ) : (
                        <span className={styles.stepSoon}>{s.comingSoon ? (isHindi ? "जल्द आ रहा है" : "Coming soon") : (isHindi ? "जल्द शुरू होगा" : "Opening soon")}</span>
                      )}
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
