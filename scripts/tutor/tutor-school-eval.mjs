// Independent blind evaluation: the existing K-12 practice bank, never authored for the tutor.
// Usage: tsx scripts/tutor/tutor-school-eval.mjs [out.json] [--grade=1,2,...] [--show]
import { gradePractice } from "../../src/grades/practiceBank.ts";
import { tutorMath } from "../../server/chat/tutorMath.ts";
import { ratEval } from "../../server/chat/schoolMath.ts";
import { writeFileSync } from "node:fs";

/** Turn the bank's typeset prompt into the plain text a learner would type. */
export function plainPrompt(src) {
  let s = src;
  // cases environment: join the rows into readable equations
  s = s.replace(/\\begin\{cases\}([\s\S]*?)\\end\{cases\}/g, (_, body) =>
    body.replace(/\\\\/g, "; ").trim());
  // nested text commands
  s = s.replace(/\\text\{([^}]*)\}/g, "$1").replace(/\\mathrm\{([^}]*)\}/g, "$1");
  s = s.replace(/\\sqrt\{([^{}]*)\}/g, "√($1)").replace(/\\sqrt\s*(\d+)/g, "√$1");
  // fractions, innermost first (the bank only nests one or two levels)
  for (let i = 0; i < 6 && /\\(?:d|t)?frac\{/.test(s); i++) {
    s = s.replace(/\\(?:d|t)?frac\{([^{}]*)\}\{([^{}]*)\}/g, "($1)/($2)");
  }
  s = s.replace(/\\hat\s*\{?([A-Z])\}?/g, "$1").replace(/\\widehat\s*\{?([A-Z])\}?/g, "$1");
  s = s.replace(/\\vec\s*\{?([A-Za-z]+)\}?/g, "vt $1");
  s = s.replace(/\\log_\{?(\d+)\}?/g, "log$1 ").replace(/\\log\s/g, "log ");
  s = s.replace(/\\lim\\limits_\{([^{}]*)\}/g, "lim $1 ").replace(/\\lim_\{([^{}]*)\}/g, "lim $1 ").replace(/\\to/g, "→");
  s = s.replace(/_\{([^{}]*)\}/g, "_$1");
  s = s.replace(/\\int_\{?([^{}\s]+)\}?\^\{?([^{}\s]+)\}?/g, "∫_$1^$2 ");
  s = s.replace(/\\left|\\right|\\displaystyle|\\,|\\!|\\;|\\quad/g, "");
  s = s.replace(/\\times/g, "×").replace(/\\div/g, "÷").replace(/\\cdot/g, "×");
  s = s.replace(/\\%/g, "%").replace(/\\pi/g, "pi").replace(/\\Delta/g, "Δ").replace(/\\square/g, "□");
  s = s.replace(/\\ne\b/g, "≠").replace(/\\infty/g, "∞").replace(/\\approx/g, "≈").replace(/\\cup/g, "∪").replace(/\\cap/g, "∩").replace(/\\pm/g, "±");
  s = s.replace(/\\(sin|cos|tan|cot|log|ln)\b/g, "$1");
  s = s.replace(/\\\{/g, "{").replace(/\\\}/g, "}").replace(/\\mid/g, "|").replace(/\\le\b/g, "≤").replace(/\\ge\b/g, "≥");
  s = s.replace(/\\ /g, " ").replace(/&/g, " ").replace(/\s+/g, " ");
  s = s.replace(/\^\\circ/g, "°").replace(/\^\{?\\circ\}?/g, "°").replace(/\^\{?2\}?/g, "²").replace(/\^\{?(\d+)\}?/g, "^$1");
  s = s.replace(/\{,\}/g, ",").replace(/\{-\}/g, "-").replace(/\^\{([^{}]*)\}/g, "^$1");
  // keep literal set braces from \{ ... \}; they were converted to { } just above
  s = s.replace(/\$/g, "").replace(/−/g, "-").replace(/[ \t]+/g, " ").trim();
  return s;
}
function canon(src) {
  let s = src;
  s = s.replace(/\\sqrt\{([^{}]*)\}/g, "√($1)").replace(/\\sqrt\s*(\d+)/g, "√$1");
  for (let i = 0; i < 6 && /\\(?:d|t)?frac\{/.test(s); i++) s = s.replace(/\\(?:d|t)?frac\{([^{}]*)\}\{([^{}]*)\}/g, "($1)/($2)");
  s = s.replace(/\\left|\\right|\\displaystyle|\\,|\\!|\\;|\$/g, "")
    .replace(/\\%/g, "%").replace(/\\times/g, "×").replace(/\\div/g, "÷").replace(/\\cdot/g, "×").replace(/\\pi/g, "pi")
    .replace(/\\ne\b/g, "≠").replace(/\\infty/g, "∞").replace(/\\(sin|cos|tan|cot|log|ln)\b/g, "$1").replace(/\\ /g, " ")
    .replace(/\^\\circ/g, "°").replace(/\^\{?\\circ\}?/g, "°").replace(/\^\{?2\}?/g, "^2").replace(/\^\{?(\d+)\}?/g, "^$1")
    .replace(/\{,\}/g, ",").replace(/\{-\}/g, "-").replace(/\\text\{([^}]*)\}/g, "$1")
    .replace(/\{([^{}]*)\}/g, "$1").replace(/−/g, "-").replace(/²/g, "^2").replace(/³/g, "^3").replace(/\s+/g, " ").trim().replace(/\s*\.$/, "");
  // (a)/(b) and -(a)/(b) -> a/b, -a/b
  for (let i = 0; i < 4; i++) s = s.replace(/\((-?\d+)\)\s*\/\s*\((-?\d+)\)/g, "$1/$2").replace(/\(([√\w()]+)\)\s*\/\s*\((\d+)\)/g, "$1/$2").replace(/(?<![\\\w])-\((\d+)\)\s*\/\s*\((\d+)\)/g, "-$1/$2");
  // mixed number a b/c
  s = s.replace(/(\d+)\s+(\d+)\/(\d+)/g, "($1*$3+$2)/$3");
  return s;
}
/** Read the leading number in an answer, if any: returns {n,d,rest}. */
function leadingNumber(s) {
  const m = /^(-?)\s*(\d+)(?:\s*\/\s*(\d+)|,(\d+)|\.(\d+))?\s*(.*)$/.exec(s);
  if (!m) return null;
  const sign = m[1] === "-" ? -1n : 1n;
  const whole = BigInt(m[2]);
  if (m[3]) return { n: sign * whole, d: BigInt(m[3]), rest: m[6] ?? "" };
  if (m[4]) { const d = 10n ** BigInt(m[4].length); return { n: sign * BigInt(m[2] + m[4]), d, rest: m[6] ?? "" }; }
  if (m[5]) { const d = 10n ** BigInt(m[5].length); return { n: sign * BigInt(m[2] + m[5]), d, rest: m[6] ?? "" }; }
  return { n: sign * whole, d: 1n, rest: m[6] ?? "" };
}
const unitKey = (s) => s.toLowerCase().replace(/\s+/g, "").replace(/^°$/, "°").trim();

