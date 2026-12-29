/**
 * Tư liệu Bàn Toán cho gia sư: chỉ mục dạng bài, ngưỡng không gắn tư liệu, không lộ đáp số ở chế độ gợi ý,
 * và mức tìm đúng dạng trên bộ bài luyện chưa có trong chỉ mục.
 * Run with: tsx scripts/tutor-grounding.test.ts
 */
import assert from "node:assert/strict";
import { groundCards, groundingNote, groundQuery, groundTokens, retrieve } from "../server/chat/grounding.ts";
import { handleChat, type ChatEnv } from "../server/chat/handlers.ts";
import { createQuota } from "../server/chat/limit.ts";
import { gradeGuide, learnerGrade } from "../server/chat/learning.ts";
import { evalItems, score } from "./tutor/grounding-eval.ts";

const cards = groundCards();
assert.ok(cards.length >= 340, `cards: ${cards.length}`);
assert.equal(new Set(cards.map((c) => c.id)).size, cards.length, "card ids unique");
for (const c of cards) {
  assert.ok(c.name && c.method && c.example && c.exampleAnswer, c.id);
  assert.match(c.link, /^\/(t\/[a-z-]+|kien-thuc\/\d{1,2}\/dang)$/, c.id);
}

// Bỏ dấu và số: học sinh gõ không dấu vẫn tìm được, đề khác số vẫn cùng dạng.
assert.deepEqual(groundTokens("Phương trình").slice(0, 3), ["phuong", "phuong_trinh", "trinh"]);
assert.ok(!groundTokens("x^2 - 5x + 6 = 0").some((t) => /^\d+$/.test(t)));
assert.ok(groundTokens("$\\log_3 9$").includes("logarit"));

const root = retrieve("Giải phương trình $\\sqrt{2x+3}=x$")[0]!;
assert.match(root.card.name, /căn/i, root.card.name);
const noAccent = retrieve("giai phuong trinh chua can can(2x+3) = x")[0]!;
assert.match(noAccent.card.name, /căn/i, "no-accent query");

// Câu ngoài toán: không gắn tư liệu.
for (const q of ["Thời tiết hôm nay thế nào?", "chào bạn", "What's your name?"]) {
  assert.equal(groundingNote(q, { mode: "hint", en: false }).note, "", q);
}

// Học sinh hỏi đúng ví dụ mẫu ở chế độ gợi ý: không đưa đáp số mẫu vào lời dặn.
const sample = cards.find((c) => c.id === "t:quadratic:1")!;
const hint = groundingNote(sample.example, { mode: "hint", en: false });
assert.ok(hint.note.includes(sample.name), "same card found");
const sampleLine = hint.note.split("\n").find((line) => line.includes(`«${sample.name}»`))!;
assert.ok(sampleLine && !sampleLine.includes("→"), "example answer hidden in hint");
const solve = groundingNote(sample.example, { mode: "solve", en: false });
assert.ok(solve.note.split("\n").find((line) => line.includes(`«${sample.name}»`))?.includes("→"), "solve keeps the checked example");
assert.ok(solve.note.length < 2600, `note size ${solve.note.length}`);

// Tin ngắn kiểu "tiếp đi" dùng lại đề trước.
assert.match(groundQuery([{ role: "user", content: "Giải $\\log_2(x-1)=3$" }, { role: "assistant", content: "…" }, { role: "user", content: "tiếp đi" }]), /log/);

// Lớp tự chọn chỉ nhận 1–12; cách trình bày theo cấp học.
assert.equal(learnerGrade({ grade: 7 }), 7);
assert.equal(learnerGrade({ grade: 19 }), undefined);
assert.match(gradeGuide(3), /Đáp số/);
assert.match(gradeGuide(8), /gọi ẩn/);
assert.match(gradeGuide(11), /tập xác định/);

// Lời dặn của gia sư nhận tư liệu khi câu hỏi thuộc một dạng bài; câu ngoài toán thì không.
const seen: string[] = [];
const env: ChatEnv = {
  now: () => 1_700_000_000_000,
  mode: "live",
  complete: async (instructions) => { seen.push(instructions); return "Mình gợi ý bước đầu."; },
  premium: async () => false,
  quota: createQuota(),
  freeDaily: 50, premiumDaily: 50, windowLimit: 50, windowMs: 600_000,
};
async function ask(content: string, learner?: unknown) {
  const res = await handleChat(new Request("http://x/api/chat", {
    method: "POST",
    headers: { "content-type": "application/json", "x-forwarded-for": "203.0.113.30" },
    body: JSON.stringify({ messages: [{ role: "user", content }], device: "device-ground-1", learner }),
  }), env);
  assert.equal(res.status, 200, content);
}
await ask("Vì sao khi giải phương trình chứa căn phải thử lại nghiệm?", { grade: 10 });
assert.ok(seen.at(-1)?.includes("Tư liệu Bàn Toán"), "grounded");
assert.ok(seen.at(-1)?.includes("THPT (lớp 10)"), "grade guide");
await ask("Kể chuyện cười đi");
assert.ok(!seen.at(-1)?.includes("Tư liệu Bàn Toán"), "off-topic not grounded");

// Bộ đo: 352 bài luyện của app, chưa có trong chỉ mục. Ngưỡng ở dưới số đo hiện tại một chút để bắt hụt.
const result = score(evalItems(), false);
assert.ok(result.n >= 340);
assert.ok(result.grounded >= 90, `grounded ${result.grounded}`);
assert.ok(result.inNote >= 62, `in note ${result.inNote}`);
assert.ok(result.afterTopicRouting >= 72, `topic routing ${result.afterTopicRouting}`);
assert.ok(result.afterTopicRouting > result.beforeTopicRouting + 30, "better than keyword topics");
console.log(`tutor grounding: ok (${result.n} drills, grounded ${result.grounded}%, right type in note ${result.inNote}%, top-3 ${result.top3}%)`);
