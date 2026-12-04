
import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/ui/Button";
import styles from "./ComingSoon.module.css";

import { HindiContent } from "@/lib/i18n/server";
export const metadata: Metadata = {
  title: "Coming Soon",
  description:
    "A new learning experience is taking shape at Brahm Varchas Shiksha. Explore our available courses while we prepare what's next.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function ComingSoonPage() {
  return (
    <HindiContent>
    <main className={styles.page}>
      <section
        className={styles.container}
        aria-labelledby="coming-soon-title"
      >
        <div className={styles.illustration} aria-hidden="true">
          <svg
            viewBox="0 0 360 230"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={styles.art}
          >
            <ellipse
              cx="180"
              cy="199"
              rx="126"
              ry="12"
              fill="#E8DDC5"
            />

            {/* Book */}
            <path
              d="M75 105C109 89 145 94 180 117V184C145 161 109 156 75 172V105Z"
              fill="#D9C6A1"
              stroke="#8C7049"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M285 105C251 89 215 94 180 117V184C215 161 251 156 285 172V105Z"
              fill="#F4E8D1"
              stroke="#8C7049"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M180 117V184"
              stroke="#8C7049"
              strokeWidth="2"
            />

            {/* Book page details */}
            <path
              d="M91 119C113 112 137 118 158 130M91 133C113 126 137 132 158 144M91 147C113 140 137 146 158 158"
              stroke="#B19A70"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M202 130C223 118 247 112 269 119M202 144C223 132 247 126 269 133M202 158C223 146 247 140 269 147"
              stroke="#B19A70"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Lotus */}
            <path
              d="M180 97C159 78 157 57 180 37C203 57 201 78 180 97Z"
              fill="#B66D51"
            />
            <path
              d="M180 97C151 92 135 77 141 55C163 59 176 76 180 97Z"
              fill="#C68C6D"
            />
            <path
              d="M180 97C209 92 225 77 219 55C197 59 184 76 180 97Z"
              fill="#C68C6D"
            />
            <path
              d="M180 97V48"
              stroke="#8F4F3B"
              strokeWidth="1.5"
              strokeLinecap="round"
            />

            {/* Leaves */}
            <path
              d="M104 91C83 63 84 45 94 31C119 49 122 70 104 91Z"
              fill="#7B8055"
            />
            <path
              d="M104 91L94 39"
              stroke="#535D37"
              strokeWidth="1.5"
            />
            <path
              d="M256 91C277 63 276 45 266 31C241 49 238 70 256 91Z"
              fill="#7B8055"
            />
            <path
              d="M256 91L266 39"
              stroke="#535D37"
              strokeWidth="1.5"
            />

            {/* Decorative dots */}
            <circle cx="65" cy="64" r="3" fill="#B59A68" />
            <circle cx="294" cy="68" r="3" fill="#B59A68" />
            <circle cx="124" cy="34" r="2.5" fill="#B59A68" />
            <circle cx="235" cy="29" r="2.5" fill="#B59A68" />
          </svg>
        </div>

        <p className={styles.eyebrow}>
          <span className={styles.eyebrowLine} />
          BRAHM VARCHAS SHIKSHA
          <span className={styles.eyebrowLine} />
        </p>

        <h1
          id="coming-soon-title"
          className={styles.title}
        >
          Something meaningful
          <span> is taking shape.</span>
        </h1>

        <p className={styles.description}>
          We&apos;re thoughtfully preparing this space with
          learning experiences rooted in Indian knowledge,
          wisdom and tradition.
        </p>

        <div className={styles.status}>
          <span className={styles.statusDot} />
          A new learning experience is on its way
        </div>

        <div className={styles.actions}>
          <Link
            href="/courses"
            className={styles.primaryButton}
          >
            Explore available courses
            <Arrow />
          </Link>

          <Link
            href="/"
            className={styles.secondaryButton}
          >
            Back to home
          </Link>
        </div>

        <p className={styles.footerNote}>
          A little patience. A lot of learning.
        </p>
      </section>
    </main>
    </HindiContent>
  );
}
