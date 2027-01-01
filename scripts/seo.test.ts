import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Resvg } from "@resvg/resvg-js";
import { JSDOM } from "jsdom";
import { educationChallenges } from "../src/content/about/educationChallenges.ts";
import { courses } from "../src/content/university/courses.ts";
import { grade3Bookmarks } from "../src/content/grades/lessons.ts";
import { sciences } from "../src/science/catalog.ts";
import { renderSeoHead, resolveSeoSiteUrl } from "./seo-meta.ts";

assert.equal(resolveSeoSiteUrl({}).href, "https://ban-toan.vercel.app/");
assert.equal(resolveSeoSiteUrl({ SEO_SITE_URL: " " }).href, "https://ban-toan.vercel.app/");
assert.equal(resolveSeoSiteUrl({ VERCEL_ENV: "production", SEO_SITE_URL: "https://stale.example" }).href, "https://ban-toan.vercel.app/");
assert.equal(resolveSeoSiteUrl({ VERCEL_ENV: "preview", VERCEL_PROJECT_PRODUCTION_URL: "old.vercel.app" }).href, "https://ban-toan.vercel.app/");
assert.equal(resolveSeoSiteUrl({ SEO_SITE_URL: "https://seo-test.example/path" }).href, "https://seo-test.example/");
assert.throws(() => resolveSeoSiteUrl({ SEO_SITE_URL: "file:///tmp/site" }), /http or https/);
const site = resolveSeoSiteUrl();
assert.ok(site, "Build with SEO_SITE_URL before running test:seo");
const read = (path: string) => readFileSync(new URL(`../dist/${path}`, import.meta.url), "utf8");
const documents = new Map<string, Document>();
const doc = (path: string) => {
  const cached = documents.get(path);
  if (cached) return cached;
  const document = new JSDOM(read(path)).window.document;
  documents.set(path, document);
  return document;
};
for (const path of ["blog/index.html", "en/blog/index.html"]) {
  assert.ok(doc(path).querySelector('script[type="module"][src]'), path + " must load the discussion app");
}
const home = doc("index.html");
const english = doc("en/index.html");
const search = doc("tim-kiem/index.html");
for (const [page, path, lang] of [[home, "/", "vi"], [english, "/en", "en"], [search, "/tim-kiem", "vi"]] as const) {
  assert.equal(page.documentElement.lang, lang);
  assert.equal(page.querySelector('link[rel="canonical"]')?.getAttribute("href"), new URL(path, site).href);
  assert.equal(page.querySelector('link[rel="icon"]')?.getAttribute("href"), "/favicon.svg");
  assert.equal(page.querySelector('link[rel="apple-touch-icon"]')?.getAttribute("href"), "/icon-180.png");
  for (const data of page.querySelectorAll('script[type="application/ld+json"]')) JSON.parse(data.textContent ?? "");
}
// Home and About share the same localised examples before JavaScript loads.
for (const lang of ["vi", "en"] as const) {
  const { title, lead, note, items, practice, hintLabel, answerLabel, right, wrong } = educationChallenges(lang);
  for (const page of [lang === "vi" ? home : english, doc((lang === "en" ? "en/" : "") + "gioi-thieu/index.html")]) {
    const section = page.querySelector('section[aria-labelledby="van-de-giao-duc"]');
    assert.ok(section);
    assert.equal(section.querySelector("h2")?.textContent, title);
    assert.equal(page.querySelectorAll("#van-de-giao-duc").length, 1);
    assert.equal(section.querySelector(".education-lead")?.textContent, lead);
    assert.equal(section.querySelector(".education-note")?.textContent, note);
    assert.equal(section.querySelectorAll("article").length, 7);
    const tasks = section.querySelectorAll("article details.education-practice");
    assert.equal(tasks.length, items.length);
    assert.equal(section.querySelectorAll("details[open]").length, 0);
    for (const [index, item] of items.entries()) {
      const task = tasks[index]!;
      assert.deepEqual([...task.querySelectorAll(":scope > summary, :scope > details > summary")].map(el => el.textContent), [practice, hintLabel, answerLabel]);
      assert.deepEqual([...task.querySelectorAll("p")].map(el => el.textContent), [item.question, item.hint, item.answer]);
      const choices = task.querySelectorAll("fieldset details");
      assert.equal(choices.length, 3);
      for (const [i, choice] of [...choices].entries()) {
        assert.equal(choice.getAttribute("name"), "practice-" + index);
        assert.equal(choice.querySelector("summary")?.textContent, item.choices[i]![0]);
        assert.equal(choice.querySelector("div")?.textContent, (i === item.correct ? right : wrong) + " " + item.choices[i]![1]);
      }
      const target = new URL(item.href, site);
      assert.equal(target.origin, site.origin);
      const destination = doc(target.pathname.slice(1) + "/index.html");
      assert.equal(destination.documentElement.lang, lang, item.href);
      assert.ok(destination.querySelector('script[type="module"][src]'), item.href);
    }
    assert.deepEqual([...section.querySelectorAll("a")].map(link => link.getAttribute("href")), items.map(item => item.href));
    for (const item of items) {
      assert.ok(section.textContent?.includes(item.problem));
      assert.ok(section.textContent?.includes(item.solution));
    }
  }
}
/* Câu định vị thương hiệu đứng đầu mô tả trang chủ ở cả hai bản. */
assert.ok(home.querySelector('meta[name="description"]')?.getAttribute("content")?.startsWith("Học cách tư duy, phân tích và giải quyết vấn đề bằng toán học."));
assert.ok(home.querySelector('meta[property="og:description"]')?.getAttribute("content")?.startsWith("Học cách tư duy, phân tích và giải quyết vấn đề bằng toán học."));
assert.ok(english.querySelector('meta[name="description"]')?.getAttribute("content")?.startsWith("Learn to think, analyse and solve problems with maths."));
for (const page of [home, english]) {
  assert.equal(page.querySelector('link[hreflang="vi"]')?.getAttribute("href"), site.href);
  assert.equal(page.querySelector('link[hreflang="en"]')?.getAttribute("href"), new URL("/en", site).href);
}
assert.equal(search.querySelector('meta[name="robots"]')?.getAttribute("content"), "noindex,follow");
assert.ok(!read("robots.txt").includes("Disallow: /tim-kiem"));
assert.ok(read("robots.txt").includes(`Sitemap: ${new URL("/sitemap.xml", site).href}`));
const sitemap = new JSDOM(read("sitemap.xml"), { contentType: "text/xml" }).window.document;
const locations = [...sitemap.querySelectorAll("loc")].map((el) => el.textContent!);
assert.ok(locations.includes(site.href));
assert.ok(!locations.includes(new URL("/tim-kiem", site).href));
assert.ok(locations.every((url) => new URL(url).origin === site.origin));

