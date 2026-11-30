
"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./HandicraftProductGallery.module.css";

interface Props {
  images: string[];
  productName: string;
}

export function HandicraftProductGallery({
  images,
  productName,
}: Props) {
  const galleryImages = images.filter(Boolean);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeImage = galleryImages[activeIndex];

  const changeImage = (direction: "next" | "prev") => {
    setActiveIndex((current) => {
      if (direction === "next") {
        return (current + 1) % galleryImages.length;
      }

      return (
        current - 1 + galleryImages.length
      ) % galleryImages.length;
    });
  };

  if (!activeImage) return null;

  return (
    <div className={styles.gallery}>
      {/* Main Image */}
      <div className={styles.mainImage}>
        <Image
          key={activeImage}
          src={activeImage}
          alt={`${productName} - Image ${activeIndex + 1}`}
          fill
          priority
          sizes="(max-width: 767px) 100vw, 50vw"
          className={styles.mainImageElement}
        />

        {galleryImages.length > 1 && (
          <>
            <button
              type="button"
              className={`${styles.mainArrow} ${styles.prev}`}
              onClick={() => changeImage("prev")}
              aria-label="Previous image"
            >
              &#8249;
            </button>

            <button
              type="button"
              className={`${styles.mainArrow} ${styles.next}`}
              onClick={() => changeImage("next")}
              aria-label="Next image"
            >
              &#8250;
            </button>

            <span className={styles.imageCount}>
              {activeIndex + 1} / {galleryImages.length}
            </span>
          </>
        )}
      </div>

      {/* Thumbnail Slider */}
      {galleryImages.length > 1 && (
        <div className={styles.thumbnailSlider}>
          {galleryImages.map((image, index) => (
            <button
              type="button"
              key={`${image}-${index}`}
              onClick={() => setActiveIndex(index)}
              className={`${styles.thumbnail} ${
                activeIndex === index ? styles.active : ""
              }`}
              aria-label={`Show product image ${index + 1}`}
              aria-pressed={activeIndex === index}
            >
              <Image
                src={image}
                alt={`${productName} thumbnail ${index + 1}`}
                fill
                sizes="100px"
                className={styles.thumbnailImage}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
