import Image from "next/image";
import Link from "next/link";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { streamHref, type Stream } from "@/content/streams";
import styles from "./ExploreKnowledge.module.css";

/** Figma 124:777 — six stream cards; the whole card is clickable (dev notes §4). */
export function ExploreKnowledge({ streams, copy }: { streams: Stream[]; copy?: { eyebrow: string; title: string; lead: string; explore: string } }) {
  return (
    <section className={styles.section} aria-labelledby="explore-knowledge-title">
      <div className={`wrap-narrow ${styles.inner}`}>
        <div className={styles.head}>
          <Eyebrow>{copy?.eyebrow ?? "KNOWLEDGE STREAMS"}</Eyebrow>
          <div className={styles.headRow}>
            <h2 id="explore-knowledge-title" className={styles.title}>
              {copy?.title ?? "Explore the Knowledge"}
            </h2>
            <p className={styles.lead}>
              {copy?.lead ?? "Discover Indian Knowledge Systems through structured learning across subjects, traditions, sciences, texts, skills and ways of living."}
            </p>
          </div>
        </div>
        <ul className={styles.grid}>
          {streams.map((s) => (
            <li key={s.slug}>
              <Link href={streamHref(s.slug)} className={styles.card}>
                <div className={styles.media}>
                  <Image src={s.homeImage} alt="" fill sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 325px" className={styles.img} />
                </div>
                <div className={styles.body}>
                  <div className={styles.text}>
                  <h3 lang="hi" className={styles.nameHi}>
                    {s.nameHi}
                  </h3>
                  <span className={styles.bar} style={{ background: s.accent }} aria-hidden="true" />
                  <p className={styles.label}>{s.labelEn}</p>
                  <p className={styles.blurb}>{s.homeBlurb}</p>
                  </div>
                  <span className={styles.explore}>
                    {copy?.explore ?? "Explore"}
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
