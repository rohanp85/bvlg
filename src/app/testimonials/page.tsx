import type { Metadata } from "next";
import { StoriesGrid } from "@/components/testimonials/StoriesGrid";
import type { TestimonialView } from "@/components/testimonials/TestimonialCard";
import s from "@/components/testimonials/Testimonials.module.css";
import { VideoTestimonial } from "@/components/testimonials/VideoTestimonial";
import { StreamIcon } from "@/components/layout/StreamIcon";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ButtonLink } from "@/components/ui/Button";
import { getStream } from "@/content/streams";
import {
  DESIGN_FIXTURE_TESTIMONIALS,
  FEATURED_VIDEO,
  SHARE_LINKS,
  TESTIMONIALS,
  type Testimonial,
} from "@/content/testimonials";
import { fixturesAllowed, getCatalogue } from "@/lib/lms";
import { getLocalizedAlternates, getSiteLocale, HindiContent } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const isHindi = (await getSiteLocale()) === "hi";
  return {
    title: isHindi ? "शिक्षार्थियों के अनुभव" : "Testimonials",
    description: isHindi
      ? "जानें कि भारत का ज्ञान शिक्षार्थियों के जीवन में क्या परिवर्तन ला रहा है।"
      : "Learners share what changed when Bharat's knowledge became part of their lives.",
    alternates: await getLocalizedAlternates("/testimonials"),
  };
}

/** Testimonials (Figma 124:5803). */
export default async function TestimonialsPage() {
  const { courses } = await getCatalogue();
  const bySlug = new Map(courses.map((c) => [c.slug, c]));
  const source: Testimonial[] = TESTIMONIALS.length ? TESTIMONIALS : fixturesAllowed() ? DESIGN_FIXTURE_TESTIMONIALS : [];
  const view = (t: Omit<Testimonial, "highlight"> & { highlight?: boolean }): TestimonialView => {
    const c = bySlug.get(t.courseSlug);
    return {
      quote: t.quote,
      name: t.name,
      role: t.role,
      city: t.city,
      highlight: t.highlight,
      course: { title: c?.title ?? t.courseTitle, href: c ? `/courses/${c.slug}` : null, stream: c ? getStream(c.stream) : null },
    };
  };
  const items = source.map(view);
  const featured = FEATURED_VIDEO ? view(FEATURED_VIDEO) : null;

  return (
    <HindiContent>
    <>
      <section className={s.hero} aria-labelledby="t-title">
        <div className={`wrap ${s.heroInner}`}>
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "About Us", href: "/about" },
              { label: "Testimonials", href: "/testimonials" },
            ]}
          />
          <p className={s.eyebrow}>Testimonials</p>
          <h1 id="t-title" className={s.h1}>
            In their own words.
          </h1>
          <p className={s.lead}>Learners share what changed when Bharat&apos;s knowledge became part of their lives.</p>
        </div>
      </section>

      {FEATURED_VIDEO && featured && (
        <section className={s.featured} aria-labelledby="featured-title">
          <div className={`wrap ${s.featuredInner}`}>
            <VideoTestimonial
              poster={FEATURED_VIDEO.poster}
              videoUrl={FEATURED_VIDEO.videoUrl}
              captionsUrl={FEATURED_VIDEO.captionsUrl}
              duration={FEATURED_VIDEO.duration}
              label={`${featured.name}, ${featured.role}`}
            />
            <figure className={s.featuredCopy}>
              <p id="featured-title" className={s.eyebrow}>
                Featured story
              </p>
              <blockquote className={s.featuredQuote}>“{featured.quote}”</blockquote>
              <figcaption>
                <span className={s.name}>{featured.name}</span>
                <span className={s.role}>
                  {featured.role}  ·  {featured.city}
                </span>
              </figcaption>
              <span className={s.tag}>
                {featured.course.stream && <StreamIcon stream={featured.course.stream} size={22.4} />}
                <span>{featured.course.title}</span>
              </span>
            </figure>
          </div>
        </section>
      )}

      <section className={s.stories} aria-labelledby="stories-title">
        <div className={`wrap ${s.storiesInner}`}>
          <h2 id="stories-title" className={s.h2}>
            Stories from our learners
          </h2>
          {items.length > 0 ? (
            <StoriesGrid items={items} />
          ) : (
            <p className={s.empty}>
              We are gathering our learners&apos; stories, with their permission. They will appear here soon. Have you
              learned with us? We would love to hear from you.
            </p>
          )}
        </div>
      </section>

      <section className={s.share} aria-label="Share your experience">
        <div className={`wrap ${s.shareInner}`}>
          <div className={s.panel}>
            <p className={s.panelEyebrow}>Have you learned with us?</p>
            <h2 className={s.panelTitle}>Share your experience</h2>
            <p className={s.panelText}>
              Your story can help another family take its first step. Write a few lines, or record a short video.
            </p>
            <div className={s.panelActions}>
              <ButtonLink href={SHARE_LINKS.write}>Write a testimonial</ButtonLink>
              <ButtonLink href={SHARE_LINKS.video} variant="secondary">
                Record a video
              </ButtonLink>
            </div>
          </div>
          <div className={`${s.panel} ${s.panelDark}`}>
            <p className={s.panelEyebrow}>Your turn</p>
            <h2 className={s.panelTitle}>Begin your own story</h2>
            <p className={s.panelText}>Start free with an Introduction, in English or Hindi.</p>
            <div className={s.panelActions}>
              <ButtonLink href="/courses" variant="primaryDark">
                Explore courses
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
    </HindiContent>
  );
}
