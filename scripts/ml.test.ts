/**
 * 16 thuật toán học máy: đáp số bài luyện khớp phép tính thật, KaTeX, và đối chiếu sympy.
 * Run with: tsx scripts/ml.test.ts
 */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import katex from "katex";
import { algorithms, known } from "../src/science/mlAtlas/algorithms.ts";
import * as ml from "../src/science/mlAtlas/compute.ts";
import { mathProblems } from "./testkit.ts";

const near = (a: number, b: number, tol = 1e-9, what = "") => assert.ok(Math.abs(a - b) <= tol, `${what}: ${a} ≠ ${b}`);

// Cấu trúc: 16 thuật toán mới, mỗi cái có mô phỏng, đủ phần đánh giá và trường hợp dùng.
assert.equal(algorithms.length, 16);
assert.equal(new Set(algorithms.map((a) => a.id)).size, 16);
assert.equal(known.length, 17);
for (const a of algorithms) {
  assert.ok(ml.demos[a.id], `demo ${a.id}`);
  assert.ok(a.strengths.length >= 2 && a.weaknesses.length >= 2 && a.use.length >= 2, a.id);
  assert.ok(a.verify.length >= 1, `verify ${a.id}`);
  for (const pair of [a.title, a.story, a.idea, a.mathNote, a.example, a.cost, a.data, a.fails, a.avoid, ...a.strengths, ...a.weaknesses, ...a.use]) {
    assert.equal(pair.length, 2, a.id);
    for (const text of pair) assert.ok(text.trim(), a.id);
  }
}

// Mọi công thức hiển thị được, và không có chữ tiếng Việt lọt vào $…$.
const fails: string[] = [];
for (const a of algorithms) {
  for (const tex of Array.isArray(a.math) ? a.math : [a.math]) katex.renderToString(tex, { throwOnError: true, strict: "ignore", displayMode: true });
  const texts = [a.story, a.idea, a.mathNote, a.example, a.cost, a.data, a.fails, a.avoid, ...a.strengths, ...a.weaknesses, ...a.use].flat();
  const d = a.drill;
  for (const text of [...texts, d.q, d.qEn, d.answer, d.answerEn, ...d.steps, ...d.stepsEn]) fails.push(...mathProblems(a.id, text));
  assert.equal(d.steps.length, d.stepsEn.length, a.id);
}
assert.deepEqual(fails, []);

