/** Display helpers that are safe on both server and client. */

/** ₹ price in Indian grouping, or "Free" for 0. */
export function formatInr(priceInr: number): string {
  if (priceInr <= 0) return "Free";
  return `₹${priceInr.toLocaleString("en-IN")}`;
}

/**
 * Price line for a catalogue course: "Free", "₹551", "From ₹251", or — when the LMS gives no price —
 * "Coming soon" (not on sale yet) / "See price" (institute hides prices; the course page links to the LMS).
 */
export function coursePrice(course: {
  priceInr: number | null;
  priceFrom?: boolean;
  availability?: string;
}): string {
  if (course.priceInr === null) {
    return course.availability && course.availability !== "available" ? "Coming soon" : "See price";
  }
  const base = formatInr(course.priceInr);
  return course.priceFrom && course.priceInr > 0 ? `From ${base}` : base;
}

/** Free means an actual price of 0, never "unknown". */
export const isFree = (course: { priceInr: number | null }) => course.priceInr === 0;

/**
 * LMS images are absolute URLs on Vacademy's storage. They are served as-is (no Next.js optimiser),
 * so the site does not need to whitelist a host that has not been confirmed.
 */
export const isRemote = (src: string) => /^https?:\/\//.test(src);

/** "English & Hindi", "Hindi", "English" from catalogue language codes. */
export function languagesLabel(languages: string[]): string {
  const has = (l: string) => languages.includes(l);
  if (has("en") && has("hi")) return "English & Hindi";
  if (has("hi")) return "Hindi";
  if (has("en")) return "English";
  return "";
}
