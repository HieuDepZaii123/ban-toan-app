import { expect, test } from "vitest";
import { linearInequality, linearSystem } from "../../server/chat/linearTutor.ts";
import { tutorMath } from "../../server/chat/tutorMath.ts";
import { localReply } from "./localTutor.ts";

const vi = (text: string) => linearInequality(text, false)!;
const sys = (text: string) => linearSystem(text, false)!;
const solve = (content: string) => localReply([{ role: "user", content }], "vi", "solve", "ask");

test("linear inequalities keep the direction for a positive coefficient", () => {
  const reply = vi("Giải bất phương trình 2x + 3 > 7");
  expect(reply).toContain("$2x-4 > 0$");
  expect(reply).toContain("$2x > 4$");
  expect(reply).toContain("Chia hai vế cho hệ số dương $2$");
  expect(reply).toContain("$x > 2$");
  expect(reply).toContain("$S=(2;+\\infty)$");
  expect(reply).toContain("Đáp số: $x > 2$");
  expect(linearInequality("Solve 2x + 3 > 7", true)).toContain("Answer: $x > 2$");
});

test("negative coefficients reverse the inequality and close the interval correctly", () => {
  const strict = vi("Giải bất phương trình -2x + 3 > 7");
  expect(strict).toContain("đổi chiều bất đẳng thức");
  expect(strict).toContain("$x < -2$");
  expect(strict).toContain("$S=(-\\infty;-2)$");
  const inclusive = vi("Giải bpt 3 - x ≥ 5");
  expect(inclusive).toContain("$x \\le -2$");
  expect(inclusive).toContain("$S=(-\\infty;-2]$");
  const macro = vi("Giải bất phương trình 3 - x \\ge 1");
  expect(macro).toContain("$x \\le 2$");
  expect(macro).toContain("$S=(-\\infty;2]$");
});

test("fractions, decimals, parentheses, identities and contradictions", () => {
  expect(vi("Giải bất phương trình x/2 - 1 < 2")).toContain("$x < 6$");
  expect(vi("Giải bất phương trình 0,5x + 1 ≥ 0")).toContain("$x \\ge -2$");
  expect(vi("Giải bất phương trình 2(x + 1) > 2x + 1")).toContain("$S=\\mathbb R$");
  expect(vi("Giải bất phương trình x + 1 > x + 2")).toContain("$S=\\varnothing$");
  expect(vi("Giải bất phương trình x/2 + 1/3 ≤ 1/6")).toContain("$x \\le -\\frac{1}{3}$");
});

test("inequality hints never reveal the final answer", () => {
  const first = linearInequality("Giải bất phương trình 2x + 3 > 7", false, true, false)!;
  expect(first).toContain("Chuyển hết hạng tử");
  expect(first).not.toContain("x > 2");
  expect(first).not.toContain("Đáp số");
  const next = linearInequality("Giải bất phương trình -2x + 3 > 7", false, true, true)!;
  expect(next).toContain("số âm");
  expect(next).not.toContain("x < -2");
  expect(next).not.toContain("Đáp số");
});

test("rejects nonlinear, multiple-operator and non-inequality prompts", () => {
  for (const bad of [
    "Giải bất phương trình x^2 > 4",
    "Giải bất phương trình x > 2 hoặc x < -1",
    "Giải bất phương trình 1/x > 2",
    "Giải bất phương trình xy > 1",
    "Giải phương trình 2x + 3 = 7",
    "2 3 x > 1",
    "",
  ]) expect(linearInequality(bad, false), bad).toBeUndefined();
});

