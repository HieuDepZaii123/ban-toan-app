/**
 * Mistake causes: the rules name the thinking behind a wrong step, stay silent on correct work, and reach the
 * tutor (note for the model, answer without a model) and the Miss book. Scores come from 111 hand-labelled
 * attempts in scripts/tutor/mistakes.json, written for this check, not taken from learners.
 * Run with: tsx scripts/tutor-mistakes.test.ts
 */
import assert from "node:assert/strict";
import { CAUSE_IDS, CAUSES, diagnose, diagnoseChoice, explainDiagnosis, splitAttempt, asksWhyWrong } from "../src/lib/errorCauses.ts";
import { evaluate } from "../src/lib/mathEval.ts";
import { handleChat, type ChatEnv } from "../server/chat/handlers.ts";
import { createQuota } from "../server/chat/limit.ts";
import { mistakeItems, scoreMistakes } from "./tutor/mistake-eval.ts";

// The evaluator is safe and exact enough for school work.
assert.equal(evaluate("3^2-4*1*(-4)"), 25);
assert.equal(evaluate("x(x-4)", 3), -3);
assert.ok(Number.isNaN(evaluate("sqrt(x)", -1)));
assert.ok(Number.isNaN(evaluate("process.exit(1)")));

assert.equal(CAUSE_IDS.length, 8);
for (const id of CAUSE_IDS) assert.ok(CAUSES[id].vi && CAUSES[id].fixVi && CAUSES[id].en && CAUSES[id].fixEn, id);

// Each cause on a typical attempt, and silence on the corrected one.
const cases: [string, string, string][] = [
  ["Khai triển (x+3)^2", "(x+3)^2 = x^2 + 9", "tong-quat-sai"],
  ["Giải x + 7 = 12", "x + 7 = 12\nx = 12 + 7\nx = 19", "nham-dau"],
  ["Tính 17 · 6", "17 · 6 = 112", "tinh-nham"],
  ["Giải x^2 = 3x", "x^2 = 3x\nx = 3", "quen-dieu-kien"],
  ["Tính tổng các nghiệm của x^2 - 7x + 10 = 0", "x = 2 hoặc x = 5", "doc-de"],
  ["Một xe đi 90 km trong 90 phút. Tính vận tốc theo km/h.", "v = 90 : 90 = 1 km/h", "don-vi"],
  ["Tính log2 8", "Em không hiểu logarit là gì", "thieu-nen"],
  ["Tam giác có hai cạnh 3 và 4, góc xen giữa 120°. Tính cạnh thứ ba.", "Pytago: c = √(9 + 16) = 5", "sai-chien-luoc"],
];
for (const [q, work, cause] of cases) assert.equal(diagnose({ q, work })?.cause, cause, `${q} | ${work}`);
assert.equal(diagnose({ q: "Khai triển (x+3)^2", work: "(x+3)^2 = x^2 + 6x + 9" }), null);
assert.equal(diagnose({ q: "Giải x^2 = 3x", work: "x(x - 3) = 0\nx = 0 hoặc x = 3" }), null);
assert.equal(diagnose({ q: "Tính √(9+16)", work: "√(9+16) = √25 = 5" }), null);

// The chat: problem and working in one message, or the problem in the message before.
assert.deepEqual(splitAttempt("Đề: Tính 17 · 6\nBài làm: 17 · 6 = 112"), { q: "Tính 17 · 6", work: "17 · 6 = 112" });
assert.equal(diagnose(splitAttempt("x = 12 + 7 = 19, em sai chỗ nào ạ", "Giải x + 7 = 12"))?.cause, "nham-dau");
assert.ok(asksWhyWrong("Em làm vậy sai ở đâu?"));
assert.ok(!asksWhyWrong("Giải x + 7 = 12"));

// The answer: step, cause, one fix, where to review, the Miss book, and a self-check last.
const d = diagnose({ q: "Khai triển (x+3)^2", work: "(x+3)^2 = x^2 + 9" })!;
const text = explainDiagnosis(d, { lesson: { title: "Bình phương của tổng và của hiệu", link: "/kien-thuc/8/binh-phuong-tong" } });
assert.match(text, /^Bước sai đầu tiên: \(x \+ 3\)² = x² \+ 9/);
assert.match(text, /Nguyên nhân: Áp quy tắc ra ngoài chỗ nó đúng\./);
assert.match(text, /Cách sửa: /);
assert.match(text, /Sổ lỗi/);
assert.match(text.split("\n").filter(Boolean).at(-1) ?? "", /^Tự kiểm tra: /);

