#!/usr/bin/env node
/**
 * Downloads every Figma asset listed in scripts/figma-assets.json into public/figma/.
 *
 * Figma MCP asset URLs are temporary (about 7 days from the date in the manifest).
 * Run this from a machine that can reach www.figma.com:
 *
 *   node scripts/fetch-figma-assets.mjs
 *
 * Existing non-empty files are skipped, so it is safe to re-run.
 */
import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const manifest = JSON.parse(await readFile(path.join(root, "scripts/figma-assets.json"), "utf8"));
const outDir = path.join(root, "public/figma");
await mkdir(outDir, { recursive: true });

let ok = 0;
let skipped = 0;
const failed = [];

for (const [name, url] of Object.entries(manifest.assets)) {
  const target = path.join(outDir, name);
  try {
    const s = await stat(target);
    if (s.size > 0) {
      skipped++;
      continue;
    }
  } catch {
    /* not downloaded yet */
  }
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length === 0) throw new Error("empty response");
    await writeFile(target, buf);
    ok++;
    console.log(`✓ ${name} (${buf.length} bytes)`);
  } catch (err) {
    failed.push(name);
    console.error(`✗ ${name}: ${err.message}`);
  }
}

console.log(`\nDownloaded ${ok}, already present ${skipped}, failed ${failed.length}.`);
if (failed.length) {
  console.error(
    `Failed assets: ${failed.join(", ")}\n` +
      `If the links have expired (after ${manifest.expiresAround}), re-export these from Figma file ${manifest.fileKey}.`,
  );
  process.exit(1);
}
