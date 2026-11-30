"use client";

import Link from "next/link";
import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { CONTACT_TOPICS, validateContact, validateContactField, type ContactInput } from "@/lib/forms/validate";
import { Field } from "./Field";
import styles from "./Contact.module.css";
import { useForm } from "./useForm";

const INITIAL: ContactInput = { name: "", email: "", phone: "", language: "en", topic: "", message: "", consent: false };

/** "Send us a message" (Figma 124:5104). Success message replaces the form (dev notes). */
export function ContactForm() {
  const f = useForm(INITIAL, validateContactField, validateContact);
  const honey = useRef<HTMLInputElement>(null);
  const err = (k: keyof ContactInput) => f.errors[k];
  const describedBy = (k: keyof ContactInput) => (err(k) ? `f-${k}-error` : undefined);

  if (f.status.kind === "sent") {
    return (
      <div className={styles.card} role="status">
        <h2 className={styles.cardTitle}>Thank you, your message is on its way.</h2>
        <p className={styles.success}>
          We read every message and usually reply within two working days, to {f.values.email.trim()}.
        </p>
      </div>
    );
  }

  return (
    <form
      className={styles.card}
      noValidate
      aria-labelledby="contact-form-title"
      onSubmit={(e) => {
        e.preventDefault();
        f.submit("/api/contact", { website: honey.current?.value ?? "" });
      }}
    >
      <h2 id="contact-form-title" className={styles.cardTitle}>
        Send us a message
      </h2>
      <p className={styles.hint}>Fields marked * are required.</p>
      <div className={styles.row}>
        <Field id="f-name" label="Full name" required error={err("name")}>
          <input
            id="f-name"
            className={styles.input}
            autoComplete="name"
            placeholder="Your name"
            value={f.values.name}
            aria-invalid={Boolean(err("name"))}
            aria-describedby={describedBy("name")}
            onChange={(e) => f.set("name", e.target.value)}
            onBlur={() => f.blur("name")}
          />
        </Field>
        <Field id="f-email" label="Email address" required error={err("email")}>
          <input
            id="f-email"
            type="email"
            className={styles.input}
            autoComplete="email"
            placeholder="you@example.com"
            value={f.values.email}
            aria-invalid={Boolean(err("email"))}
            aria-describedby={describedBy("email")}
            onChange={(e) => f.set("email", e.target.value)}
            onBlur={() => f.blur("email")}
          />
        </Field>
      </div>
      <div className={styles.row}>
        <Field id="f-phone" label="Phone" required error={err("phone")}>
          <input
            id="f-phone"
            type="tel"
            className={styles.input}
            autoComplete="tel"
            placeholder="+91"
            value={f.values.phone}
            aria-invalid={Boolean(err("phone"))}
            aria-describedby={describedBy("phone")}
            onChange={(e) => f.set("phone", e.target.value)}
            onBlur={() => f.blur("phone")}
          />
        </Field>
        <Field id="f-language" label="Preferred language" as="fieldset">
          <div className={styles.radios}>
            {[
              { v: "en", label: "English" },
              { v: "hi", label: "हिन्दी", hi: true },
            ].map((o) => (
              <label key={o.v} className={styles.radio}>
                <input
                  type="radio"
                  name="language"
                  value={o.v}
                  checked={f.values.language === o.v}
                  onChange={() => f.set("language", o.v)}
                />
                <span lang={o.hi ? "hi" : undefined}>{o.label}</span>
              </label>
            ))}
          </div>
        </Field>
      </div>
      <Field id="f-topic" label="What is this about?" required error={err("topic")} as="fieldset">
        <div className={styles.chips} role="radiogroup" aria-describedby={describedBy("topic")}>
          {CONTACT_TOPICS.map((t, i) => (
            <label key={t} className={`${styles.chip} ${f.values.topic === t ? styles.chipOn : ""}`}>
              <input
                id={i === 0 ? "f-topic" : undefined}
                type="radio"
                name="topic"
                value={t}
                className="sr-only"
                checked={f.values.topic === t}
                onChange={() => f.set("topic", t)}
              />
              {t}
            </label>
          ))}
        </div>
      </Field>
      <Field id="f-message" label="Message" required error={err("message")}>
        <textarea
          id="f-message"
          className={`${styles.input} ${styles.textarea}`}
          placeholder="Tell us how we can help…"
          value={f.values.message}
          aria-invalid={Boolean(err("message"))}
          aria-describedby={describedBy("message")}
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
      <div className={styles.field}>
        <label className={styles.consent}>
          <input
            id="f-consent"
            type="checkbox"
            checked={f.values.consent}
            aria-invalid={Boolean(err("consent"))}
            aria-describedby={describedBy("consent")}
            onChange={(e) => f.set("consent", e.target.checked)}
          />
          <span>
            I agree to the{" "}
            <Link href="/privacy-policy" className={styles.inlineLink}>
              Privacy Policy
            </Link>{" "}
            and to being contacted about my request.
          </span>
        </label>
        {err("consent") && (
          <p id="f-consent-error" className={styles.error}>
            {err("consent")}
          </p>
        )}
      </div>
      {f.status.kind === "error" && (
        <p className={styles.formError} role="alert">
          {f.status.message}
        </p>
      )}
      <Button type="submit" className={styles.submit} disabled={f.status.kind === "sending"}>
        {f.status.kind === "sending" ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
