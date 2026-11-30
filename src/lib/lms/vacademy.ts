import "server-only";

/**
 * Vacademy Catalogue API client (https://docs.vacademy.io, OpenAPI 3.1, v1).
 *
 * - Base URL `https://api.vacademy.ai/catalog/v1`; publishable key (`vak_pub_…`) in `X-API-Key`.
 * - Reads need `catalog:read`; `POST /leads` needs `leads:write` (dashboard keys have both).
 * - Called from the server only (no `Origin` header), so no website verification is needed and the
 *   key never reaches the browser.
 * - Reads are cacheable for 60 s on Vacademy's side; this site caches them with `cacheLife` in
 *   `./index.ts`. Limits: 1,200 req/min per key; leads 30/min per key and 5/min per key + visitor IP.
 */

export const DEFAULT_BASE_URL = "https://api.vacademy.ai/catalog/v1";

export interface VacademyConfig {
  baseUrl: string;
  apiKey: string;
}

export function readVacademyConfig(): VacademyConfig | null {
  const apiKey = process.env.VACADEMY_CATALOG_KEY?.trim();
  if (!apiKey) return null;
  const baseUrl = (process.env.VACADEMY_API_BASE_URL?.trim() || DEFAULT_BASE_URL).replace(/\/+$/, "");
  return { baseUrl, apiKey };
}

export function isVacademyConfigured(): boolean {
  return readVacademyConfig() !== null;
}

/* ------------------------------------------------------------------ */
/* API shapes (from the OpenAPI spec)                                   */
/* ------------------------------------------------------------------ */

export type VacAvailability = "available" | "coming_soon" | "not_started" | "closed";

export interface VacLanguage {
  code: string;
  label: string;
}
export interface VacFormat {
  key: string;
  label: string;
}
export interface VacPlace {
  slug: string;
  label: string;
}
export interface VacPrice {
  /** Major units (rupees for INR); 0 when free */
  amount: number;
  compare_at_amount: number | null;
  currency: string | null;
  is_free: boolean;
  /** Versions on sale have different prices: show "From" the lowest */
  varies: boolean;
}
export interface VacVariant {
  package_session_id: string;
  enroll_invite_id: string | null;
  level: string | null;
  language: VacLanguage | null;
  url: string | null;
  availability: VacAvailability;
  price: Omit<VacPrice, "varies"> | null;
}
export interface VacCourseSummary {
  id: string;
  title: string;
  subtitle: string | null;
  image_url: string | null;
  /** Hosted course page (enrolment, cart and checkout). Use exactly as returned. */
  url: string | null;
  formats: VacFormat[];
  stream: VacPlace | null;
  category: VacPlace | null;
  languages: VacLanguage[];
  tags: string[];
  level: string | null;
  availability: VacAvailability;
  price_visible: boolean;
  /** null when prices are hidden or the course is not on sale */
  price: VacPrice | null;
  instructors: Array<{ name: string; image_url: string | null }>;
  rating: number | null;
  created_at: string | null;
  variants: VacVariant[];
}
export interface VacCourseDetail extends VacCourseSummary {
  description_html: string | null;
  description_text: string | null;
  about_html: string | null;
  about_text: string | null;
  why_learn_html: string | null;
  who_should_learn_html: string | null;
  mode: "self_paced" | "live" | null;
    duration_minutes?: number | null;
  faqs: Array<{ question: string; answer_html: string | null }>;
  preview_video: {
    kind: "youtube" | "vimeo" | "url";
    id?: string;
    url?: string;
    embed_url: string | null;
  } | null;
  authors: Array<{
    name: string;
    subtitle: string | null;
    bio_html: string | null;
    image_url: string | null;
  }>;
  series: {
    name: string;
    steps: Array<{
      course_id: string;
      title: string;
      url: string | null;
      current: boolean;
    }>;
  } | null;
  seo: {
    title: string;
    description: string | null;
    image_url: string | null;
    canonical_url: string | null;
  };
  structured_data: Record<string, unknown>;
}
export interface VacOutline {
  levels: Array<{
    package_session_id: string;
    level: string | null;
    subjects: Array<{
      id: string;
      name: string | null;
      modules: Array<{
        id: string;
        name: string | null;
        chapters: Array<{
          id: string;
          name: string | null;
          slides?: Array<{
            id: string;
            name: string;
            type: string | null;
          }>;
        }>;
      }>;
    }>;
  }>;
}
export interface VacCategory {
  slug: string;
  label: string;
  subtitle: string | null;
  image_url: string | null;
  coming_soon: boolean;
  course_count: number;
}
export interface VacStream extends VacCategory {
  accent_color: string | null;
  categories: VacCategory[];
}
export interface VacSite {
  institute: { id: string; name: string | null; logo_url: string | null };
  course_base_url: string | null;
  languages: VacLanguage[];
  formats: VacFormat[];
  currency: string | null;
  price_visible: boolean;
}
export interface VacLearningPathSummary {
  code: string;
  name: string;
  stream_slug: string | null;
  image_url: string | null;
  step_count: number;
}
export interface VacLearningPath {
  code: string;
  name: string;
  description_html: string | null;
  steps: Array<{ position: number; course: VacCourseSummary }>;
}
export interface VacLeadRequest {
  full_name: string;
  email: string;
  phone?: string;
  message?: string;
  course_id?: string;
  campaign_id?: string;
  source?: string;
  custom_fields?: Record<string, string | number | boolean | null>;
}

