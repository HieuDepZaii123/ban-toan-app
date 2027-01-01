import { courses } from "../src/content/university/courses.ts";
import { UNI_TOPICS } from "../src/content/university.ts";
import katex from "katex";
import { methodEn } from "../src/methods/methods-en.ts";
import { copyFile, mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { topics, streams, streamName } from "../src/content/catalog.ts";
import { grade3Bookmarks } from "../src/content/grades/lessons.ts";
import { GRADES, loadGradeBook } from "../src/content/grades/load.ts";
import { localizeGradeBook, localizeKnowledge, type EnDict } from "../src/content/i18n/en.ts";
import { loadKnowledge } from "../src/content/knowledge/index.ts";
import { methodsData } from "../src/methods/catalog.ts";
import { hocLech } from "../src/hoclech/catalog.ts";
import { sciences } from "../src/science/catalog.ts";
import { COMPETENCIES, itemsFor } from "../src/content/nangLuc/index.ts";
import { renderSeoHead, resolveSeoSiteUrl, SITE_DESCRIPTION, SITE_TITLE } from "./seo-meta.ts";
import { staticPolicy } from "./build/scriptPolicy.ts";
import { ABOUT_FAQ } from "../src/content/about/aboutFaq.ts";
import { ABOUT_APPLICATIONS } from "../src/content/about/aboutApplications.ts";
import { ABOUT_DIFFERENCES } from "../src/content/about/aboutDifferences.ts";
import { ABOUT_STORY } from "../src/content/about/aboutStory.ts";
import { educationChallenges } from "../src/content/about/educationChallenges.ts";
import { STORY_PREVIEW } from "../src/home/storyPreview.ts";
import { englishHref, isEnglishPath, routePath } from "../src/lib/langPath.ts";

type SeoPage = {
  path: string;
  title: string;
  description: string;
  body: string;
  structuredData?: Record<string, unknown>[];
  noindex?: boolean;
  interactive?: boolean;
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

const pagePaths = new Set<string>();
function addPage(page: SeoPage): void {
  if (pagePaths.has(page.path)) throw new Error(`Duplicate SEO route: ${page.path}`);
  pagePaths.add(page.path);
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

function breadcrumb(path: string, label: string, english = false): string {
  const parentPath = path.startsWith("/t/")
    ? "/"
    : path.includes("/")
      ? path.slice(0, path.lastIndexOf("/"))
      : "";
  const parent = parentPath && parentPath !== "/"
    ? `<a href="${escapeHtml(parentPath)}">Bàn Toán</a> / `
    : `<a href="/">Bàn Toán</a> / `;
  return `<nav aria-label="${english ? "Navigation" : "Điều hướng"}">${parent}<span>${escapeHtml(label)}</span></nav>`;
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
  if (page.interactive) {
    const fallback = `<div id="root"><main id="content" class="lesson-preview">${page.body}</main></div>`;
    return template.replace(/<div id="root">[\s\S]*?<\/div>/, () => fallback).replace(/<!-- SEO_HEAD_START -->[\s\S]*?<!-- SEO_HEAD_END -->/, `${head}\n    ${structuredData}`);
  }
  const body = `<main id="content" class="seo-content">${page.body}</main>`;
  return template
    .replace(/<!-- SEO_HEAD_START -->[\s\S]*?<!-- SEO_HEAD_END -->/, `${head}\n    ${structuredData}`)
    .replace(/<div id="root">[\s\S]*?<\/div>/, `<div id="root">${body}</div>`);
}

function learningResource(name: string, path: string, text: string, type: string, language = "vi"): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name,
    description: description(text),
    learningResourceType: type,
    inLanguage: language,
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
  const homePath = englishHref(path, "/");
  const homeUrl = siteUrl ? new URL(homePath, siteUrl).href : homePath;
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

/** FAQPage phải khớp câu chữ người đọc thấy, nên dùng chung ABOUT_FAQ với trang Giới thiệu. */
function faqData(path: string): Record<string, unknown> {
  const english = isEnglishPath(path);
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: english ? "en" : "vi",
    ...(siteUrl ? { url: new URL(path, siteUrl).href } : {}),
    mainEntity: ABOUT_FAQ.map((item) => ({
      "@type": "Question",
      name: plainText(english ? item.qEn : item.q),
      acceptedAnswer: { "@type": "Answer", text: plainText(english ? item.aEn : item.a) },
    })),
  };
}

/** Các bước lấy đúng danh sách "Cách suy nghĩ" đang hiển thị trên trang phương pháp. */
function howToData(name: string, steps: string[], text: string): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    description: description(text),
    inLanguage: "vi",
    step: steps.map((step) => ({ "@type": "HowToStep", text: plainText(step) })),
  };
}

function educationSection(lang: "vi" | "en"): string {
  const { title, lead, note, items, practice, hintLabel, answerLabel, right, wrong } = educationChallenges(lang);
  const rows = items.map((item, index) =>
    `<article><div><h3>${escapeHtml(item.title)}</h3>${paragraph(item.problem)}</div><div>${paragraph(item.solution)}<a href="${escapeHtml(item.href)}">${escapeHtml(item.action)} <span aria-hidden="true">→</span></a>
      <details class="education-practice"><summary>${escapeHtml(practice)}</summary>${paragraph(item.question)}
        <fieldset><legend>${lang === "vi" ? "Chọn đáp án để tự kiểm tra" : "Choose an answer to check it"}</legend>
          ${item.choices.map(([label, feedback], choice) =>
            `<details name="practice-${index}"><summary>${escapeHtml(label)}</summary><div><strong>${escapeHtml(choice === item.correct ? right : wrong)}</strong> ${escapeHtml(feedback)}</div></details>`
          ).join("")}
        </fieldset>
        <details><summary>${escapeHtml(hintLabel)}</summary>${paragraph(item.hint)}</details>
        <details><summary>${escapeHtml(answerLabel)}</summary>${paragraph(item.answer)}</details>
      </details></div></article>`,
  ).join("");
  return `<section class="education" aria-labelledby="van-de-giao-duc"><h2 id="van-de-giao-duc">${escapeHtml(title)}</h2><p class="education-lead">${escapeHtml(lead)}</p>${rows}<p class="education-note">${escapeHtml(note)}</p></section>`;
}

function storyPreview(lang: "vi" | "en"): string {
  const story = STORY_PREVIEW[lang];
  const href = escapeHtml(story.href);
  return `<section><h2>${escapeHtml(story.title)}</h2>${paragraph(story.text)}<p><strong>${escapeHtml(story.motto)}</strong></p><p><a href="${href}">${escapeHtml(story.link)}</a></p></section>`;
}

function aboutStory(lang: "vi" | "en"): string {
  const story = ABOUT_STORY[lang];
  const chapters = story.chapters.map((chapter) =>
    `<h3>${escapeHtml(chapter.title)}</h3>${chapter.paragraphs.map(paragraph).join("")}`,
  ).join("");
  return `<section aria-labelledby="about-story"><h2 id="about-story">${escapeHtml(story.title)}</h2>${chapters}<p><strong>${escapeHtml(story.closing)}</strong></p></section>`;
}

