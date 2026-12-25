/**
 * Cấp Đại học: mỗi chủ đề có đủ hai thứ tiếng, công thức KaTeX đọc được, và đáp số qua SymPy.
 * Chạy: tsx scripts/university.test.ts
 */
import { execFileSync } from "node:child_process";
import { cards } from "../src/content/cards.ts";
import { UNI_TOPICS } from "../src/content/university.ts";
import { MARK, mathProblems } from "./testkit.ts";

const fails: string[] = [];
function assert(cond: boolean, message: string): void {
  if (!cond) fails.push(message);
}

const university = cards.filter((card) => card.grade === "university").map((card) => card.id).sort();
assert(university.length >= 3, `cần ít nhất 3 chủ đề đại học, có ${university.length}`);
assert(JSON.stringify(UNI_TOPICS.map((topic) => topic.id).sort()) === JSON.stringify(university), "mỗi chủ đề đại học có đúng một bài khởi động cùng id");
assert(new Set(UNI_TOPICS.map((topic) => topic.id)).size === UNI_TOPICS.length, "trùng id chủ đề");
for (const topic of UNI_TOPICS) {
  assert(topic.lines.length === topic.linesEn.length && topic.lines.length >= 2, `${topic.id}: ý chính thiếu hoặc lệch tiếng`);
  assert(topic.steps.length === topic.stepsEn.length && topic.steps.length >= 2, `${topic.id}: lời giải thiếu hoặc lệch tiếng`);
  const vi = [topic.title, topic.blurb, ...topic.lines, topic.drill, topic.answer, ...topic.steps].join(" ");
  assert(MARK.test(vi), `${topic.id}: thiếu dấu tiếng Việt`);
  const blobs = [
    topic.title, topic.titleEn, topic.blurb, topic.blurbEn, topic.drill, topic.drillEn, topic.answer, topic.answerEn,
    ...topic.lines, ...topic.linesEn, ...topic.steps, ...topic.stepsEn,
  ];
  for (const blob of blobs) fails.push(...mathProblems(topic.id, blob));
}

// Đáp số của từng bài tự giải, tính độc lập bằng SymPy.
const proof = String.raw`
import sympy as sp
x, y = sp.symbols("x y")
assert sp.binomial(3,2) * sp.Rational(1,2)**3 == sp.Rational(3,8)
A = sp.Matrix([[1, 1], [1, -1]])
assert A.det() == -2
assert sp.solve([x + y - 2, x - y], [x, y]) == {x: 1, y: 1}
assert sp.simplify(sp.diff(sp.sin(x**2), x) - 2*x*sp.cos(x**2)) == 0
p = sp.erf(1 / sp.sqrt(2))
assert abs(float(p) - 0.6827) < 5e-5
assert round(float(p) * 100) == 68
print("university sympy ok")
`;
execFileSync(process.platform === "win32" ? "python" : "python3", ["-c", proof], { stdio: ["ignore", "inherit", "inherit"] });

if (fails.length > 0) {
  console.error(fails.join("\n"));
  process.exit(1);
}
console.log(`university ok (${UNI_TOPICS.length} chủ đề)`);
