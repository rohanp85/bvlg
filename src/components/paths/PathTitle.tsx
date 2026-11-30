import type { LearningPath } from "@/content/paths";

/** Path title with Devanagari parts marked lang="hi" (Noto Sans Devanagari via :lang(hi)). */
export function PathTitle({ path }: { path: LearningPath }) {
  return (
    <>
      {path.title.map((part, i) =>
        part.hi ? (
          <span key={i} lang="hi">
            {part.text}
          </span>
        ) : (
          <span key={i} style={{ whiteSpace: "pre-wrap" }}>
            {part.text}
          </span>
        ),
      )}
    </>
  );
}
