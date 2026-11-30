import type { ReactNode } from "react";
import styles from "./Eyebrow.module.css";

/** Eyebrow label: 12px Bold, +1.3 letter-spacing, ochre-deep, optional 24px ochre rule before it. */
export function Eyebrow({
  children,
  rule = true,
  className,
  as: Tag = "p",
}: {
  children: ReactNode;
  rule?: boolean;
  className?: string;
  as?: "p" | "span" | "div";
}) {
  return (
    <Tag className={[styles.eyebrow, className].filter(Boolean).join(" ")}>
      {rule && <span className={styles.rule} aria-hidden="true" />}
      <span>{children}</span>
    </Tag>
  );
}
