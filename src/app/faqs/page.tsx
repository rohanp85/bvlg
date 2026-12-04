import type { Metadata } from "next";
import { Suspense } from "react";
import { headers } from "next/headers";
import { FaqBrowser, FaqBrowserWithParams } from "@/components/faqs/FaqBrowser";
import { HelpBand } from "@/components/ui/HelpBand";
import { FAQ_GROUPS, type FaqGroup } from "@/content/faqs";
import { getCatalogue } from "@/lib/lms";
import { translateFaqGroupsToHindi } from "@/lib/i18n/server";

export const metadata: Metadata = {
  title: "FAQs",
  description: "Answers about Brahm Varchas courses, learning paths, payments, refunds, your account and workshops for institutions.",
  alternates: { canonical: "/faqs" },
};

/** FAQs (Figma 124:6119). */
export default async function FaqsPage() {
  const { courses } = await getCatalogue();
  const free = courses
    .filter((c) => c.priceInr === 0)
    .sort((a, b) => a.popularityRank - b.popularityRank)
    .map((c) => `[${c.title}](/courses/${c.slug})`);
  const list = free.length > 1 ? `${free.slice(0, -1).join(", ")} and ${free[free.length - 1]}` : free[0];

  let groups: FaqGroup[] = FAQ_GROUPS.map((g) =>
    g.id === "courses" && list
      ? {
          ...g,
          items: [
            g.items[0],
            {
              q: "Are there free courses?",
              a: `Yes. Free items include ${list}. See them all on the [Courses page](/courses?price=free).`,
            },
            ...g.items.slice(1),
          ],
        }
      : g,
  );

  const requestHeaders = await headers();
  if (requestHeaders.get("x-site-locale") === "hi") {
    groups = await translateFaqGroupsToHindi(groups);
  }

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: groups.flatMap((g) =>
      g.items.map((it) => ({
        "@type": "Question",
        name: it.q,
        acceptedAnswer: { "@type": "Answer", text: it.a.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") },
      })),
    ),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <Suspense fallback={<FaqBrowser groups={groups} initialQuery="" />}>
        <FaqBrowserWithParams groups={groups} />
      </Suspense>
      <HelpBand
        title="Still have a question?"
        text="Ask Chetan, our AI assistant, or write to our team."
        lead="large"
        primary={{ label: "Contact us", href: "/contact", arrow: false }}
        secondaryFirst
        secondary={{ label: "Explore courses", href: "/courses" }}
      />
    </>
  );
}
