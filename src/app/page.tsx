import type { Metadata } from "next";

import { AppBanner } from "@/components/home/AppBanner";
import { BeginPillars } from "@/components/home/BeginPillars";
import { DiscoverBharat } from "@/components/home/DiscoverBharat";
import { ExploreKnowledge } from "@/components/home/ExploreKnowledge";
import { FeaturedPath } from "@/components/home/FeaturedPath";
import { Hero } from "@/components/home/Hero";
import { MemberBand } from "@/components/home/MemberBand";
import { MoreThanCourses } from "@/components/home/MoreThanCourses";
import { Staircase } from "@/components/home/Staircase";
import { StartLearning } from "@/components/home/StartLearning";
import {
  DISCOVER_BOTTOM,
  DISCOVER_FEATURE,
  DISCOVER_SIDE,
  FEATURED_PATH,
  FORMATS,
  HERO_STATS,
  PILLARS,
} from "@/content/home";
import { SITE } from "@/content/site";
import { HOME_STREAM_ORDER, getStream } from "@/content/streams";
import { getHomeFeaturedCourses } from "@/lib/lms";
import { getLocalizedAlternates, getSiteLocale } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const isHindi = (await getSiteLocale()) === "hi";
  return {
    title: isHindi ? "ब्रह्मवर्चस — आज के लिए भारतीय ज्ञान परंपराएँ" : "Brahm Varchas — Indian Knowledge Systems, made for today",
    description: isHindi
      ? "भारतीय ज्ञान परंपराओं पर आधारित पाठ्यक्रमों, अध्ययन यात्राओं और ज्ञान संसाधनों का अन्वेषण करें।"
      : SITE.description,
    alternates: await getLocalizedAlternates("/"),
  };
}

export default async function HomePage() {
  const featured = await getHomeFeaturedCourses();

  const canFilter = featured.courses.some((course) => course.tags.length > 0);

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    slogan: SITE.tagline,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(orgJsonLd),
        }}
      />

      <Hero stats={HERO_STATS} />

      <BeginPillars cards={PILLARS} />

      <StartLearning
        courses={featured.courses}
        showFilters={canFilter}
      />

      <ExploreKnowledge streams={HOME_STREAM_ORDER.map(getStream)} />

      <FeaturedPath path={FEATURED_PATH} />

      <Staircase />

      <DiscoverBharat
        feature={DISCOVER_FEATURE}
        side={DISCOVER_SIDE}
        bottom={DISCOVER_BOTTOM}
      />

      <MoreThanCourses items={FORMATS} />

      <AppBanner />

      <MemberBand />
    </>
  );
}
