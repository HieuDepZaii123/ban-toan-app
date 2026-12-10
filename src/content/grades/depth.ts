import { EXPLAIN } from "./explain.ts";
import type { GradeBook, GradeDrill, GradeLesson, GradeWidget } from "./types.ts";

const WIDGET: Record<string, GradeWidget> = {
  "phan-nho": "fraction",
  "phan-lon": "fraction",
  "phan-bang": "fraction",
  "so-sanh-phan-4": "fraction",
  "cong-tru-nguyen": "line",
  "tri-tuyet-doi": "line",
  "huu-ti-bai": "line",
  "phan-am": "line",
  "thap-phan-am": "line",
  "ham-bac-nhat": "linear",
  "y-ax2": "quadratic",
  "do-thi": "quadratic",
};

function numberOf(text: string): number | null {
  if (/^-?\d+$/.test(text)) return Number(text);
  const slash = text.match(/^(-?\d+)\/(-?\d+)$/);
  if (slash) return Number(slash[1]) / Number(slash[2]);
  const rat = text.match(/^Rational\((-?\d+),(-?\d+)\)$/);
  if (rat) return Number(rat[1]) / Number(rat[2]);
  return null;
}

function assumed(chapterTitle: string, lesson: GradeLesson): string | undefined {
  const blob = `${chapterTitle} ${lesson.title} ${lesson.summary}`.toLowerCase();
  if (/thống kê|xác suất|tần số|biểu đồ|trung bình|mẫu/.test(blob)) return "Số liệu giả định.";
  return lesson.dataNote;
}

/** How a number may appear in Vietnamese answer text: 15, -2, 0,25, 1/4. */
function spellings(value: number, expect: string, includeExpectedForm: boolean = true): string[] {
  const out = new Set<string>();
  if (includeExpectedForm) {
    out.add(expect.replace(/^Rational\((-?\d+),(-?\d+)\)$/, "$1/$2"));
  }
  if (Number.isFinite(value)) {
    out.add(String(value));
    out.add(String(Math.round(value * 1000) / 1000).replace(".", ","));
  }
  return [...out];
}

const YES_NO = /^kiểm tra|có thuộc|có phải|có là|đúng không|hay không|có\s.*\skhông\s*\?|có cắt|có song song|có vuông góc/i;
const SEVERAL = /\bhoặc\b|;|\bvà\s*\$?x\s*=|x_1|x_2/i;

/**
 * Only offer a number box when the drill's stated answer really is that single number.
 * checks[0].expect is a verification value; it is not always what the question asks for
 * (a factor's constant, one of two roots, or a yes/no question).
 */
function numberAsk(drill: GradeDrill): number | null {
  const expect = drill.checks[0]?.expect.trim() ?? "";
  const value = numberOf(expect);
  if (value === null) return null;
  if (YES_NO.test(drill.prompt) || SEVERAL.test(drill.answer)) return null;
  const answer = drill.answer.replace(/\\,|\s/g, "");
  // For "reduce fraction" exercises (prompt contains "Rút gọn" or "reduce"),
  // don't include the expected fraction form as an allowed spelling,
  // so students must enter the simplified form.
  const isReduceExercise = drill.prompt.toLowerCase().includes("rút gọn") || drill.prompt.toLowerCase().includes("reduce");
  const said = spellings(value, expect, !isReduceExercise).some((text) => {
    const at = answer.indexOf(text);
    if (at < 0) return false;
    const before = answer[at - 1] ?? "";
    const after = answer[at + text.length] ?? "";
    return !/[\d,]/.test(before) && !/\d/.test(after) && !(after === "," && /\d/.test(answer[at + text.length + 1] ?? ""));
  });
  return said ? value : null;
}

export function deepen(book: GradeBook): GradeBook {
  return {
    ...book,
    chapters: book.chapters.map((chapter) => ({
      ...chapter,
      lessons: chapter.lessons.map((lesson) => {
        const drills = lesson.drills.map((drill, index, all) => {
          const starred = index === all.length - 1 && (drill.stars ?? 0) < 2 ? { ...drill, stars: 2 } : drill;
          if (starred.ask) return starred;
          const value = numberAsk(starred);
          if (value === null) return starred;
          return { ...starred, ask: { kind: "number" as const, value, tolerance: 0.001 } };
        });
        return {
          ...lesson,
          whyTrue: lesson.whyTrue ?? EXPLAIN[lesson.id]?.why,
          pitfalls: lesson.pitfalls ?? EXPLAIN[lesson.id]?.pit,
          dataNote: assumed(chapter.title, lesson),
          widget: lesson.widget ?? WIDGET[lesson.id],
          drills,
        };
      }),
    })),
  };
}
