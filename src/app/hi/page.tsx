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
import { DISCOVER_BOTTOM, DISCOVER_FEATURE, DISCOVER_SIDE, FEATURED_PATH, FORMATS, HERO_STATS, PILLARS } from "@/content/home";
import { HOME_STREAM_ORDER, getStream } from "@/content/streams";
import { getHomeFeaturedCourses } from "@/lib/lms";
import { translateToHindi } from "@/lib/translation/sarvam";

export const metadata: Metadata = {
  title: "ब्रह्म वर्चस — भारतीय ज्ञान परंपरा",
  description: "भारतीय ज्ञान प्रणालियों के पाठ्यक्रम, शिक्षण पथ और संसाधन।",
  alternates: { canonical: "/hi", languages: { en: "/", hi: "/hi" } },
};

async function translateStrings<T extends string>(values: readonly T[]): Promise<string[]> {
  return Promise.all(values.map((value) => translateToHindi(value)));
}

export default async function HindiHomePage() {
  const featured = await getHomeFeaturedCourses();

  const [hero, pillarsHead, learning, knowledge, pathHead, discoverHead, formatsHead] = await Promise.all([
    translateStrings([
      "INDIAN KNOWLEDGE SYSTEMS",
      "Knowledge that connects Bharatiya thought with contemporary life.",
      "Explore structured learning across education, health, civilisation, texts, skills and the many dimensions of Bharat.",
      "Explore Courses",
    ]),
    translateStrings(["Where would you like to begin?", "Explore knowledge based on what you want to learn, understand or improve."]),
    translateStrings(["FEATURED COURSES", "Start Learning", "Explore courses designed to help you discover, understand and apply knowledge from Indian Knowledge Systems.", "All", "Popular", "New", "For Beginners", "View All Courses", "Courses will appear here shortly.", "No courses match this filter yet."]),
    translateStrings(["KNOWLEDGE STREAMS", "Explore the Knowledge", "Discover Indian Knowledge Systems through structured learning across subjects, traditions, sciences, texts, skills and ways of living.", "Explore"]),
    translateStrings(["Featured Learning Path", "Dive deep into a curated learning sequence designed for transformative growth.", "Explore"]),
    translateStrings(["Discover Bharat", "Explore the architecture, texts, sciences, traditions, people and stories that shaped Bharat."]),
    translateStrings(["More than Courses", "Explore Resources"]),
  ]);

  const [stats, pillars, courses, streams, path, discoverFeature, discoverSide, discoverBottom, formats] = await Promise.all([
    Promise.all(HERO_STATS.map(async (item) => ({ ...item, label: await translateToHindi(item.label) }))),
    Promise.all(PILLARS.map(async (item) => ({
      ...item,
      title: await translateToHindi(item.title),
      links: await Promise.all(item.links.map(async (link) => ({ ...link, label: await translateToHindi(link.label) }))),
    }))),
    Promise.all(featured.courses.map(async (course) => ({
      ...course,
      title: await translateToHindi(course.title),
      summary: await translateToHindi(course.summary),
    }))),
    Promise.all(HOME_STREAM_ORDER.map(getStream).map(async (stream) => ({
      ...stream,
      labelEn: await translateToHindi(stream.labelEn),
      homeBlurb: await translateToHindi(stream.homeBlurb),
    }))),
    (async () => ({
      ...FEATURED_PATH,
      eyebrow: await translateToHindi(FEATURED_PATH.eyebrow),
      title: await translateToHindi(FEATURED_PATH.title),
      description: await translateToHindi(FEATURED_PATH.description),
      stats: await Promise.all(FEATURED_PATH.stats.map(async (item) => ({ ...item, label: await translateToHindi(item.label) }))),
      stages: await Promise.all(FEATURED_PATH.stages.map(async (item) => ({
        ...item,
        kicker: await translateToHindi(item.kicker),
        title: await translateToHindi(item.title),
        subtitle: item.subtitle ? await translateToHindi(item.subtitle) : undefined,
      }))),
    }))(),
    (async () => ({ ...DISCOVER_FEATURE, title: await translateToHindi(DISCOVER_FEATURE.title), alt: await translateToHindi(DISCOVER_FEATURE.alt) }))(),
    Promise.all(DISCOVER_SIDE.map(async (item) => ({ ...item, title: await translateToHindi(item.title), label: item.label ? await translateToHindi(item.label) : undefined }))),
    Promise.all(DISCOVER_BOTTOM.map(async (item) => ({ ...item, title: await translateToHindi(item.title), label: item.label ? await translateToHindi(item.label) : undefined }))),
    Promise.all(FORMATS.map(async (item) => ({ ...item, title: await translateToHindi(item.title), text: await translateToHindi(item.text) }))),
  ]);

  return (
    <div lang="hi">
      <Hero stats={stats} copy={{ eyebrow: hero[0], lines: [hero[1]], lead: hero[2], cta: hero[3] }} />
      <BeginPillars cards={pillars} copy={{ title: pillarsHead[0], lead: pillarsHead[1] }} />
      <StartLearning courses={courses} showFilters={featured.courses.some((course) => course.tags.length > 0)} copy={{
        eyebrow: learning[0], title: learning[1], lead: learning[2], filters: learning.slice(3, 7),
        all: learning[7], empty: learning[8], noMatch: learning[9], hindi: true,
      }} />
      <ExploreKnowledge streams={streams} copy={{ eyebrow: knowledge[0], title: knowledge[1], lead: knowledge[2], explore: knowledge[3] }} />
      <FeaturedPath path={path} copy={{ title: pathHead[0], lead: pathHead[1], explore: pathHead[2] }} />
      <Staircase />
      <DiscoverBharat feature={discoverFeature} side={discoverSide} bottom={discoverBottom} copy={{ title: discoverHead[0], lead: discoverHead[1] }} />
      <MoreThanCourses items={formats} copy={{ title: formatsHead[0], cta: formatsHead[1] }} />
      <AppBanner />
      <MemberBand />
    </div>
  );
}
