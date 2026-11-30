"use client";

import { useState, type FormEvent } from "react";
import styles from "./Footer.module.css";

type State = "idle" | "sending" | "done" | "error";

/** Footer email signup (Figma 124:1338). Posts to /api/newsletter, which forwards to the LMS list. */
export function NewsletterForm() {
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
      if (!res.ok) throw new Error(data.error ?? "Something went wrong. Please try again.");
      setState("done");
      setMessage("Thank you. Please check your inbox to confirm.");
      form.reset();
    } catch (err) {
      setState("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate={false}>
      <label htmlFor="footer-email" className="visually-hidden">
        Email address
      </label>
      <input
        id="footer-email"
        name="email"
        type="email"
        required
        autoComplete="email"
        placeholder="Your email address"
        className={styles.input}
        disabled={state === "sending"}
      />
      <button type="submit" className={styles.subscribe} disabled={state === "sending"}>
        Subscribe
      </button>
      <p className={styles.formStatus} role="status" aria-live="polite">
        {message}
      </p>
    </form>
  );
}
