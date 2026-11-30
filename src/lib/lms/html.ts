/**
 * Vacademy returns sanitised HTML for descriptions, FAQ answers and bios. The course page renders
 * plain text in the designed typography, so HTML is reduced to paragraphs / list items here
 * (no HTML is injected into the page).
 */
const ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  "#39": "'",
};

function decode(s: string): string {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) =>
      String.fromCodePoint(parseInt(h, 16)),
    )
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z#0-9]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m);
}

const clean = (s: string) =>
  decode(s.replace(/<[^>]*>/g, ""))
    .replace(/\s+/g, " ")
    .trim();

/** Block-level chunks (paragraphs, headings, list items) as plain text. */
export function htmlToParagraphs(html: string | null | undefined): string[] {
  if (!html) return [];
  return html
    .replace(/<br\s*\/?>/gi, "\n")
    .split(/<\/(?:p|h[1-6]|li|div|blockquote)>|\n{2,}/i)
    .map(clean)
    .filter(Boolean);
}

/** List items if the HTML has a list, otherwise its paragraphs. */
export function htmlToItems(html: string | null | undefined): string[] {
  if (!html) return [];
  const items = [...html.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)]
    .map((m) => clean(m[1]))
    .filter(Boolean);
  return items.length ? items : htmlToParagraphs(html);
}

export const htmlToText = (html: string | null | undefined) =>
  htmlToParagraphs(html).join("\n\n");

/** Paragraphs from plain text (blank-line separated). */
export const textToParagraphs = (text: string | null | undefined) =>
  (text ?? "")
    .split(/\n\s*\n/)
    .map((p) => p.replace(/\s+/g, " ").trim())
    .filter(Boolean);