test("2×2 linear systems solve exactly by determinants with fractions and decimals", () => {
  const basic = sys("Giải hệ phương trình 2x + y = 5; x - y = 1");
  expect(basic).toContain("$D = (2)(-1) - (1)(1) = -3 \\ne 0$");
  expect(basic).toContain("$D_x = (5)(-1) - (1)(1) = -6$");
  expect(basic).toContain("$D_y = (2)(1) - (1)(5) = -3$");
  expect(basic).toContain("$x = \\frac{D_x}{D} = 2$, $y = \\frac{D_y}{D} = 1$");
  expect(basic).toContain("Đáp số: $x = 2,\\ y = 1$");

  const frac = sys("Giải hệ phương trình x/2 + y = 3; x - y/3 = 1");
  expect(frac).toContain("Đáp số: $x = \\frac{12}{7},\\ y = \\frac{15}{7}$");

  const decimal = sys("Giải hệ: 0,5(x + y) = 1; x - y = 0");
  expect(decimal).toContain("Đáp số: $x = 1,\\ y = 1$");

  const latex = sys("\\begin{cases} x + y = 3 \\\\ x - y = 1 \\end{cases}");
  expect(latex).toContain("Đáp số: $x = 2,\\ y = 1$");
  expect(linearSystem("Solve the system of equations x + y = 3 and x - y = 1", true)).toContain("Answer: $x = 2,\\ y = 1$");
});

test("dependent, parallel and degenerate systems are classified", () => {
  const none = sys("Giải hệ phương trình 2x + y = 1; 4x + 2y = 3");
  expect(none).toContain("Hệ vô nghiệm");
  expect(none).toContain("$S=\\varnothing$");

  const infinite = sys("Giải hệ phương trình x + y = 2; 2x + 2y = 4");
  expect(infinite).toContain("vô số nghiệm");
  expect(infinite).toContain("$x = t,\\ y = -t+2$");

  const singleLine = sys("Giải hệ: 0 = 0; x + y = 2");
  expect(singleLine).toContain("vô số nghiệm");
  expect(singleLine).toContain("$x = t,\\ y = -t+2$");

  const falseRow = sys("Giải hệ: 0 = 1; x + y = 2");
  expect(falseRow).toContain("đẳng thức sai");
  expect(falseRow).toContain("Hệ vô nghiệm");
  expect(sys("Giải hệ phương trình x = 3; y = t;")).toBeUndefined();

  const vertical = sys("Giải hệ: 0 = 0; x = 2");
  expect(vertical).toContain("$x = 2,\\ y = t$");
});

test("system hints never reveal the solution and invalid systems are rejected", () => {
  const first = linearSystem("Giải hệ phương trình 2x + y = 5; x - y = 1", false, true, false)!;
  expect(first).toContain("định thức");
  expect(first).not.toContain("x = 2");
  expect(first).not.toContain("Đáp số");
  const next = linearSystem("Giải hệ phương trình 2x + y = 5; x - y = 1", false, true, true)!;
  expect(next).toContain("nếu $D=0$");
  expect(next).not.toContain("x = 2");
  for (const bad of [
    "x + y = 1",
    "Giải hệ phương trình x^2 + y = 1; x - y = 0",
    "Giải hệ phương trình x + y = 1; x - y = 1; x + 2y = 3",
    "Giải hệ bất phương trình x + y > 1; x - y = 1",
    "Giải hệ phương trình xy = 1; x + y = 2",
    "",
  ]) expect(linearSystem(bad, false), bad).toBeUndefined();
});

test("the offline tutor routes both new exact solvers through solve and hint modes", () => {
  expect(solve("Giải bất phương trình 2x + 3 > 7")).toContain("Đáp số: $x > 2$");
  expect(solve("Giải hệ phương trình 2x + y = 5; x - y = 1")).toContain("Đáp số: $x = 2,\\ y = 1$");
  const hint = tutorMath([{ role: "user", content: "Giải bất phương trình 2x + 3 > 7" }], "vi", "hint", "ask").fallback;
  expect(hint).toContain("Chuyển hết hạng tử");
  expect(hint).not.toContain("x > 2");
  expect(hint).not.toContain("Đáp số");
  const systemHint = tutorMath([{ role: "user", content: "Giải hệ phương trình 2x + y = 5; x - y = 1" }], "vi", "hint", "ask").fallback;
  expect(systemHint).toContain("định thức");
  expect(systemHint).not.toContain("x = 2");
  expect(tutorMath([{ role: "user", content: "Solve 3x - 6 > 0" }], "en", "solve", "ask").fallback).toContain("Answer: $x > 2$");
});