// Đáp số các bài luyện, tính lại bằng chính mã của mô phỏng.
assert.deepEqual([3, -1.5, 0.5].map((z) => ml.softThreshold(z, 1)), [2, -0.5, 0]);
near(ml.ridgeShrink(3, 1), 1.5);
assert.equal(ml.elasticNet(0.5, 1, 1), 0);
{
  const r = ml.perceptron([{ x: [2, 1], y: 1 }, { x: [-1, -2], y: -1 }], 1);
  assert.deepEqual(r.w, [2, 1]);
  assert.equal(r.b, 1);
  assert.equal(ml.perceptron(ml.perceptronData, 8).mistakes, 0, "perceptron converges within the slider range");
}
{
  const r = ml.adaReweight(10, 3);
  near(r.alpha, 0.5 * Math.log(7 / 3));
  near(r.wrong, 1 / 6);
  near(r.right, 1 / 14);
  near(3 * r.wrong, 0.5);
}
assert.deepEqual(ml.dbscan([1, 2, 3, 7, 8, 9, 15].map((x) => [x, 0] as [number, number]), 1.5, 3), [0, 0, 0, 1, 1, 1, -1]);
{
  const pts = [1, 2, 4, 8, 9].map((x) => [x, 0] as [number, number]);
  assert.deepEqual(ml.singleLinkage(pts).map(([d]) => d), [1, 1, 2, 4]);
  const cut = ml.cutAt(pts, 3);
  assert.equal(cut.count, 2);
  assert.deepEqual(cut.groups.slice(0, 3).map((g) => g === cut.groups[0]), [true, true, true]);
}
near(ml.responsibility(2, [0, 3]), 1 / (1 + Math.exp(1.5)), 1e-12, "gmm");
{
  const h = ml.em(ml.gmmData, 8).history;
  for (let i = 1; i < h.length; i++) assert.ok(h[i]! >= h[i - 1]! - 1e-9, "EM never lowers log-likelihood");
}
near(ml.cFactor(256), 10.24, 0.01, "c(256)");
near(ml.isolationScore(ml.cFactor(256) / 2, 256), Math.SQRT1_2);
near(ml.isolationScore(ml.cFactor(256), 256), 0.5);
{
  const shop = [["B", "V"], ["B", "V"], ["B", "V"], ["B", "V"], ["B"], ["B"], ["V"], ["T"], ["T"], ["C"]];
  near(ml.support(["B", "V"], shop), 0.4);
  near(ml.confidence(["B"], ["V"], shop), 2 / 3);
  near(ml.lift(["B"], ["V"], shop), 4 / 3);
}
{
  const s = ml.mfStep([1, 0.5], [2, 1], 4, 0.1);
  near(s.e, 1.5);
  near(s.p[0]! * s.q[0]! + s.p[1]! * s.q[1]!, 3.49375, 1e-12, "mf");
  const t = ml.trainMf(80).history;
  assert.ok(t[t.length - 1]! < t[0]! / 10, "matrix factorisation learns the known cells");
}
near(ml.smooth([10, 12, 11], 0.4).next, 10.88, 1e-12, "smoothing");
{
  const v = ml.viterbi([true, false], 0.7);
  assert.deepEqual(v.path, [1, 0]);
  near(v.best, 0.108, 1e-12, "viterbi");
  near(v.deltas[1]![1], 0.0315, 1e-12, "viterbi rain");
}
near(0.5 ** 10, 1 / 1024);
near(0.95 ** 10, 0.599, 0.0005);
near(ml.qUpdate(2, 0.5, 1, 0.9, 4), 3.3, 1e-12, "q");
assert.equal(ml.corridor(0.58).goRight, false);
assert.equal(ml.corridor(0.59).goRight, true);
near(ml.ucb(0.6, 50, 100), 1.029, 0.001, "ucb A");
near(ml.ucb(0.5, 5, 100), 1.857, 0.001, "ucb B");
near(0.9 * 2 + Math.sqrt(1 - 0.81), 2.236, 0.0005, "diffusion");
near(ml.alphaBar(0), 1);
assert.ok(ml.alphaBar(1000) < 1e-3);
assert.deepEqual(ml.pagerank([[1, 2], [2], [0]], 0.85, 1).map((x) => Number(x.toFixed(12))), [1 / 3, 23 / 120, 19 / 40].map((x) => Number(x.toFixed(12))));
near(ml.pagerank(ml.webGraph, 0).reduce((s, x) => s + x, 0), 1);
near(ml.pagerank(ml.webGraph, 0.85).reduce((s, x) => s + x, 0), 1, 1e-9, "pagerank sums to 1");

// Mô phỏng chạy được ở mọi nấc thanh trượt, không sinh số hỏng trên biểu đồ.
for (const [id, demo] of Object.entries(ml.demos)) {
  const { min, max, step, initial } = demo.slider;
  assert.ok(initial >= min && initial <= max, id);
  for (let v = min; v <= max + 1e-9; v += step) {
    const r = demo.run(Number(v.toFixed(6)));
    assert.ok(!/null|NaN|Infinity/.test(JSON.stringify(r.plot)), `${id} plot at ${v}`);
    assert.ok(r.metrics.length >= 2 && r.note[0] && r.note[1], id);
  }
}

// Đối chiếu độc lập bằng sympy.
const rows = algorithms.flatMap((a) => a.verify.map((row) => ({ ...row, where: a.id })));
const dir = mkdtempSync(join(tmpdir(), "ml-sympy-"));
writeFileSync(join(dir, "rows.json"), JSON.stringify(rows));
execFileSync("python3", ["scripts/ml_sympy.py", join(dir, "rows.json")], { stdio: "inherit" });
console.log(`ml ok: ${algorithms.length} algorithms, ${rows.length} sympy rows`);
