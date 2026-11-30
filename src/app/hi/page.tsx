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

export const metadata: Metadata = {
  title: "ब्रह्म वर्चस — भारतीय ज्ञान परंपरा",
  description: "भारतीय ज्ञान प्रणालियों के पाठ्यक्रम, शिक्षण पथ और संसाधन।",
  alternates: { canonical: "/hi", languages: { en: "/", hi: "/hi" } },
};

/**
 * Keep the Hindi home page free of build-time translation API calls.
 * The shared HindiPageTranslator localizes rendered copy in the browser and
 * caches successful results for repeat visits. This keeps static generation
 * deterministic and prevents dozens of simultaneous Sarvam requests.
 */
export default async function HindiHomePage() {
  const featured = await getHomeFeaturedCourses();

  const staircaseSteps = [
    { title: "Conceptual depth", text: "Identify the civilisational knowledge pillars." },
    { title: "Interdisciplinary learning", text: "Structure them into six knowledge streams." },
    { title: "Application-oriented education", text: "Turn knowledge into learning you can live." },
  ];

  const memberBenefits = [
    { title: "LEARN ANYTIME", text: "Courses and learning paths" },
    { title: "EXPLORE KNOWLEDGE", text: "Resources rooted in Indian Knowledge Systems" },
    { title: "JOIN THE COMMUNITY", text: "Be part of a growing learning movement" },
  ];

  return (
    <div lang="hi">
      <Hero stats={HERO_STATS} copy={{
        eyebrow: "INDIAN KNOWLEDGE SYSTEMS",
        lines: ["Knowledge that connects Bharatiya thought with contemporary life."],
        lead: "Explore structured learning across education, health, civilisation, texts, skills and the many dimensions of Bharat.",
        cta: "Explore Courses",
      }} />
      <BeginPillars cards={PILLARS} copy={{
        title: "Where would you like to begin?",
        lead: "Explore knowledge based on what you want to learn, understand or improve.",
      }} />
      <StartLearning courses={featured.courses} showFilters={featured.courses.some((course) => course.tags.length > 0)} copy={{
        eyebrow: "FEATURED COURSES",
        title: "Start Learning",
        lead: "Explore courses designed to help you discover, understand and apply knowledge from Indian Knowledge Systems.",
        filters: ["All", "Popular", "New", "For Beginners"],
        all: "View All Courses",
        empty: "Courses will appear here shortly.",
        noMatch: "No courses match this filter yet.",
        hindi: true,
      }} />
      <ExploreKnowledge streams={HOME_STREAM_ORDER.map(getStream)} copy={{
        eyebrow: "KNOWLEDGE STREAMS",
        title: "Explore the Knowledge",
        lead: "Discover Indian Knowledge Systems through structured learning across subjects, traditions, sciences, texts, skills and ways of living.",
        explore: "Explore",
      }} />
      <FeaturedPath path={FEATURED_PATH} copy={{
        title: "Featured Learning Path",
        lead: "Dive deep into a curated learning sequence designed for transformative growth.",
        explore: "Explore",
      }} />
      <Staircase copy={{
        eyebrow: "OUR EDUCATIONAL FRAMEWORK",
        title: "The Brahm Varchas way of learning",
        lead: "Three steps, from knowledge to life.",
        begin: "You begin here",
        learner: "THE LEARNER DEVELOPS",
        result: "Vitality · Clarity · Strength · Purpose",
        stepLabel: "STEP",
        steps: staircaseSteps,
      }} />
      <DiscoverBharat feature={DISCOVER_FEATURE} side={DISCOVER_SIDE} bottom={DISCOVER_BOTTOM} copy={{
        title: "Discover Bharat",
        lead: "Explore the architecture, texts, sciences, traditions, people and stories that shaped Bharat.",
      }} />
      <MoreThanCourses items={FORMATS} copy={{
        title: "More than Courses",
        cta: "Explore Resources",
      }} />
      <AppBanner
        eyebrow="BRAHM VARCHAS APP"
        title="Brahm Varchas, now in your pocket."
        text="Take your courses, learning paths and live sessions with you, in English or Hindi."
        comingSoon="Coming soon"
      />
      <MemberBand copy={{
        eyebrow: "JOIN THE JOURNEY",
        title: "Become a Brahm Varchas Member",
        lead: "Unlock unlimited access to courses, learning paths, and knowledge resources. Support authentic Indian Knowledge Systems education.",
        membership: "Explore Membership",
        knowledge: "Explore Knowledge",
        benefits: memberBenefits,
      }} />
    </div>
  );
}
