import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { topics, streams } from "../src/content/catalog.ts";
import { GRADES, loadGradeBook } from "../src/content/grades/load.ts";
import { methodsData } from "../src/methods/catalog.ts";
import { sciences } from "../src/science/catalog.ts";
import { renderSeoHead, resolveSeoSiteUrl, SITE_DESCRIPTION, SITE_TITLE } from "./seo-meta.ts";

type SeoPage = {
  path: string;
  title: string;
  description: string;
  body: string;
  structuredData?: Record<string, unknown>[];
  noindex?: boolean;
};

const dist = resolve("dist");
const siteUrl = resolveSeoSiteUrl();
const pages: SeoPage[] = [];

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char]!);
}

function plainText(value: string): string {
  return value
    .replace(/\$+/g, "")
    .replace(/\\(?:frac|sqrt|left|right|text|cdot|times|approx|neq|leq|geq)\b/g, " ")
    .replace(/[{}\\*_`#]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function description(value: string): string {
  const text = plainText(value);
  if (text.length <= 160) return text;
  const cut = text.slice(0, 157).replace(/\s+\S*$/, "");
  return `${cut}…`;
}

function addPage(page: SeoPage): void {
  pages.push({
    ...page,
    description: description(page.description),
  });
}

function paragraph(value: string): string {
  return `<p>${escapeHtml(plainText(value))}</p>`;
}

function list(items: string[]): string {
  if (items.length === 0) return "";
  return `<ul>${items.map((item) => `<li>${escapeHtml(plainText(item))}</li>`).join("")}</ul>`;
}

function breadcrumb(path: string, label: string): string {
  const parentPath = path.startsWith("/t/")
    ? "/"
    : path.includes("/")
      ? path.slice(0, path.lastIndexOf("/"))
      : "";
  const parent = parentPath && parentPath !== "/"
    ? `<a href="${escapeHtml(parentPath)}">Bàn Toán</a> / `
    : `<a href="/">Bàn Toán</a> / `;
  return `<nav aria-label="Điều hướng">${parent}<span>${escapeHtml(label)}</span></nav>`;
}

function pageHtml(page: SeoPage, template: string): string {
  const head = renderSeoHead({
    title: page.title,
    description: page.description,
    path: page.path,
    siteUrl,
    noindex: page.noindex,
    article: page.path.startsWith("/t/"),
  });
  const structuredData = page.structuredData?.map((item) =>
    `<script type="application/ld+json">${JSON.stringify(item).replace(/</g, "\\u003c")}</script>`,
  ).join("\n    ") ?? "";
  const body = `<main id="content" class="seo-content">${page.body}</main>`;
  return template
    .replace(/<!-- SEO_HEAD_START -->[\s\S]*?<!-- SEO_HEAD_END -->/, `${head}\n    ${structuredData}`)
    .replace(/<div id="root">[\s\S]*?<\/div>/, `<div id="root">${body}</div>`);
}

function learningResource(name: string, path: string, text: string, type: string): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name,
    description: description(text),
    learningResourceType: type,
    inLanguage: "vi",
    ...(siteUrl ? { url: new URL(path, siteUrl).href } : {}),
    provider: {
      "@type": "Organization",
      name: "Bàn Toán",
      ...(siteUrl ? { url: siteUrl.href } : {}),
    },
  };
}

function breadcrumbData(path: string, label: string): Record<string, unknown> {
  const url = siteUrl ? new URL(path, siteUrl).href : path;
  const homeUrl = siteUrl?.href ?? "/";
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Bàn Toán", item: homeUrl },
      { "@type": "ListItem", position: 2, name: label, item: url },
    ],
  };
}

function linkList(items: Array<{ href: string; label: string }>): string {
  return `<ul>${items.map((item) => `<li><a href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a></li>`).join("")}</ul>`;
}

const homeTitle = SITE_TITLE;
const homeDescription = SITE_DESCRIPTION;
addPage({
  path: "/",
  title: homeTitle,
  description: homeDescription,
  body: `<article><h1>Học toán lớp 1–12 cùng Bàn Toán</h1>${paragraph(homeDescription)}<h2>Kiến thức theo lớp</h2>${linkList(GRADES.map((grade) => ({ href: `/kien-thuc/${grade}`, label: `Toán lớp ${grade}` })))}<h2>Chuyên đề THPT</h2>${linkList(topics.filter((topic) => topic.status === "ready").map((topic) => ({ href: `/t/${topic.id}`, label: topic.title })))}</article>`,
  structuredData: [{
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "Bàn Toán",
    description: homeDescription,
    ...(siteUrl ? { url: siteUrl.href } : {}),
  }],
});

for (const topic of topics) {
  const path = `/t/${topic.id}`;
  const stream = streams.find((item) => item.id === topic.stream);
  const ready = topic.status === "ready";
  const title = `${topic.title} — Toán lớp ${topic.grade} · Bàn Toán`;
  const descriptionText = `${topic.blurb} ${topic.think.nhin} ${topic.think.lam}`;
  const label = topic.title;
  addPage({
    path,
    title,
    description: descriptionText,
    noindex: !ready,
    body: `<article>${breadcrumb(path, label)}<h1>${escapeHtml(topic.title)}</h1>${paragraph(topic.blurb)}<p><strong>${escapeHtml(stream?.vi ?? "Toán")} · Lớp ${escapeHtml(topic.grade)}</strong></p><section><h2>Nhận biết</h2>${paragraph(topic.think.nhin)}<h2>Cách làm</h2>${paragraph(topic.think.lam)}<h2>Kết quả</h2>${paragraph(topic.think.ket)}<h2>Lỗi thường gặp</h2>${paragraph(topic.trap)}</section><p><a href="/kien-thuc/${topic.grade}">Xem kiến thức lớp ${topic.grade}</a></p></article>`,
    structuredData: ready
      ? [learningResource(topic.title, path, descriptionText, "Study guide"), breadcrumbData(path, label)]
      : undefined,
  });
}

addPage({
  path: "/kien-thuc",
  title: "Kiến thức Toán lớp 1–12 theo chương trình GDPT 2018 · Bàn Toán",
  description: "Chọn lớp từ 1 đến 12 để học các bài Toán theo chương trình GDPT 2018, với ví dụ giải và bài luyện.",
  body: `<article>${breadcrumb("/kien-thuc", "Kiến thức lớp 1–12")}<h1>Kiến thức Toán lớp 1–12</h1>${paragraph("Chọn lớp để xem các bài học, ví dụ giải và bài luyện theo chương trình GDPT 2018.")}<h2>Chọn lớp</h2>${linkList(GRADES.map((grade) => ({ href: `/kien-thuc/${grade}`, label: `Toán lớp ${grade}` })))}</article>`,
  structuredData: [learningResource("Kiến thức Toán lớp 1–12", "/kien-thuc", "Bài học Toán từ lớp 1 đến lớp 12 theo chương trình GDPT 2018.", "Course"), breadcrumbData("/kien-thuc", "Kiến thức lớp 1–12")],
});

for (const grade of GRADES) {
  const book = await loadGradeBook(grade);
  if (!book) throw new Error(`Could not load grade book ${grade}.`);
  const gradePath = `/kien-thuc/${grade}`;
  const lessons = book.chapters.flatMap((chapter) => chapter.lessons.map((lesson) => ({ chapter, lesson })));
  addPage({
    path: gradePath,
    title: `Toán lớp ${grade}: bài học và ví dụ · Bàn Toán`,
    description: `${book.title}. ${lessons.length} bài học Toán lớp ${grade}, gồm tóm tắt, ví dụ và bài luyện.`,
    body: `<article>${breadcrumb(gradePath, `Lớp ${grade}`)}<h1>Toán lớp ${grade}</h1>${paragraph(book.title)}<h2>Các bài học</h2>${linkList(lessons.map(({ lesson }) => ({ href: `${gradePath}/${lesson.id}`, label: lesson.title })))}</article>`,
    structuredData: [learningResource(`Toán lớp ${grade}`, gradePath, book.title, "Course"), breadcrumbData(gradePath, `Lớp ${grade}`)],
  });
  for (const { chapter, lesson } of lessons) {
    const path = `${gradePath}/${lesson.id}`;
    const title = `${plainText(lesson.title)} — Toán lớp ${grade} · Bàn Toán`;
    const details = [
      `<article>${breadcrumb(path, lesson.title)}<h1>${escapeHtml(plainText(lesson.title))}</h1><p><strong>${escapeHtml(chapter.title)}</strong></p>`,
      paragraph(lesson.summary),
      lesson.whyTrue ? `<h2>Vì sao đúng</h2>${paragraph(lesson.whyTrue)}` : "",
      lesson.pitfalls ? `<h2>Lỗi thường gặp</h2>${paragraph(lesson.pitfalls)}` : "",
      lesson.examples.map((example, index) => `<section><h2>Ví dụ ${index + 1}</h2>${paragraph(example.prompt)}${list(example.steps.flatMap((step) => [step.claim, step.why]))}${paragraph(example.ket)}</section>`).join(""),
      `<p><a href="${gradePath}">Xem tất cả bài Toán lớp ${grade}</a></p></article>`,
    ].join("");
    addPage({
      path,
      title,
      description: `${lesson.summary} ${lesson.whyTrue ?? ""}`,
      body: details,
      structuredData: [learningResource(title, path, lesson.summary, "Lesson"), breadcrumbData(path, lesson.title)],
    });
  }
}

addPage({
  path: "/khoa-hoc",
  title: "Toán ứng dụng trong khoa học · Bàn Toán",
  description: "Khám phá cách dùng toán trong lập trình, dữ liệu, vật lý, hóa học và thống kê.",
  body: `<article>${breadcrumb("/khoa-hoc", "Toán ứng dụng")}<h1>Toán ứng dụng trong khoa học</h1>${paragraph("Các bài học kết nối toán học với lập trình, dữ liệu, vật lý, hóa học và thống kê.")}${linkList(sciences.map((science) => ({ href: `/khoa-hoc/${science.id}`, label: science.title })))}</article>`,
  structuredData: [learningResource("Toán ứng dụng trong khoa học", "/khoa-hoc", "Toán học ứng dụng trong lập trình, dữ liệu, vật lý, hóa học và thống kê.", "Course"), breadcrumbData("/khoa-hoc", "Toán ứng dụng")],
});

for (const science of sciences) {
  const path = `/khoa-hoc/${science.id}`;
  addPage({
    path,
    title: `${science.title} · Bàn Toán`,
    description: science.blurb,
    body: `<article>${breadcrumb(path, science.title)}<h1>${escapeHtml(science.title)}</h1>${paragraph(science.blurb)}<p><a href="/khoa-hoc">Xem các chủ đề toán ứng dụng</a></p></article>`,
    structuredData: [learningResource(science.title, path, science.blurb, "Study guide"), breadcrumbData(path, science.title)],
  });
}

addPage({
  path: "/phuong-phap",
  title: "Phương pháp giải Toán và ví dụ · Bàn Toán",
  description: methodsData.lead,
  body: `<article>${breadcrumb("/phuong-phap", "Phương pháp giải Toán")}<h1>${escapeHtml(methodsData.title)}</h1>${paragraph(methodsData.lead)}${linkList(methodsData.methods.map((method) => ({ href: `/phuong-phap/${method.id}`, label: method.title })))}</article>`,
  structuredData: [learningResource(methodsData.title, "/phuong-phap", methodsData.lead, "Course"), breadcrumbData("/phuong-phap", "Phương pháp giải Toán")],
});

for (const method of methodsData.methods) {
  const path = `/phuong-phap/${method.id}`;
  addPage({
    path,
    title: `${method.title} — Phương pháp giải Toán · Bàn Toán`,
    description: method.blurb,
    body: `<article>${breadcrumb(path, method.title)}<h1>${escapeHtml(method.title)}</h1>${paragraph(method.blurb)}<h2>Khi nào dùng</h2>${list(method.spot)}<h2>Cách suy nghĩ</h2>${list(method.thinking)}<h2>Điều cần kiểm tra</h2>${list(method.care)}<h2>Công thức</h2>${list(method.formulas)}${method.examples.map((example) => `<section><h2>${escapeHtml(example.title)}</h2>${paragraph(example.prompt)}${list(example.steps)}${paragraph(example.result)}</section>`).join("")}<h2>Lỗi thường gặp</h2>${list(method.mistakes)}<p><a href="/phuong-phap">Xem mọi phương pháp</a></p></article>`,
    structuredData: [learningResource(method.title, path, method.blurb, "Study guide"), breadcrumbData(path, method.title)],
  });
}

const template = await readFile(join(dist, "index.html"), "utf8");
for (const page of pages) {
  if (page.path === "/") continue;
  const file = join(dist, page.path.slice(1), "index.html");
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, pageHtml(page, template), "utf8");
}

const notFound = `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Không có trang này · Bàn Toán</title><meta name="description" content="Đường dẫn không tồn tại hoặc đã thay đổi."></head>
<body><main><p>404</p><h1>Không có trang này</h1><p>Đường dẫn có thể đã đổi hoặc gõ nhầm.</p><a href="/">Về trang chủ Bàn Toán</a></main></body></html>`;
await writeFile(join(dist, "404.html"), notFound, "utf8");

const robotsPath = join(dist, "robots.txt");
const robots = (await readFile(robotsPath, "utf8")).replace(
  /^Sitemap:.*(?:\r?\n)?/gim,
  siteUrl ? `Sitemap: ${new URL("/sitemap.xml", siteUrl).href}\n` : "",
);
await writeFile(robotsPath, robots, "utf8");

if (siteUrl) {
  const entries = pages.filter((page) => !page.noindex);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.map((page) => `  <url><loc>${escapeHtml(new URL(page.path, siteUrl).href)}</loc></url>`).join("\n")}\n</urlset>\n`;
  await writeFile(join(dist, "sitemap.xml"), xml, "utf8");
} else {
  console.warn("SEO_SITE_URL is unset; canonical URLs and sitemap.xml were omitted.");
}

console.log(`Generated ${pages.length} route HTML files${siteUrl ? " and sitemap.xml" : ""}.`);