// Verify every indexable page, not only the two homepages.
const indexed = new Set(locations);
assert.equal(indexed.size, locations.length, "Duplicate sitemap URLs");

// A direct visit in either edition loads the geometry tools, not a text-only fallback.
const config = JSON.parse(readFileSync(new URL("../vercel.json", import.meta.url), "utf8"));
for (const lang of ["en", "vi"]) {
  const path = (lang === "en" ? "/en" : "") + "/xuong-hinh";
  const page = doc(path.slice(1) + "/index.html");
  assert.ok(indexed.has(new URL(path, site).href), path);
  assert.equal(page.documentElement.lang, lang);
  assert.equal(page.querySelector("h1")?.textContent, lang === "en" ? "Workshop" : "Xưởng hình");
  assert.ok(page.querySelector("#root") && page.querySelector('script[type="module"][src]'), path);
  assert.ok(page.querySelector(`a[href="${path}?khu=thuc-dia&cong-cu=tram-do"]`), path);
  assert.equal(page.querySelector('link[hreflang="vi"]')?.getAttribute("href"), new URL("/xuong-hinh", site).href);
  assert.equal(page.querySelector('link[hreflang="en"]')?.getAttribute("href"), new URL("/en/xuong-hinh", site).href);
  assert.equal(config.rewrites.find((r: { source: string }) => r.source === path)?.destination, path + "/index.html");
}

