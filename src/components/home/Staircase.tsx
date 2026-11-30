import styles from "./Staircase.module.css";

const STEPS = [
  { n: "01", title: "Conceptual depth", text: "Identify the civilisational knowledge pillars." },
  { n: "02", title: "Interdisciplinary learning", text: "Structure them into six knowledge streams." },
  { n: "03", title: "Application-oriented education", text: "Turn knowledge into learning you can live." },
];

/** Figma 124:1032 — "{copy?.title ?? "The Brahm Varchas way of learning"}" staircase. Static (dev notes §6). */
export function Staircase({ copy }: { copy?: { eyebrow: string; title: string; lead: string; steps: Array<{ title: string; text: string }>; begin: string; learner: string; result: string; stepLabel: string } }) {
  return (
    <section className={styles.section} aria-labelledby="bv-way-title">
      <div className={styles.head}>
        <p className={styles.eyebrow}>{copy?.eyebrow ?? "OUR EDUCATIONAL FRAMEWORK"}</p>
        <h2 id="bv-way-title" className={styles.title}>
          The Brahm Varchas way of learning
        </h2>
        <p className={styles.lead}>{copy?.lead ?? "Three steps, from knowledge to life."}</p>
      </div>

      <div className={styles.stairWrap}>
        <div className={styles.stair}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.glow} src="/figma/stair-summit-glow.svg" alt="" aria-hidden="true" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.shadow} src="/figma/stair-ground-shadow.svg" alt="" aria-hidden="true" />
          <ol className={styles.steps}>
            {STEPS.map((s, i) => (
              <li key={s.n} className={`${styles.step} ${styles[`step${i + 1}`]}`}>
                <span className={styles.tread} aria-hidden="true" />
                <p className={styles.stepLabel}>{copy?.stepLabel ?? "STEP"} {s.n}</p>
                <h3 className={styles.stepTitle}>{copy?.steps[i]?.title ?? s.title}</h3>
                <p className={styles.stepText}>{copy?.steps[i]?.text ?? s.text}</p>
                <span className={styles.bigNum} aria-hidden="true">
                  {s.n}
                </span>
              </li>
            ))}
          </ol>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.pitch} src="/figma/stair-pitch-line.svg" alt="" aria-hidden="true" />
          <span className={styles.start} aria-hidden="true">
            {copy?.begin ?? "You begin here"}
          </span>
          <div className={styles.summit}>
            <p className={styles.summitLabel}>{copy?.learner ?? "THE LEARNER DEVELOPS"}</p>
            <p className={styles.summitText}>{copy?.result ?? "Vitality · Clarity · Strength · Purpose"}</p>
          </div>
          <span className={styles.ground} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
