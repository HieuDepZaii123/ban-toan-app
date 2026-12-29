/**
 * Thắc mắc của người học: nhận kiểu câu hỏi, thẻ giải thích, trả lời không cần mô hình, lời dặn gia sư,
 * và mức tư liệu đúng trên 101 câu thắc mắc kiểu học sinh (scripts/tutor/doubts.json).
 * Run with: tsx scripts/tutor-doubts.test.ts
 */
import assert from "node:assert/strict";
import { doubtNote, doubtType, offlineDoubtAnswer, offlineDoubtReply } from "../server/chat/doubts.ts";
import { explainCards } from "../server/chat/explainCards.ts";
import { handleChat, type ChatEnv } from "../server/chat/handlers.ts";
import { createQuota } from "../server/chat/limit.ts";
import { scoreDoubts } from "./tutor/doubt-eval.ts";
import { clarity, clarityScore, PEDAGOGY_VI } from "../server/chat/pedagogy.ts";

assert.equal(doubtType("Vì sao chia cho số âm phải đổi chiều?"), "why");
assert.equal(doubtType("tai sao log co so phai khac 1"), "why");
assert.equal(doubtType("Logarit là gì vậy?"), "meaning");
assert.equal(doubtType("Đạo hàm dùng để làm gì ngoài đời?"), "purpose");
assert.equal(doubtType("Khi nào dùng Cô-si?"), "when");
assert.equal(doubtType("Tổ hợp với chỉnh hợp khác nhau thế nào?"), "compare");
assert.equal(doubtType("Em tính 1/2+1/3=2/5, em sai ở đâu?"), "wrong");
assert.equal(doubtType("Giải x^2-5x+6=0"), null);
// «khác nhau», «phân biệt», «là gì» inside a concrete problem mean "distinct" or "find", not a doubt.
assert.equal(doubtType("Lập mã ba chữ số khác nhau từ $\\{1;2;3;4;5\\}$. Có bao nhiêu mã?"), null);
assert.equal(doubtType("Phương trình $x^3-3x=2$ có bao nhiêu nghiệm phân biệt?"), null);
assert.equal(doubtType("Tiệm cận ngang của $y=\\frac{3x+1}{x}$ là gì?"), null);
assert.equal(doubtType("Cấp số cộng với cấp số nhân khác nhau chỗ nào?"), "compare");
assert.equal(doubtType("Em khai triển (x+3)^2 = x^2 + 9 có đúng không?"), "wrong");

const cards = await explainCards();
assert.ok(cards.length >= 1300, `cards ${cards.length}`);
assert.equal(new Set(cards.map((c) => c.id)).size, cards.length, "ids unique");
for (const c of cards) assert.ok(c.title && c.text && c.link.startsWith("/"), c.id);
for (const source of ["bai", "kien-thuc", "vi-sao", "dinh-ly", "khoa-hoc"]) assert.ok(cards.some((c) => c.source === source), source);

const note = await doubtNote("Vì sao giải phương trình chứa căn xong phải thử lại nghiệm?", { en: false, grade: 10 });
assert.equal(note.type, "why");
assert.match(note.note, /không chỉ giải được bài toán, mà còn hiểu được Toán học/);
assert.ok(note.hits.length >= 1 && note.note.includes("Vì sao:"), "explanation attached");
assert.equal((await doubtNote("Giải $x^2-4=0$", { en: false })).type, null);

const offline = await offlineDoubtAnswer("Định lý Pythagore vì sao đúng?", { en: false, grade: 8 });
assert.ok(offline && /Pythagore/.test(offline) && /Vì sao:/.test(offline), offline ?? "no answer");
assert.equal(await offlineDoubtAnswer("Bàn Toán là gì?", { en: false }), null, "app questions keep the intro");
assert.equal(await offlineDoubtAnswer("Kể chuyện cười đi", { en: false }), null);
// A loose match is said to be unsure, with the nearest lesson, instead of a confident answer on another topic.
const loose = await offlineDoubtReply("Vì sao (a+b)^2 không bằng a^2 + b^2?", { en: false, grade: 8 });
assert.notEqual(loose?.kind, "answer", loose?.text);
if (loose) assert.match(loose.text, /chưa chắc/);
assert.equal((await offlineDoubtReply("Phân số bằng nhau là gì?", { en: false, grade: 4 }))?.kind, "answer");

// Chế độ mẫu (không có khóa mô hình): thắc mắc được trả lời bằng thẻ của app; mô hình lỗi cũng vậy.
const seen: string[] = [];
function env(mode: "live" | "demo", fail = false): ChatEnv {
  return {
    now: () => 1_700_000_000_000, mode,
    complete: async (instructions) => { seen.push(instructions); if (fail) throw new Error("down"); return "Vì vậy…"; },
    premium: async () => false, quota: createQuota(),
    freeDaily: 50, premiumDaily: 50, windowLimit: 50, windowMs: 600_000,
  };
}
async function ask(target: ChatEnv, content: string) {
  const res = await handleChat(new Request("http://x/api/chat", {
    method: "POST", headers: { "content-type": "application/json", "x-forwarded-for": "203.0.113.40" },
    body: JSON.stringify({ messages: [{ role: "user", content }], device: "device-doubt-1", learner: { grade: 8 } }),
  }), target);
  return { status: res.status, json: await res.json() as { reply?: string; mode?: string } };
}
const demo = await ask(env("demo"), "Định lý Pythagore vì sao đúng?");
assert.equal(demo.status, 200);
assert.equal(demo.json.mode, "math");
assert.match(demo.json.reply ?? "", /Pythagore/);
const down = await ask(env("live", true), "Định lý Pythagore vì sao đúng?");
assert.equal(down.status, 200, "model failure falls back to the app's explanation");
assert.match(down.json.reply ?? "", /Pythagore/);
await ask(env("live"), "Vì sao nhân hai số âm lại ra số dương?");
assert.match(seen.at(-1) ?? "", /VÌ SAO/);
assert.match(seen.at(-1) ?? "", /Giải thích trong Bàn Toán/);
assert.ok((seen.at(-1) ?? "").includes(PEDAGOGY_VI.trim().split("\n")[0]!), "teaching method in the prompt");

// Cách giảng: trả lời thẳng, ví dụ, lý do, lỗi hay gặp, câu tự kiểm tra, đủ ngắn.
const taught = offline!;
assert.deepEqual(clarity(taught), { direct: true, example: true, reason: true, mistake: true, check: true, concise: true }, taught);
assert.match(taught.split("\n").filter(Boolean).at(-1) ?? "", /^Tự kiểm tra:/);
assert.equal(clarityScore("Chào bạn."), 2 / 6);

const result = await scoreDoubts();
assert.equal(result.n, 101);
assert.ok(result.typeOk >= 90, `type ${result.typeOk}`);
assert.ok(result.after >= 65, `after ${result.after}`);
assert.ok(result.after >= result.before + 15, `after ${result.after} vs before ${result.before}`);
assert.ok(result.offlineAfter >= result.offlineBefore + 30, `offline ${result.offlineAfter}`);
assert.ok(result.clarityAfter >= 75 && result.clarityAfter >= result.clarityBefore + 20, `clarity ${result.clarityBefore} → ${result.clarityAfter}`);
console.log(`tutor doubts: ok (${result.n} questions, type ${result.typeOk}%, explanation in note ${result.before}% → ${result.after}%, offline ${result.offlineBefore}% → ${result.offlineAfter}%, clarity ${result.clarityBefore} → ${result.clarityAfter})`);
