/**
 * Bộ dữ liệu huấn luyện gia sư Bàn Toán, chỉ lấy từ nội dung của app (không có tin nhắn học sinh):
 *   - thẻ giải thích (bài lớp 1–12, kiến thức chuyên đề, «Vì sao công thức đúng», định lý, Lý/Hóa/Sinh/Kinh tế)
 *     thành câu hỏi «vì sao», «là gì», «để làm gì», «sai ở đâu» và câu trả lời có lý do từng bước;
 *   - ví dụ mẫu của dạng bài thành lời giải từng bước có «Đáp số», và câu xin gợi ý thành gợi ý không lộ đáp số.
 * Bài luyện của dạng bài và 101 câu trong doubts.json KHÔNG vào dữ liệu học: chúng là bộ chấm.
 *
 * Usage: tsx scripts/tutor/export-train.ts [--check]
 *   ghi training/data/train.jsonl, system.txt (lời dặn hệ thống), eval-doubts.jsonl, eval-drills.jsonl;
 *   --check: không ghi, báo lỗi nếu tệp đã commit khác với bản sinh lại.
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { explainCards, type ExplainCard } from "../../server/chat/explainCards.ts";
import { groundCards } from "../../server/chat/grounding.ts";
import { allDang } from "../../src/content/dang/index.ts";
import { dangByGrade } from "../../src/content/grades/dang/index.ts";
import { doubtItems, norm } from "./doubt-eval.ts";
import { teachAnswer } from "../../server/chat/doubts.ts";
import { pickItems } from "./live-eval.ts";

export const SYSTEM = "Bạn là gia sư toán của Bàn Toán. Mục tiêu: không chỉ giải được bài toán, mà còn hiểu được Toán học. Trả lời thẳng điều được hỏi, giải thích vì sao từng bước, chỉ chỗ hay nhầm và kết thúc bằng một câu hỏi để học sinh tự kiểm tra. Khi giải trọn một bài, kết thúc bằng dòng «Đáp số: …». Khi học sinh xin gợi ý, chỉ gợi ý bước kế tiếp và không nêu đáp số. Công thức viết trong $...$.";

type Row = { kind: string; source: string; user: string; assistant: string };

const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
const plainTitle = (s: string) => s.replace(/\s*\([^)]*\)\s*$/, "").replace(/^Lớp \d+ · /, "");
const noAccent = (s: string) => s.replace(/đ/g, "d").replace(/Đ/g, "D").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
/** Chọn ổn định theo mã thẻ, để bộ dữ liệu sinh lại giống hệt. */
function pick<T>(list: T[], key: string): T {
  const h = createHash("sha256").update(key).digest();
  return list[h[0]! % list.length]!;
}

function steps(reasons: string[]): string {
  return reasons.slice(0, 5).map((r, i) => `${i + 1}. ${r.trim()}`).join("\n");
}

const WHY_ASK = [
  (t: string) => `Vì sao ${lower(t)} lại như vậy ạ?`,
  (t: string) => `Thầy ơi, em chưa hiểu lý do của «${t}», giảng giúp em được không?`,
  (t: string) => `Tại sao ${lower(t)} đúng?`,
  (t: string) => `Giải thích giúp mình cơ sở của ${lower(t)} với.`,
];
const MEAN_ASK = [
  (t: string) => `${t} là gì?`,
  (t: string) => `Cô ơi, ${lower(t)} nghĩa là gì ạ?`,
  (t: string) => `Nói dễ hiểu giúp em ${lower(t)} là gì.`,
];
const USE_ASK = [
  (t: string) => `${t} dùng để làm gì?`,
  (t: string) => `Học ${lower(t)} thì ngoài đời dùng vào việc gì?`,
];
const CHECK = [
  "Bạn thử nói lại bằng lời của mình vì sao bước 1 đúng nhé?",
  "Bạn thử tự nghĩ một ví dụ khác với số khác rồi kiểm tra lại xem?",
  "Nếu bỏ điều kiện ở trên thì kết luận còn đúng không, bạn thử nghĩ xem?",
];

function explainRows(card: ExplainCard): Row[] {
  const out: Row[] = [];
  const title = plainTitle(card.title);
  // Câu trả lời theo cách giảng của Bàn Toán (server/chat/pedagogy.ts): trả lời thẳng, ví dụ, lý do, lỗi hay gặp, tự kiểm tra.
  if (card.reasons.length) {
    out.push({ kind: "why", source: card.id, user: pick(WHY_ASK, card.id + "why")(title), assistant: teachAnswer(card, "why", 260) });
  }
  if (card.plain || card.source === "kien-thuc" || card.source === "bai") {
    const body = teachAnswer(card, "meaning", 260);
    out.push({ kind: "meaning", source: card.id, user: pick(MEAN_ASK, card.id + "mean")(title), assistant: body });
    // Một biến thể gõ không dấu, như học sinh hay gõ trên điện thoại.
    out.push({ kind: "meaning", source: card.id, user: noAccent(`${title} la gi vay`).toLowerCase(), assistant: body });
  }
  if (card.use) {
    out.push({ kind: "purpose", source: card.id, user: pick(USE_ASK, card.id + "use")(title), assistant: teachAnswer(card, "purpose", 260) });
  }
  const mistake = card.mistakes[0];
  const split = mistake?.match(/^(.{12,220}?[.!?])\s+(.+)$/s);
  if (split) {
    // Học từ ví dụ sai: gọi tên chỗ sai, vì sao sai, đặt cạnh cách đúng, rồi để học sinh tự làm lại.
    out.push({ kind: "wrong", source: card.id, user: `Em làm thế này: ${lower(split[1]!.replace(/[.!?]$/, ""))}. Em sai ở đâu ạ?`,
      assistant: [`Chỗ chưa đúng: ${split[1]}`, card.reasons[0] ? `Vì sao sai: ${card.reasons[0]}` : "", `Cách đúng: ${split[2]}`,
        card.example ? `Ví dụ đúng: ${card.example}` : "",
        `Tự kiểm tra: bạn làm lại đúng bước đó rồi gửi mình xem nhé? Xem thêm ở ${card.link}.`].filter(Boolean).join("\n\n") });
  }
  return out;
}

