
import Image from "next/image";
import Link from "next/link";

import type { IndianSport } from "@/content/indian-sports";
import { IndianSportsGallery } from "./IndianSportsGallery";
import styles from "./IndianSportsDetails.module.css";

interface Props {
  product: IndianSport;
  relatedSports: IndianSport[];
}

export function IndianSportsDetails({
  product,
  relatedSports,
}: Props) {
  return (
    <main className={styles.page}>
      {/* Breadcrumb */}
      <div className={`wrap ${styles.breadcrumb}`}>
        <Link href="/">Home</Link>
        <span>/</span>

        <Link href="/knowledge-streams">
          Knowledge Streams
        </Link>
        <span>/</span>

        <Link href="/knowledge-streams/education">
          Education
        </Link>
        <span>/</span>

        <Link href="/knowledge-streams/education/indian-sports">
          Indian Sports
        </Link>
        <span>/</span>

        <span className={styles.currentBreadcrumb}>
          {product.name}
        </span>
      </div>

      {/* Sport Overview */}
      <section className={styles.productSection}>
        <div className={`wrap ${styles.productGrid}`}>
          {/* Gallery */}
          <div className={styles.gallery}>
            <IndianSportsGallery
              images={
                product.galleryImages?.length
                  ? product.galleryImages
                  : [product.image]
              }
              productName={product.name}
            />
          </div>

          {/* Information */}
          <div className={styles.productInfo}>
            <p className={styles.categoryLabel}>
              INDIAN SPORTS
            </p>

            <h1 className={styles.productTitle}>
              {product.name}
            </h1>

            <p className={styles.price}>
              ₹{product.price.toLocaleString("en-IN")}
            </p>

            <div className={styles.shortDescription}>
              {product.shortDescription}
            </div>

            {product.buyNowUrl ? (
              <a
                href={product.buyNowUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.buyNow}
              >
                Buy at Truly Tribal
                <span aria-hidden="true"> ↗</span>
              </a>
            ) : (
              <div className={styles.purchaseUnavailable}>
                Purchase link coming soon
              </div>
            )}

            <p className={styles.purchaseNote}>
              You will be redirected to Truly Tribal
              for purchase.
            </p>
          </div>
        </div>
      </section>

      {/* Sport Description */}
      <section className={styles.descriptionSection}>
        <div className={`wrap ${styles.descriptionInner}`}>
          <div className={styles.descriptionHeading}>
            <p className={styles.eyebrow}>
              SPORT DETAILS
            </p>

            <h2>Game Description</h2>

            <div
              className={styles.richDescription}
              dangerouslySetInnerHTML={{
                __html: product.description,
              }}
            />
          </div>
        </div>
      </section>

      {/* Related Sports */}
      {relatedSports.length > 0 && (
        <section className={styles.relatedSection}>
          <div className={`wrap ${styles.relatedInner}`}>
            <div className={styles.relatedHeader}>
              <div>
                <p className={styles.eyebrow}>
                  MORE TO EXPLORE
                </p>

                <h2>Related Sports</h2>

                <p>
                  Explore more traditional Indian
                  sports and games.
                </p>
              </div>

              <Link
                href="/knowledge-streams/education/indian-sports"
                className={styles.viewAll}
              >
                View all sports →
              </Link>
            </div>

            <div className={styles.relatedGrid}>
              {relatedSports.slice(0, 3).map((item) => (
                <Link
                  href={`/knowledge-streams/education/indian-sports/${item.slug}`}
                  key={item.id}
                  className={styles.relatedCard}
                >
                  <div className={styles.relatedImage}>
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 767px) 80vw, 350px"
                    />
                  </div>

                  <div className={styles.relatedContent}>
                    <p>INDIAN SPORTS</p>

                    <h3>{item.name}</h3>

                    <div>
                      <strong>
                        ₹{item.price.toLocaleString("en-IN")}
                      </strong>

                      <span>Explore →</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
