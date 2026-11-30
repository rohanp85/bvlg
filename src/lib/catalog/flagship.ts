/**
 * Fills the CMS flagship slides with live prices from the catalogue. A slide whose `priceSlug` course
 * is not in the catalogue is hidden, so no placeholder price can reach visitors.
 */
import type { FlagshipSlide } from "@/content/courses";
import { coursePrice } from "@/lib/format";
import type { CatalogCourse } from "@/lib/lms/types";

export interface FlagshipSlideView extends Omit<FlagshipSlide, "steps"> {
  steps: Array<{ title: string; note: string; free?: boolean }>;
}

export function resolveFlagship(slides: FlagshipSlide[], courses: CatalogCourse[]): FlagshipSlideView[] {
  const bySlug = new Map(courses.map((c) => [c.slug, c]));
  return slides.flatMap((slide) => {
    const main = slide.priceSlug ? bySlug.get(slide.priceSlug) : undefined;
    if (slide.priceSlug && !main) return [];
    const cta = !main
      ? slide.cta
      : main.priceInr === null
        ? { ...slide.cta, label: "View course" }
        : { ...slide.cta, label: slide.cta.label.replace("{price}", coursePrice(main)) };
    const steps = slide.steps.map((st) => {
      if (!st.slug) return { title: st.title, note: st.note ?? "", free: st.free };
      const c = bySlug.get(st.slug);
      return c
        ? { title: st.title, note: coursePrice(c), free: c.priceInr === 0 }
        : { title: st.title, note: "Coming soon" };
    });
    return [{ ...slide, cta, steps }];
  });
}
