
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

import { HANDICRAFT_PRODUCTS } from "@/content/handicraft-products";
import styles from "./HandicraftProducts.module.css";

export function HandicraftProducts() {
  const sliderRef = useRef<HTMLDivElement>(null);

  // Always start the slider from the first product.
  useEffect(() => {
    const slider = sliderRef.current;

    if (slider) {
      slider.scrollLeft = 0;
    }
  }, []);

  // Slider navigation.
  const scrollProducts = (direction: "left" | "right") => {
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
      aria-labelledby="handicraft-products-title"
    >
      <div className={`wrap ${styles.inner}`}>

        {/* Section Heading */}
        <div className={styles.header}>
          <div className={styles.headingGroup}>
            <p className={styles.eyebrow}>
              Traditional craftsmanship
            </p>

            <h2
              id="handicraft-products-title"
              className={styles.title}
            >
              Explore Handcrafted Products
            </h2>

            <p className={styles.subtitle}>
              Discover traditional games, toys and handcrafted
              treasures inspired by India rich cultural heritage.
            </p>
          </div>

          {/* Slider Controls */}
          <div className={styles.controls}>
            <button
              type="button"
              className={styles.arrow}
              aria-label="Scroll products left"
              onClick={() => scrollProducts("left")}
            >
              <span aria-hidden="true">←</span>
            </button>

            <button
              type="button"
              className={styles.arrow}
              aria-label="Scroll products right"
              onClick={() => scrollProducts("right")}
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        {/* Product Slider */}
        <div
          id="handicraft-product-slider"
          ref={sliderRef}
          className={styles.slider}
        >
          {HANDICRAFT_PRODUCTS.map((product) => {
            const productHref =
              `/knowledge-streams/skills-craft/handicraft/${product.slug}`;

            return (
              <article
                key={product.id}
                className={styles.card}
              >
                <Link
                  href={productHref}
                  className={styles.cardLink}
                  aria-label={`View ${product.name}`}
                >
                  {/* Product Image */}
                  <div className={styles.imageWrap}>
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 767px) 78vw, 280px"
                      className={styles.image}
                    />

                    <span className={styles.viewLabel}>
                      View product
                      <span aria-hidden="true"> ↗</span>
                    </span>
                  </div>

                  {/* Product Information */}
                  <div className={styles.cardContent}>
                    <p className={styles.category}>
                      Handicrafts
                    </p>

                    <h3 className={styles.productName}>
                      {product.name}
                    </h3>

                    <p className={styles.description}>
                      {product.shortDescription}
                    </p>

                    <div className={styles.cardFooter}>
                      <span className={styles.price}>
                        ₹{product.price.toLocaleString("en-IN")}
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
