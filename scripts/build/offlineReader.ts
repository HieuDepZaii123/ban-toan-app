import { readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import katex from "katex";
import { topics } from "../../src/content/catalog.ts";
import { gradeBooks, lessonsOf } from "../../src/content/grades/index.ts";
import { localizeGradeBook, type EnDict } from "../../src/content/i18n/en.ts";
import { formulaGroups } from "../../src/content/formulaBook.ts";

const escape = (s: string) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const math = (tex: string) => katex.renderToString(tex, { output: "mathml", throwOnError: true });
const mixed = (s: string) => s.split("$").map((part, i) => i % 2 ? math(part) : escape(part)).join("");

// No second request is needed when the browser loses its worker between HTML and JS.
// Keep the same sources as the interactive lessons and use native MathML without web fonts.
export function offlineReader() {
  const sheets: string[] = [];
  const add = (path: string, title: string, body: string) => {
    sheets.push(`<template data-path="${escape(path)}" data-title="${escape(title)}"><h1>${mixed(title)}</h1>${body}</template>`);
  };
  for (const en of [false, true]) {
    const prefix = en ? "/en" : "";
    for (const topic of topics) {
      const g = en ? topic.thinkEn : topic.think;
      const labels = en ? ["Recognize", "Method", "Result", "Common mistake"] : ["Nhận biết", "Cách làm", "Kết quả", "Lỗi thường gặp"];
      const lines = [g.nhin, g.lam, g.ket, en ? topic.trapEn : topic.trap];
      add(prefix + "/t/" + topic.id, en ? topic.titleEn : topic.title,
        `<p>${mixed(en ? topic.blurbEn : topic.blurb)}</p>` +
        lines.map((line, i) => `<h2>${labels[i]}</h2><p>${mixed(line)}</p>`).join(""));
    }
    for (const book of gradeBooks) {
      const title = (en ? "Grade " : "Lớp ") + book.grade;
      const local = en ? localizeGradeBook(book, JSON.parse(readFileSync(
        new URL(`../../src/content/i18n/grades/grade-${book.grade}.json`, import.meta.url), "utf8",
      )) as EnDict) : book;
      const path = prefix + "/kien-thuc/" + book.grade;
      add(path, title, lessonsOf(local).map(({ lesson }) =>
        `<section id="read-${escape(lesson.id)}"><h2>${mixed(lesson.title)}</h2><p>${mixed(lesson.summary)}</p></section>`
      ).join(""));
    }
    add(prefix + "/so-cong-thuc", en ? "Formulas" : "Sổ công thức", formulaGroups.flatMap((group) =>
      group.items.map((item) => `<h2>${escape(en ? item.nameEn ?? item.name : item.name)}</h2><div>${math(item.tex)}</div>` +
        (item.note ? `<p>${mixed(en ? item.noteEn ?? item.note : item.note)}</p>` : ""))
    ).join(""));
  }
  // Do not parse hundreds of unused MathML expressions on every normal navigation.
  const packed = gzipSync(sheets.join(""), { level: 9 }).toString("base64");
  const html = `<aside id="bt-reader" hidden>
    <style>
      body.bt-reading{background:#faf8f2;color:#183832;margin:0}
      body.bt-reading #root,body.bt-reading #asset-notice{display:none}
      #bt-reader{max-width:44rem;margin:0 auto;padding:22px;font:1rem/1.65 system-ui;color:#183832}
      #bt-reader h1{font-size:1.8rem;line-height:1.2}#bt-reader h2{font-size:1.14rem;color:#086656;margin:1.5rem 0 .25rem}
      #bt-reader p{margin:.35rem 0}#bt-reader div,#bt-reader p{overflow-x:auto}
      #bt-reader select,#bt-reader button{box-sizing:border-box;max-width:100%;border:1px solid #8fae9e;border-radius:6px;padding:.65rem;background:white;color:inherit;font:inherit;margin:.5rem .5rem 0 0}
    </style>
    <strong>Bàn Toán</strong><p id="read-note" role="status"></p><select id="read-list" hidden></select><button id="read-again" type="button"></button>
    <article></article>
    <script src="/offline-reader.js"></script>
  </aside>`;
  const script = `
    (function(){
      const reader = document.getElementById("bt-reader");
      const list = document.getElementById("read-list");
      async function show() {
        if (!reader.hidden) return;
        const en = document.documentElement.lang === "en";
        const prefix = en ? "/en" : "";
        reader.hidden = false;
        document.body.classList.add("bt-reading");
        const note = document.getElementById("read-note");
        note.textContent = en ? "Reconnect to open this page." : "Kết nối lại để mở trang này.";
        const button = document.getElementById("read-again");
        button.textContent = en ? "Reload page" : "Tải lại trang";
        button.onclick = () => location.reload();
        const content = document.createElement("template");
        try {
          const data = Uint8Array.from(atob("${packed}"), c => c.charCodeAt(0));
          const stream = new Blob([data]).stream().pipeThrough(new DecompressionStream("gzip"));
          content.innerHTML = await new Response(stream).text();
        } catch { return; }
        if (reader.hidden) return;
        const pages = Array.from(content.content.querySelectorAll("template[data-path]"));
        const sheets = pages.filter(p => p.dataset.path.startsWith("/en/") === en);
        let path = location.pathname.replace(/^\\/en(?=\\/)/, "").replace(/\\/$/, "");
        path = path.replace(/^\\/tai-lieu\\//, "/t/").replace(/^\\/luyen-lop\\//, "/kien-thuc/");
        const part = path.split("/")[3];
        const match = sheets.find(p=>prefix+path===p.dataset.path || (prefix+path).startsWith(p.dataset.path+"/"));
        note.textContent = en ? "Offline summaries. Reconnect to open the interactive page." : "Bản tóm tắt ngoại tuyến. Kết nối lại để mở trang tương tác.";
        list.hidden = false;
        list.setAttribute("aria-label",en ? "Choose a summary" : "Chọn bản tóm tắt");
        for (const page of sheets) list.add(new Option(page.dataset.title,page.dataset.path));
        function read(page) {
          list.value = page.dataset.path;
          reader.querySelector("article").replaceChildren(page.content.cloneNode(true));
          document.title = page.dataset.title + " · Bàn Toán";
          window.scrollTo(0,0);
        }
        list.onchange = () => read(sheets.find(page => page.dataset.path === list.value));
        if (match) read(match);
        else {
          const prompt = new Option(en ? "Choose a summary" : "Chọn bản tóm tắt", "", true, true);
          prompt.disabled = true;
          list.add(prompt,0);
        }
        if (part) document.getElementById("read-"+part)?.scrollIntoView();
      }
      window.addEventListener("bt-reader",show);
      window.addEventListener("popstate", () => {
        reader.hidden = true;
        list.replaceChildren();
        reader.querySelector("article").replaceChildren();
        document.body.classList.remove("bt-reading");
      });
      if (document.documentElement.hasAttribute("data-reader")) show();
    })();
  `;
  return { html, script };
}
