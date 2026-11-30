import "server-only";

/** Small in-memory rate limit for the public forms (single Node process on the VPS). */
const hits = new Map<string, number[]>();

/** Visitor IP as set by the reverse proxy (first x-forwarded-for entry, else x-real-ip). */
export function clientIp(request: Request): string | undefined {
  return (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || request.headers.get("x-real-ip") || undefined;
}

export function rateLimited(request: Request, max = 5, windowMs = 10 * 60 * 1000): boolean {
  const ip = clientIp(request) ?? "local";
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > max;
}
