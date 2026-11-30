/**
 * Footer newsletter signup. Per the dev notes the list lives in the email platform connected to
 * the LMS. Its API is not documented yet, so this handler validates input and reports that the
 * integration is unconfigured. The footer hides the form until NEWSLETTER_SIGNUP_URL is set.
 */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: Request) {
  let email: unknown;
  try {
    ({ email } = (await request.json()) as { email?: unknown });
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }
  if (typeof email !== "string" || email.length > 254 || !EMAIL.test(email)) {
    return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (!process.env.NEWSLETTER_SIGNUP_URL) {
    return Response.json({ error: "Newsletter signup is not available yet." }, { status: 503 });
  }
  // Blocked on Vacademy docs (see docs/lms-integration.md): the list endpoint is not known yet.
  return Response.json({ error: "Newsletter signup is not available yet." }, { status: 503 });
}
