"use client";

import { useState, type ReactNode } from "react";
import { PATH_GOALS, type PathGoal } from "@/content/paths";
import type { PathView } from "@/lib/paths";
import { FeaturedPath } from "./FeaturedPath";
import { PathCard } from "./PathCard";
import styles from "./PathsPage.module.css";
import { useSiteLocale } from "@/lib/i18n/use-site-locale";

/**
 * Goal chips (Figma 124:2491) filtering the featured path and the "{isHindi ? "अन्य अध्ययन यात्राएँ" : "More learning paths"}" grid
 * (124:2581). Everything is server-rendered unfiltered; the chips only narrow what is shown.
 */
export function PathsBrowser({ views, between }: { views: PathView[]; between: ReactNode }) {
  const { isHindi } = useSiteLocale();
  const [goal, setGoal] = useState<PathGoal | "all">("all");
  const match = (v: PathView) => goal === "all" || v.path.goals.includes(goal);
  const shown = views.filter(match);
  const featured = shown.find((v) => v.path.featured);
  const rest = shown.filter((v) => !v.path.featured);

  const goalLabelsHi: Record<string, string> = {
    "Raise my child": "अपने बच्चे का पालन-पोषण",
    "Care for my health": "अपने स्वास्थ्य की देखभाल",
    "Read the shastras": "शास्त्रों का अध्ययन",
    "Discover India of temples": "मंदिरों के भारत को जानें",
    "Know Your True History": "अपना यथार्थ इतिहास जानें",
    "Rajaswala Paricharya": "ऋतुकाल परिचर्या",
  };
  const chips: Array<{ id: PathGoal | "all"; label: string }> = [
    { id: "all", label: isHindi ? "सभी यात्राएँ" : "All paths" },
    ...PATH_GOALS.map((item) => ({
      ...item,
      label: isHindi ? goalLabelsHi[item.label] ?? item.label : item.label,
    })),
  ];

  return (
    <>
      <section id="find-my-path" className={styles.goals} aria-labelledby="goals-title">
        <div className={`wrap ${styles.goalsInner}`}>
          <h2 id="goals-title" className={styles.goalsTitle}>
            {isHindi ? "आप क्या हासिल करना चाहते हैं?" : "What do you want to achieve?"}
          </h2>
          <div className={styles.chips} role="group" aria-label={isHindi ? "लक्ष्य के अनुसार अध्ययन यात्राएँ फ़िल्टर करें" : "Filter paths by goal"}>
            {chips.map((c) => {
              const on = c.id === goal;
              return (
                <button
                  key={c.id}
                  type="button"
                  className={`${styles.chip} ${on ? styles.chipOn : ""}`}
                  aria-pressed={on}
                  onClick={() => setGoal(c.id)}
                >
                  {c.label}
                  {on && ` · ${shown.length}`}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {featured && (
        <section className={styles.featured} aria-label={isHindi ? "सबसे लोकप्रिय अध्ययन यात्रा" : "Most popular path"}>
          <div className="wrap">
            <FeaturedPath view={featured} />
          </div>
        </section>
      )}

      {between}

      <section className={styles.all} aria-labelledby="all-paths-title">
        <div className={`wrap ${styles.allInner}`}>
          <div className={styles.allHead}>
            <h2 id="all-paths-title" className={styles.allTitle}>
              More learning paths
            </h2>
            <p className={styles.allNote}>{isHindi ? "नए पाठ्यक्रमों के साथ नई अध्ययन यात्राएँ जोड़ी जाती हैं" : "New paths are added as courses launch"}</p>
          </div>
          <p className="sr-only" aria-live="polite">
            {isHindi ? `${shown.length} अध्ययन यात्राएँ दिखाई गईं` : `${shown.length} ${shown.length === 1 ? "path" : "paths"} shown`}
          </p>
          {rest.length > 0 ? (
            <ul className={styles.grid}>
              {rest.map((v) => (
                <li key={v.path.slug}>
                  <PathCard view={v} />
                </li>
              ))}
            </ul>
          ) : (
            <p className={styles.empty}>
              {isHindi ? "इस लक्ष्य के लिए अभी कोई अन्य अध्ययन यात्रा उपलब्ध नहीं है।" : "No other paths for this goal yet."}{" "}
              <button type="button" className={styles.reset} onClick={() => setGoal("all")}>
                {isHindi ? "सभी यात्राएँ दिखाएँ" : "Show all paths"}
              </button>
            </p>
          )}
        </div>
      </section>
    </>
  );
}