// Both language URLs must work without first navigating through the app.
for (const lang of ["en", "vi"]) {
  const path = (lang === "en" ? "/en" : "") + "/phan-tich-dinh-luong";
  assert.ok(indexed.has(new URL(path, site).href), path);
  const page = doc(path.slice(1) + "/index.html");
  assert.equal(page.documentElement.lang, lang, path);
  assert.ok(page.querySelector('#root') && page.querySelector('script[type="module"][src]'), path);
  assert.equal(page.querySelector("h1")?.textContent, lang === "en" ? "Quantitative analysis" : "Phân tích định lượng");
}

for (const lang of ["en", "vi"]) {
  const path = (lang === "en" ? "/en" : "") + "/phan-tich-thpt";
  const page = doc(path.slice(1) + "/index.html");
  assert.ok(indexed.has(new URL(path, site).href), path);
  assert.equal(page.documentElement.lang, lang, path);
  assert.equal(page.querySelector("h1")?.textContent, lang === "en" ? "15 high-school topics decoded" : "Giải mã 15 chuyên đề THPT");
  assert.ok(page.querySelector('#root') && page.querySelector('script[type="module"][src]'), path);
  assert.equal(config.rewrites.find((r: { source: string }) => r.source === path)?.destination, path + "/index.html");
}

for (const prefix of ["kien-thuc/3", "en/kien-thuc/3"]) {
  for (const [legacy, current] of grade3Bookmarks) {
    const canonical = new URL(prefix + "/" + current, site).href;
    assert.equal(doc(prefix + "/" + legacy + "/index.html").querySelector('link[rel="canonical"]')?.getAttribute("href"), canonical);
    assert.ok(indexed.has(canonical));
    assert.ok(!indexed.has(new URL(prefix + "/" + legacy, site).href));
  }
}

// A missing escape in TeX can leave "5" visible while the percent sign is commented out.
const zTest = doc("en/kien-thuc/12/z-test/index.html");
const levels = [...zTest.querySelectorAll("math")].filter(el => el.querySelector("annotation")?.textContent?.includes("5\\%"));
assert.ok(levels.length > 0 && levels.every(el => el.querySelector("mrow")?.textContent?.includes("5%")));

// A sitemap-only loop misses a whole edition when the generator forgets to emit it.
const mathStyles = new Set([...home.querySelectorAll('link[rel="stylesheet"][href]')]
  .map(el => el.getAttribute("href")!)
  .filter(href => href.startsWith("/assets/") && read(href.slice(1)).includes(".katex-mathml")));
assert.ok(mathStyles.size > 0, "Formula CSS must load with the page before the interactive lesson");
assert.ok(english.querySelector('a[href="/en/khoa-hoc"]'));
for (const lang of ["vi", "en"]) {
  const root = lang === "en" ? "/en/khoa-hoc" : "/khoa-hoc";
  const directory = doc(root.slice(1) + "/index.html");
  for (const science of [null, ...sciences]) {
    const suffix = science ? "/" + science.id : "";
    const path = root + suffix;
    const page = doc(path.slice(1) + "/index.html");
    assert.ok(indexed.has(new URL(path, site).href), path);
    assert.ok([...page.querySelectorAll('link[rel="stylesheet"]')].some(el => mathStyles.has(el.getAttribute("href")!)), path);
    assert.equal(page.documentElement.lang, lang, path);
    assert.ok(page.querySelector('#root') && page.querySelector('script[type="module"][src]'), path);
    assert.equal(page.querySelector('link[hreflang="vi"]')?.getAttribute("href"), new URL("/khoa-hoc" + suffix, site).href);
    assert.equal(page.querySelector('link[hreflang="en"]')?.getAttribute("href"), new URL("/en/khoa-hoc" + suffix, site).href);
    assert.equal(page.querySelector('meta[property="og:locale"]')?.getAttribute("content"), lang === "en" ? "en_US" : "vi_VN");
    const data = [...page.querySelectorAll('script[type="application/ld+json"]')].map(el => JSON.parse(el.textContent!));
    assert.deepEqual(data.map(item => item["@type"]).sort(), ["BreadcrumbList", "LearningResource"]);
    assert.equal(data.find(item => item["@type"] === "LearningResource").inLanguage, lang);
    if (science) {
      assert.ok(directory.querySelector(`a[href="${path}"]`), path);
      assert.equal(page.querySelector("h1")?.textContent, lang === "en" ? science.titleEn : science.title);
    }
  }
}
// A refreshed course URL must still load React, including in the English edition.
for (const lang of ["vi", "en"]) {
  const prefix = lang === "en" ? "/en/dai-hoc" : "/dai-hoc";
  const directory = doc(prefix.slice(1) + "/index.html");
  assert.ok(directory.querySelector('#root') && directory.querySelector('script[type="module"][src]'), prefix);
  for (const course of courses.filter((item) => item.ready)) {
    const path = prefix + "/" + course.id;
    assert.ok(indexed.has(new URL(path, site).href), path);
    assert.ok(directory.querySelector(`a[href="${path}"]`), path);
    const page = doc(path.slice(1) + "/index.html");
    assert.equal(page.documentElement.lang, lang, path);
    assert.ok(page.querySelector('#root') && page.querySelector('script[type="module"][src]'), path);
    assert.equal(page.querySelector("h1")?.textContent, lang === "en" ? course.titleEn : course.title);
  }
}

