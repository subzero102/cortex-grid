#!/usr/bin/env node
/**
 * SEO/GEO regression checks for cortexgridconsulting.com.
 *
 *   node scripts/seo-audit.mjs                        # production
 *   node scripts/seo-audit.mjs http://127.0.0.1:3000  # local dev/build
 *
 * Exit 0 = all assertions pass, 1 = at least one failure.
 * Warnings never fail the run.
 */
const ORIGIN = (process.argv[2] || "https://cortexgridconsulting.com").replace(/\/+$/, "");
const IS_PROD = ORIGIN === "https://cortexgridconsulting.com";
const THIN_FAIL = 400;
const THIN_WARN = 700;
const LEGAL = new Set(["/privacy", "/terms"]);

const failures = [];
const warnings = [];
const pass = (msg) => console.log(`  ok   ${msg}`);
const fail = (msg) => {
  failures.push(msg);
  console.log(`  FAIL ${msg}`);
};
const warn = (msg) => {
  warnings.push(msg);
  console.log(`  warn ${msg}`);
};

const strip = (s) => s.replace(/\s+/g, " ").trim();
const textOf = (html) =>
  strip(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
  );
const get = (url) =>
  fetch(url, { redirect: "manual", headers: { "user-agent": "CortexGridSEOAudit/1.0" } });

console.log(`SEO audit: ${ORIGIN}\n`);

// 1 — robots.txt
const robotsRes = await get(`${ORIGIN}/robots.txt`);
if (robotsRes.status !== 200) fail(`robots.txt -> ${robotsRes.status}`);
const robots = await robotsRes.text();
if (/disallow:\s*\/_next\//i.test(robots))
  fail("robots.txt disallows /_next/ (Googlebot cannot fetch CSS/JS to render pages)");
else pass("robots.txt does not block /_next/");
if (/^sitemap:\s*https?:\/\//im.test(robots)) pass("robots.txt declares an absolute Sitemap");
else fail("robots.txt has no absolute Sitemap: line");

// 2 — sitemap + per-page assertions
const smRes = await get(`${ORIGIN}/sitemap.xml`);
if (smRes.status !== 200) {
  fail(`sitemap.xml -> ${smRes.status}`);
  process.exit(1);
}
const sitemap = await smRes.text();
// The sitemap publishes absolute production URLs. When auditing a local server,
// rewrite the fetch target to ORIGIN but keep the published URL for the canonical
// comparison, so a local run still proves the deployed canonical values.
const publishedUrls = [...sitemap.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]);
if (publishedUrls.length < 13)
  fail(`sitemap.xml lists ${publishedUrls.length} URLs (expected >= 13)`);
const urls = publishedUrls.map((published) => {
  const parsed = new URL(published);
  return parsed.origin === ORIGIN
    ? published
    : `${ORIGIN}${parsed.pathname}${parsed.search}`;
});

const seenTitle = new Map();
const seenDesc = new Map();
for (const [index, url] of urls.entries()) {
  const published = publishedUrls[index];
  const res = await get(url);
  if (res.status !== 200) {
    fail(`${url} -> ${res.status} (a sitemap URL must return 200)`);
    continue;
  }
  const html = await res.text();
  const path = new URL(url).pathname.replace(/\/$/, "") || "/";
  const title = strip((html.match(/<title[^>]*>([\s\S]*?)<\/title>/) || [, ""])[1]);
  const desc = strip((html.match(/<meta name="description" content="([^"]*)"/) || [, ""])[1]);
  const canonical = (html.match(/<link rel="canonical" href="([^"]+)"/) || [, ""])[1];
  const robotsMeta = (html.match(/<meta name="robots" content="([^"]*)"/) || [, ""])[1];
  const h1Count = [...html.matchAll(/<h1[\s>]/g)].length;
  const words = textOf(html).split(" ").filter(Boolean).length;

  if (canonical !== published)
    fail(`${path} canonical "${canonical}" != sitemap URL "${published}"`);
  if (/noindex/i.test(robotsMeta)) fail(`${path} is noindex`);
  if (h1Count !== 1) fail(`${path} has ${h1Count} <h1> tags (expected exactly 1)`);
  if (title.length < 20 || title.length > 70) warn(`${path} title is ${title.length} chars`);
  if (seenTitle.has(title)) fail(`${path} duplicates the title of ${seenTitle.get(title)}`);
  else seenTitle.set(title, path);
  if (desc.length < 70 || desc.length > 160) warn(`${path} meta description is ${desc.length} chars`);
  if (seenDesc.has(desc)) fail(`${path} duplicates the meta description of ${seenDesc.get(desc)}`);
  else seenDesc.set(desc, path);

  if (!LEGAL.has(path) && words < THIN_FAIL) fail(`${path} has ${words} words (< ${THIN_FAIL})`);
  else if (words < THIN_WARN) warn(`${path} has ${words} words (< ${THIN_WARN})`);
  else pass(`${path} ok (${words} words)`);
}

// 3 — duplicate host (production only)
if (IS_PROD) {
  const probe = "/services?seo-audit=1";
  const wwwUrl = `${ORIGIN.replace("https://", "https://www.")}${probe}`;
  const want = `${ORIGIN}${probe}`;
  const res = await get(wwwUrl);
  if (res.status === 301 && res.headers.get("location") === want) pass(`www -> 301 ${want}`);
  else
    fail(
      `www${probe} -> ${res.status} ${res.headers.get("location") || ""} (expected 301 ${want})`
    );
}

// 4 — soft-404 probe (documented Next.js streaming behaviour; noindex excludes it)
const slug = `seo-audit-${Date.now()}`;
const soft = await get(`${ORIGIN}/services/${slug}`);
if (soft.status === 404) pass(`/services/${slug} -> 404`);
else warn(`/services/${slug} -> ${soft.status} (soft 404: Next.js streams 200 + noindex)`);

console.log(
  `\n${failures.length === 0 ? "PASS" : "FAIL"}: ${failures.length} failure(s), ${warnings.length} warning(s)`
);
process.exit(failures.length === 0 ? 0 : 1);
