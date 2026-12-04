import type { Metadata } from "next";
import { AppBanner } from "@/components/home/AppBanner";
import { PathHeroArt } from "@/components/paths/PathHeroArt";
import { PathsBrowser } from "@/components/paths/PathsBrowser";
import styles from "@/components/paths/PathsPage.module.css";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ButtonLink } from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/CheckIcon";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { HelpBand } from "@/components/ui/HelpBand";
import { getCatalogue } from "@/lib/lms";
import { buildAllPathViews } from "@/lib/paths";

import { getLocalizedAlternates, getSiteLocale, HindiContent } from "@/lib/i18n/server";
import { translateTexts } from "@/lib/google-translate";
export async function generateMetadata(): Promise<Metadata> {
  const isHindi = (await getSiteLocale()) === "hi";
  let title = "Learning paths";
  let description =
    "A learning path is a set of courses in the right order, leading to one clear outcome. Begin at step one, often for free, in English or Hindi.";

  if (isHindi) {
    try {
      [title, description] = await translateTexts([title, description], {
        sourceLanguage: "en",
        targetLanguage: "hi",
      });
    } catch (error) {
      console.warn("[learning-paths] Hindi metadata translation unavailable.", error);
      title = "अध्ययन यात्राएँ";
      description = "सही क्रम में चुने गए पाठ्यक्रमों के माध्यम से एक स्पष्ट लक्ष्य तक पहुँचें।";
    }
  }

  return {
    title,
    description,
    alternates: await getLocalizedAlternates("/learning-paths"),
  };
}

const HOW = [
  {
    title: "Start with step one",
    text: "Most paths open with a free course, film or workshop. Try it before you commit.",
  },
  {
    title: "Learn in order, at your pace",
    text: "Each step builds on the last. Your progress is saved, so you can pause and return anytime.",
  },
  { title: "Finish and keep going", text: "Complete the path, then pick a related path to go deeper." },
];

/** Figma "Learning Paths – list" (124:2372). */
export default async function LearningPathsPage() {
  const { courses } = await getCatalogue();
  const views = buildAllPathViews(courses);

  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: views.map((v, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${process.env.NEXT_PUBLIC_SITE_URL ?? ""}${v.href}`,
      name: v.path.titleText,
    })),
  };

  return (
    <HindiContent>
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }} />

      <section className={styles.hero} aria-labelledby="paths-title">
        <div className={`wrap ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <Breadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: "Learning Paths", href: "/learning-paths" },
              ]}
            />
            <Eyebrow>Learning paths</Eyebrow>
            <h1 id="paths-title" className={styles.h1}>
              Not sure where to start?
              <span className={styles.h1Accent}>Follow a path.</span>
            </h1>
            <p className={styles.lead}>
              A learning path is a set of courses in the right order, leading to one clear outcome. Begin at step
              one, often for free, and always know what comes next.
            </p>
            <ul className={styles.checks}>
              <li>
                <CheckIcon /> Courses in the right order
              </li>
              <li>
                <CheckIcon /> Step 1 free on most paths
              </li>
              <li>
                <CheckIcon /> English &amp; <span lang="hi">हिन्दी</span>
              </li>
            </ul>
            <div className={styles.heroActions}>
              <ButtonLink href="#find-my-path">Find my path</ButtonLink>
              <ButtonLink href="/courses" variant="secondary">
                Browse all courses
              </ButtonLink>
            </div>
          </div>
          <div className={styles.heroArt}>
            <PathHeroArt />
          </div>
        </div>
      </section>

      <PathsBrowser
        views={views}
        between={
          <section className={styles.inst} aria-labelledby="inst-title">
            <div className={`wrap ${styles.instInner}`}>
              <div className={styles.instCopy}>
                <Eyebrow rule={false}>For schools &amp; institutions</Eyebrow>
                <h2 id="inst-title" className={styles.instTitle}>
                  RP workshops for your institution
                </h2>
                <p className={styles.instText}>
                  Bring the Rajaswala Paricharya (RP) programme to your school, college or organisation. Holistic
                  Parenting for schools is coming soon.
                </p>
              </div>
              <ButtonLink href="/contact#rp-workshop">Partner with us</ButtonLink>
            </div>
          </section>
        }
      />

      <AppBanner
        tone="dark"
        title="Walk your path, one step at a time, from your phone."
        text="Open your next step wherever you are, and learn in English or Hindi."
        screen="/figma/app-screen-path.png"
      />

      <section className={styles.how} aria-labelledby="how-title">
        <div className={`wrap ${styles.howInner}`}>
          <h2 id="how-title" className={styles.howTitle}>
            How a learning path works
          </h2>
          <ol className={styles.howGrid}>
            {HOW.map((h, i) => (
              <li key={h.title} className={styles.howCard}>
                <span className={styles.howNum} aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className={styles.howCardTitle}>{h.title}</h3>
                <p className={styles.howText}>{h.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <HelpBand
        title="Still not sure which path fits you?"
        text="Tell us where you are in life and we'll suggest where to begin."
        primary={{ label: "Find my path", href: "#find-my-path", chetanPrompt: "Help me choose a path" }}
        lead="large"
      />
    </>
    </HindiContent>
  );
}
