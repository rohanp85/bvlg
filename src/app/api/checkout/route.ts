import { PATH_PAGES } from "@/content/path-pages";
import { getPath } from "@/content/paths";
import { getCatalogCourse } from "@/lib/lms";

/**
 * Enrol / Order now / Get the full path → LMS checkout (website-owned route; dev notes: "LMS
 * enrolment (login/register first if needed), then course player"; "'Get the full path' maps to one
 * bundle product in the LMS").
 *
 * - The course or path is looked up server-side; nothing the browser sends (price, access) is trusted.
 * - Courses: Vacademy's catalogue gives each course a hosted page (`url`) where enrolment, cart and
 *   checkout happen; the learner is sent there exactly as returned (the query string selects the
 *   edition). Courses without one (design fixtures, or no course page address set in Vacademy) fall
 *   back to LMS_CHECKOUT_URL_TEMPLATE if it is set.
 * - Learning-path bundles: Vacademy's catalogue API has no bundle product yet, so "Get the full path"
 *   uses LMS_CHECKOUT_URL_TEMPLATE with the bundle id from the CMS, if both exist.
 * - Otherwise the learner is sent back with a clear "enrolment not open yet" notice — never a fake
 *   success. A redirect to checkout is not proof of payment; enrolment is confirmed by the LMS.
 *
 * LMS_CHECKOUT_URL_TEMPLATE example: https://learn.example.com/checkout?course={lmsCourseId}&return={returnUrl}
 */
const SLUG = /^[A-Za-z0-9_-]{1,120}$/;

/** Only https URLs leave the site. */
function safeHttps(url: string | null | undefined): URL | null {
  if (!url) return null;
  try {
    const u = new URL(url);
    return u.protocol === "https:" ? u : null;
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  const form = await request.formData().catch(() => null);
  const slug = String(form?.get("slug") ?? "");
  const pathSlug = String(form?.get("path") ?? "");
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? new URL(request.url).origin;
  const template = process.env.LMS_CHECKOUT_URL_TEMPLATE;

  let lmsId: string | undefined;
  let back: URL;
  let anchor: string;

  if (pathSlug) {
    if (!SLUG.test(pathSlug) || !getPath(pathSlug)) return new Response("Unknown learning path.", { status: 404 });
    lmsId = PATH_PAGES[pathSlug]?.pricing?.bundle.lmsBundleId;
    back = new URL(`/learning-paths/${pathSlug}`, site);
    anchor = "pricing";
  } else {
    if (!SLUG.test(slug)) return new Response("Unknown course.", { status: 400 });
    const course = await getCatalogCourse(slug);
    if (!course) return new Response("Unknown course.", { status: 404 });
    const hosted = safeHttps(course.enrolUrl);
    if (hosted) return Response.redirect(hosted, 303);
    lmsId = course.id || undefined;
    back = new URL(`/courses/${course.slug}`, site);
    anchor = "enrol";
  }

  if (!template || !lmsId) {
    back.searchParams.set("enrol", "unavailable");
    back.hash = anchor;
    return Response.redirect(back, 303);
  }

  const target = new URL(
    template
      .replace("{lmsCourseId}", encodeURIComponent(lmsId))
      .replace("{returnUrl}", encodeURIComponent(back.toString())),
  );
  if (target.protocol !== "https:") {
    return new Response("Checkout is misconfigured.", { status: 500 });
  }
  return Response.redirect(target, 303);
}
