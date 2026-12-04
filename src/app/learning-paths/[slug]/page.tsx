import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PromoTab } from "@/components/layout/PromoTab";
import { StreamIcon } from "@/components/layout/StreamIcon";
import { AgeProvider } from "@/components/path-page/AgeContext";
import { AgeSelector } from "@/components/path-page/AgeSelector";
import { BundleForm } from "@/components/path-page/BundleForm";
import { Journey } from "@/components/path-page/Journey";
import { PathNotice } from "@/components/path-page/PathNotice";
import styles from "@/components/path-page/PathPage.module.css";
import { PathCard } from "@/components/paths/PathCard";
import { Accordion } from "@/components/ui/Accordion";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PATH_PAGES } from "@/content/path-pages";
import { LEARNING_PATHS, getPath } from "@/content/paths";
import { getStream } from "@/content/streams";
import { getCatalogue } from "@/lib/lms";
import { buildPathView } from "@/lib/paths";

import { CourseLanguageLink } from "@/components/paths/CourseLanguageLink";
import { getLocalizedAlternates, getSiteLocale, HindiContent } from "@/lib/i18n/server";
import { translateTexts } from "@/lib/google-translate";

export const instant = false;


export function generateStaticParams() {
  return LEARNING_PATHS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/learning-paths/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const path = getPath(slug);
  if (!path) return { title: "Learning path not found", robots: { index: false } };

  let title = `${path.titleText} | Learning path`;
  let description = PATH_PAGES[slug]?.hero?.lead ?? path.summary;
  if (await getSiteLocale() === "hi") {
    try {
      [title, description] = await translateTexts([title, description], {
        sourceLanguage: "en",
        targetLanguage: "hi",
      });
    } catch (error) {
      console.warn("[learning-path] Hindi metadata translation unavailable.", error);
    }
  }

  return {
    title,
    description,
    alternates: await getLocalizedAlternates(`/learning-paths/${slug}`),
    openGraph: {
      title,
      description,
      images: [PATH_PAGES[slug]?.hero?.image ?? path.image],
    },
  };
}

const WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];

/**
 * Single learning path (Figma 124:2960). Dev notes: "Single path template. Every learning path
 * uses this page structure with its own content." Sections without CMS content are omitted.
 */
