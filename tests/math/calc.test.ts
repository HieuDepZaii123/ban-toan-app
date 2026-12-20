import { convertBase } from "../../src/calc/base.ts";
/**
 * Máy tính khoa học: thứ tự phép tính, miền thực, và bộ nhớ riêng.
 * Run with: tsx tests/math/calc.test.ts
 */
import assert from "node:assert/strict";
import { compileCurve, evaluate, findIntersections, formatCalc } from "../../src/calc/evaluate.ts";
import { CALC_ANS_KEY, CALC_HISTORY_KEY, CALC_MODE_KEY, HISTORY_LIMIT, pushHistory, readAns, readHistory, readMode, writeAns, writeHistory, writeMode, type CalcStore } from "../../src/calc/memory.ts";

function value(source: string, mode: "deg" | "rad" = "deg", ans: number | null = null): number {
  const outcome = evaluate(source, mode, ans);
  assert.equal(outcome.ok, true, `${source} -> ${outcome.ok ? "" : outcome.code}`);
  if (!outcome.ok) throw new Error(source);
  return outcome.value;
}

function code(source: string, mode: "deg" | "rad" = "deg", ans: number | null = null): string {
  const outcome = evaluate(source, mode, ans);
  assert.equal(outcome.ok, false, source);
  return outcome.ok ? "" : outcome.code;
}

for (const [expr, expected] of [
  ["5!",120], ["0!",1], ["-3!^2",-36], ["200*(1+15%)",230], ["50%",0.5],
  ["asin(0.5)",30], ["acos(-1)",180], ["atan(1)",45], ["cbrt(-27)",-3],
  ["exp(0)",1], ["logb(2,8)",3], ["hypot(3,4)",5], ["gcd(-18,12)",6],
  ["lcm(4,6)",12], ["lcm(0,0)",0], ["mod(-7,3)",2], ["nCr(5,2)",10],
  ["nPr(5,2)",20], ["nCr(1000,999)",1000], ["nPr(0,0)",1],
  ["median(4,1,2,8)",3], ["mean(2,4,9)",5], ["sd(1,3)",1], ["stdev(1,2,3)",1],
  ["sum(min(2,3),max(1,5))",7], ["round(-1.5)",-1], ["floor(-1.2)",-2], ["ceil(-1.2)",-1],
] as const) assert.ok(Math.abs(value(expr)-expected)<1e-10, expr);
assert.equal(value("acos(-1)", "rad"), Math.PI);
assert.equal(compileCurve("hypot(x,a)", "deg")?.(3,4),5);
for (const [expr, issue] of [
  ["asin(2)","angle"], ["(-1)!","count"], ["171!","overflow"], ["ncr(2,3)","count"],
  ["mod(1,0)","div0"], ["gcd(0,0)","domain"], ["lcm(1.1,2)","integer"],
  ["logb(1,3)","base"], ["logb(2,0)","log"], ["stdev(3)","sample"], ["atan(1e300^2)","overflow"],
] as const) assert.equal(code(expr), issue);
assert.equal(value("2+3*4"), 14);
assert.equal(value("(2+3)*4"), 20);
assert.equal(value("-2^2"), -4);
assert.equal(value("(-2)^2"), 4);
assert.equal(value("2^3^2"), 512);
assert.equal(value("2^-2"), 0.25);
assert.ok(Math.abs(value("sin(30)", "deg") - 0.5) < 1e-12);
assert.ok(Math.abs(value("cos(pi)", "rad") + 1) < 1e-12);
assert.equal(value("sqrt(9)"), 3);
assert.ok(Math.abs(value("ln(e)") - 1) < 1e-12);
assert.ok(Math.abs(value("log(100)") - 2) < 1e-12);
assert.equal(formatCalc(value("0.1+0.2")), "0.3");
assert.equal(formatCalc(value("sin(30)")), "0.5");
assert.equal(code("1/0"), "div0");
assert.equal(code("0/0"), "div0");
assert.equal(code("sqrt(-9)"), "sqrt");
assert.equal(code("ln(0)"), "log");
assert.equal(code("ln(-1)"), "log");
assert.equal(code("log(0)"), "log");
assert.equal(code("tan(90)", "deg"), "tan");
assert.equal(code("tan(pi/2)", "rad"), "tan");
assert.equal(value("tan(0)", "deg"), 0);
assert.equal(value("abs(-3)"), 3);
assert.equal(value("Ans+1", "deg", 4), 5);
assert.equal(code("Ans"), "ans");

