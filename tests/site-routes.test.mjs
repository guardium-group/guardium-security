import assert from "node:assert/strict";
import { test } from "node:test";

const origin = process.env.GUARDIUM_TEST_ORIGIN ?? "http://localhost:3000";
const publicOrigin = "https://guardiumsecurity.com";

test("homepage links to the new sections and shows the Google reviews fallback", async () => {
  const response = await fetch(origin);
  assert.equal(response.status, 200);
  const html = await response.text();
  for (const path of ["/services", "/industries", "/careers"]) {
    assert.ok(html.includes(`href="${path}"`), path);
  }
  assert.match(html, /href="https:\/\/www\.google\.com\/maps\?cid=16292783602473614519"/);
  assert.doesNotMatch(html, /Quote request received/);
});

test("sitemap lists all pages and each returns its own canonical URL and one h1", async () => {
  const response = await fetch(new URL("/sitemap.xml", origin));
  assert.equal(response.status, 200);
  const xml = await response.text();
  const paths = Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g), ([, url]) => new URL(url).pathname);
  assert.equal(paths.length, 19);
  assert.equal(new Set(paths).size, paths.length);
  for (const [prefix, count] of [["services", 6], ["industries", 7], ["careers", 2]]) {
    assert.ok(paths.includes(`/${prefix}`));
    assert.equal(paths.filter((path) => path.startsWith(`/${prefix}/`)).length, count);
  }
  await Promise.all(paths.map(async (path) => {
    const page = await fetch(new URL(path, origin));
    assert.equal(page.status, 200, path);
    const html = await page.text();
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    assert.ok(canonical, path);
    assert.equal(new URL(canonical).href, new URL(path, publicOrigin).href);
    assert.equal(Array.from(html.matchAll(/<h1(?:\s|>)/g)).length, 1, path);
  }));
});

test("unknown detail slugs return 404 and legacy service paths redirect", async () => {
  for (const index of ["services", "industries", "careers"]) {
    assert.equal((await fetch(new URL(`/${index}/unlisted-slug`, origin))).status, 404);
  }
  const redirects = [
    ["/about-us", "/#about"],
    ["/contact", "/#contact"],
    ["/service", "/services"],
    ["/all-services/static-guards", "/services/static-guards"],
    ["/all-services/mobile-vehicles-patrol", "/services/mobile-patrols"],
    ["/all-services/event-security", "/services/event-security"],
    ["/all-services/watches-fire-flood-gas-panel", "/services/fire-flood-gas-watches"],
    ["/all-services/private-investigation-protection", "/services/private-investigation-protection"],
  ];
  for (const [source, destination] of redirects) {
    const redirect = await fetch(new URL(source, origin), { redirect: "manual" });
    assert.equal(redirect.status, 308, source);
    assert.equal(redirect.headers.get("location"), destination, source);
  }
});

test("both job pages link to role-specific application drafts", async () => {
  for (const slug of ["concierge-customer-service", "tactical-security-guard"]) {
    const response = await fetch(new URL(`/careers/${slug}`, origin));
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.match(html, /href="mailto:parth@guardiumgroup\.com\?subject=[^"]+"/);
  }
});