export default async function LearningPathPage({ params }: PageProps<"/learning-paths/[slug]">) {
  const { slug } = await params;
  const path = getPath(slug);
  if (!path) notFound();
  const { courses } = await getCatalogue();
  const view = buildPathView(path, courses);
  const page = PATH_PAGES[slug] ?? {};
  const n = view.steps.length;
  const first = view.steps[0];

  const hero = page.hero ?? {
    eyebrow: `Learning path  ·  ${path.streams.map((s) => getStream(s).shortEn).join(" + ")}`,
    titleLine: path.titleText,
    titleAccent: "",
    lead: path.summary,
    facts: [
      { value: String(n), label: n === 1 ? "step" : "steps" },
      { value: path.languagesLabel.replace(" & ", " · "), label: "your language" },
      ...(view.allFree
        ? [{ value: "Free", label: "every step" }]
        : first?.free
          ? [{ value: "Step 1", label: "is free" }]
          : []),
    ],
    image: path.image,
    note: undefined,
    startLabel: first?.free ? "Start free: step 1" : "Start with step 1",
  };
  const journey = page.journey ?? { title: `${WORDS[n] ?? n} steps, one path.` };
  const related = (page.related?.slugs ?? LEARNING_PATHS.filter((p) => p.slug !== slug && p.goals.some((g) => path.goals.includes(g))).map((p) => p.slug))
    .map((s) => getPath(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p) && p!.slug !== slug)
    .slice(0, 2)
    .map((p) => buildPathView(p, courses));
  const bundle = page.pricing?.bundle;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: path.titleText,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    itemListElement: view.steps.map((s) => ({
      "@type": "ListItem",
      position: s.number,
      name: s.title,
      ...(s.href ? { url: `${process.env.NEXT_PUBLIC_SITE_URL ?? ""}${s.href}` } : {}),
    })),
  };

  return (
    <HindiContent>
    <AgeProvider initial={page.ages?.defaultOption ?? null}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className={styles.hero} aria-labelledby="path-title">
        <div className={`wrap ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <Breadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: "Learning Paths", href: "/learning-paths" },
                { label: path.titleText.replace(/ series$/, ""), href: `/learning-paths/${slug}` },
              ]}
            />
            <div className={styles.heroMeta}>
              {path.streams.map((s) => (
                <StreamIcon key={s} stream={getStream(s)} size={32} />
              ))}
              <p className={styles.heroEyebrow}>{hero.eyebrow}</p>
            </div>
            <h1 id="path-title" className={styles.h1}>
              {hero.titleLine}
              {hero.titleAccent && <span className={styles.h1Accent}>{hero.titleAccent}</span>}
            </h1>
            <p className={styles.lead}>{hero.lead}</p>
            <dl className={styles.facts}>
              {hero.facts.map((f) => (
                <div key={f.label} className={styles.fact}>
                  <dt className={styles.factLabel}>{f.label}</dt>
                  <dd className={styles.factValue}>{f.value}</dd>
                </div>
              ))}
            </dl>
            <div className={styles.heroActions}>
             {view.firstStepHref && (
  <CourseLanguageLink
    href={view.firstStepHref}
    languageHrefs={first?.languageHrefs}
    variant="primary"
  >
    {hero.startLabel}
  </CourseLanguageLink>
)}
              {page.ages ? (
                <ButtonLink href="#child-stage" variant="secondary">
                  Find your child&apos;s stage&nbsp; <span aria-hidden="true">↓</span>
                </ButtonLink>
              ) : (
                <ButtonLink href="#journey-title" variant="secondary">
                  See all steps&nbsp; <span aria-hidden="true">↓</span>
                </ButtonLink>
              )}
            </div>
          </div>
          <div className={styles.heroVisual}>
            <div className={styles.heroPhoto}>
              <Image src={hero.image} alt="" fill priority sizes="(max-width: 1023px) 100vw, 480px" />
            </div>
            {hero.note && (
              <div className={styles.heroNote}>
                <p className={styles.heroNoteTitle}>{hero.note.title}</p>
                <p className={styles.heroNoteText}>{hero.note.text}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {page.ages && <AgeSelector ages={page.ages} />}

      {page.founder && (
        <section className={styles.founder} aria-labelledby="founder-title">
          <div className={`wrap ${styles.founderInner}`}>
            <div className={styles.founderSide}>
              <div className={styles.founderPhoto}>
                <Image src={page.founder.photo} alt={page.founder.name} fill sizes="220px" />
              </div>
              <p className={styles.founderName}>{page.founder.name}</p>
              <p className={styles.founderRoles}>
                  {page.founder.roles.map((r) => (
                    <span key={r} style={{ display: "block" }}>
                      {r}
                    </span>
                  ))}
              </p>
              {page.founder.partner && (
                <div className={styles.partner}>
                  <p className={styles.partnerEyebrow}>{page.founder.partner.eyebrow}</p>
                  {page.founder.partner.text && <p className={styles.partnerText}>{page.founder.partner.text}</p>}
                  <a
                    href={page.founder.partner.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.partnerLink}
                  >
                    {page.founder.partner.linkLabel}&nbsp; <span aria-hidden="true">↗</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>
              )}
            </div>
            <div className={styles.founderBody}>
              <Eyebrow rule={false}>{page.founder.eyebrow}</Eyebrow>
              <h2 id="founder-title" className={styles.h2}>
                {page.founder.title}
              </h2>
              {page.founder.paragraphs.map((p) => (
                <p key={p.slice(0, 24)} className={styles.founderText}>
                  {p}
                </p>
              ))}
              <blockquote className={styles.pull}>
                <p className={styles.pullQuote}>{page.founder.pull.quote}</p>
                <p className={styles.pullSub}>{page.founder.pull.sub}</p>
              </blockquote>
              <p className={styles.signature}>{page.founder.signature}</p>
            </div>
          </div>
        </section>
      )}

      <Journey view={view} journey={journey} ages={page.ages} />

      {page.sources && (
        <section className={styles.sources} aria-labelledby="sources-title">
          <div className={`wrap ${styles.sourcesInner}`}>
            <div className={styles.sourcesHead}>
              <div className={styles.sourcesHeadCopy}>
                <p className={styles.sourcesEyebrow}>{page.sources.eyebrow}</p>
                <h2 id="sources-title" className={styles.sourcesTitle}>
                  {page.sources.titleLines.map((l) => (
                    <span key={l}>{l}</span>
                  ))}
                </h2>
              </div>
              <p className={styles.sourcesAside}>
                {page.sources.aside.map((l) => (
                  <span key={l}>{l}</span>
                ))}
              </p>
            </div>
            <ol className={styles.stops}>
              {page.sources.stops.map((s, i) => (
                <li key={s.en} style={{ display: "contents" }}>
                  {i > 0 && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src="/figma/path-source-arrow.svg" alt="" className={styles.stopArrow} style={{ marginTop: 14 }} />
                  )}
                  <div className={styles.stop}>
                    <p lang="hi" className={`${styles.stopHi} ${s.accent ? styles.stopHiAccent : ""}`}>
                      {s.hi}
                    </p>
                    <p className={styles.stopEn}>{s.en}</p>
                    <p className={styles.stopText}>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {page.changes && (
        <section className={styles.changes} aria-labelledby="changes-title">
          <div className={`wrap ${styles.changesInner}`}>
            <div className={styles.changesVisual}>
              <div className={styles.changesPhoto}>
                <Image src={page.changes.image} alt="" fill sizes="(max-width: 1023px) 80vw, 380px" />
              </div>
              {page.changes.testimonial && (
                <figure className={styles.quote}>
                  <blockquote className={styles.quoteText}>“{page.changes.testimonial.quote}”</blockquote>
                  <figcaption className={styles.quoteBy}>{page.changes.testimonial.by}</figcaption>
                </figure>
              )}
            </div>
            <div className={styles.changesBody}>
              <Eyebrow rule={false}>{page.changes.eyebrow}</Eyebrow>
              <h2 id="changes-title" className={styles.h2}>
                {page.changes.title}
              </h2>
              <ul className={styles.changesList}>
                {page.changes.items.map((it) => (
                  <li key={it.text}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/figma/icon-check-row.svg" alt="" width={24} height={24} />
                    <span>
                      {it.text}
                      <span className={styles.accent}>{it.accent}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {page.pricing && bundle && (
        <section id="pricing" className={styles.pricing} aria-labelledby="pricing-title">
          <div className={`wrap ${styles.pricingInner}`}>
            <header className={`${styles.centerHead} ${styles.pricingHead}`}>
              <Eyebrow rule={false}>{page.pricing.eyebrow}</Eyebrow>
              <h2 id="pricing-title" className={styles.h2}>
                {page.pricing.title}
              </h2>
            </header>
            <Suspense fallback={null}>
              <PathNotice />
            </Suspense>
            <div className={styles.plans}>
              <article className={`${styles.plan} ${styles.planMain}`}>
                <span className={styles.planTag}>{bundle.tag}</span>
                <h3 className={styles.planTitle}>{bundle.title}</h3>
                <p className={styles.planText}>{bundle.text}</p>
                <ul className={styles.planList}>
                  {bundle.includes.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <div className={styles.planSpacer} />
                <BundleForm path={slug} label={bundle.cta} className={styles.planCta} full />
              </article>
              <article className={styles.plan}>
                <h3 className={styles.planTitle}>{page.pricing.single.title}</h3>
                <p className={styles.planText}>{page.pricing.single.text}</p>
                <ul className={styles.planList}>
                  {page.pricing.single.includes.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <div className={styles.planSpacer} />
                {view.firstStepHref && (
  <CourseLanguageLink
    href={view.firstStepHref}
    languageHrefs={first?.languageHrefs}
    variant="secondary"
    className={styles.planCta}
  >
    {page.pricing.single.cta}
  </CourseLanguageLink>
)}
              </article>
            </div>
          </div>
        </section>
      )}

      {page.faq && page.faq.items.length > 0 && (
        <section className={styles.faq} aria-labelledby="faq-title">
          <div className={`wrap ${styles.faqInner}`}>
            <div className={styles.faqSide}>
              <Eyebrow rule={false}>{page.faq.eyebrow}</Eyebrow>
              <h2 id="faq-title" className={styles.h2}>
                {page.faq.title}
              </h2>
              <p className={styles.faqText}>
                More questions about the path? See the <Link href="/faqs">FAQ page</Link>.
              </p>
            </div>
            <div className={styles.faqList}>
              <Accordion items={page.faq.items} defaultOpen={0} />
            </div>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className={styles.related} aria-labelledby="related-title">
          <div className={`wrap ${styles.relatedInner}`}>
            <h2 id="related-title" className={styles.h2}>
              {page.related?.title ?? "Related paths"}
            </h2>
            <ul className={styles.relatedGrid}>
              {related.map((v) => (
                <li key={v.path.slug}>
                  <PathCard view={v} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {page.closing && (
        <section className={styles.closing} aria-labelledby="closing-title">
          <div className={`wrap ${styles.closingInner}`}>
            <h2 id="closing-title" className={styles.closingTitle}>
              {page.closing.titleLines.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </h2>
            <p className={styles.closingText}>{page.closing.text}</p>
            <div className={styles.closingActions}>
              {view.firstStepHref && (
                <ButtonLink href={view.firstStepHref} variant="primaryDark">
                  {hero.startLabel}
                </ButtonLink>
              )}
              {bundle && <BundleForm path={slug} label={bundle.cta} variant="secondaryDark" />}
            </div>
          </div>
        </section>
      )}

      <PromoTab page={`/learning-paths/${slug}`} />
    </AgeProvider>
    </HindiContent>
  );
}
