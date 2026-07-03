#!/usr/bin/env node
// Scans the exported dist/ folder for real static routes and writes
// sitemap.xml + robots.txt straight into dist/. Runs after `expo export -p web`.
// Reading dist/ directly (rather than re-deriving routes from app data) means
// the sitemap can never drift from what was actually built.
import { readdirSync, statSync, writeFileSync, readFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

const SITE_URL = "https://www.vogueretail.ma";
const DIST_DIR = join(process.cwd(), "dist");

function walk(dir, files = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      walk(full, files);
    } else if (entry.endsWith(".html")) {
      files.push(full);
    }
  }
  return files;
}

function htmlFileToUrlPath(file) {
  let rel = relative(DIST_DIR, file).split(sep).join("/");
  rel = rel.replace(/(^|\/)index\.html$/, "").replace(/\.html$/, "");
  return `/${rel}`;
}

function isNoindex(file) {
  return readFileSync(file, "utf8").includes('name="robots" content="noindex');
}

const htmlFiles = walk(DIST_DIR);

const urlPaths = htmlFiles
  .filter((f) => !isNoindex(f))
  .map(htmlFileToUrlPath)
  // Drop unexpanded dynamic-route placeholders (contain literal "[" / "]"),
  // the 404 page, and the router's own /_sitemap debug page.
  .filter((p) => !p.includes("[") && !p.includes("+not-found") && p !== "/_sitemap")
  .sort();

const urlEntries = urlPaths
  .map((p) => `  <url>\n    <loc>${SITE_URL}${p === "/" ? "/" : p}</loc>\n  </url>`)
  .join("\n");

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`;

const robots = `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;

writeFileSync(join(DIST_DIR, "sitemap.xml"), sitemap);
writeFileSync(join(DIST_DIR, "robots.txt"), robots);

console.log(`sitemap.xml written with ${urlPaths.length} URLs, robots.txt written.`);
