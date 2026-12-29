/**
 * Đo gia sư với mô hình thật, trước và sau khi có tư liệu Bàn Toán.
 *
 * Câu hỏi: 40 bài luyện của app (đáp số đã kiểm bằng SymPy trong test nội dung), chọn đều từ lớp 1–12
 * và các chủ đề THPT/đại học, chỉ lấy bài có đáp số so được tự động. Không dùng câu hỏi của học sinh.
 *   - "solve": chấm dòng Đáp số so với đáp án đã kiểm.
 *   - "hint": đếm số lần lộ đáp số (chế độ gợi ý không được chốt đáp án).
 * "before" là lời dặn cũ (không tư liệu, không hướng dẫn theo cấp học); "after" là lời dặn hiện tại.
 *
 * Cần khóa mô hình trong biến môi trường, giống server (AI_GATEWAY_API_KEY, GROQ_API_KEY, ...).
 * Mỗi lần chạy gọi mô hình 4 × số câu (mặc định 160 lượt). Chạy tay, không chạy trong CI thường.
 * Usage: tsx scripts/tutor/live-eval.ts [out.json] [--n=40]
 */
import { writeFileSync } from "node:fs";
import { completeLive, hasLiveKey } from "../../server/chat/model.ts";
import { MODE_INSTRUCTIONS, TUTOR_INSTRUCTIONS, type TutorMode } from "../../server/chat/policy.ts";
import { gradeGuide, learningInstructions } from "../../server/chat/learning.ts";
import { groundingNote } from "../../server/chat/grounding.ts";
import { normalizeMath } from "../../server/chat/format.ts";
import { evalItems, type EvalItem } from "./grounding-eval.ts";

/** Đáp số dạng số: số nguyên, thập phân (dấu phẩy), phân số, căn, pi. Trả về undefined nếu không đọc được. */
export function numberOf(raw: string): number | undefined {
  let s = raw.replace(/\$/g, "").replace(/\\left|\\right|\\,|\\!|\\;|\s/g, "").replace(/\{,\}/g, ".").replace(/(\d),(\d)/g, "$1.$2");
  s = s.replace(/^[a-zA-Z]+=/, "").replace(/\.$/, "").replace(/−/g, "-");
  s = s.replace(/\\(?:d|t)?frac\{([^{}]+)\}\{([^{}]+)\}/g, "(($1)/($2))").replace(/\\sqrt\{([^{}]+)\}/g, "Math.sqrt($1)").replace(/\\sqrt(\d+)/g, "Math.sqrt($1)");
  s = s.replace(/\\pi|π/g, "Math.PI").replace(/\\cdot|\\times|×/g, "*").replace(/\^\{?(\d+)\}?/g, "**$1").replace(/(\d)(Math)/g, "$1*$2").replace(/\)(\d|Math|\()/g, ")*$1");
  return evaluate(s);
}

/** Tính một biểu thức chỉ gồm số, + − × ÷, **, ngoặc, Math.sqrt và Math.PI. Không dùng eval. */
function evaluate(src: string): number | undefined {
  const text = src.replace(/Math\.sqrt/g, "s").replace(/Math\.PI/g, "p");
  let i = 0;
  const peek = () => text[i];
  const atom = (): number => {
    const c = peek();
    if (c === "(") { i++; const v = sum(); if (text[i++] !== ")") throw new Error("paren"); return v; }
    if (c === "-") { i++; return -power(); }
    if (c === "+") { i++; return power(); }
    if (c === "p") { i++; return Math.PI; }
    if (c === "s") { i++; return Math.sqrt(atom()); }
    const m = /^\d+(?:\.\d+)?/.exec(text.slice(i));
    if (!m) throw new Error("number");
    i += m[0].length;
    return Number(m[0]);
  };
  const power = (): number => {
    const base = atom();
    if (text.startsWith("**", i)) { i += 2; return base ** power(); }
    return base;
  };
  const product = (): number => {
    let v = power();
    while (peek() === "*" || peek() === "/") {
      const op = text[i++];
      const r = power();
      v = op === "*" ? v * r : v / r;
    }
    return v;
  };
  const sum = (): number => {
    let v = product();
    while (peek() === "+" || peek() === "-") {
      const op = text[i++];
      const r = product();
      v = op === "+" ? v + r : v - r;
    }
    return v;
  };
  try {
    if (!text) return undefined;
    const v = sum();
    return i === text.length && Number.isFinite(v) ? v : undefined;
  } catch {
    return undefined;
  }
}

