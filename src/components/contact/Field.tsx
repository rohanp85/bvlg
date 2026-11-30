import type { ReactNode } from "react";
import styles from "./Contact.module.css";

/** Label + control + inline error (dev notes: "error text under each field"). */
export function Field({
  id,
  label,
  required,
  error,
  children,
  as = "div",
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
  as?: "div" | "fieldset";
}) {
  const Tag = as;
  return (
    <Tag className={styles.field}>
      {as === "fieldset" ? (
        <legend className={styles.label}>
          {label}
          {required && " *"}
        </legend>
      ) : (
        <label htmlFor={id} className={styles.label}>
          {label}
          {required && " *"}
        </label>
      )}
      {children}
      {error && (
        <p id={`${id}-error`} className={styles.error}>
          {error}
        </p>
      )}
    </Tag>
  );
}
