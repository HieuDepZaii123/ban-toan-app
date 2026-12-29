/**
 * Thẻ giải thích cho thắc mắc của người học: «vì sao», «là gì», «để làm gì», «sai ở đâu».
 * Lấy từ chính nội dung Bàn Toán đã soạn và kiểm chứng:
 *   - bài lớp 1–12 (tóm tắt, vì sao quy tắc đúng, lỗi hay gặp),
 *   - kiến thức từng chuyên đề THPT và đại học (định nghĩa, định lí, nói dễ hiểu, các bước suy ra),
 *   - «Vì sao công thức đúng» (dựng lại công thức từng bước, hai bước sai kèm lý do),
 *   - định lý theo khuôn thấy → nói chính xác → chứng minh → bẫy,
 *   - chuyên đề Lý, Hóa, Sinh, Kinh tế và các môn ứng dụng.
 * Nạp một lần khi gia sư cần, không gọi dịch vụ ngoài.
 */
import { gradeBooks } from "../../src/content/grades/index.ts";
import { EXPLAIN } from "../../src/content/grades/explain.ts";
import { KNOWLEDGE_IDS, UNIVERSITY_IDS, loadKnowledge } from "../../src/content/knowledge/index.ts";
import type { KnowItem } from "../../src/content/knowledge/types.ts";
import { WHY_FORMULAS } from "../../src/content/whyFormula.ts";
import { THEOREMS } from "../../src/content/reasoning/theorems.ts";
import { chuyenDe } from "../../src/science/chuyenDe.ts";
import { scienceById } from "../../src/science/catalog.ts";
import { cards as topicCards } from "../../src/content/cards.ts";

export type ExplainCard = {
  id: string;
  /** Lớp 1–12, 13 là đại học, 0 là không gắn lớp (môn ứng dụng). */
  grade: number;
  link: string;
  /** Nguồn, để ghi trong lời dặn và trong câu trả lời không cần mô hình. */
  source: "bai" | "kien-thuc" | "vi-sao" | "dinh-ly" | "khoa-hoc";
  title: string;
  /** Điều cần hiểu, một hai câu. */
  text: string;
  /** Cùng ý đó bằng lời đời thường, nếu có. */
  plain?: string;
  /** Vì sao đúng: các bước suy luận, mỗi bước một ý. */
  reasons: string[];
  /** Lỗi hay gặp và vì sao sai. */
  mistakes: string[];
  /** Ứng dụng ngoài đời, nếu có. */
  use?: string;
  /** Một ví dụ cụ thể đã kiểm chứng trong app, để giảng «ví dụ trước, quy tắc sau». */
  example?: string;
  /** Một câu luyện ngắn của app để học sinh tự kiểm tra (không kèm đáp số). */
  check?: string;
};

const GRADE_OF: Record<string, number> = { "10": 10, "11": 11, "12": 12, university: 13 };
const topicGrade = (id: string) => GRADE_OF[topicCards.find((c) => c.id === id)?.grade ?? ""] ?? 12;

function fromGrades(): ExplainCard[] {
  const out: ExplainCard[] = [];
  for (const book of gradeBooks) {
    for (const chapter of book.chapters) {
      for (const lesson of chapter.lessons) {
        const extra = EXPLAIN[lesson.id];
        const why = lesson.whyTrue ?? extra?.why;
        const pit = lesson.pitfalls ?? extra?.pit;
        out.push({
          id: `b:${book.grade}:${lesson.id}`,
          grade: book.grade,
          link: `/kien-thuc/${book.grade}/${lesson.id}`,
          source: "bai",
          title: lesson.title,
          text: lesson.summary,
          reasons: why ? [why] : [],
          mistakes: pit ? [pit] : [],
          example: lesson.examples[0] ? `${lesson.examples[0].prompt} ${lesson.examples[0].steps.map((s) => s.claim).join(" ")} ${lesson.examples[0].ket}` : undefined,
          check: lesson.drills[0]?.prompt,
        });
      }
    }
  }
  return out;
}

