import { Arrow, ButtonLink } from "./Button";
import buttonStyles from "./Button.module.css";
import { ChetanLink } from "./ChetanLink";
import styles from "./HelpBand.module.css";

export interface HelpBandProps {
  title: string;
  text: string;
  /** chetanPrompt: open Chetan with this prompt when available, else follow href */
  primary: { label: string; href: string; chetanPrompt?: string; arrow?: boolean };
  secondary?: { label: string; href: string };
  /** "large": 18/28 lead in #d9ceb4 (Learning Paths 124:2628) */
  lead?: "default" | "large";
  /** FAQs (124:6334) shows the secondary button first */
  secondaryFirst?: boolean;
}

/**
 * Dark "help" band (Figma Courses 1:435, Learning Paths 124:2628).
 * #1a1208, px144 py64, title 28/36 white, text 15/22 #a89c80.
 */
export function HelpBand({ title, text, primary, secondary, lead = "default", secondaryFirst = false }: HelpBandProps) {
  const sec = secondary && (
    <ButtonLink href={secondary.href} variant="secondaryDark">
      {secondary.label}
    </ButtonLink>
  );
  return (
    <section className={styles.band} aria-label={title}>
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.copy}>
          <h2 className={styles.title}>{title}</h2>
          <p className={`${styles.text} ${lead === "large" ? styles.textLarge : ""}`}>{text}</p>
        </div>
        <div className={styles.actions}>
          {secondaryFirst && sec}
          {primary.chetanPrompt ? (
            <ChetanLink
              href={primary.href}
              prompt={primary.chetanPrompt}
              className={`${buttonStyles.btn} ${buttonStyles.primaryDark} ${buttonStyles.lg}`}
            >
              {primary.label}&nbsp; <Arrow />
            </ChetanLink>
          ) : (
            <ButtonLink href={primary.href} variant="primaryDark">
              {primary.label}
              {primary.arrow !== false && (
                <>
                  &nbsp; <Arrow />
                </>
              )}
            </ButtonLink>
          )}
          {!secondaryFirst && sec}
        </div>
      </div>
    </section>
  );
}
