/**
 * Bộ đo thắc mắc của người học: 100 câu hỏi kiểu học sinh hay hỏi («vì sao», «là gì», «để làm gì»,
 * «khi nào dùng», «khác gì», «sai ở đâu») từ lớp 1 tới đại học và các môn Lý, Hóa, Sinh, Kinh tế.
 * Câu hỏi do người soạn bộ đo viết theo giọng học sinh (có câu không dấu, có câu tiếng Anh),
 * không lấy từ tin nhắn thật của học sinh nào.
 *
 * Mỗi câu có vài từ khóa mà một lời giải thích đúng phải nhắc tới. Đo:
 *   - typeOk: nhận đúng kiểu thắc mắc;
 *   - before: tư liệu gửi kèm mô hình chỉ gồm dạng bài (PR #214) có chứa đủ từ khóa không;
 *   - after: tư liệu sau nâng cấp (dạng bài + thẻ giải thích) có chứa đủ từ khóa không;
 *   - offlineBefore / offlineAfter: khi không có mô hình, câu trả lời của app có đủ từ khóa không;
 *   - clarityBefore / clarityAfter: thang dễ hiểu (server/chat/pedagogy.ts) của câu trả lời đó.
 * Usage: tsx scripts/tutor/doubt-eval.ts [out.json]
 */
import { readFileSync, writeFileSync } from "node:fs";
import { groundingNote } from "../../server/chat/grounding.ts";
import { doubtNote, doubtType, offlineDoubtAnswer, type DoubtType } from "../../server/chat/doubts.ts";
import { demoReply } from "../../server/chat/policy.ts";
import { clarityScore } from "../../server/chat/pedagogy.ts";

export type DoubtItem = { q: string; grade: number; type: DoubtType; key: string[] };

export function doubtItems(): DoubtItem[] {
  return JSON.parse(readFileSync(new URL("./doubts.json", import.meta.url), "utf8")) as DoubtItem[];
}

export function norm(s: string): string {
  return s.toLowerCase().replace(/đ/g, "d").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\\(?:d|t)?frac\{1\}\{3\}/g, "1/3").replace(/[$\\{}]/g, " ").replace(/\s+/g, " ");
}
const covers = (text: string, key: string[]) => key.every((k) => norm(text).includes(norm(k)));

export async function scoreDoubts(items = doubtItems()) {
  const rows: { q: string; type: DoubtType; got: DoubtType | null; typeOk: boolean; before: boolean; after: boolean; offlineBefore: boolean; offlineAfter: boolean; answeredOffline: boolean; clarityBefore: number; clarityAfter: number; cards: string[] }[] = [];
  for (const item of items) {
    const en = /^[\x00-\x7f]*$/.test(item.q) && /\b(what|why|how|is|does)\b/i.test(item.q);
    const grade = item.grade >= 1 && item.grade <= 12 ? item.grade : undefined;
    const dang = groundingNote(item.q, { mode: "hint", en, grade }).note;
    const doubt = await doubtNote(item.q, { en, grade });
    const offline = await offlineDoubtAnswer(item.q, { en, grade });
    const demo = demoReply(item.q);
    rows.push({
      q: item.q, type: item.type, got: doubtType(item.q),
      typeOk: doubtType(item.q) === item.type,
      before: covers(dang, item.key),
      after: covers(dang + doubt.note, item.key),
      offlineBefore: covers(demo, item.key),
      offlineAfter: covers(offline ?? demo, item.key),
      answeredOffline: Boolean(offline),
      clarityBefore: clarityScore(demo),
      clarityAfter: clarityScore(offline ?? demo),
      cards: doubt.hits.map((h) => h.card.id),
    });
  }
  const pct = (f: (r: (typeof rows)[number]) => boolean) => +(100 * rows.filter(f).length / rows.length).toFixed(1);
  return {
    n: rows.length,
    typeOk: pct((r) => r.typeOk),
    before: pct((r) => r.before),
    after: pct((r) => r.after),
    offlineBefore: pct((r) => r.offlineBefore),
    offlineAfter: pct((r) => r.offlineAfter),
    answeredOffline: pct((r) => r.answeredOffline),
    /** Thang dễ hiểu (0–100) của câu trả lời không cần mô hình: trả lời thẳng, ví dụ, lý do, lỗi hay gặp, câu tự kiểm tra, đủ ngắn. */
    clarityBefore: +(100 * rows.reduce((a, r) => a + r.clarityBefore, 0) / rows.length).toFixed(1),
    clarityAfter: +(100 * rows.reduce((a, r) => a + r.clarityAfter, 0) / rows.length).toFixed(1),
    rows,
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  scoreDoubts().then((result) => {
    const { rows, ...summary } = result;
    console.log(JSON.stringify(summary));
    const out = process.argv[2];
    if (out) writeFileSync(out, JSON.stringify(result, null, 2));
  }).catch((error) => { console.error(error); process.exit(1); });
}