function knowItem(topic: string, grade: number, link: string, section: { title: string; items: KnowItem[] }, item: KnowItem, i: number): ExplainCard | null {
  if (item.kind === "vi-du" || item.question) return null;
  const title = item.title ?? section.title;
  const reasons = [...(item.suy ?? []), ...(item.suyKhac?.[0]?.buoc.slice(0, 2) ?? [])];
  // Ví dụ đứng ngay sau mục (cùng ý), và câu tự kiểm tra của cùng mục; không lấy ví dụ của ý khác.
  const at = section.items.indexOf(item);
  const next = section.items[at + 1];
  const example = next?.kind === "vi-du" && !next.question ? next.text : undefined;
  const check = next?.question ?? section.items[at + 2]?.question;
  return { id: `k:${topic}:${i}`, grade, link, source: "kien-thuc", title, text: item.text, plain: item.de, reasons, mistakes: item.kind === "luu-y" ? [item.text] : [], example, check };
}

async function fromKnowledge(): Promise<ExplainCard[]> {
  const out: ExplainCard[] = [];
  for (const id of [...KNOWLEDGE_IDS, ...UNIVERSITY_IDS]) {
    const k = await loadKnowledge(id).catch(() => null);
    if (!k) continue;
    const university = UNIVERSITY_IDS.includes(id);
    const grade = university ? 13 : topicGrade(id);
    const link = university ? `/dai-hoc/${id}` : `/t/${id}`;
    let i = 0;
    out.push({
      id: `k:${id}:tong-quat`, grade, link, source: "kien-thuc",
      title: topicCards.find((c) => c.id === id)?.title ?? id,
      text: k.tongQuat.la, plain: k.tuDau?.[0], reasons: [], mistakes: [], use: k.tongQuat.dungDe,
    });
    for (const section of k.sections) {
      for (const item of section.items) {
        const card = knowItem(id, grade, link, section, item, i++);
        if (card) out.push(card);
      }
    }
  }
  return out;
}

function fromWhy(): ExplainCard[] {
  return WHY_FORMULAS.map((f) => ({
    id: `w:${f.id}`,
    grade: f.level === "thcs" ? 8 : 11,
    link: "/vi-sao",
    source: "vi-sao" as const,
    title: f.name.vi,
    text: `Công thức $${f.tex}$.`,
    plain: f.story.vi,
    reasons: f.steps.map((s) => `${s.right.vi} ${s.because.vi}`),
    mistakes: f.steps.flatMap((s) => s.wrong.map((w) => `${w.text.vi}: ${w.why.vi}`)).slice(0, 3),
    check: f.steps[0]?.ask.vi,
  }));
}

function fromTheorems(): ExplainCard[] {
  return THEOREMS.map((t, i) => ({
    id: `d:${t.topic}:${i}`,
    grade: topicGrade(t.topic),
    link: `/t/${t.topic}`,
    source: "dinh-ly" as const,
    title: t.title.vi,
    text: t.statement.vi,
    plain: t.see.vi,
    reasons: t.proof.map((p) => `${p.say.vi} ${p.why.vi}`),
    mistakes: t.traps.map((x) => x.vi),
    example: `${t.example.title.vi}: ${t.example.steps.map((x) => x.say.vi).join(" ")}`,
    check: t.practice.short.q.vi,
  }));
}

function fromScience(): ExplainCard[] {
  return chuyenDe.map((c) => ({
    id: `s:${c.id}`,
    grade: 0,
    link: `/khoa-hoc/${c.area}`,
    source: "khoa-hoc" as const,
    title: `${c.title[0]} (${scienceById(c.area)?.title ?? c.area})`,
    text: c.giaiThich.vi[0] ?? "",
    reasons: c.giaiThich.vi.slice(1),
    mistakes: [],
    use: c.ungDung[0],
    check: c.luyen[0]?.q,
  }));
}

let cached: Promise<ExplainCard[]> | undefined;

/** Mọi thẻ giải thích, nạp một lần. */
export function explainCards(): Promise<ExplainCard[]> {
  cached ??= fromKnowledge().then((knowledge) => [...fromGrades(), ...knowledge, ...fromWhy(), ...fromTheorems(), ...fromScience()]);
  return cached;
}
