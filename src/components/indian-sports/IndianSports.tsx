
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

import { INDIAN_SPORTS } from "@/content/indian-sports";
import styles from "./IndianSports.module.css";

export function IndianSports() {
  const sliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const slider = sliderRef.current;

    if (slider) {
      slider.scrollLeft = 0;
    }
  }, []);

  const scrollSports = (direction: "left" | "right") => {
    const slider = sliderRef.current;

    if (!slider) return;

    const firstCard = slider.querySelector<HTMLElement>(
      `.${styles.card}`
    );

    const cardWidth = firstCard?.offsetWidth ?? 280;
    const gap = 22;

    slider.scrollBy({
      left:
        direction === "right"
          ? cardWidth + gap
          : -(cardWidth + gap),
      behavior: "smooth",
    });
  };

  return (
    <section
      className={styles.section}
      aria-labelledby="indian-sports-title"
    >
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.header}>
          <div className={styles.headingGroup}>
            <p className={styles.eyebrow}>
              Traditional Indian Sports
            </p>

            <h2
              id="indian-sports-title"
              className={styles.title}
            >
              Explore Indian Sports
            </h2>

            <p className={styles.subtitle}>
              Discover traditional Indian games and sports
              that bring together culture, strategy,
              physical activity and joyful learning.
            </p>
          </div>

          <div className={styles.controls}>
            <button
              type="button"
              className={styles.arrow}
              aria-label="Scroll sports left"
              onClick={() => scrollSports("left")}
            >
              <span aria-hidden="true">←</span>
            </button>

            <button
              type="button"
              className={styles.arrow}
              aria-label="Scroll sports right"
              onClick={() => scrollSports("right")}
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        <div
          id="indian-sports-slider"
          ref={sliderRef}
          className={styles.slider}
        >
          {INDIAN_SPORTS.map((sport) => {
            const sportHref =
              `/knowledge-streams/education/indian-sports/${sport.slug}`;

            return (
              <article
                key={sport.id}
                className={styles.card}
              >
                <Link
                  href={sportHref}
                  className={styles.cardLink}
                  aria-label={`View ${sport.name}`}
                >
                  <div className={styles.imageWrap}>
                    <Image
                      src={sport.image}
                      alt={sport.name}
                      fill
                      sizes="(max-width: 767px) 78vw, 280px"
                      className={styles.image}
                    />

                    <span className={styles.viewLabel}>
                      Explore game
                      <span aria-hidden="true"> ↗</span>
                    </span>
                  </div>

                  <div className={styles.cardContent}>
                    <p className={styles.category}>
                      Indian Sports
                    </p>

                    <h3 className={styles.productName}>
                      {sport.name}
                    </h3>

                    <p className={styles.description}>
                      {sport.shortDescription}
                    </p>

                    <div className={styles.cardFooter}>
                      <span className={styles.price}>
                        ₹{sport.price.toLocaleString("en-IN")}
                      </span>

                      <span className={styles.viewLink}>
                        Explore
                        <span aria-hidden="true"> →</span>
                      </span>
                    </div>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