test("keeps the first variable, the signed divisor and the language of a bare formula", () => {
  expect(solve("Giải x + 1 > 2")).toContain("Đáp số: $x > 1$");
  expect(solve("Tìm x sao cho x-1 ≤ 2")).toContain("$x \\le 3$");
  expect(solve("Solve x-1 > 0")).toContain("Answer: $x > 1$");
  expect(solve("Giải $-2x \\geq4$")).toContain("hệ số âm $-2$");
  expect(solve("x+y=5;x-y=1")).toContain("Đáp số: $x = 3,\\ y = 2$");
  expect(solve("Giải hệ $\\begin{cases}x+y&=5\\\\x-y&=1\\end{cases}$")).toContain("Đáp số: $x = 3,\\ y = 2$");
  expect(vi("x/(3-3) > 0")).toBeUndefined();
  expect(vi("2/(x+1) ≤ 3")).toBeUndefined();
});

test("checks inequality bounds without revealing the answer", () => {
  const check = (answer: string) => localReply([{role:"user",content:"Giải 1-3x ≥ 2; Đáp số: "+answer}], "vi", "check", "ask");
  expect(check("x ≤ -1/3")).toContain("Đúng cả");
  expect(check("x < -1/3")).toContain("điểm biên");
  expect(check("x ≥ -1/3")).toContain("chiều bất đẳng thức");
  expect(check("x ≤ 0")).toContain("Mốc chưa đúng");
  expect(check("x ≤ 0")).not.toContain("frac");
  expect(check("x ≤ 1/0")).not.toContain("Đúng cả");
});

test("checks both equations and distinguishes a solution from the full solution set", () => {
  const check = (problem: string, answer: string) => localReply([
    {role:"user",content:problem},{role:"assistant",content:"Hãy thử một cặp số."},{role:"user",content:answer}
  ], "vi", "hint", "guide");
  const problem = "Giải hệ x + y = 3; x - y = 1";
  expect(check(problem,"x=4/2, y=1")).toContain("nghiệm duy nhất");
  expect(check(problem,"(1;2)")).toContain("phương trình thứ 2");
  expect(check(problem,"x=0; y=1")).toContain("phương trình thứ 1");
  expect(check("Giải hệ x+y=3; 2x+2y=6","(2;1)")).toContain("vô số nghiệm");
  expect(check("Solve the system x+y=3; x-y=1","(2;1)")).toContain("unique solution");
});

test("a corrected attempt is checked against the original exercise",()=>{
  const history: {role:"user"|"assistant";content:string}[]=[{role:"user",content:"Giải -2x > 4"}];
  const hint=()=>localReply(history,"vi","hint","guide");
  history.push({role:"assistant",content:hint()},{role:"user",content:"x > -2"});
  const feedback=hint();
  expect(feedback).toContain("chiều bất đẳng thức");
  history.push({role:"assistant",content:feedback},{role:"user",content:"x < -2"});
  expect(hint()).toContain("Đúng cả");
});

test("respects the quantity requested and never removes a domain restriction",()=>{
  expect(solve("Giải 7-4x < 19, tập nghiệm là gì?")).toContain("Đáp số: $x > -3$");
  expect(solve("Hệ 4x-y=5, x+y=5 có nghiệm y bằng bao nhiêu?")).toContain("Đáp số: $y = 3$");
  expect(solve("Hệ 2x-y=3; -4x+2y=-6 có bao nhiêu nghiệm?")).toContain("Đáp số: Vô số.");
  expect(solve("Hệ 2x-y=3; -4x+2y=-7 có mấy nghiệm?")).toContain("Đáp số: $0$");
  expect(solve("Hệ 2x-y=3; x+3y=7 có bao nhiêu nghiệm?")).toContain("Đáp số: $1$");
  expect(linearSystem("Hệ x+y=1; x-y=2 có bao nhiêu nghiệm nguyên?",false)).toBeUndefined();
});
