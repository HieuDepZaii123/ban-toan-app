/**
 * Sinh src/learn/skillIndex.generated.ts từ sách lớp 1–12: mỗi chương (khái niệm) với tên và các bài
 * (kỹ năng), số câu luyện chấm tự động và độ khó của từng câu. Trang bản đồ dùng bản gọn này thay vì tải
 * cả mười hai sách.
 * Chạy: tsx scripts/build-skill-index.ts --write   (ghi lại)
 *       tsx scripts/build-skill-index.ts           (kiểm tra bản đã ghi còn khớp sách)
 */
import { readFileSync, writeFileSync } from "node:fs";
import { gradeBooks } from "../src/content/grades/index.ts";

const target = new URL("../src/learn/skillIndex.generated.ts", import.meta.url);

type Lesson = { id: string; title: string; titleEn?: string; drills: number; auto: number[] };
type Concept = { id: string; grade: number; title: string; titleEn?: string; lessons: Lesson[] };

const concepts: Concept[] = gradeBooks.flatMap((book) => book.chapters.map((chapter) => ({
  id: `${book.grade}.${chapter.id}`,
  grade: book.grade,
  title: chapter.title,
  ...(chapter.titleEn ? { titleEn: chapter.titleEn } : {}),
  lessons: chapter.lessons.map((lesson) => ({
    id: lesson.id,
    title: lesson.title,
    ...(lesson.titleEn ? { titleEn: lesson.titleEn } : {}),
    drills: lesson.drills.length,
    // Chỉ số của câu chấm được tự động và độ khó 1–3. Câu chưa ghi sao lấy theo vị trí trong bài, vì bài
    // xếp câu từ dễ tới khó: hai câu đầu một sao, hai câu sau hai sao, từ câu thứ năm ba sao.
    auto: lesson.drills.flatMap((drill, index) => (drill.ask ? [index * 10 + (drill.stars ?? (index < 2 ? 1 : index < 4 ? 2 : 3))] : [])),
  })),
})));

const text = `// Sinh bởi scripts/build-skill-index.ts từ src/content/grades. Chạy: tsx scripts/build-skill-index.ts --write
// auto: mỗi số là chỉ số câu luyện × 10 + độ khó (1–3) của câu chấm được tự động.
import type { SkillConcept } from "./skillTypes.ts";

export const SKILL_CONCEPTS: SkillConcept[] = ${JSON.stringify(concepts)};
`;

if (process.argv.includes("--write")) {
  writeFileSync(target, text);
  console.log(`skill index: ${concepts.length} khái niệm, ${concepts.reduce((n, c) => n + c.lessons.length, 0)} kỹ năng`);
} else {
  let current = "";
  try { current = readFileSync(target, "utf8"); } catch { /* chưa có */ }
  if (current !== text) {
    console.error("src/learn/skillIndex.generated.ts đã cũ so với sách lớp 1–12. Chạy: tsx scripts/build-skill-index.ts --write");
    process.exit(1);
  }
  console.log("skill index khớp sách");
}
