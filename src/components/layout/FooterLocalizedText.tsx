"use client";

import { useHindiTranslations } from "@/hooks/useHindiTranslations";

const COPY = [
  "Stay connected",
  "Join us for new courses, knowledge resources, live sessions and occasional updates.",
  "No clutter. Just thoughtful updates from Brahm Varchas.",
  "Translate Knowledge → Transform Society",
] as const;

export function FooterLocalizedText({
  variant,
  className,
}: {
  variant: "title" | "description" | "note" | "tagline";
  className?: string;
}) {
  const copy = useHindiTranslations(COPY);
  const index = { title: 0, description: 1, note: 2, tagline: 3 }[variant];
  const text = copy[index];

  if (variant === "title") return <h2 className={className}>{text}</h2>;
  return <p className={className}>{text}</p>;
}
