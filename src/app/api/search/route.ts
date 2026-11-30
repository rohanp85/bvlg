
import { NextRequest, NextResponse } from "next/server";
import { getCatalogue } from "@/lib/lms";

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q")?.trim() ?? "";

  if (query.length < 2) {
    return NextResponse.json({ results: [] });
  }

  try {
    const { courses } = await getCatalogue();

    const terms = query
      .toLocaleLowerCase()
      .split(/\s+/)
      .filter(Boolean);

    const results = courses
      .map((course) => {
        const searchableText = [
          course.title,
          course.summary,
          course.stream,
          course.formatLabel,
          ...course.categories,
          ...course.languages,
        ]
          .join(" ")
          .toLocaleLowerCase();

        const score = terms.reduce(
          (total, term) =>
            total + (searchableText.includes(term) ? 1 : 0),
          0,
        );

        return { course, score };
      })
      .filter(({ score }) => score === terms.length)
      .sort((a, b) => b.score - a.score)
      .slice(0, 10)
      .map(({ course }) => ({
        title: course.title,
        summary: course.summary,
        slug: course.slug,
        stream: course.stream,
        format: course.formatLabel,
      }));

    return NextResponse.json({ results });
  } catch (error) {
    console.error("[search] Catalogue search failed:", error);

    return NextResponse.json(
      { error: "Search is temporarily unavailable." },
      { status: 500 },
    );
  }
}