/* ------------------------------------------------------------------ */
/* Transport                                                            */
/* ------------------------------------------------------------------ */

export class VacademyError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
    readonly requestId?: string,
    readonly details?: Record<string, unknown>,
  ) {
    super(`Vacademy ${status} ${code}: ${message}${requestId ? ` (request ${requestId})` : ""}`);
    this.name = "VacademyError";
  }
}

type Query = Record<string, string | number | undefined | null>;

async function request<T>(
  config: VacademyConfig,
  path: string,
  {
    query,
    method = "GET",
    body,
    headers,
  }: {
    query?: Query;
    method?: "GET" | "POST";
    body?: unknown;
    headers?: Record<string, string>;
  } = {},
): Promise<{ status: number; data: T }> {
  const url = new URL(`${config.baseUrl}${path}`);
  for (const [k, v] of Object.entries(query ?? {})) {
    if (v !== undefined && v !== null && v !== "") url.searchParams.set(k, String(v));
  }
  const res = await fetch(url, {
    method,
    headers: {
      "X-API-Key": config.apiKey,
      Accept: "application/json",
      ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
    // Caching is done by the callers ("use cache"); leads must never be cached.
    cache: "no-store",
    signal: AbortSignal.timeout(method === "POST" ? 10_000 : 15_000),
  });
  const text = await res.text();
  let json: unknown = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    /* non-JSON body (proxy error page etc.) */
  }
  if (!res.ok) {
    const err = (
      json as {
        error?: {
          code?: string;
          message?: string;
          request_id?: string;
          details?: Record<string, unknown>;
        };
      } | null
    )?.error;
    throw new VacademyError(
      res.status,
      err?.code ?? "http_error",
      err?.message ?? (text.slice(0, 200) || res.statusText),
      err?.request_id ?? res.headers.get("x-request-id") ?? undefined,
      err?.details,
    );
  }
  return { status: res.status, data: json as T };
}

const enc = encodeURIComponent;

/* ------------------------------------------------------------------ */
/* Endpoints                                                            */
/* ------------------------------------------------------------------ */

export async function getSite(config: VacademyConfig) {
  return (await request<VacSite>(config, "/site")).data;
}

export interface ListCoursesParams {
  q?: string;
  stream?: string;
  category?: string;
  format?: string;
  language?: string;
  tag?: string;
  availability?: VacAvailability;
  sort?: "newest" | "title" | "price_asc" | "price_desc";
}

/** Every published course matching the filters, across all pages (page_size 100). */
export async function listAllCourses(
  config: VacademyConfig,
  params: ListCoursesParams = {},
): Promise<VacCourseSummary[]> {
  const out: VacCourseSummary[] = [];
  for (let page = 1; page <= 50; page++) {
    const { data } = await request<{
      data: VacCourseSummary[];
      has_more: boolean;
    }>(config, "/courses", {
      query: { ...params, page, page_size: 100 },
    });
    out.push(...data.data);
    if (!data.has_more) return out;
  }
  throw new VacademyError(500, "too_many_pages", "Catalogue larger than 5,000 courses; paging stopped.");
}

/** One course (any language version's id is accepted). Returns null for 404 (unpublished / unknown). */
export async function getCourse(
  config: VacademyConfig,
  id: string,
  language?: string,
): Promise<VacCourseDetail | null> {
  try {
    return (
      await request<VacCourseDetail>(config, `/courses/${enc(id)}`, {
        query: { language },
      })
    ).data;
  } catch (e) {
    if (e instanceof VacademyError && e.status === 404) return null;
    throw e;
  }
}

export async function getCourseOutline(
  config: VacademyConfig,
  id: string,
  language?: string,
): Promise<VacOutline | null> {
  try {
    return (
      await request<VacOutline>(config, `/courses/${enc(id)}/outline`, {
        query: { language },
      })
    ).data;
  } catch (e) {
    if (e instanceof VacademyError && e.status === 404) return null;
    throw e;
  }
}

export async function listStreams(config: VacademyConfig) {
  return (
    await request<{
      source: "folder_library" | "tags" | null;
      streams: VacStream[];
    }>(config, "/streams")
  ).data;
}

export async function listLearningPaths(config: VacademyConfig, stream?: string) {
  return (await request<{ data: VacLearningPathSummary[] }>(config, "/learning-paths", { query: { stream } })).data
    .data;
}

export async function getLearningPath(config: VacademyConfig, code: string): Promise<VacLearningPath | null> {
  try {
    return (await request<VacLearningPath>(config, `/learning-paths/${enc(code)}`)).data;
  } catch (e) {
    if (e instanceof VacademyError && e.status === 404) return null;
    throw e;
  }
}

export async function getSitemap(config: VacademyConfig) {
  return (
    await request<{
      data: Array<{
        url: string;
        type: "course";
        id: string;
        lastmod: string | null;
      }>;
    }>(config, "/sitemap")
  ).data.data;
}

/**
 * Save an enquiry in the institute's CRM. 201 → "received", 200 → "duplicate" (show the same thanks).
 * `clientIp` is forwarded as `X-Client-IP` so the per-visitor limit applies to the visitor, not to us.
 */
export async function createLead(config: VacademyConfig, lead: VacLeadRequest, clientIp?: string) {
  const { data } = await request<{ status: "received" | "duplicate" }>(config, "/leads", {
    method: "POST",
    body: lead,
    headers: clientIp ? { "X-Client-IP": clientIp } : undefined,
  });
  return data.status;
}