for (const href of locations) {
  const path = new URL(href).pathname;
  const page = doc(path === "/" ? "index.html" : path.replace(/^\//, "").replace(/\/$/, "") + "/index.html");
  assert.equal(page.querySelectorAll('link[rel="canonical"]').length, 1, href);
  if (/^\/en\/(?:t\/[^/]+|kien-thuc\/\d+\/[^/]+)$/.test(path)) {
    assert.ok(page.querySelector("#root") && page.querySelector('script[type="module"][src]'), href);
  }
  assert.equal(page.querySelector('link[rel="canonical"]')?.getAttribute("href"), href);
  assert.ok(!/\bnoindex\b/i.test(page.querySelector('meta[name="robots"]')?.getAttribute("content") ?? ""), href);
  for (const alternate of page.querySelectorAll('link[rel="alternate"][hreflang]')) {
    const target = alternate.getAttribute("href") ?? "";
    assert.ok(indexed.has(target), `Non-indexable hreflang target: ${href} -> ${target}`);
    const targetPath = new URL(target).pathname;
    const targetPage = doc(targetPath === "/" ? "index.html" : targetPath.replace(/^\//, "").replace(/\/$/, "") + "/index.html");
    assert.ok([...targetPage.querySelectorAll('link[rel="alternate"][hreflang]')].some(link => link.getAttribute("href") === href), `Missing reciprocal hreflang: ${href} -> ${target}`);
  }
}

const escaped = new JSDOM(`<head>${renderSeoHead({ title: '<script>alert("x")</script>', description: '"<&', path: "/", siteUrl: site })}</head>`).window.document;
assert.equal(escaped.querySelector("title")?.textContent, '<script>alert("x")</script>');
assert.equal(escaped.querySelector("script"), null);
const artwork = read("favicon.svg");
for (const size of [180, 192, 512]) {
  const png = readFileSync(new URL(`../dist/icon-${size}.png`, import.meta.url));
  assert.deepEqual(png, new Resvg(artwork, { fitTo: { mode: "width", value: size } }).render().asPng(), "Run icons:build after editing the logo");
  assert.equal(png.readUInt32BE(16), size);
  assert.equal(png.readUInt32BE(20), size);
}
const maskable = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#0e6b5e"/><g transform="translate(12 12) scale(.625)">${artwork}</g></svg>`;
const maskablePng = readFileSync(new URL("../dist/icon-maskable-512.png", import.meta.url));
assert.equal(maskablePng.readUInt32BE(16), 512);
assert.equal(maskablePng.readUInt32BE(20), 512);
assert.deepEqual(maskablePng, new Resvg(maskable, { fitTo: { mode: "width", value: 512 } }).render().asPng());
const manifest = JSON.parse(read("manifest.webmanifest"));
assert.equal(manifest.name, "Bàn Toán");
assert.ok(manifest.icons.some((icon: { src: string; purpose: string }) => icon.purpose === "maskable" && icon.src === "icon-maskable-512.png"));
console.log(`SEO and brand regression checks passed (${locations.length} sitemap URLs).`);
