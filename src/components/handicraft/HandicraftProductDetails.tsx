
import Image from "next/image";
import Link from "next/link";

import type { HandicraftProduct } from "@/content/handicraft-products";
import { HandicraftProductGallery } from "./HandicraftProductGallery";
import styles from "./HandicraftProductDetails.module.css";

interface Props {
    product: HandicraftProduct;
    relatedProducts: HandicraftProduct[];
}

export function HandicraftProductDetails({
    product,
    relatedProducts,
}: Props) {
    return (
        <main className={styles.page}>
            {/* Breadcrumb */}
            <div className={`wrap ${styles.breadcrumb}`}>
                <Link href="/">Home</Link>
                <span>/</span>
                <Link href="/knowledge-streams">Knowledge Streams</Link>
                <span>/</span>
                <Link href="/knowledge-streams/skills-craft">
                    Skills & Craft
                </Link>
                <span>/</span>
                <Link href="/knowledge-streams/skills-craft/handicraft">
                    Handicrafts
                </Link>
                <span>/</span>
                <span className={styles.currentBreadcrumb}>
                    {product.name}
                </span>
            </div>

            {/* Product Overview */}
            <section className={styles.productSection}>
                <div className={`wrap ${styles.productGrid}`}>
                    {/* Left: Product Image */}
                    <div className={styles.gallery}>
                        <HandicraftProductGallery
                            images={
                                product.galleryImages?.length
                                    ? product.galleryImages
                                    : [product.image]
                            }
                            productName={product.name}
                        />
                    </div>

                    {/* Right: Product Information */}
                    <div className={styles.productInfo}>
                        <p className={styles.categoryLabel}>
                            HANDICRAFTS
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
                            You will be redirected to Truly Tribal for purchase.
                        </p>

                        {/* <div className={styles.trustPoints}>
                            <div className={styles.trustItem}>
                                <span>✦</span>
                                <p>Traditional Craftsmanship</p>
                            </div>
                            <div className={styles.trustItem}>
                                <span>✦</span>
                                <p>Artisan Made</p>
                            </div>
                            <div className={styles.trustItem}>
                                <span>✦</span>
                                <p>Indian Heritage</p>
                            </div>
                        </div> */}
                    </div>
                </div>
            </section>

       {/* Product Description */}
<section className={styles.descriptionSection}>
  <div className={`wrap ${styles.descriptionInner}`}>
    <div className={styles.descriptionHeading}>
      <p className={styles.eyebrow}>PRODUCT DETAILS</p>
      <h2>Product Description</h2>

      <div
        className={styles.richDescription}
        dangerouslySetInnerHTML={{
          __html: product.description,
        }}
      />
    </div>
  </div>
</section>

            {/* Related Products */}
            {relatedProducts.length > 0 && (
                <section className={styles.relatedSection}>
                    <div className={`wrap ${styles.relatedInner}`}>
                        <div className={styles.relatedHeader}>
                            <div>
                                <p className={styles.eyebrow}>MORE TO EXPLORE</p>
                                <h2>Related Products</h2>
                                <p>
                                    Explore more traditional games, toys and
                                    handcrafted products.
                                </p>
                            </div>

                            {/* <Link
                                href="/knowledge-streams/skills-craft/handicraft"
                                className={styles.viewAll}
                            >
                                View all products →
                            </Link> */}
                        </div>

                        <div className={styles.relatedGrid}>
                            {relatedProducts.slice(0, 3).map((item) => (
                                <Link
                                    href={`/knowledge-streams/skills-craft/handicraft/${item.slug}`}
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
                                        <p>HANDICRAFTS</p>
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
