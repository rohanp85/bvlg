import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import styles from "./Button.module.css";

/**
 * The four button styles from the design system (dev notes §6):
 * Primary (rust), Secondary (outline), Primary on dark (olive), Secondary on dark (cream outline).
 */
export type ButtonVariant = "primary" | "secondary" | "primaryDark" | "secondaryDark";
/** lg = 15px / 28×14 padding (page CTAs); md = 14px (mega menu); sm = 13px / 16×8 (header). */
export type ButtonSize = "lg" | "md" | "sm";

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

function classes(variant: ButtonVariant, size: ButtonSize, extra?: string) {
  return [styles.btn, styles[variant], styles[size], extra].filter(Boolean).join(" ");
}

export function ButtonLink({
  variant = "primary",
  size = "lg",
  className,
  children,
  ...rest
}: CommonProps & Omit<ComponentProps<typeof Link>, "className" | "children">) {
  return (
    <Link className={classes(variant, size, className)} {...rest}>
      {children}
    </Link>
  );
}

export function Button({
  variant = "primary",
  size = "lg",
  className,
  children,
  type = "button",
  ...rest
}: CommonProps & Omit<ComponentProps<"button">, "className" | "children">) {
  return (
    <button type={type} className={classes(variant, size, className)} {...rest}>
      {children}
    </button>
  );
}

/** Arrow used inside text CTAs such as "Get the app  →". Animates 4px on hover (dev notes §6). */
export function Arrow() {
  return (
    <span className={styles.arrow} aria-hidden="true">
      →
    </span>
  );
}