// Miss book: a multiple-choice pick off by a unit factor or a sign.
assert.equal(diagnoseChoice("Đổi 2 giờ ra phút", "2", "120")?.cause, "don-vi");
assert.equal(diagnoseChoice("Giải x + 3 = 0", "x = 3", "x = -3")?.cause, "nham-dau");
assert.equal(diagnoseChoice("Tính 2 + 2", "5", "4"), null);

// Scores. dev items were used to write the rules; test and test2 were not (test2 was written last).
const all = mistakeItems();
assert.equal(all.length, 111);
for (const split of ["dev", "test", "test2"] as const) {
  const s = scoreMistakes(all.filter((i) => i.split === split));
  assert.equal(s.falseAlarms, 0, `${split}: no cause on correct work`);
  assert.ok(s.accuracy >= 90, `${split} accuracy ${s.accuracy}`);
  assert.ok(s.precision >= 95, `${split} precision ${s.precision}`);
  assert.ok(s.chat >= 85, `${split} chat ${s.chat}`);
  assert.ok(s.accuracy >= s.majority + 60, `${split} beats always guessing the most common cause`);
}

// The tutor: without a model the rules answer; with a model the cause goes into the instructions.
const seen: string[] = [];
const env = (mode: "live" | "demo"): ChatEnv => ({
  now: () => 1_700_000_000_000, mode, complete: async (i) => { seen.push(i); return "Bạn xem lại dấu ở bước 2 nhé."; },
  premium: async () => false, quota: createQuota(), freeDaily: 50, premiumDaily: 50, windowLimit: 50, windowMs: 600_000,
});
async function ask(target: ChatEnv, content: string) {
  const res = await handleChat(new Request("http://x/api/chat", {
    method: "POST", headers: { "content-type": "application/json", "x-forwarded-for": "203.0.113.50" },
    body: JSON.stringify({ messages: [{ role: "user", content }], device: "device-mistake-1", learner: { grade: 8 } }),
  }), target);
  return (await res.json()) as { reply?: string };
}
const demo = await ask(env("demo"), "Giải x + 7 = 12. Em làm x = 12 + 7 = 19, em sai ở đâu?");
assert.match(demo.reply ?? "", /Nguyên nhân: Nhầm dấu khi biến đổi/);
await ask(env("live"), "Khai triển (x+3)^2. Em làm (x+3)^2 = x^2 + 9, em sai ở đâu?");
assert.match(seen.at(-1) ?? "", /Bộ kiểm tra quy tắc của Bàn Toán đã tìm thấy bước sai đầu tiên/);
assert.match(seen.at(-1) ?? "", /Bình phương của tổng và của hiệu/);
await ask(env("live"), "Em giải bài hình này sai ở đâu?");
assert.match(seen.at(-1) ?? "", /gọi tên nguyên nhân theo một trong các nhóm/);

const s = (k: "dev" | "test" | "test2") => scoreMistakes(all.filter((i) => i.split === k));
console.log(`tutor mistakes: ok (dev ${s("dev").accuracy}%, held-out ${s("test").accuracy}% and ${s("test2").accuracy}%, chat forms ${s("test2").chat}%, no cause on correct work)`);

// Without a model, a fairly-sure cause (here units) is offered as likely, not stated as fact.
{
  const { offlineMistakeAnswer } = await import("../server/chat/mistakes.ts");
  const hedged = await offlineMistakeAnswer("Tính thể tích hộp dài 1 m, rộng 40 cm, cao 30 cm theo m³\nEm làm: V = 1 × 40 × 30 = 1200 m³\nEm sai ở đâu?", undefined, { en: false });
  assert.ok(hedged && /Có thể bạn sai do:/.test(hedged), hedged ?? "no answer");
  const sure = await offlineMistakeAnswer("Khai triển (2a - b)^2\nEm làm: (2a - b)^2 = 4a^2 - b^2\nEm sai ở đâu?", undefined, { en: false });
  assert.ok(sure && /^Bước sai đầu tiên/.test(sure) && /Nguyên nhân:/.test(sure), sure ?? "no answer");
}
