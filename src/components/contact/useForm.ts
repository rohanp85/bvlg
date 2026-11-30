"use client";

import { useState } from "react";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string };

/** Small form state helper: values, blur validation, server errors and submit status. */
export function useForm<V extends object>(
  initial: V,
  validateField: (field: keyof V & string, v: V) => string | undefined,
  validateAll: (v: V) => Partial<Record<keyof V & string, string>>,
  idPrefix = "f",
) {
  const [values, setValues] = useState<V>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof V & string, string>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const set = <K extends keyof V & string>(field: K, value: V[K]) => {
    setValues((v) => {
      const next = { ...v, [field]: value };
      // Re-check a field that already shows an error as soon as it is corrected.
      if (errors[field]) setErrors((e) => ({ ...e, [field]: validateField(field, next) }));
      return next;
    });
  };
  const blur = (field: keyof V & string) => setErrors((e) => ({ ...e, [field]: validateField(field, values) }));

  const submit = async (url: string, extra: Record<string, unknown>) => {
    const all = validateAll(values);
    setErrors(all);
    const first = Object.keys(all)[0];
    if (first) {
      document.getElementById(`${idPrefix}-${first}`)?.focus();
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, ...extra }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; errors?: typeof all };
      if (res.ok && data.ok) return setStatus({ kind: "sent" });
      if (data.errors) setErrors(data.errors);
      setStatus({ kind: "error", message: data.error ?? "Please check the highlighted fields." });
    } catch {
      setStatus({ kind: "error", message: "We couldn't reach the server. Please try again." });
    }
  };

  return { values, errors, status, set, blur, submit };
}
