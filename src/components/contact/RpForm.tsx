"use client";

import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { INSTITUTION_TYPES, validateRp, validateRpField, type RpInput } from "@/lib/forms/validate";
import { Field } from "./Field";
import styles from "./Contact.module.css";
import { useForm } from "./useForm";

const INITIAL: RpInput = {
  type: "",
  institution: "",
  city: "",
  contact: "",
  email: "",
  phone: "",
  participants: "",
  message: "",
};

const TEXT: Array<{ k: keyof RpInput; label: string; placeholder: string; required?: boolean; type?: string; auto?: string }> = [
  { k: "institution", label: "Institution name", placeholder: "Name of school, college or company", required: true, auto: "organization" },
  { k: "city", label: "City", placeholder: "City", required: true, auto: "address-level2" },
  { k: "contact", label: "Contact person", placeholder: "Full name", required: true, auto: "name" },
  { k: "email", label: "Email", placeholder: "name@institution.org", required: true, type: "email", auto: "email" },
  { k: "phone", label: "Phone", placeholder: "+91", required: true, type: "tel", auto: "tel" },
  { k: "participants", label: "Approx. participants", placeholder: "e.g. 40", type: "text" },
];

/** RP workshop query (Figma 124:5196). Sends to rpcontact@ (dev notes). */
export function RpForm({ to }: { to: string }) {
  const f = useForm(INITIAL, validateRpField, validateRp, "r");
  const honey = useRef<HTMLInputElement>(null);
  const err = (k: keyof RpInput) => f.errors[k];

  if (f.status.kind === "sent") {
    return (
      <div className={`${styles.card} ${styles.rpCard}`} role="status">
        <h3 className={styles.cardTitle}>Thank you, we have your workshop query.</h3>
        <p className={styles.success}>Our team will write back to {f.values.email.trim()}.</p>
      </div>
    );
  }

  const input = (d: (typeof TEXT)[number]) => (
    <Field key={d.k} id={`r-${d.k}`} label={d.label} required={d.required} error={err(d.k)}>
      <input
        id={`r-${d.k}`}
        type={d.type ?? "text"}
        inputMode={d.k === "participants" ? "numeric" : undefined}
        autoComplete={d.auto}
        className={styles.input}
        placeholder={d.placeholder}
        value={f.values[d.k]}
        aria-invalid={Boolean(err(d.k))}
        aria-describedby={err(d.k) ? `r-${d.k}-error` : undefined}
        onChange={(e) => f.set(d.k, e.target.value)}
        onBlur={() => f.blur(d.k)}
      />
    </Field>
  );

  return (
    <form
      className={`${styles.card} ${styles.rpCard}`}
      noValidate
      aria-label="RP workshop query"
      onSubmit={(e) => {
        e.preventDefault();
        f.submit("/api/rp-workshop", { website: honey.current?.value ?? "" });
      }}
    >
      <Field id="r-type" label="Institution type" required error={err("type")} as="fieldset">
        <div className={styles.chips} role="radiogroup">
          {INSTITUTION_TYPES.map((t, i) => (
            <label key={t} className={`${styles.chip} ${f.values.type === t ? styles.chipOn : ""}`}>
              <input
                id={i === 0 ? "r-type" : undefined}
                type="radio"
                name="type"
                value={t}
                className="sr-only"
                checked={f.values.type === t}
                onChange={() => f.set("type", t)}
              />
              {t}
            </label>
          ))}
        </div>
      </Field>
      <div className={styles.row}>{TEXT.slice(0, 2).map(input)}</div>
      <div className={styles.row}>{TEXT.slice(2, 4).map(input)}</div>
      <div className={styles.row}>{TEXT.slice(4, 6).map(input)}</div>
      <Field id="r-message" label="Message" error={err("message")}>
        <textarea
          id="r-message"
          className={`${styles.input} ${styles.textareaSm}`}
          placeholder="Preferred dates, audience, anything else we should know"
          value={f.values.message}
          onChange={(e) => f.set("message", e.target.value)}
          onBlur={() => f.blur("message")}
        />
      </Field>
      <div className={styles.honey} aria-hidden="true">
        <label>
          Website
          <input ref={honey} name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {f.status.kind === "error" && (
        <p className={styles.formError} role="alert">
          {f.status.message}
        </p>
      )}
      <Button type="submit" className={styles.submit} disabled={f.status.kind === "sending"}>
        {f.status.kind === "sending" ? "Sending…" : "Send workshop query"}
      </Button>
      <p className={styles.hint} style={{ fontSize: 12, lineHeight: "16px", marginTop: -4 }}>
        Queries go to {to}.
      </p>
    </form>
  );
}