function aboutApplications(lang: "vi" | "en"): string {
  const later = ABOUT_APPLICATIONS[lang];
  const chapters = later.chapters.map((chapter) =>
    `<h3>${escapeHtml(chapter.title)}</h3>${chapter.paragraphs.map(paragraph).join("")}`,
  ).join("");
  const benefits = `<ul>${later.benefits.map((text) => `<li>${escapeHtml(text)}</li>`).join("")}</ul>`;
  const uses = `<ul>${later.uses.map((item) => `<li><a href="${escapeHtml(item.href)}"><strong>${escapeHtml(item.area)}</strong></a>: ${escapeHtml(item.use)}</li>`).join("")}</ul>`;
  return `<section aria-labelledby="about-later"><h2 id="about-later">${escapeHtml(later.title)}</h2>${paragraph(later.note)}${chapters}</section><section aria-labelledby="about-gains"><h2 id="about-gains">${escapeHtml(later.benefitsTitle)}</h2>${benefits}</section><section aria-labelledby="about-uses"><h2 id="about-uses">${escapeHtml(later.usesTitle)}</h2>${paragraph(later.usesLead)}${uses}</section>`;
}

function aboutDifferences(lang: "vi" | "en"): string {
  const differences = ABOUT_DIFFERENCES[lang];
  const commonLabel = lang === "vi" ? "Khi học theo cách tách rời:" : "With a fragmented approach:";
  const banToanLabel = lang === "vi" ? "Bàn Toán hướng tới:" : "Bàn Toán aims to:";
  return `<section aria-labelledby="about-differences"><h2 id="about-differences">${escapeHtml(differences.title)}</h2>${paragraph(differences.lead)}${differences.items.map((item) =>
    `<div><h3>${escapeHtml(item.title)}</h3><p><strong>${commonLabel}</strong> ${escapeHtml(item.common)}</p><p><strong>${banToanLabel}</strong> ${escapeHtml(item.banToan)}</p></div>`,
  ).join("")}</section>`;
}

const homeTitle = SITE_TITLE;
const homeDescription = SITE_DESCRIPTION;
addPage({
  path: "/",
  title: homeTitle,
  description: homeDescription,
  body: `<article><h1>Học toán lớp 1–12 cùng Bàn Toán</h1>${paragraph(homeDescription)}<h2>Kiến thức theo lớp</h2>${linkList(GRADES.map((grade) => ({ href: `/kien-thuc/${grade}`, label: `Toán lớp ${grade}` })))}<h2>Chuyên đề THPT</h2>${linkList(topics.filter((topic) => topic.status === "ready").map((topic) => ({ href: `/t/${topic.id}`, label: topic.title })))}${educationSection("vi")}${storyPreview("vi")}</article>`,
  structuredData: [{
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "Bàn Toán",
    description: homeDescription,
    ...(siteUrl
      ? { url: siteUrl.href, logo: new URL("/icon-512.png", siteUrl).href }
      : {}),
  }, {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Bàn Toán",
    description: homeDescription,
    inLanguage: "vi",
    ...(siteUrl ? { url: siteUrl.href } : {}),
  }],
});

