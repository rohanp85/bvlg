
import { NextResponse } from "next/server";
import { getCatalogue } from "@/lib/lms";

const allowedOrigins = [
  "http://localhost:3333",
  "https://brahm-varchas.sanity.studio",
];

function getCorsHeaders(origin: string | null) {
  const headers: Record<string, string> = {
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Cache-Control": "no-store",
    "Vary": "Origin",
  };

  if (origin && allowedOrigins.includes(origin)) {
    headers["Access-Control-Allow-Origin"] = origin;
  }

  return headers;
}

export async function GET(request: Request) {
  const headers = getCorsHeaders(request.headers.get("origin"));

  try {
    const { courses } = await getCatalogue();

    const result = courses.map((course) => ({
      id: course.id,
      title: course.title,
      slug: course.slug,
      stream: course.stream,
      format: course.formatLabel,
      image: course.image,
    }));

    return NextResponse.json(
      { courses: result },
      { headers }
    );
  } catch (error) {
    console.error("Sanity course selector error:", error);

    return NextResponse.json(
      { error: "Unable to load Vacademy courses." },
      { status: 500, headers }
    );
  }
}

export async function OPTIONS(request: Request) {
  return new NextResponse(null, {
    status: 204,
    headers: getCorsHeaders(request.headers.get("origin")),
  });
}
