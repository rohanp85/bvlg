/**
 * Course series / learning-path step order (CMS-managed; dev notes: "journey order from CMS").
 * Step slugs point at LMS course pages. A step whose course is not in the catalogue yet is shown
 * but not linked.
 */
export interface SeriesStep {
  /** Chip text after the number, e.g. "Basic premise" */
  label: string;
  slug: string;
}

export interface Series {
  slug: string;
  name: string;
  /** Learning path page for the whole series, if any */
  pathHref?: string;
  steps: SeriesStep[];
}

export const SERIES: Series[] = [
  {
    slug: "holistic-parenting",
    name: "Holistic Parenting",
    pathHref: "/learning-paths/holistic-parenting",
    steps: [
      { label: "Introduction", slug: "holistic-parenting-introduction" },
      { label: "Basic premise", slug: "holistic-parenting-basic-premise" },
      { label: "0 to 5 years", slug: "holistic-parenting-0-to-5-years" },
      { label: "6 to 10 years", slug: "holistic-parenting-6-to-10-years" },
      { label: "11 to 15 years", slug: "holistic-parenting-11-to-15-years" },
      { label: "16 to 20 years", slug: "holistic-parenting-16-to-20-years" },
    ],
  },
];

export function findSeriesForCourse(slug: string): { series: Series; index: number } | null {
  for (const series of SERIES) {
    const index = series.steps.findIndex((s) => s.slug === slug);
    if (index >= 0) return { series, index };
  }
  return null;
}
