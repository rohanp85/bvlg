"use client";

import Image from "next/image";
import Link from "next/link";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { streamHref, type Stream } from "@/content/streams";
import styles from "./ExploreKnowledge.module.css";
import { useSiteLocale } from "@/lib/i18n/use-site-locale";

/** Figma 124:777 — six stream cards; the whole card is clickable (dev notes §4). */
export function ExploreKnowledge({ streams }: { streams: Stream[] }) {
  const { isHindi, href } = useSiteLocale();
  return (
    <section className={styles.section} aria-labelledby="explore-knowledge-title">
      <div className={`wrap-narrow ${styles.inner}`}>
        <div className={styles.head}>
          <Eyebrow>{isHindi ? "ज्ञान धाराएँ" : "KNOWLEDGE STREAMS"}</Eyebrow>
          <div className={styles.headRow}>
            <h2 id="explore-knowledge-title" className={styles.title}>
              {isHindi ? "ज्ञान का अन्वेषण करें" : "Explore the Knowledge"}
            </h2>
            <p className={styles.lead}>
              {isHindi ? "विषयों, परंपराओं, विज्ञान, ग्रंथों, कौशल और जीवन-पद्धतियों के सुव्यवस्थित अध्ययन से भारतीय ज्ञान परंपराओं को जानें।" : <>Discover Indian Knowledge Systems through structured <br className={styles.br} /> learning across subjects, traditions, sciences, texts, <br className={styles.br} /> skills and ways of living.</>}
            </p>
          </div>
        </div>
        <ul className={styles.grid}>
          {streams.map((s) => (
            <li key={s.slug}>
              <Link href={href(streamHref(s.slug))} className={styles.card}>
                <div className={styles.media}>
                  <Image src={s.homeImage} alt="" fill sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 325px" className={styles.img} />
                </div>
                <div className={styles.body}>
                  <div className={styles.text}>
                  <h3 lang="hi" className={styles.nameHi}>
                    {s.nameHi}
                  </h3>
                  <span className={styles.bar} style={{ background: s.accent }} aria-hidden="true" />
                  <p className={styles.label}>{isHindi ? s.nameHi : s.labelEn}</p>
                  <p className={styles.blurb}>{isHindi ? s.nameHi : s.homeBlurb}</p>
                  </div>
                  <span className={styles.explore}>
                    {isHindi ? "देखें" : "Explore"}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/figma/icon-arrow-right-ochre.svg" alt="" width={14} height={14} />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
