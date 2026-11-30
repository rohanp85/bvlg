"use client";

import Link from "next/link";
import { useRef, useState, type TouchEvent } from "react";
import { Arrow } from "@/components/ui/Button";
import type { FlagshipSlideView } from "@/lib/catalog/flagship";
import styles from "./FlagshipCarousel.module.css";

/**
 * Flagship learning-path card (Figma 1:298 slide 1, 1:334 slide 2).
 * Dots and arrows switch slides; no autoplay; swipe on touch screens (dev notes).
 */
export function FlagshipCarousel({ slides }: { slides: FlagshipSlideView[] }) {
  const [index, setIndex] = useState(0);
  const touchX = useRef<number | null>(null);
  const last = slides.length - 1;
  const go = (i: number) => setIndex(Math.max(0, Math.min(last, i)));

  const onTouchStart = (e: TouchEvent) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
    touchX.current = null;
  };

  return (
    <section
      className={styles.carousel}
      aria-roledescription="carousel"
      aria-label="Featured programs"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className={styles.track} style={{ transform: `translateX(-${index * 100}%)` }}>
        {slides.map((slide, i) => (
          <div
            key={slide.title}
            className={styles.slide}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
            aria-hidden={i !== index}
            inert={i !== index}
          >
            <div className={styles.top}>
              <div className={styles.copy}>
                <p className={styles.eyebrow}>{slide.eyebrow}</p>
                <h2 className={styles.title}>
                  {slide.title}
                  {slide.titleHi && (
                    <>
                      {"  "}
                      <span lang="hi" className={styles.titleHi}>
                        {slide.titleHi}
                      </span>
                    </>
                  )}
                </h2>
                <p className={styles.text}>{slide.text}</p>
              </div>
              <Link href={slide.cta.href} className={styles.cta}>
                {slide.cta.label}&nbsp; <Arrow />
              </Link>
            </div>
            <ol className={styles.steps}>
              {slide.steps.map((step, n) => (
                <li key={step.title} className={styles.step}>
                  <span className={`${styles.num} ${n === 0 ? styles.numFirst : ""}`}>{n + 1}</span>
                  <span className={styles.stepTitle}>{step.title}</span>
                  <span className={`${styles.stepNote} ${step.free ? styles.stepNoteFree : ""}`}>{step.note}</span>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>

      <div className={styles.controls}>
        <div className={styles.dots}>
          {slides.map((s, i) => (
            <button
              key={s.title}
              type="button"
              className={`${styles.dot} ${i === index ? styles.dotActive : ""}`}
              aria-label={`Show slide ${i + 1}: ${s.title}`}
              aria-current={i === index}
              onClick={() => go(i)}
            />
          ))}
        </div>
        <div className={styles.nav}>
          <span className={styles.counter} aria-live="polite">
            {index + 1} / {slides.length}
          </span>
          <button
            type="button"
            className={`${styles.arrow} ${index > 0 ? styles.arrowOn : ""}`}
            aria-label="Previous slide"
            disabled={index === 0}
            onClick={() => go(index - 1)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={index > 0 ? "/figma/icon-chevron-left-light.svg" : "/figma/icon-chevron-left-dark.svg"}
              alt=""
              width={14}
              height={14}
            />
          </button>
          <button
            type="button"
            className={`${styles.arrow} ${index < last ? styles.arrowOn : ""}`}
            aria-label="Next slide"
            disabled={index === last}
            onClick={() => go(index + 1)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={index < last ? "/figma/icon-chevron-right-light.svg" : "/figma/icon-chevron-right-dark.svg"}
              alt=""
              width={14}
              height={14}
            />
          </button>
        </div>
      </div>
    </section>
  );
}
