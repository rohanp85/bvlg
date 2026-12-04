import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import styles from "./RefundPolicy.module.css";
import { HindiContent } from "@/lib/i18n/server";

export const metadata: Metadata = {
  title: "Refund Policy",
  description:
    "Read the Refund Policy for courses.brahmvarchas.org, including our policy for digital products and how to contact us for assistance.",
  alternates: {
    canonical: "/refund-policy",
    languages: { en: "/refund-policy", hi: "/hi/refund-policy", "x-default": "/refund-policy" },
  },
};

export default function RefundPolicyPage() {
  return (
    <HindiContent>
    <main className={styles.page}>
      <div className={`wrap ${styles.container}`}>
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Refund Policy" },
          ]}
        />

        <header className={styles.header}>
          <span className={styles.eyebrow}>Policies &amp; Guidelines</span>
          <h1 className={styles.title}>Refund Policy</h1>
          <p className={styles.intro}>
            Thank you for shopping at courses.brahmvarchas.org.
          </p>
        </header>

        <article className={styles.content}>
          <section className={styles.section}>
            <h2>Digital Products</h2>
            <p>
              Non-tangible, irrevocable goods (&quot;Digital products&quot;)
              are not eligible for refunds once the order is confirmed and
              the product has been sent.
            </p>
            <p>
              We recommend contacting us for assistance if you experience any
              issues receiving or downloading our products.
            </p>
          </section>

          <section className={styles.section} id="contact">
            <h2>Contact Us for Any Issues</h2>
            <p>
              If you have any questions about our Returns and Refunds Policy,
              please contact us at:
            </p>
            <Link
              className={styles.emailLink}
              href="mailto:support@brahmvarchas.org"
            >
              support@brahmvarchas.org
            </Link>
          </section>
        </article>
      </div>
    </main>
    </HindiContent>
  );
}