for (const topic of topics) {
  const path = `/t/${topic.id}`;
  const stream = streams.find((item) => item.id === topic.stream);
  const ready = topic.status === "ready";
  const gradeLabel = topic.grade === "university" ? "Đại học" : `Lớp ${topic.grade}`;
  const title = `${topic.title} — Toán ${gradeLabel.toLowerCase()} · Bàn Toán`;
  const descriptionText = `${topic.blurb} ${topic.think.nhin} ${topic.think.lam}`;
  const label = topic.title;
  const gradeLink = topic.grade === "university"
    ? `<a href="/kien-thuc">Xem kiến thức</a>`
    : `<a href="/kien-thuc/${topic.grade}">Xem kiến thức lớp ${topic.grade}</a>`;
  addPage({
    path,
    title,
    description: descriptionText,
    noindex: !ready,
    body: `<article>${breadcrumb(path, label)}<h1>${escapeHtml(topic.title)}</h1>${paragraph(topic.blurb)}<p><strong>${escapeHtml(stream?.vi ?? "Toán")} · ${escapeHtml(gradeLabel)}</strong></p><section><h2>Nhận biết</h2>${paragraph(topic.think.nhin)}<h2>Cách làm</h2>${paragraph(topic.think.lam)}<h2>Kết quả</h2>${paragraph(topic.think.ket)}<h2>Lỗi thường gặp</h2>${paragraph(topic.trap)}</section><p>${gradeLink}</p></article>`,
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

for (const lang of ["vi", "en"] as const) {
  const english = lang === "en";
  const root = english ? "/en/khoa-hoc" : "/khoa-hoc";
  const heading = english ? "Applied mathematics in science" : "Toán ứng dụng trong khoa học";
  const intro = english
    ? "Explore maths in programming, data analysis, physics, chemistry, biology, statistics, finance and accounting."
    : "Khám phá cách dùng toán trong lập trình, dữ liệu, vật lý, hóa học, sinh học, thống kê, tài chính và kế toán.";
  addPage({
    path: root,
    interactive: true,
    title: `${heading} · Bàn Toán`,
    description: intro,
    body: `<article>${breadcrumb(root, heading, english)}<h1>${heading}</h1>${paragraph(intro)}${linkList(sciences.map((science) => ({ href: `${root}/${science.id}`, label: english ? science.titleEn : science.title })))}</article>`,
    structuredData: [learningResource(heading, root, intro, "Course", lang), breadcrumbData(root, heading)],
  });
  for (const science of sciences) {
    const path = `${root}/${science.id}`;
    const title = english ? science.titleEn : science.title;
    const blurb = english ? science.blurbEn : science.blurb;
    addPage({
      path,
      interactive: true,
      title: `${title} · Bàn Toán`,
      description: blurb,
      body: `<article>${breadcrumb(path, title, english)}<h1>${escapeHtml(title)}</h1>${paragraph(blurb)}<p><a href="${root}">${english ? "All science topics" : "Xem các chủ đề toán ứng dụng"}</a></p></article>`,
      structuredData: [learningResource(title, path, blurb, "Study guide", lang), breadcrumbData(path, title)],
    });
  }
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
    structuredData: [learningResource(method.title, path, method.blurb, "Study guide"), breadcrumbData(path, method.title), howToData(`Cách áp dụng ${method.title}`, method.thinking, method.blurb)],
  });
}

// Toán cho người học lệch: trang chọn môn và một trang cho mỗi môn mạnh, cả hai thứ tiếng.
for (const english of [false, true]) {
  const root = english ? "/en/hoc-lech" : "/hoc-lech";
  const heading = english ? hocLech.titleEn : hocLech.title;
  const lead = english ? hocLech.leadEn : hocLech.lead;
  addPage({
    path: root,
    interactive: true,
    title: `${heading} · Bàn Toán`,
    description: lead,
    body: `<article>${breadcrumb(root, heading, english)}<h1>${escapeHtml(heading)}</h1>${paragraph(lead)}${list(english ? hocLech.gentleEn : hocLech.gentle)}${linkList(hocLech.paths.map((item) => ({ href: `${root}/${item.id}`, label: english ? item.titleEn : item.title })))}</article>`,
    structuredData: [learningResource(heading, root, lead, "Course", english ? "en" : "vi"), breadcrumbData(root, heading)],
  });
  for (const item of hocLech.paths) {
    const path = `${root}/${item.id}`;
    const title = english ? item.titleEn : item.title;
    const blurb = english ? item.blurbEn : item.blurb;
    const bridges = item.bridges.map((bridge) => `<section><h2>${escapeHtml(bridge.title)}</h2>${paragraph(bridge.know)}${paragraph(bridge.math)}${paragraph(bridge.example.prompt)}${list(bridge.example.steps)}${paragraph(bridge.example.result)}</section>`).join("");
    addPage({
      path,
      interactive: true,
      title: `${title} · Bàn Toán`,
      description: blurb,
      body: `<article>${breadcrumb(path, title, english)}<h1>${escapeHtml(title)}</h1>${paragraph(blurb)}${english ? "" : paragraph(item.opener) + bridges}<p><a href="${root}">${english ? "All subjects" : "Chọn môn khác"}</a></p></article>`,
      structuredData: [learningResource(title, path, blurb, "Study guide", english ? "en" : "vi"), breadcrumbData(path, title)],
    });
  }
}

addPage({
  path: "/tim-kiem",
  title: "Tìm kiếm · Bàn Toán",
  description: "Tìm chuyên đề, công thức, bài học theo lớp, phương pháp giải và toán ứng dụng trên Bàn Toán.",
  noindex: true,
  body: `<article>${breadcrumb("/tim-kiem", "Tìm kiếm")}<h1>Tìm kiếm trên Bàn Toán</h1>${paragraph("Gõ từ khóa không dấu cũng được: đạo hàm, tích phân, xác suất, thống kê. Kết quả gồm chuyên đề, công thức, bài học theo lớp, phương pháp giải và khoa học.")}<h2>Có gì để tìm</h2>${linkList([
    { href: "/kien-thuc", label: "Kiến thức lớp 1–12" },
    { href: "/so-cong-thuc", label: "Sổ công thức" },
    { href: "/phuong-phap", label: "Phương pháp giải" },
    { href: "/khoa-hoc", label: "Toán ứng dụng trong khoa học" },
  ])}</article>`,
});

for (const en of [false, true]) {
  const path = en ? "/en/phan-tich-dinh-luong" : "/phan-tich-dinh-luong";
  const title = en ? "Quantitative analysis" : "Phân tích định lượng";
  const lead = en
    ? "Practise reading charts and calculating means, medians, ranges, differences, shares and percentage changes."
    : "Luyện đọc biểu đồ, tính trung bình, trung vị, khoảng biến thiên, chênh lệch, tỉ trọng và phần trăm thay đổi với dữ liệu thực hành.";
  addPage({
    path, interactive: true, title: title + " · Bàn Toán", description: lead,
    body: `<article>${breadcrumb(path, title, en)}<h1>${title}</h1>${paragraph(lead)}</article>`,
    structuredData: [learningResource(title, path, lead, "Practice", en ? "en" : "vi"), breadcrumbData(path, title)],
  });
}

for (const en of [false, true]) {
  const path = en ? "/en/xuong-hinh" : "/xuong-hinh";
  const title = en ? "Workshop" : "Xưởng hình";
  const lead = en
    ? "Construct plane and solid figures, trace loci and measure a river or a tree. Explore angle errors and practise with your own readings."
    : "Dựng hình phẳng và hình không gian, vẽ quỹ tích, đo bề rộng sông và chiều cao cây. Khảo sát sai số góc và luyện tập với số đo của bạn.";
  const tools = [
    { href: path + "?khu=thuc-dia&cong-cu=tram-do", label: en ? "Survey station" : "Trạm đo" },
    { href: path + "?khu=dung-hinh&cong-cu=quy-tich", label: en ? "Loci" : "Quỹ tích" },
    { href: path + "?khu=khoi&cong-cu=duong-di", label: en ? "Paths on a box" : "Đường đi trên hộp" }
  ];
  addPage({
    path, interactive: true, title: title + " · Bàn Toán", description: lead,
    body: `<article>${breadcrumb(path, title, en)}<h1>${title}</h1>${paragraph(lead)}${linkList(tools)}</article>`,
    structuredData: [learningResource(title, path, lead, "Practice", en ? "en" : "vi"), breadcrumbData(path, title)],
  });
}

// Tám năng lực tư duy: trang chính và một trang cho mỗi năng lực, hai bản Việt và Anh.
for (const en of [false, true]) {
  const root = en ? "/en/nang-luc" : "/nang-luc";
  const hubTitle = en ? "Eight mathematical thinking skills" : "Tám năng lực tư duy toán học";
  const hubLead = en
    ? "Logical, critical and abstract thinking, generalisation, counterexamples, proof, modelling real problems and comparing methods, each with a worked example and practice for grades 1–12."
    : "Tư duy logic, phản biện, trừu tượng, khái quát hóa, tìm phản ví dụ, chứng minh, mô hình hóa thực tế và so sánh cách giải, mỗi năng lực có ví dụ mẫu và bài luyện lớp 1–12.";
  addPage({
    path: root, interactive: true, title: hubTitle + " · Bàn Toán", description: hubLead,
    body: `<article>${breadcrumb(root, hubTitle, en)}<h1>${escapeHtml(hubTitle)}</h1>${paragraph(hubLead)}${linkList(COMPETENCIES.map((c) => ({ href: `${root}/${c.id}`, label: en ? c.name.en : c.name.vi })))}</article>`,
    structuredData: [learningResource(hubTitle, root, hubLead, "Practice", en ? "en" : "vi"), breadcrumbData(root, hubTitle)],
  });
  for (const c of COMPETENCIES) {
    const path = `${root}/${c.id}`;
    const title = en ? c.name.en : c.name.vi;
    const lead = en ? c.what.en : c.what.vi;
    const items = itemsFor(c.id).map((item) => (en ? item.title.en : item.title.vi));
    addPage({
      path, interactive: true, title: `${title} · Bàn Toán`, description: lead,
      body: `<article>${breadcrumb(path, title, en)}<h1>${escapeHtml(title)}</h1>${paragraph(lead)}${paragraph(en ? c.why.en : c.why.vi)}${list(items)}</article>`,
      structuredData: [learningResource(title, path, lead, "Practice", en ? "en" : "vi"), breadcrumbData(path, title)],
    });
  }
}

// Trang SPA tĩnh: metadata riêng cho mỗi route, không index trang tìm kiếm.
const spaPages: Array<{ path: string; title: string; description: string; noindex?: boolean }> = [
  { path: "/nang-cap", title: "Các gói Plus, Pro, Premium, Teacher · Bàn Toán", description: "Bốn gói trả phí của Bàn Toán: Plus, Pro, Premium cho học sinh và Teacher cho thầy cô. Bài học và luyện tập vẫn miễn phí." },
  { path: "/tai-khoan", title: "Tài khoản · Bàn Toán", description: "Đăng nhập bằng email để giữ gói đã mua khi đổi máy. Tài khoản không bắt buộc.", noindex: true },
  { path: "/bai-mau", title: "Bài mẫu rồi tự làm · Bàn Toán", description: "Học từng dạng toán THPT qua ba chặng: xem bài mẫu và tự giải thích từng bước, làm cùng một câu, rồi tự làm một câu." },
  { path: "/the-cong-thuc", title: "Thẻ công thức · Bàn Toán", description: "Tự nhớ lại công thức Toán THPT từ tên của nó rồi mới xem, ôn giãn cách sau 1, 3, 7 và 21 ngày. Miễn phí." },
  { path: "/on-tron", title: "Ôn trộn hằng ngày · Bàn Toán", description: "Tám câu mỗi ngày trộn các chủ đề đã học, không ghi tên chủ đề, kèm câu đã thuộc quay lại sau 30 và 60 ngày để chống quên." },
  { path: "/lo-trinh", title: "Lộ trình học riêng tới ngày thi · Bàn Toán", description: "Làm bài kiểm tra đầu vào ngắn, Bàn Toán biết bạn yếu chủ đề nào rồi xếp việc từng ngày tới ngày thi, tự lập lại sau mỗi bài làm." },
  { path: "/chinh-sach", title: "Chính sách · Bàn Toán", description: "Chính sách bảo mật, hoàn tiền và yêu cầu dữ liệu cá nhân của Bàn Toán." },
  { path: "/de-thi", title: "Đề thi Toán theo lớp và chủ đề · Bàn Toán", description: "Đề kiểm tra giữa kì, cuối kì và đề từng chương cho lớp 1–12, đề theo chủ đề THPT và đại học, mỗi đề ba mã đề, chấm ngay, có lời giải và in được, miễn phí." },
  { path: "/thi-thu", title: "Thi thử Toán · Bàn Toán", description: "Làm bài thi thử Toán theo lớp, tự chấm điểm và xem lời giải từng bước." },
  { path: "/cham-bai", title: "Chấm bài Toán · Bàn Toán", description: "Gửi bài làm để nhận nhận xét, điểm và gợi ý cải thiện từ Bàn Toán." },
  { path: "/phu-huynh", title: "Phòng phụ huynh · Bàn Toán", description: "Theo dõi tiến độ học tập của con, đóng học phí và quản lý gói Premium." },
  { path: "/bao-cao", title: "Báo cáo học tập · Bàn Toán", description: "Xem báo cáo chi tiết về kết quả học tập, thời gian và điểm số từng chuyên đề." },
  { path: "/ban-do-kien-thuc", title: "Bản đồ kiến thức Toán lớp 1–12 · Bàn Toán", description: "162 khái niệm và 521 kỹ năng Toán lớp 1–12 nối với nhau bằng quan hệ cần trước: thấy mình hổng ở đâu, luyện thích ứng theo mức thành thạo và làm lại bài đã làm." },
  { path: "/luyen-thich-ung", title: "Luyện thích ứng theo mức thành thạo · Bàn Toán", description: "Câu dễ hay khó tùy bạn đang ở đâu; làm sai liền ở bài khó thì quay về đúng phần còn hổng, luyện cho chắc rồi trở lại. Miễn phí, chạy cả khi không có mạng." },
  { path: "/lam-lai", title: "Làm lại bài đã làm · Bàn Toán", description: "Câu sai làm lại ngay, câu đúng quay lại sau 1, 3, 7, 14 và 30 ngày để nhớ lâu." },
  { path: "/on-loi-sai", title: "Góp ý và báo lỗi · Bàn Toán", description: "Gửi phản hồi, báo lỗi hoặc đề xuất cải thiện cho Bàn Toán." },
  { path: "/so-cong-thuc", title: "Sổ công thức Toán · Bàn Toán", description: "Tổng hợp công thức Toán lớp 1–12: đại số, hình học, xác suất, thống kê, hàm số và dữ liệu." },
  { path: "/danh-gia", title: "Đánh giá kiến thức · Bàn Toán", description: "Làm bài đánh giá ngắn để kiểm tra kiến thức và nhận lộ trình học tập phù hợp." },
  { path: "/thi-nghiem", title: "Thí nghiệm Toán · Bàn Toán", description: "14 phòng thí nghiệm Toán THPT với 94 thử thách: đặt hình, đoán trước kết quả, kéo thanh trượt rồi kiểm bằng phép tính." },
  { path: "/tu-duy", title: "Tư duy và sáng tạo · Bàn Toán", description: "Bài toán để nghĩ chứ không chỉ để tính: tìm lỗi sai, tìm phản ví dụ, tự ra đề, thử nhiều cách giải và ước lượng, theo lớp 1–12 và chuyên đề THPT." },
  { path: "/vi-sao", title: "Vì sao công thức đúng · Bàn Toán", description: "Tự dựng lại 16 công thức Toán hay dùng từng bước: hằng đẳng thức, nghiệm bậc hai, Viète, Pythagore, định lý cosin, cấp số, tổ hợp, đạo hàm, logarit và xác suất có điều kiện." },
  { path: "/khong-may-tinh", title: "Vòng không máy tính · Bàn Toán", description: "Mười câu tính nhẩm bằng một ý hay, đoán cỡ đáp số trước khi tính và tập nhận ra khi máy tính hiện một con số vô lý." },
  { path: "/to-mo", title: "Góc tò mò · Bàn Toán", description: "Mỗi ngày một câu đố toán nhỏ và những kết quả bất ngờ như trùng ngày sinh, gấp giấy tới Mặt Trăng, đổi cửa hay giữ cửa: đoán trước rồi tự kéo để kiểm tra." },
  { path: "/luyen", title: "Luyện tập Toán · Bàn Toán", description: "Bài tập thể hình theo từng chuyên đề, tự động chấm điểm và giải thích lỗi." },
  { path: "/hom-nay", title: "Hôm nay · Bàn Toán", description: "Vòng học hằng ngày khoảng 20 phút: một bài gợi ý, vài câu tự làm, ôn lại chỗ sai và đếm ngược đến kỳ thi." },
  { path: "/bam-lop", title: "Bám lớp · Bàn Toán", description: "Tự học theo đúng chương đang học trên lớp, lớp 1–12: các buổi tự học, kiểm tra 15 phút, ôn giữa kỳ và cuối kỳ chấm ngay trên thang 10, miễn phí." },
  { path: "/sang-tao", title: "Xưởng sáng tạo · Bàn Toán", description: "Tự làm ra thứ của mình bằng toán: vẽ hoa văn từ công thức, tìm nhiều cách tạo một số, tìm hết đáp án của bài nhiều nghiệm và tự ra câu đố gửi bạn bè." },
  { path: "/lop-hoc", title: "Giao bài · Bàn Toán", description: "Giáo viên soạn bài luyện lớp 1–12, gửi đường dẫn cho học sinh và nhận mã kết quả để xem bảng điểm, không cần tài khoản." },
  { path: "/lam-bai", title: "Làm bài · Bàn Toán", description: "Làm bài thầy cô giao trên Bàn Toán và gửi lại mã kết quả.", noindex: true },
  { path: "/phieu", title: "Phiếu bài tập · Bàn Toán", description: "Mở bài giảng, phiếu bài tập và mô phỏng thầy cô tự soạn trên Bàn Toán.", noindex: true },
  { path: "/so-loi", title: "Tổ chức sai lầm · Bàn Toán", description: "Xem và phân loại các lỗi hay gặp khi học Toán, với cách khắc phục từng loại." },
  { path: "/gioi-thieu-ban-be", title: "Giới thiệu bạn bè · Bàn Toán", description: "Chia sẻ link giới thiệu Bàn Toán; hoa hồng ghi khi bạn bè trả Premium và được duyệt chi.", noindex: true },
  { path: "/blog", title: "Blog · Bàn Toán", description: "Đọc bài viết, chia sẻ cách giải và trò chuyện về toán học cùng cộng đồng." },
  { path: "/en/blog", title: "Blog · Bàn Toán", description: "Read, share and discuss mathematical ideas with fellow learners." },
  { path: "/nghien-cuu", title: "Nghiên cứu Toán · Bàn Toán", description: "Các bài nghiên cứu, mở rộng và ý tưởng toán học cao cấp trên Bàn Toán." },
  { path: "/soan-tai-lieu", title: "Soạn tài liệu · Bàn Toán", description: "Soạn văn bản in, bài giảng, phiếu bài tập tự chấm và mô phỏng kéo thả, rồi in, chia sẻ hoặc giao cho lớp trên Bàn Toán." },
  { path: "/may-tinh", title: "Máy tính Toán · Bàn Toán", description: "Công cụ tính toán hỗ trợ giải phương trình, hàm số và hình học trên Bàn Toán." },
  { path: "/quan-ly-tai-chinh", title: "Quản lý tài chính cá nhân · Bàn Toán", description: "Sổ dòng tiền cá nhân: ghi thu chi theo ngày, xem số dư thấp nhất, tỷ lệ 50/30/20, quỹ khẩn cấp và dự báo 3 tháng." },
  { path: "/en/quan-ly-tai-chinh", title: "Personal finance · Bàn Toán", description: "A personal cash-flow ledger: record income and spending by day, find the lowest balance, review 50/30/20, your emergency fund and a 3-month forecast." },
  { path: "/bao-cao-tai-chinh", title: "Đọc báo cáo tài chính · Bàn Toán", description: "Doanh thu, chi phí, lợi nhuận; cách đọc báo cáo kết quả kinh doanh; mối quan hệ giữa sổ cái và bảng cân đối kế toán, có ví dụ và chứng minh." },
  { path: "/en/bao-cao-tai-chinh", title: "Reading financial statements · Bàn Toán", description: "Revenue, cost and profit; how to read an income statement; how the ledger becomes a balance sheet, with a worked month and a proof." },
  { path: "/bao-cao-ca-nhan", title: "Báo cáo cá nhân · Bàn Toán", description: "Báo cáo tiến độ học tập cá nhân, điểm số và thời gian dành cho từng chuyên đề." },
];
for (const page of spaPages) {
  addPage({
    interactive: true,
    path: page.path,
    title: page.title,
    description: page.description,
    noindex: page.noindex,
    body: `<article>${breadcrumb(page.path, page.title.split(" · ")[0] ?? page.title)}<h1>${escapeHtml(page.title)}</h1>${paragraph(page.description)}<p><a href="/">Về trang chủ Bàn Toán</a></p></article>`,
    structuredData: [learningResource(page.title, page.path, page.description, "Study guide"), breadcrumbData(page.path, page.title.split(" · ")[0] ?? page.title)],
  });
}

// Direct visits from the bilingual education examples must load the interactive
// tools in their own edition, including after refreshing a shared URL.
const englishEducationTools = [
  { path: "/en/vi-sao", title: "Why formulas are true", description: "Derive familiar mathematics formulas step by step, including Pythagoras’ theorem." },
  { path: "/en/ban-do-kien-thuc", title: "Knowledge map", description: "Explore prerequisites for mathematics skills in grades 1–12 and find topics to review." },
  { path: "/en/lam-lai", title: "Retry past exercises", description: "Review recorded exercises, retry mistakes and practise again after a break." },
  { path: "/en/so-loi", title: "Questions still wrong", description: "Review missed mixed-drill questions, possible causes and related lessons." },
  { path: "/en/phu-huynh", title: "Parents", description: "Explore parent mode and see the weekly learning report on your child’s device." },
];
for (const page of englishEducationTools) {
  addPage({
    interactive: true,
    path: page.path,
    title: page.title + " · Bàn Toán",
    description: page.description,
    body: `<article>${breadcrumb(page.path, page.title, true)}<h1>${escapeHtml(page.title)}</h1>${paragraph(page.description)}<p><a href="/en">Bàn Toán home</a></p></article>`,
    structuredData: [learningResource(page.title, page.path, page.description, "Study guide", "en"), breadcrumbData(page.path, page.title)],
  });
}

for (const english of [false, true]) {
  const path = english ? "/en/phan-tich-thpt" : "/phan-tich-thpt";
  const title = english ? "15 high-school topics decoded" : "Giải mã 15 chuyên đề THPT";
  const lead = english
    ? "Explore 15 grade 10–12 math topics through puzzles, experiments, worked solutions, and common mistakes from algebra to probability."
    : "Khám phá 15 chuyên đề Toán lớp 10–12 bằng câu đố, thí nghiệm, bài giải từng bước và những lỗi dễ mắc từ đại số đến xác suất.";
  addPage({
    path,
    title: `${title} · Bàn Toán`,
    description: lead,
    interactive: true,
    body: `<article>${breadcrumb(path, title, english)}<h1>${escapeHtml(title)}</h1>${paragraph(lead)}<p><a href="${english ? "/en" : "/"}">${english ? "Back to the home page" : "Về trang chủ Bàn Toán"}</a></p></article>`,
    structuredData: [learningResource(title, path, lead, "Study guide", english ? "en" : "vi"), breadcrumbData(path, title)],
  });
}

// Trang Giới thiệu: phần FAQ hiển thị trên giao diện, kèm FAQPage khớp đúng câu chữ.
const aboutPath = STORY_PREVIEW.vi.href;
addPage({
  path: aboutPath,
  title: "Giới thiệu Bàn Toán · Bàn Toán",
  description: ABOUT_STORY.vi.lead,
  body: `<article>${breadcrumb(aboutPath, "Giới thiệu")}<h1>Giới thiệu Bàn Toán</h1>${paragraph(ABOUT_STORY.vi.lead)}${educationSection("vi")}${aboutStory("vi")}${aboutApplications("vi")}${aboutDifferences("vi")}<section><h2>Câu hỏi thường gặp</h2>${ABOUT_FAQ.map((item) => `<h3>${escapeHtml(plainText(item.q))}</h3>${paragraph(item.a)}`).join("")}</section>${linkList([
    { href: "/kien-thuc", label: "Kiến thức lớp 1–12" },
    { href: "/phuong-phap", label: "Phương pháp giải" },
    { href: "/so-cong-thuc", label: "Sổ công thức" },
    { href: "/chinh-sach", label: "Chính sách" },
  ])}</article>`,
  structuredData: [faqData(aboutPath), breadcrumbData(aboutPath, "Giới thiệu")],
});

const englishAbout = STORY_PREVIEW.en.href;
addPage({
  path: englishAbout,
  title: "About Bàn Toán · Bàn Toán",
  description: ABOUT_STORY.en.lead,
  body: `<article>${breadcrumb(englishAbout, "About", true)}<h1>About Bàn Toán</h1>${paragraph(ABOUT_STORY.en.lead)}${educationSection("en")}${aboutStory("en")}${aboutApplications("en")}${aboutDifferences("en")}<section><h2>Frequently asked questions</h2>${ABOUT_FAQ.map((item) => `<h3>${escapeHtml(item.qEn)}</h3>${paragraph(item.aEn)}`).join("")}</section>${linkList([
    { href: "/en/kien-thuc", label: "Mathematics by grade" },
    { href: "/en/phuong-phap", label: "Solving methods" },
    { href: aboutPath, label: "Tiếng Việt" },
  ])}</article>`,
  structuredData: [faqData(englishAbout), breadcrumbData(englishAbout, "About")],
});

// Trang tài liệu từng chuyên đề: /tai-lieu/:id
for (const topic of topics.filter((t) => t.status === "ready")) {
  const path = `/tai-lieu/${topic.id}`;
  addPage({
    path,
    title: `${topic.title} — Tài liệu ôn tập · Bàn Toán`,
    description: `${topic.blurb} Tài liệu ôn tập Toán lớp ${topic.grade}, chuyên đề ${topic.title}.`,
    body: `<article>${breadcrumb(path, topic.title)}<h1>${escapeHtml(topic.title)} — Tài liệu ôn tập</h1>${paragraph(topic.blurb)}<p><strong>${streamName(topic.stream, "vi")} · Lớp ${topic.grade}</strong></p><p><a href="/t/${topic.id}">Xem chuyên đề trên Bàn Toán</a> · <a href="/kien-thuc/${topic.grade}">Xem kiến thức lớp ${topic.grade}</a></p></article>`,
    structuredData: [learningResource(`${topic.title} — Tài liệu ôn tập`, path, topic.blurb, "Study guide"), breadcrumbData(path, topic.title)],
  });
}

// Trang luyện tập theo lớp: /luyen-lop/:grade
for (const grade of GRADES) {
  const path = `/luyen-lop/${grade}`;
  addPage({
    path,
    title: `Luyện tập Toán lớp ${grade} · Bàn Toán`,
    description: `Bài tập thể hình Toán lớp ${grade}, tự động chấm điểm và giải thích lỗi từng bước.`,
    body: `<article>${breadcrumb(path, `Lớp ${grade}`)}<h1>Luyện tập Toán lớp ${grade}</h1>${paragraph(`Bài tập thể hình Toán lớp ${grade}, tự động chấm điểm và giải thích lỗi từng bước.`)}<p><a href="/kien-thuc/${grade}">Xem kiến thức lớp ${grade}</a> · <a href="/luyen">Xem mọi bài tập luyện</a></p></article>`,
    structuredData: [learningResource(`Luyện tập Toán lớp ${grade}`, path, `Bài tập thể hình Toán lớp ${grade}`, "Quiz"), breadcrumbData(path, `Lớp ${grade}`)],
  });
}

// Thư viện đề thi theo lớp: /de-thi/lop-:grade
for (const grade of GRADES) {
  const path = `/de-thi/lop-${grade}`;
  const lead = `Đề kiểm tra giữa học kì, cuối học kì và đề kiểm tra từng chương môn Toán lớp ${grade}${grade >= 10 ? " theo cấu trúc đề thi từ 2025" : ""}, ba mã đề mỗi đề, chấm ngay, có lời giải và in được.`;
  addPage({
    path,
    interactive: true,
    title: `Đề thi Toán lớp ${grade} · Bàn Toán`,
    description: lead,
    body: `<article>${breadcrumb(path, `Đề thi lớp ${grade}`)}<h1>Đề thi Toán lớp ${grade}</h1>${paragraph(lead)}<p><a href="/de-thi">Mọi đề thi</a> · <a href="/kien-thuc/${grade}">Kiến thức lớp ${grade}</a></p></article>`,
    structuredData: [learningResource(`Đề thi Toán lớp ${grade}`, path, lead, "Quiz"), breadcrumbData(path, `Đề thi lớp ${grade}`)],
  });
}

const englishMethods = "/en/phuong-phap";
addPage({
  path: englishMethods,
  title: methodsData.titleEn + " · Bàn Toán",
  description: methodsData.leadEn,
  body: `<h1>${escapeHtml(methodsData.titleEn)}</h1>${paragraph(methodsData.leadEn)}${linkList(methodsData.methods.map(m => ({href: englishMethods + "/" + m.id, label: m.titleEn})))}`,
});

function englishMath(value: string): string {
  return value.split("$").map((part, index) => index % 2
    ? katex.renderToString(part, { output: "mathml", throwOnError: true })
    : escapeHtml(part)).join("");
}

function englishList(lines: string[]): string {
  return "<ol>" + lines.map(line => `<li>${englishMath(line)}</li>`).join("") + "</ol>";
}

for (const m of methodsData.methods) {
  const en = methodEn(m.id);
  if (!en) throw new Error("Missing English method " + m.id);
  const sections = [
    ["When to use", en.spot], ["Solution strategy", en.thinking],
    ["Domain and conditions", en.care], ["Formulas", en.formulas ?? m.formulas],
    ["Common mistakes", en.mistakes],
  ] as const;
  const examples = m.examples.map(({id}) => en.examples[id]!);
  const practice = m.practice.map(({id}) => en.practice[id]!);
  addPage({
    path: englishMethods + "/" + m.id, title: m.titleEn + " · Bàn Toán", description: en.blurb,
    body: `<a href="/en/phuong-phap">All solving methods</a><h1>${escapeHtml(m.titleEn)}</h1><p>${englishMath(en.blurb)}</p>`
      + sections.map(([label, lines]) => `<h2>${label}</h2>${englishList(lines)}`).join("")
      + examples.map(e => `<h2>${englishMath(e.title)}</h2><p>${englishMath(e.prompt)}</p>${englishList(e.steps)}<p>${englishMath(e.result)}</p>`).join("")
      + "<h2>Practice</h2>" + practice.map(e => `<p>${englishMath(e.prompt)}</p><details><summary>Show solution</summary>${englishList(e.steps)}<p>${englishMath(e.answer)}</p></details>`).join(""),
  });
}

/** English editions sit beside the Vietnamese content, one JSON file per grade or topic. */
async function readEn(kind: "grades" | "knowledge", id: string): Promise<EnDict> {
  const file = new URL(`../src/content/i18n/${kind}/${id}.json`, import.meta.url);
  return JSON.parse(await readFile(file, "utf8")) as EnDict;
}

function enParagraph(value: string): string {
  return `<p>${englishMath(value)}</p>`;
}

function enList(lines: string[], ordered = false): string {
  if (lines.length === 0) return "";
  const tag = ordered ? "ol" : "ul";
  return `<${tag}>${lines.map((line) => `<li>${englishMath(line)}</li>`).join("")}</${tag}>`;
}

for (const en of [false, true]) {
  const path = en ? "/en/dai-hoc" : "/dai-hoc";
  const title = en ? "University maths" : "Toán đại học";
  const lead = en ? "Explore linear algebra, calculus and probability with worked exercises."
    : "Tìm hiểu đại số tuyến tính, giải tích và xác suất qua bài tập có lời giải.";
  const sections = UNI_TOPICS.map(topic => {
    const label = en ? topic.titleEn : topic.title;
    const href = (en ? "/en/t/" : "/t/") + topic.id;
    return `<section><h2><a href="${href}">${escapeHtml(label)}</a></h2>`
      + enList(en ? topic.linesEn : topic.lines) + enParagraph(en ? topic.drillEn : topic.drill)
      + `<details><summary>${en ? "Show solution" : "Xem lời giải"}</summary>`
      + enList(en ? topic.stepsEn : topic.steps, true) + enParagraph(en ? topic.answerEn : topic.answer)
      + "</details></section>";
  });
  const available = courses.filter((course) => course.ready);
  const links = available.map((course) => ({
    href: path + "/" + course.id,
    label: en ? course.titleEn : course.title,
  }));
  for (const course of available) {
    const url = path + "/" + course.id;
    const name = en ? course.titleEn : course.title;
    const blurb = en ? course.blurbEn : course.blurb;
    addPage({
      path: url, interactive: true, title: name + " · Bàn Toán", description: blurb,
      body: `<article><a href="${path}">${title}</a><h1>${escapeHtml(name)}</h1>${paragraph(blurb)}</article>`,
      structuredData: [learningResource(name, url, blurb, "Study guide", en ? "en" : "vi"), breadcrumbData(url, name)],
    });
  }
  addPage({ path, interactive: true, title: title + " · Bàn Toán", description: lead,
    body: `<h1>${title}</h1>${paragraph(lead)}${sections.join("")}`
      + `<h2>${en ? "Further reading and simulations (Vietnamese)" : "Bài đọc và mô phỏng"}</h2>${linkList(links)}`,
    structuredData: [learningResource(title, path, lead, "Study guide", en ? "en" : "vi")] });
}

const englishRoot = "/en";
const englishGradeIndex = "/en/kien-thuc";
addPage({
  path: englishRoot,
  title: "Bàn Toán — Math grades 1–12, topics and step-by-step solutions",
  description: "Learn to think, analyse and solve problems with maths. Lessons for grades 1–12 with worked examples, interactive figures, practice and step-by-step solutions.",
  body: `<article><h1>Learn math with Bàn Toán</h1>${enParagraph("Bàn Toán is a living desk for mathematics from grade 1 to grade 12: read a lesson, move the figures, practise, and read step-by-step solutions on the same page.")}<h2>Mathematics by grade</h2>${linkList(GRADES.map((grade) => ({ href: `${englishGradeIndex}/${grade}`, label: `Grade ${grade}` })))}<h2>Upper-secondary topics</h2>${linkList(topics.filter((topic) => topic.status === "ready").map((topic) => ({ href: `/en/t/${topic.id}`, label: topic.titleEn })))}<h2>Applications</h2><p><a href="/en/khoa-hoc">Applied mathematics in science</a></p><h2>Solving methods</h2><p><a href="${englishMethods}">Solving methods in English</a></p>${educationSection("en")}${storyPreview("en")}</article>`,
  structuredData: [{
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "Bàn Toán",
    description: "Mathematics lessons for grades 1–12 with worked examples, interactive figures and practice.",
    ...(siteUrl ? { url: new URL("/en", siteUrl).href, logo: new URL("/icon-512.png", siteUrl).href } : {}),
  }],
});

addPage({
  path: englishGradeIndex,
  title: "Mathematics grades 1–12 · Bàn Toán",
  description: "Choose a grade from 1 to 12 to study mathematics with worked examples, interactive figures and practice.",
  body: `<article>${breadcrumb(englishGradeIndex, "Grades 1–12", true)}<h1>Mathematics grades 1–12</h1>${enParagraph("Choose a grade to see the lessons, worked examples and practice for the 2018 curriculum.")}<h2>Choose a grade</h2>${linkList(GRADES.map((grade) => ({ href: `${englishGradeIndex}/${grade}`, label: `Grade ${grade}` })))}</article>`,
  structuredData: [learningResource("Mathematics grades 1–12", englishGradeIndex, "Mathematics lessons from grade 1 to grade 12.", "Course", "en")],
});

for (const grade of GRADES) {
  const book = await loadGradeBook(grade);
  if (!book) throw new Error(`Could not load grade book ${grade}.`);
  const enBook = localizeGradeBook(book, await readEn("grades", `grade-${grade}`));
  const gradePath = `${englishGradeIndex}/${grade}`;
  const lessons = enBook.chapters.flatMap((chapter) => chapter.lessons.map((lesson) => ({ chapter, lesson })));
  addPage({
    path: gradePath,
    title: `Grade ${grade} math: lessons and examples · Bàn Toán`,
    description: `${enBook.title} ${lessons.length} mathematics lessons for grade ${grade}, with summaries, examples and practice.`,
    body: `<article>${breadcrumb(gradePath, `Grade ${grade}`, true)}<h1>Grade ${grade} mathematics</h1>${enParagraph(enBook.title)}<h2>Lessons</h2>${linkList(lessons.map(({ lesson }) => ({ href: `${gradePath}/${lesson.id}`, label: lesson.title })))}</article>`,
    structuredData: [learningResource(`Grade ${grade} mathematics`, gradePath, enBook.title, "Course", "en"), breadcrumbData(gradePath, `Grade ${grade}`)],
  });
  for (const { chapter, lesson } of lessons) {
    const path = `${gradePath}/${lesson.id}`;
    const title = `${plainText(lesson.title)} — Grade ${grade} math · Bàn Toán`;
    const details = [
      `<article>${breadcrumb(path, lesson.title, true)}<h1>${escapeHtml(plainText(lesson.title))}</h1><p><strong>${escapeHtml(plainText(chapter.title))}</strong></p>`,
      enParagraph(lesson.summary),
      lesson.whyTrue ? `<h2>Why it works</h2>${enParagraph(lesson.whyTrue)}` : "",
      lesson.pitfalls ? `<h2>Common mistake</h2>${enParagraph(lesson.pitfalls)}` : "",
      lesson.examples.map((example, index) => `<section><h2>Example ${index + 1}</h2>${enParagraph(example.prompt)}${enList(example.steps.map((step) => `${step.claim} — ${step.why}`))}${enParagraph(example.ket)}</section>`).join(""),
      `<p><a href="${gradePath}">All grade ${grade} mathematics lessons</a></p></article>`,
    ].join("");
    addPage({
      path,
      title,
      description: `${lesson.summary} ${lesson.whyTrue ?? ""}`,
      body: details,
      interactive: true,
      structuredData: [learningResource(title, path, lesson.summary, "Lesson", "en"), breadcrumbData(path, lesson.title)],
    });
  }
}

for (const topic of topics) {
  if (topic.status !== "ready") continue;
  const pack = await loadKnowledge(topic.id);
  if (!pack) continue;
  const enPack = localizeKnowledge(pack, await readEn("knowledge", topic.id));
  const path = `/en/t/${topic.id}`;
  const sections = enPack.sections.map((section) =>
    `<section><h2>${englishMath(section.title)}</h2>${section.items.map((item) => `${item.title ? `<h3>${englishMath(item.title)}</h3>` : ""}${enParagraph(item.text)}`).join("")}</section>`,
  ).join("");
  addPage({
    path,
    interactive: true,
    title: `${topic.titleEn} — Mathematics topic · Bàn Toán`,
    description: topic.blurbEn,
    body: `<article>${breadcrumb(path, topic.titleEn, true)}<h1>${escapeHtml(topic.titleEn)}</h1>${enParagraph(topic.blurbEn)}<section><h2>Overview</h2><h3>What it is</h3>${enParagraph(enPack.tongQuat.la)}<h3>What it is for</h3>${enParagraph(enPack.tongQuat.dungDe)}<h3>Where it connects</h3>${enParagraph(enPack.tongQuat.lienHe)}</section>${enPack.canBiet.length ? `<section><h2>Prerequisites</h2>${enList(enPack.canBiet)}</section>` : ""}${sections}<section><h2>Remember</h2>${enList(enPack.canNho, true)}</section>${enPack.lienQuan.length ? `<section><h2>Related topics</h2><ul>${enPack.lienQuan.map((item) => { const related = topics.find((candidate) => candidate.id === item.id); return `<li><a href="/en/t/${item.id}">${escapeHtml(related?.titleEn ?? item.id)}</a>: ${englishMath(item.vi)}</li>`; }).join("")}</ul></section>` : ""}<p><a href="${englishGradeIndex}">Mathematics by grade</a></p></article>`,
    structuredData: [learningResource(topic.titleEn, path, topic.blurbEn, "Study guide", "en"), breadcrumbData(path, topic.titleEn)],
  });
}

const template = await readFile(join(dist, "index.html"), "utf8");
// Lesson pages render formulas at once, so let the browser fetch KaTeX with the app's own code.
// Other pages (home, Hôm nay, Máy tính…) load it only if they show a formula.
const katexChunk = (await readdir(join(dist, "assets"))).find((name) => /^katex-[\w-]+\.js$/.test(name));
const katexPreload = katexChunk ? `<link rel="modulepreload" crossorigin href="/assets/${katexChunk}">` : "";
const showsFormulas = (path: string) => /^\/(?:t|kien-thuc)\//.test(routePath(path));
for (const page of pages) {
  const file = page.path === "/"
    ? join(dist, "index.html")
    : join(dist, page.path.slice(1), "index.html");
  if (page.path !== "/") await mkdir(dirname(file), { recursive: true });
  const english = isEnglishPath(page.path);
  const vi = routePath(page.path);
  const en = englishHref("/en", vi);
  const paired = pages.some((candidate) => candidate.path === vi) && pages.some((candidate) => candidate.path === en);
  let html = pageHtml(page, template);
  if (katexPreload && showsFormulas(page.path)) html = html.replace("</head>", `${katexPreload}\n</head>`);
  if (paired) {
    // Keep the interactive About page on direct visits, including its language switch.
    if (english && page.path !== englishAbout && !page.interactive) {
      const head = staticPolicy + renderSeoHead({ ...page, siteUrl });
      html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${head}<link rel="icon" type="image/svg+xml" href="/favicon.svg"><link rel="apple-touch-icon" sizes="180x180" href="/icon-180.png"><style>body{max-width:48rem;margin:auto;padding:1.2rem;font:1.1rem/1.65 system-ui;color:#172e35}math{font-size:1.1em}li{margin:.4em 0}summary{cursor:pointer}a{color:#075d74}</style></head><body><nav><a href="${vi}" lang="vi">Tiếng Việt</a></nav><main>${page.body}</main></body></html>`;
    }
    if (english) {
      html = html.replace('<html lang="vi">', '<html lang="en">')
        .replace('content="vi_VN"', 'content="en_US"')
        .replace(/<meta property="og:locale:alternate"[^>]*>/, '<meta property="og:locale:alternate" content="vi_VN" />');
    }
    if (siteUrl) {
      html = html.replace(/<link rel="alternate" hreflang="[^"]+"[^>]*>/g, "")
        .replace("</head>", ["vi", "en", "x-default"].map(lang =>
          `<link rel="alternate" hreflang="${lang}" href="${escapeHtml(new URL(lang === "en" ? en : vi, siteUrl).href)}">`
        ).join("\n") + "</head>");
    }
  }
  await writeFile(file, html, "utf8");
}

// Static hosts need a file for bookmarked routes before the client router can take over.
// Reuse the new page's canonical URL and leave the aliases out of the sitemap.
for (const prefix of ["kien-thuc/3", "en/kien-thuc/3"]) {
  for (const [legacy, current] of grade3Bookmarks) {
    const folder = join(dist, prefix, legacy);
    await mkdir(folder, { recursive: true });
    await copyFile(join(dist, prefix, current, "index.html"), join(folder, "index.html"));
  }
}

const notFound = `<!doctype html>
<html lang="vi"><head><meta charset="utf-8">${staticPolicy}<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Không có trang này · Bàn Toán</title><meta name="description" content="Đường dẫn không tồn tại hoặc đã thay đổi."></head>
<body><main><p>404</p><h1>Không có trang này</h1><p>Đường dẫn có thể đã đổi hoặc gõ nhầm.</p><a href="/">Về trang chủ Bàn Toán</a></main></body></html>`;
await writeFile(join(dist, "404.html"), notFound, "utf8");

const robotsPath = join(dist, "robots.txt");
const robots = (await readFile(robotsPath, "utf8")).replace(/^Sitemap:.*$/gim, "").trimEnd();
await writeFile(robotsPath, `${robots}\nSitemap: ${new URL("/sitemap.xml", siteUrl).href}\n`, "utf8");

const entries = pages.filter((page) => !page.noindex);
const urlXml = (page: SeoPage): string => {
  const loc = escapeHtml(new URL(page.path, siteUrl).href);
  const path = routePath(page.path);
  const isHome = path === "/";
  const isTopicOrLesson = path.startsWith("/khoa-hoc/") || path.startsWith("/t/") || path.startsWith("/kien-thuc/") || path.startsWith("/phuong-phap/") || path.startsWith("/tai-lieu/") || path.startsWith("/luyen-lop/") || path.startsWith("/de-thi/");
  const priority = isHome ? "1.0" : isTopicOrLesson ? "0.8" : "0.6";
  const changefreq = isHome || isTopicOrLesson ? "weekly" : "monthly";
  return `  <url><loc>${loc}</loc><changefreq>${changefreq}</changefreq><priority>${priority}</priority></url>`;
};
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.map(urlXml).join("\n")}\n</urlset>\n`;
await writeFile(join(dist, "sitemap.xml"), xml, "utf8");
console.log(`Generated ${pages.length} route HTML files and ${entries.length} sitemap URLs.`);