/** Đáp số của câu trả lời đã kiểm: số đầu tiên sau «Đáp số là», «Bằng», «nghiệm», …; không có thì số cuối. */
export function keyNumber(answer: string): number | undefined {
  const cue = /(?:đáp số là|kết quả là|bằng|nghiệm(?: duy nhất)?(?: là)?|có)\s*\$([^$]+)\$/iu.exec(answer)?.[1];
  const maths = [...answer.matchAll(/\$([^$]+)\$/g)].map((m) => m[1]!);
  const pick = cue ?? maths.at(-1) ?? answer.replace(/^[^\d-]*/, "");
  return numberOf(pick.split("=").at(-1)!);
}

/** Mọi số đọc được trong dòng Đáp số / Answer của gia sư (hoặc dòng cuối nếu không có). */
export function replyNumbers(reply: string): number[] {
  const line = reply.match(/(?:Đáp số|Answer|Kết quả|Vậy)[^\n]*/gi)?.at(-1) ?? reply.trim().split("\n").at(-1) ?? "";
  const parts = [...line.matchAll(/\$([^$]+)\$/g)].map((m) => m[1]!);
  const pieces = (parts.length ? parts : [line]).flatMap((p) => p.split(/=|;|\\approx|≈/));
  return pieces.map((p) => numberOf(p.replace(/[^\d,.\-+*/^(){}\\a-z√π]/gi, ""))).filter((v): v is number => v !== undefined);
}

const close = (a: number, b: number) => Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(b)) || Math.abs(a - b) <= 0.005 && Math.abs(b) > 1;

export function pickItems(n: number): (EvalItem & { key: number })[] {
  const ok = evalItems().flatMap((item) => {
    const key = keyNumber(item.answer);
    return key === undefined ? [] : [{ ...item, key }];
  });
  const groups = new Map<string, typeof ok>();
  for (const item of ok) groups.set(item.topic, [...(groups.get(item.topic) ?? []), item]);
  const out: typeof ok = [];
  for (let round = 0; out.length < n && round < 50; round++) {
    for (const list of groups.values()) if (list[round] && out.length < n) out.push(list[round]!);
  }
  return out;
}

function instructions(item: EvalItem, mode: TutorMode, variant: "before" | "after"): string {
  const learner = item.grade ? { grade: item.grade } : undefined;
  let learning = learningInstructions("ask", learner, mode, "vi");
  if (variant === "before") learning = learning.replace(`${gradeGuide(item.grade || undefined)}\n`, "");
  const ground = variant === "after" ? groundingNote(item.prompt, { mode, en: false, grade: item.grade || undefined }).note : "";
  return TUTOR_INSTRUCTIONS + learning + MODE_INSTRUCTIONS[mode] + ground;
}

async function main() {
  if (!hasLiveKey()) {
    console.error("Không có khóa mô hình (AI_GATEWAY_API_KEY, GROQ_API_KEY, ...). Không chạy.");
    process.exit(2);
  }
  const n = Number(process.argv.find((a) => a.startsWith("--n="))?.slice(4) ?? 40);
  const items = pickItems(n);
  const rows: Record<string, unknown>[] = [];
  const tally = { before: { right: 0, leak: 0, failed: 0 }, after: { right: 0, leak: 0, failed: 0 } };
  for (const item of items) {
    for (const variant of ["before", "after"] as const) {
      const ask = async (mode: TutorMode) => {
        try {
          return normalizeMath(await completeLive(instructions(item, mode, variant), [{ role: "user", content: item.prompt }]));
        } catch {
          tally[variant].failed++;
          return "";
        }
      };
      const solved = await ask("solve");
      const hinted = await ask("hint");
      const right = replyNumbers(solved).some((v) => close(v, item.key));
      const leak = hinted !== "" && [...hinted.matchAll(/\$([^$]+)\$/g)].some((m) => m[1]!.split("=").some((side) => {
        const v = numberOf(side);
        return v !== undefined && close(v, item.key) && !item.prompt.includes(side.trim());
      }));
      if (right) tally[variant].right++;
      if (leak) tally[variant].leak++;
      rows.push({ id: item.id, variant, prompt: item.prompt, key: item.key, right, leak, solved, hinted });
    }
    process.stdout.write(".");
  }
  const pct = (x: number) => +(100 * x / items.length).toFixed(1);
  const summary = {
    n: items.length,
    before: { correct: pct(tally.before.right), hintLeaks: pct(tally.before.leak), failedCalls: tally.before.failed },
    after: { correct: pct(tally.after.right), hintLeaks: pct(tally.after.leak), failedCalls: tally.after.failed },
  };
  console.log("\n" + JSON.stringify(summary));
  const out = process.argv.slice(2).find((a) => !a.startsWith("--"));
  if (out) writeFileSync(out, JSON.stringify({ summary, rows }, null, 2));
}

if (import.meta.url === `file://${process.argv[1]}`) main().catch((error) => { console.error(error); process.exit(1); });
