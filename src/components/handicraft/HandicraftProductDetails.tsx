
import Image from "next/image";
import Link from "next/link";

import type { HandicraftProduct } from "@/content/handicraft-products";
import { HandicraftProductGallery } from "./HandicraftProductGallery";
import styles from "./HandicraftProductDetails.module.css";
import { localizeHref } from "@/lib/i18n/dictionary";

interface Props {
    product: HandicraftProduct;
    relatedProducts: HandicraftProduct[];
    isHindi?: boolean;
}

export function HandicraftProductDetails({
    product,
    relatedProducts,
    isHindi = false,
}: Props) {
    const href = (path: string) => localizeHref(path, isHindi ? "hi" : "en");
    return (
        <main className={styles.page}>
            {/* Breadcrumb */}
            <div className={`wrap ${styles.breadcrumb}`}>
                <Link href={href("/")}>{isHindi ? "मुख्य पृष्ठ" : "Home"}</Link>
                <span>/</span>
                <Link href={href("/knowledge-streams")}>{isHindi ? "ज्ञान धाराएँ" : "Knowledge Streams"}</Link>
                <span>/</span>
                <Link href={href("/knowledge-streams/skills-craft")}>
                    {isHindi ? "कौशल एवं शिल्प" : "Skills & Craft"}
                </Link>
                <span>/</span>
                <Link href={href("/knowledge-streams/skills-craft/handicraft")}>
                    {isHindi ? "हस्तशिल्प" : "Handicrafts"}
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
                            {isHindi ? "हस्तशिल्प" : "HANDICRAFTS"}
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
                                {isHindi ? "Truly Tribal पर खरीदें" : "Buy at Truly Tribal"}
                                <span aria-hidden="true"> ↗</span>
                            </a>
                        ) : (
                            <div className={styles.purchaseUnavailable}>
                                {isHindi ? "खरीद लिंक जल्द उपलब्ध होगा" : "Purchase link coming soon"}
                            </div>
                        )}

                        <p className={styles.purchaseNote}>
                            {isHindi ? "खरीदारी पूरी करने के लिए आपको Truly Tribal की वेबसाइट पर भेजा जाएगा।" : "You will be redirected to Truly Tribal for purchase."}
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
      <p className={styles.eyebrow}>{isHindi ? "उत्पाद विवरण" : "PRODUCT DETAILS"}</p>
      <h2>{isHindi ? "उत्पाद परिचय" : "Product Description"}</h2>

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
                                <p className={styles.eyebrow}>{isHindi ? "और देखें" : "MORE TO EXPLORE"}</p>
                                <h2>{isHindi ? "संबंधित उत्पाद" : "Related Products"}</h2>
                                <p>
                                    {isHindi
                                      ? "भारत के पारंपरिक खेलों, खिलौनों और हस्तनिर्मित उत्पादों को जानें।"
                                      : "Explore more traditional games, toys and handcrafted products."}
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
                                    href={href(`/knowledge-streams/skills-craft/handicraft/${item.slug}`)}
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
                                        <p>{isHindi ? "हस्तशिल्प" : "HANDICRAFTS"}</p>
                                        <h3>{item.name}</h3>
                                        <div>
                                            <strong>
                                                ₹{item.price.toLocaleString("en-IN")}
                                            </strong>
                                            <span>{isHindi ? "देखें →" : "Explore →"}</span>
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
