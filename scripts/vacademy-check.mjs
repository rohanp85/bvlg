#!/usr/bin/env node
/**
 * Go-live check for the Vacademy Catalogue API.
 *
 *   VACADEMY_CATALOG_KEY=vak_pub_… node scripts/vacademy-check.mjs
 *
 * Calls GET /site, /streams and /courses with the key and reports, without changing anything:
 * - whether the key works (and has catalog:read),
 * - which Vacademy stream / category slugs match this site's slugs and which need an entry in
 *   LMS_STREAM_ALIASES / LMS_CATEGORY_ALIASES (src/lib/lms/map.ts),
 * - the format keys and languages in use, courses without a hosted page `url`, without an image, or
 *   whose price is hidden / not on sale.
 * Run it on a machine that can reach api.vacademy.ai (e.g. the VPS).
 */
import { readFileSync } from "node:fs";

const key = process.env.VACADEMY_CATALOG_KEY;
const base = (process.env.VACADEMY_API_BASE_URL || "https://api.vacademy.ai/catalog/v1").replace(/\/+$/, "");
if (!key) {
  console.error("Set VACADEMY_CATALOG_KEY first.");
  process.exit(1);
}

async function get(path) {
  const res = await fetch(base + path, { headers: { "X-API-Key": key, Accept: "application/json" } });
  const body = await res.json().catch(() => null);
  if (!res.ok) throw new Error(`${path}: HTTP ${res.status} ${body?.error?.code ?? ""} ${body?.error?.message ?? ""}`);
  return body;
}

// This site's stream and category slugs, read from the content files.
const src = (f) => readFileSync(new URL(`../src/content/${f}`, import.meta.url), "utf8");
const streamsTs = src("streams.ts");
const siteStreams = new Set([...streamsTs.matchAll(/^\s{4}slug: "([a-z0-9-]+)",\n\s{4}nameHi/gm)].map((m) => m[1]));
const siteCategories = new Set([
  ...[...streamsTs.matchAll(/^\s{8}slug: "([a-z0-9-]+)"/gm)].map((m) => m[1]),
  ...[...src("categories.ts").matchAll(/slug: "([a-z0-9-]+)"/g)].map((m) => m[1]),
]);
const mapTs = readFileSync(new URL("../src/lib/lms/map.ts", import.meta.url), "utf8");
const aliases = Object.fromEntries([...mapTs.matchAll(/^\s+"?([a-z0-9-]+)"?: "([a-z0-9-]+)",/gm)].map((m) => [m[1], m[2]]));
const mapped = (slug, set) => (set.has(slug) ? "same slug" : aliases[slug] && set.has(aliases[slug]) ? `alias → ${aliases[slug]}` : "NOT MAPPED");

const site = await get("/site");
console.log(`Institute: ${site.institute.name ?? site.institute.id}`);
console.log(`Course pages: ${site.course_base_url ?? "(no course page address set: Enrol buttons will fall back)"}`);
console.log(`Currency: ${site.currency}  ·  prices visible: ${site.price_visible}`);
console.log(`Languages: ${site.languages.map((l) => `${l.code} (${l.label})`).join(", ") || "off"}`);
console.log(`Formats: ${site.formats.map((f) => `${f.key} (${f.label})`).join(", ") || "none"}\n`);

const { source, streams } = await get("/streams");
console.log(`Streams (source: ${source ?? "off"}):`);
for (const s of streams) {
  console.log(`  ${s.slug.padEnd(28)} ${String(s.course_count).padStart(3)} courses  ${mapped(s.slug, siteStreams)}  "${s.label}"`);
  for (const c of s.categories) {
    console.log(`    ${c.slug.padEnd(26)} ${String(c.course_count).padStart(3)} courses  ${mapped(c.slug, siteCategories)}  "${c.label}"`);
  }
}

const courses = [];
for (let page = 1; page <= 50; page++) {
  const r = await get(`/courses?page=${page}&page_size=100`);
  courses.push(...r.data);
  if (!r.has_more) break;
}
const noUrl = courses.filter((c) => !c.url);
const noImage = courses.filter((c) => !c.image_url);
const noPrice = courses.filter((c) => !c.price);
const orphan = courses.filter((c) => !c.stream || mapped(c.stream.slug, siteStreams) === "NOT MAPPED");
console.log(`\nCourses: ${courses.length}`);
console.log(`  format keys in use: ${[...new Set(courses.flatMap((c) => c.formats.map((f) => f.key)))].join(", ")}`);
console.log(`  not shown on the site (stream missing or not mapped): ${orphan.length}`);
for (const c of orphan) console.log(`    - ${c.title} [${c.stream?.slug ?? "no stream"}]`);
console.log(`  without a hosted page url (Enrol cannot hand off): ${noUrl.length}`);
for (const c of noUrl) console.log(`    - ${c.title}`);
console.log(`  without an image (placeholder shown): ${noImage.length}`);
console.log(`  without a price (coming soon / hidden): ${noPrice.length}`);
