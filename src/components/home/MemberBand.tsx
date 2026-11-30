import { ButtonLink } from "@/components/ui/Button";
import styles from "./MemberBand.module.css";

const BENEFITS = [
  { icon: "/figma/icon-book-open.svg", title: "LEARN ANYTIME", text: "Courses and learning paths", width: 236 },
  { icon: "/figma/icon-compass.svg", title: "EXPLORE KNOWLEDGE", text: "Resources rooted in Indian Knowledge Systems", width: 377 },
  { icon: "/figma/icon-users.svg", title: "JOIN THE COMMUNITY", text: "Be part of a growing learning movement", width: 331 },
];

/** Figma 124:1287 — "Become a Brahm Varchas Member" dark band. */
export function MemberBand({ copy }: { copy?: { eyebrow: string; title: string; lead: string; benefits: Array<{ title: string; text: string }>; membership: string; knowledge: string } }) {
  return (
    <section className={styles.section} aria-labelledby="member-title">
      <div className={styles.inner}>
        <p className={styles.eyebrow}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/figma/dot-green.svg" alt="" width={8} height={8} />
          {copy?.eyebrow ?? "JOIN THE JOURNEY"}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/figma/dot-green.svg" alt="" width={8} height={8} />
        </p>
        <h2 id="member-title" className={styles.title}>
          {copy?.title ?? "Become a Brahm Varchas Member"}
        </h2>
        <p className={styles.lead}>
          {copy?.lead ?? "Unlock unlimited access to courses, learning paths, and knowledge resources. Support authentic Indian Knowledge Systems education."}
        </p>
        <ul className={styles.benefits}>
          {BENEFITS.map((b, i) => (
            <li key={copy?.benefits[i]?.title ?? b.title} className={styles.benefitItem}>
              {i > 0 && <span className={styles.divider} aria-hidden="true" />}
              <div className={styles.benefit} style={{ width: b.width }}>
                <p className={styles.benefitTitle}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={b.icon} alt="" width={16} height={16} />
                  {b.title}
                </p>
                <p className={styles.benefitText}>{copy?.benefits[i]?.text ?? b.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className={styles.actions}>
          <ButtonLink href="/membership" variant="primaryDark">
            {copy?.membership ?? "Explore Membership"}
          </ButtonLink>
          <ButtonLink href="/knowledge-streams" variant="secondaryDark">
            {copy?.knowledge ?? "Explore Knowledge"}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
