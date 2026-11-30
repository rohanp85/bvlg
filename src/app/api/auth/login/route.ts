import type { NextRequest } from "next/server";

/**
 * Header "Login" → Vacademy (LMS) login, returning to the current page (dev notes nav map).
 *
 * The LMS login URL and its return-parameter name are not documented yet, so both are
 * configuration. Until they are set this route answers 503 instead of guessing a URL.
 */
export function GET(request: NextRequest) {
  const loginUrl = process.env.LMS_LOGIN_URL;
  const returnParam = process.env.LMS_LOGIN_RETURN_PARAM;
  const site = process.env.NEXT_PUBLIC_SITE_URL;

  const rawReturn = request.nextUrl.searchParams.get("returnTo") ?? "/";
  // Only same-site relative paths may be used as a return target (prevents open redirects).
  const returnTo = rawReturn.startsWith("/") && !rawReturn.startsWith("//") ? rawReturn : "/";

  if (!loginUrl) {
    return new Response("Learner login is not configured yet (LMS_LOGIN_URL is not set).", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8", "Retry-After": "3600" },
    });
  }

  const target = new URL(loginUrl);
  if (returnParam && site) {
    target.searchParams.set(returnParam, new URL(returnTo, site).toString());
  }
  return Response.redirect(target, 302);
}
