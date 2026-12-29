/**
 * Bộ đo tư liệu của gia sư: mỗi bài luyện (drill) trong app là một câu hỏi chưa có trong chỉ mục,
 * đáp số đã kiểm bằng SymPy trong các test nội dung. Đo xem gia sư có tìm đúng dạng bài của nó không.
 * Usage: tsx scripts/tutor/grounding-eval.ts [out.json] [--plain]
 *   --plain: bỏ ký hiệu LaTeX khỏi đề, giống chữ học sinh tự gõ.
 */
import { writeFileSync } from "node:fs";
import { allDang } from "../../src/content/dang/index.ts";
import { dangByGrade } from "../../src/content/grades/dang/index.ts";
import { grounded as isGrounded, groundingNote, retrieve } from "../../server/chat/grounding.ts";
import { matchTopic } from "../../server/chat/topics.ts";

export type EvalItem = { id: string; grade: number; topic: string; prompt: string; answer: string; promptEn?: string };

export function evalItems(): EvalItem[] {
  const out: EvalItem[] = [];
  for (const topic of allDang) topic.dang.forEach((d, i) => out.push({ id: `t:${topic.id}:${i}`, grade: 0, topic: topic.id, prompt: d.luyen.prompt, answer: d.luyen.answer }));
  for (const [g, list] of Object.entries(dangByGrade)) list.forEach((d, i) => out.push({ id: `g:${g}:${i}`, grade: Number(g), topic: `lop-${g}`, prompt: d.drill.prompt.vi, answer: d.drill.answer.vi, promptEn: d.drill.prompt.en }));
  return out;
}

/** Đề như học sinh gõ: bỏ $, lệnh LaTeX còn lại thành chữ thường. */
export function plain(s: string): string {
  return s.replace(/\\(?:d|t)?frac\{([^{}]*)\}\{([^{}]*)\}/g, "($1)/($2)").replace(/\\sqrt\{([^{}]*)\}/g, "căn($1)")
    .replace(/\\left|\\right|\\,|\\;|\\!/g, "").replace(/\\cdot|\\times/g, "*").replace(/\\(?:le|leq)\b/g, "<=").replace(/\\(?:ge|geq)\b/g, ">=")
    .replace(/[${}]/g, "").replace(/\\([a-zA-Z]+)/g, "$1").replace(/\s+/g, " ").trim();
}

export function score(items: EvalItem[], usePlain: boolean) {
  const rows = items.map((item) => {
    const q = usePlain ? plain(item.prompt) : item.prompt;
    const hits = retrieve(q, item.grade || undefined, 3);
    const grounded = Boolean(hits[0] && isGrounded(q, hits[0]));
    const top1 = grounded && hits[0]!.card.id === item.id;
    const top3 = grounded && hits.some((h) => h.card.id === item.id);
    const inNote = groundingNote(q, { mode: "solve", en: false, grade: item.grade || undefined }).hits.some((h) => h.card.id === item.id);
    const sameTopic = grounded && hits[0]!.card.id.split(":").slice(0, 2).join(":") === item.id.split(":").slice(0, 2).join(":");
    // Trước đây gia sư chỉ có danh sách 15 tờ và matchTopic theo từ khóa; không có tư liệu dạng bài nào.
    const before = item.id.startsWith("t:") && matchTopic(q)?.id === item.topic;
    return { id: item.id, prompt: q, grounded, top1, top3, inNote, sameTopic, before, got: hits[0]?.card.id ?? "", score: +(hits[0]?.score ?? 0).toFixed(2) };
  });
  const pct = (f: (r: (typeof rows)[number]) => boolean, list = rows) => +(100 * list.filter(f).length / list.length).toFixed(1);
  const topicRows = rows.filter((r) => r.id.startsWith("t:"));
  return {
    n: rows.length,
    grounded: pct((r) => r.grounded),
    top1: pct((r) => r.top1),
    top3: pct((r) => r.top3),
    inNote: pct((r) => r.inNote),
    sameTopicOrGrade: pct((r) => r.sameTopic),
    beforeTopicRouting: pct((r) => r.before, topicRows),
    afterTopicRouting: pct((r) => r.sameTopic, topicRows),
    rows,
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const items = evalItems();
  const result = score(items, process.argv.includes("--plain"));
  const { rows, ...summary } = result;
  console.log(JSON.stringify(summary));
  const out = process.argv.slice(2).find((a) => !a.startsWith("--"));
  if (out) writeFileSync(out, JSON.stringify(result, null, 2));
}