for (const bad of ["", "2+", "(2+3", "2(3)", "sin 30", "5!!", "50%%", "mean()", "sin(1,2)", "gcd(2)", "sum(2,)", "eval(1)", "Function('return 1')()", "alert(1)", "constructor", "__proto__", "process.exit(1)", ";alert(1)"]) {
  assert.equal(code(bad), "syntax", bad);
}

assert.equal(compileCurve("a*x^2", "rad")?.(-2, 3), 12);
assert.equal(compileCurve("1/x", "rad")?.(0, 1), NaN);
assert.equal(compileCurve("sqrt(x)", "rad")?.(-1, 1), NaN);
assert.equal(compileCurve("ans", "deg"), null);
assert.equal(code("x"), "syntax");

const cross = findIntersections(
  (x) => x * x,
  (x) => x + 2,
  0,
  -5,
  5,
);
assert.equal(cross.length, 2);
assert.ok(Math.abs((cross[0]?.x ?? 0) - -1) < 1e-4, String(cross[0]?.x));
assert.ok(Math.abs((cross[1]?.x ?? 0) - 2) < 1e-4, String(cross[1]?.x));
assert.ok(Math.abs((cross[0]?.y ?? 0) - 1) < 1e-4, String(cross[0]?.y));
assert.equal(findIntersections((x) => x * x, (x) => x * x + 1, 0, -5, 5).length, 0);
assert.equal(findIntersections((_x) => NaN, (x) => x, 0, -5, 5).length, 0);

const memory = new Map<string, string>();
const store: CalcStore = {
  getItem: (key) => memory.get(key) ?? null,
  setItem: (key, valueText) => { memory.set(key, valueText); },
  removeItem: (key) => { memory.delete(key); },
};
store.setItem("ban-toan-soan-v1", "keep-doc");
store.setItem("bt-study-player", "keep-music");
store.setItem("ban-toan-lop-practice-v1", "keep-practice");
assert.equal(readMode(store), "deg");
writeMode("rad", store);
assert.equal(readMode(store), "rad");
writeAns(0.5, store);
assert.equal(readAns(store), 0.5);
let history = pushHistory([], { expr: "sin(30)", result: "0.5" });
for (let n = 0; n < 40; n += 1) history = pushHistory(history, { expr: `1+${n}`, result: String(1 + n) });
assert.equal(history.length, HISTORY_LIMIT);
assert.ok(HISTORY_LIMIT >= 20);
assert.equal(history[0]?.expr, "1+39");
assert.equal(history.some((item) => item.expr === "1+0"), false);
writeHistory(history, store);
assert.equal(readHistory(store).length, HISTORY_LIMIT);
assert.equal(store.getItem("ban-toan-soan-v1"), "keep-doc");
assert.equal(store.getItem("bt-study-player"), "keep-music");
assert.equal(store.getItem("ban-toan-lop-practice-v1"), "keep-practice");
assert.equal(store.getItem(CALC_MODE_KEY), "rad");
assert.ok(store.getItem(CALC_HISTORY_KEY)?.includes("1+39"));
assert.equal(store.getItem(CALC_ANS_KEY), "0.5");
store.setItem(CALC_HISTORY_KEY, "{");
assert.deepEqual(readHistory(store), []);
store.setItem(CALC_ANS_KEY, "nope");
assert.equal(readAns(store), null);

for (const base of [0, 1, -2, 3, 2.5, NaN, Infinity]) {
  assert.equal(convertBase("10", 10, base), null);
  assert.equal(convertBase("10", base, 10), null);
}
assert.equal(convertBase(" ff ", 16, 10), "255");
assert.equal(convertBase("008", 8, 2), null);
assert.equal(convertBase("000", 8, 2), "0");
assert.equal(convertBase("1".repeat(4097), 2, 16), null);
assert.equal(convertBase("F".repeat(4096), 16, 2)?.length, 16384);

const zero = () => 0;
assert.deepEqual(findIntersections(x => x, zero, 0, 0, 1), [{ x: 0, y: 0 }]);
assert.deepEqual(findIntersections(x => x - 1, zero, 0, 0, 1), [{ x: 1, y: 0 }]);
assert.deepEqual(findIntersections(x => x, zero, 0, -1, 1, Infinity), []);
assert.deepEqual(findIntersections(x => 1 / x, zero, 0, -1, 1, 1), []);
assert.deepEqual(findIntersections(x => 1 / (x - 0.3), zero, 0, -1, 1, 1), []);
assert.deepEqual(findIntersections(x => x < 0 ? -1 : 1, zero, 0, -1, 1, 1), []);
assert.deepEqual(findIntersections(x => 1e-300 * x, zero, 0, -1, 1, 1), [{ x: 0, y: 0 }]);

console.log("calc ok");
