import styles from "./PathHeroArt.module.css";

/**
 * Hero illustration (Figma 124:2405 › Illustration): the Holistic Parenting path drawn as five
 * growth stages on a dotted path. Positions are the Figma coordinates on a 500×440 canvas; the
 * canvas scales with its container (--u = 1 design px, see CSS).
 */
const STAGES = [
  { icon: 1, x: 36, y: 338, hi: "बीज", en: "Introduction", lx: 114, ly: 349.5 },
  { icon: 2, x: 134, y: 266, hi: "अंकुर", en: "0 to 5 years", lx: 212, ly: 277.5, current: true },
  { icon: 3, x: 222, y: 202, hi: "पल्लव", en: "6 to 10 years", lx: 300, ly: 213.5 },
  { icon: 4, x: 308, y: 134, hi: "पुष्प", en: "11 to 15 years", lx: 208, ly: 145.5 },
  { icon: 5, x: 396, y: 66, hi: "फल", en: "16 to 20 years", lx: 296, ly: 77.5 },
];

export function PathHeroArt() {
  return (
    <figure className={styles.frame}>
      <div className={styles.canvas}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/figma/path-hero-dotted.svg" alt="" className={styles.dotted} />
        <figcaption className={styles.example}>
          <span className={styles.exEyebrow}>Example path</span>
          <span className={styles.exTitle}>Holistic Parenting series</span>
          <span className={styles.exMeta}>6 steps &nbsp;·&nbsp; one stream &nbsp;·&nbsp; grows with your child</span>
        </figcaption>
        <ol className={styles.stages} aria-label="Stages of the Holistic Parenting path">
          {STAGES.map((s) => (
            <li key={s.icon}>
              <span
                className={`${styles.circle} ${s.current ? styles.current : ""}`}
                style={{ left: `calc(${s.x} * var(--u))`, top: `calc(${s.y} * var(--u))` }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/figma/path-hero-stage-${s.icon}.svg`} alt="" />
              </span>
              <span className={styles.label} style={{ left: `calc(${s.lx} * var(--u))`, top: `calc(${s.ly} * var(--u))` }}>
                <span lang="hi" className={styles.hi}>
                  {s.hi}
                </span>
                <span className={styles.en}>{s.en}</span>
              </span>
            </li>
          ))}
        </ol>
        <span className={styles.here}>Your child is here</span>
      </div>
    </figure>
  );
}
