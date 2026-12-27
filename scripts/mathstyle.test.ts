/**
 * Quy ước trình bày công thức trong bài lớp 1–12 (quy tắc nằm ở scripts/mathStyle.ts).
 * Những chỗ đã có từ trước nằm trong mathstyle-baseline.json: chỉ chỗ mới mới bị báo lỗi.
 * Chạy: tsx scripts/mathstyle.test.ts            (--all: in cả chỗ cũ; --write: ghi lại danh sách chỗ cũ)
 */
import { readFileSync, writeFileSync } from "node:fs";
import { gradeBooks } from "../src/content/grades/index.ts";
import { MATH, mathIssues, proseIssues } from "./mathStyle.ts";

const BASELINE = new URL("./mathstyle-baseline.json", import.meta.url);
/** Trường dành cho máy, không hiện cho người học. */
const SKIP = new Set(["expr", "expect", "code", "id", "checks", "check", "figure", "widget", "kind"]);

function* texts(value: unknown): Generator<string> {
  if (typeof value === "string") yield value;
  else if (Array.isArray(value)) for (const item of value) yield* texts(item);
  else if (value && typeof value === "object") {
    for (const [key, item] of Object.entries(value)) if (!SKIP.has(key)) yield* texts(item);
  }
}

const found = new Map<string, Map<string, string>>();
let maths = 0;
for (const book of gradeBooks) {
  for (const chapter of book.chapters) {
    for (const lesson of chapter.lessons) {
      const report = (rule: string, text: string): void => {
        const rows = found.get(rule) ?? new Map<string, string>();
        rows.set(text, `${book.grade}/${lesson.id}`);
        found.set(rule, rows);
      };
      for (const text of texts(lesson)) {
        for (const tex of text.match(MATH) ?? []) {
          maths += 1;
          for (const issue of mathIssues(tex, book.grade <= 5 ? "primary" : "upper", false, false, book.grade >= 10)) report(issue.rule, tex);
        }
        for (const issue of proseIssues(text)) report(issue.rule, text);
      }
    }
  }
}

if (process.argv.includes("--write")) {
  const rows = Object.fromEntries([...found].sort(([a], [b]) => a.localeCompare(b)).map(([rule, list]) => [rule, [...list.keys()].sort()]));
  writeFileSync(BASELINE, `${JSON.stringify(rows, null, 1)}\n`);
}
const old = JSON.parse(readFileSync(BASELINE, "utf8")) as Record<string, string[]>;
const all = process.argv.includes("--all");
let known = 0;
let fresh = 0;
for (const [rule, rows] of found) {
  const accepted = new Set(old[rule]);
  for (const [text, where] of rows) {
    const isKnown = accepted.has(text);
    if (isKnown) known += 1;
    else fresh += 1;
    if (all || !isKnown) console.error(`${isKnown ? "cũ " : "MỚI"} ${where}: ${rule}\n     ${text}`);
  }
}
if (fresh) {
  console.error(`mathstyle: ${fresh} chỗ mới sai quy ước`);
  process.exit(1);
}
console.log(`mathstyle ok: ${maths} công thức, còn ${known} chỗ cũ chưa sửa`);
