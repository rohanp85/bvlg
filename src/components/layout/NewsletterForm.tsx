"use client";

import { useState, type FormEvent } from "react";
import styles from "./Footer.module.css";
import { useSiteLocale } from "@/lib/i18n/use-site-locale";

type State = "idle" | "sending" | "done" | "error";

/** Footer email signup (Figma 124:1338). Posts to /api/newsletter, which forwards to the LMS list. */
export function NewsletterForm() {
  const { isHindi } = useSiteLocale();
  const [state, setState] = useState<State>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const email = new FormData(form).get("email");
    setState("sending");
    setMessage("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? (isHindi ? "कुछ समस्या हुई। कृपया पुनः प्रयास करें।" : isHindi ? "कुछ समस्या हुई। कृपया पुनः प्रयास करें।" : "Something went wrong. Please try again."));
      setState("done");
      setMessage(isHindi ? "धन्यवाद। पुष्टि करने के लिए कृपया अपना इनबॉक्स देखें।" : "Thank you. Please check your inbox to confirm.");
      form.reset();
    } catch (err) {
      setState("error");
      setMessage(err instanceof Error ? err.message : (isHindi ? "कुछ समस्या हुई। कृपया पुनः प्रयास करें।" : "Something went wrong. Please try again."));
    }
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate={false}>
      <label htmlFor="footer-email" className="visually-hidden">
        {isHindi ? "ईमेल पता" : "Email address"}
      </label>
      <input
        id="footer-email"
        name="email"
        type="email"
        required
        autoComplete="email"
        placeholder={isHindi ? "आपका ईमेल पता" : "Your email address"}
        className={styles.input}
        disabled={state === "sending"}
      />
      <button type="submit" className={styles.subscribe} disabled={state === "sending"}>
        {state === "sending" ? (isHindi ? "भेज रहे हैं..." : "Subscribing...") : (isHindi ? "सदस्यता लें" : "Subscribe")}
      </button>
      <p className={styles.formStatus} role="status" aria-live="polite">
        {message}
      </p>
    </form>
  );
}