function dangRows(): Row[] {
  const out: Row[] = [];
  const cards = groundCards();
  for (const topic of allDang) {
    topic.dang.forEach((d, i) => {
      const id = `t:${topic.id}:${i}`;
      const lines = d.viDu.steps.map((s, k) => `${k + 1}) ${s.claim} Vì: ${s.why}`).join("\n");
      out.push({ kind: "solve", source: id, user: d.viDu.prompt,
        assistant: `Tư duy giải: ${d.nhanDang}\n\n${lines}\n\nĐáp số: ${d.viDu.ket}\n\nHay nhầm: ${d.loi}\n\nTự kiểm tra: bạn thử giải thích bằng lời của mình vì sao bước 1 được phép?` });
      // Gợi ý theo giàn giáo: mời đoán trước, một câu hỏi dẫn, một bước, rồi để học sinh làm.
      out.push({ kind: "hint", source: id, user: `${d.viDu.prompt}\nGợi ý cho em bước đầu thôi, đừng giải hết.`,
        assistant: `Trước khi làm, bạn đoán xem bài này thuộc dạng nào? Dấu hiệu: ${d.nhanDang}\n\nCâu hỏi dẫn: bước đầu tiên bạn cần làm là gì, và vì sao? Gợi ý: ${d.viDu.steps[0]!.why}\n\nBạn thử làm bước đó rồi gửi mình xem nhé?` });
    });
  }
  for (const [g, list] of Object.entries(dangByGrade)) {
    list.forEach((d, i) => {
      const id = `g:${g}:${i}`;
      const lines = d.example.steps.map((s, k) => `${k + 1}) ${s.vi}`).join("\n");
      out.push({ kind: "solve", source: id, user: d.example.prompt.vi,
        assistant: `Tư duy giải: ${d.spot.vi} ${d.method.map((m) => m.vi).join(" ")}\n\n${lines}\n\nĐáp số: ${d.example.ket.vi}\n\nHay nhầm: ${d.mistake.vi}\n\nTự kiểm tra: bạn thử giải thích bằng lời của mình vì sao cách làm này đúng?` });
      out.push({ kind: "hint", source: id, user: `${d.example.prompt.vi}\nCho em gợi ý thôi ạ.`,
        assistant: `Bạn đoán thử trước: bài này cần làm gì đầu tiên? Dấu hiệu: ${d.spot.vi}\n\nCâu hỏi dẫn: ${d.method[0]!.vi.replace(/\.$/, "")}, bạn làm được bước này chưa?\n\nLàm xong bước đó thì gửi mình xem nhé?` });
    });
  }
  if (out.length < cards.length * 2) throw new Error("thiếu dạng bài");
  return out;
}

export async function buildTrain(): Promise<Row[]> {
  const held = new Set(doubtItems().map((d) => norm(d.q).trim()));
  const rows = [...(await explainCards()).flatMap(explainRows), ...dangRows()];
  const seen = new Set<string>();
  return rows.filter((r) => {
    const k = norm(r.user).trim();
    if (held.has(k) || seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

export function buildEval() {
  const doubts = doubtItems().map(({ q, type, key, grade }) => ({ q, type, key: key.map(norm), grade }));
  const drills = pickItems(200).filter((d) => !/\\sqrt|\\pi|π|√/.test(d.answer)).slice(0, 120).map(({ id, prompt, key, answer }) => ({ id, q: prompt, key, answer }));
  return { doubts, drills };
}

const jsonl = (rows: unknown[]) => rows.map((r) => JSON.stringify(r)).join("\n") + "\n";

async function main() {
  const train = await buildTrain();
  const { doubts, drills } = buildEval();
  const files: Record<string, string> = {
    "training/data/train.jsonl": jsonl(train),
    "training/data/system.txt": SYSTEM + "\n",
    "training/data/eval-doubts.jsonl": jsonl(doubts),
    "training/data/eval-drills.jsonl": jsonl(drills),
  };
  const counts: Record<string, number> = {};
  for (const r of train) counts[r.kind] = (counts[r.kind] ?? 0) + 1;
  if (process.argv.includes("--check")) {
    for (const [path, text] of Object.entries(files)) {
      const have = readFileSync(path, "utf8");
      if (have !== text) throw new Error(`${path} khác bản sinh lại: chạy tsx scripts/tutor/export-train.ts`);
    }
    console.log(`training data: in sync (${train.length} rows)`);
    return;
  }
  mkdirSync("training/data", { recursive: true });
  for (const [path, text] of Object.entries(files)) writeFileSync(path, text);
  console.log(JSON.stringify({ train: train.length, kinds: counts, evalDoubts: doubts.length, evalDrills: drills.length }));
}

if (import.meta.url === `file://${process.argv[1]}`) main().catch((error) => { console.error(error); process.exit(1); });
