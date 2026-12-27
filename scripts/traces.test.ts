/**
 * Mỗi đoạn code trong bài Khoa học có bản ghi chạy từng bước, và bản ghi khớp lần chạy thật mới nhất.
 * Chạy: tsx scripts/traces.test.ts
 */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { traces } from "../src/science/CodeTrace.tsx";
import { scienceLessons } from "../src/science/lessons.ts";

const codes = Object.values(scienceLessons)
  .flatMap((lesson) => [lesson.basic.code, lesson.exam.code, lesson.adv.code])
  .filter((code): code is string => typeof code === "string");
assert.ok(codes.length > 0, "không tìm thấy đoạn code nào trong bài Khoa học");
for (const code of codes)
  assert.ok(
    traces.some((item) => item.code === code),
    `thiếu bản ghi chạy từng bước cho: ${code.split("\n")[0]}`,
  );
for (const trace of traces) {
  const lines = trace.run.split("\n").length;
  assert.ok(
    trace.steps.length > 1,
    `bản ghi quá ngắn: ${trace.code.split("\n")[0]}`,
  );
  for (const step of trace.steps)
    assert.ok(
      step.line === -1 || (step.line >= 0 && step.line < lines),
      `dòng ngoài đoạn code: ${step.line}`,
    );
}
execFileSync("python3", ["scripts/make_traces.py", "--check"], {
  stdio: ["ignore", "ignore", "inherit"],
});
console.log(
  `traces ok: ${codes.length} đoạn trong bài, ${traces.length} bản ghi`,
);