// Prefer the labelled final answer. Some exact solvers (integrals, linear
// equations) only end with an equation such as "$...=12$" or "$x = 4$", so
// fall back to the right-hand side of the last numeric equality. Never take
// the "+h" substitution note as the answer.
function answerOf(reply) {
  if (!reply) return "";
  const label = /(?:Đáp số|Answer|Kết quả|Vậy)\s*:\s*([^\n]+)/.exec(reply);
  if (label) return label[1].trim();
  const lines = reply.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
  if (/^Đã đối chiếu bằng cách đổi biến /u.test(lines.at(-1))) lines.pop();
  // Do not award credit for a number halfway through an unfinished answer.
  const line = (lines.at(-1) ?? "").replace(/[.,;:]+$/, "").trim();
  const math = /(?:^|:\s*)\$([^$]+)\$$/.exec(line);
  const expression = math?.[1] ?? line;
  const candidate = expression.slice(expression.lastIndexOf("=")+1).trim();
  if (/^-?\d+(?:[.,/]\d+)?$/.test(canon(candidate))) return candidate;
  return reply.trim();
}

/** Compare the tutor's final answer with the bank's official choice. */
export function judge(reply, expectedRaw, promptRaw = "") {
  if (!reply) return "trống";
  let got = canon(answerOf(reply));
  if (!/^-?\d/.test(got)) got = got.replace(/^[a-z]\s*=\s*/i, "");
  let exp = canon(expectedRaw);
  if (!/^-?\d/.test(exp)) exp = exp.replace(/^[a-z]\s*=\s*/i, "");
  const a = leadingNumber(got), b = leadingNumber(exp);
  // numeric answers: compare exact rational value and the unit that follows
  if (a && b) {
    if (a.d === 0n || b.d === 0n) return "sai";
    const value = a.n * b.d === b.n * a.d;
    const sameUnit = unitKey(a.rest) === unitKey(b.rest) || (!a.rest && !b.rest);
    // the bank sometimes omits a unit in the key while the choice carries it, and vice versa
    if (value && sameUnit) return "đúng";
    // distance vs "bằng" prompts: a bare number is accepted when the choice only adds a unit
    if (value && (!a.rest || !b.rest) && /^[\p{L}°²³\s]+$/u.test(a.rest || b.rest)) return "đúng";
    return "sai";
  }
  // symmetric interval written with brackets or parentheses
  const norm = (x) => x.toLowerCase().replace(/\s+/g, "").replace(/≤|\\leq?/g, "<=").replace(/≥|\\geq?/g, ">=");
  if (norm(got) === norm(exp)) return "đúng";
  if (/khoảng nào/iu.test(promptRaw) && /^\([^;]+;[^;]+\)$/.test(exp)
      && got.split(/\s+và\s+/u).some(part=>norm(part)===norm(exp))) return "đúng";
  // Match a complete bound, never a substring such as x>2 inside x>20.
  if (/^x\s*[<>≤≥]/i.test(exp) && norm(got.split(/\s+hay\s+S=/u)[0]) === norm(exp)) return "đúng";
  // algebraically equal numeric forms: "2^2" vs "4"
  const gv = ratEval(norm(got)), ev = ratEval(norm(exp));
  if (gv && ev && gv.cmp(ev) === 0) return "đúng";
  return "sai";
}

const isMain = process.argv[1] && import.meta.url === (await import("node:url")).pathToFileURL(process.argv[1]).href;
if (isMain) {
const args = process.argv.slice(2);
const outPath = args.find((a) => !a.startsWith("--"));
const gradeArg = args.find((a) => a.startsWith("--grade="));
const grades = gradeArg ? gradeArg.split("=")[1].split(",").map(Number) : null;
const show = args.includes("--show");
const rows = [];
for (const p of gradePractice) {
  if (grades && !grades.includes(p.grade)) continue;
  const plain = plainPrompt(p.prompt);
  const reply = tutorMath([{ role: "user", content: plain }], "vi", "solve", "ask").fallback;
  const status = judge(reply, p.choices[p.answer], plain);
  const got = reply ? answerOf(reply) : "";
  rows.push({ id: p.id, grade: p.grade, prompt: plain, expected: canon(p.choices[p.answer]), got, status, reply });
}
const total = rows.length;
const correct = rows.filter((r) => r.status === "đúng").length;
const empty = rows.filter((r) => r.status === "trống").length;
console.log(`KẾT QUẢ: ${correct}/${total} đúng (${((correct / total) * 100).toFixed(1)}%), ${empty} câu để trống, ${total - correct - empty} sai.`);
const byGrade = {};
for (const r of rows) {
  byGrade[r.grade] ??= { total: 0, correct: 0, empty: 0 };
  byGrade[r.grade].total++;
  if (r.status === "đúng") byGrade[r.grade].correct++;
  if (r.status === "trống") byGrade[r.grade].empty++;
}
for (const g of Object.keys(byGrade).sort((a, b) => a - b)) {
  const v = byGrade[g];
  console.log(`  Lớp ${String(g).padStart(2)}: ${String(v.correct).padStart(3)}/${v.total} (${((v.correct / v.total) * 100).toFixed(0)}%)`);
}
// group failures by prompt template
const failShapes = new Map();
for (const r of rows.filter((r) => r.status === "sai")) {
  const k = `L${r.grade} ` + r.prompt.replace(/\d+(?:,\d+)?/g, "#").slice(0, 80);
  failShapes.set(k, (failShapes.get(k) ?? 0) + 1);
}
if (show) {
  console.log("\n--- Các dạng trả lời sai (nhiều nhất trước) ---");
  for (const [k, v] of [...failShapes].sort((a, b) => b[1] - a[1])) console.log(String(v).padStart(3), k);
  console.log("\n--- Ví dụ đầu tiên của từng dạng sai ---");
  const seen = new Set();
  for (const r of rows.filter((r) => r.status === "sai")) {
    const k = r.prompt.replace(/\d+(?:,\d+)?/g, "#").slice(0, 60);
    if (seen.has(k)) continue; seen.add(k);
    console.log(`[${r.id}] ${r.prompt}\n   mong đợi: ${r.expected} | nhận: ${r.got}`);
  }
}
// blank shapes
const blankShapes = new Map();
for (const r of rows.filter((r) => r.status === "trống")) {
  const k = `L${r.grade} ` + r.prompt.replace(/\d+(?:,\d+)?/g, "#").slice(0, 95);
  blankShapes.set(k, (blankShapes.get(k) ?? 0) + 1);
}
if (args.includes("--blank")) {
  console.log("\n--- Các dạng để trống (nhiều nhất trước) ---");
  for (const [k, v] of [...blankShapes].sort((a, b) => b[1] - a[1])) console.log(String(v).padStart(3), k);
}
if (outPath) writeFileSync(outPath, JSON.stringify(rows, null, 2));
}
