import { titlesEn } from "./titlesEn.ts";
import { EXPLAIN } from "./explain.ts";
import type { GradeBook, GradeDrill, GradeLesson, GradeWidget } from "./types.ts";
import { noteFor } from "./notes/index.ts";
import { kidSummaries } from "./notes/kidVoice.ts";
import { secondExamples } from "./notes/secondExamples.ts";
import { secondKids } from "./notes/secondKids.ts";

const secondOf = (grade: number, id: string) => (grade <= 5 ? secondKids : secondExamples)[`${grade}/${id}`];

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

/** Chỉ bài thống kê và xác suất mới dùng số liệu đặt ra; xét theo chính bài, không theo tên chương. */
const DATA_LESSON = /thống kê|xác suất|tần số|biểu đồ|số trung bình|trung vị|phương sai|mẫu ghép|bảng số liệu|dữ liệu|biến cố|khả năng/;

function assumed(lesson: GradeLesson): string | undefined {
  const blob = `${lesson.title} ${lesson.summary}`.toLowerCase();
  if (DATA_LESSON.test(blob) || /trung bình cộng/i.test(lesson.title)) return "Số liệu giả định.";
  return lesson.dataNote;
}

/** How a number may appear in Vietnamese answer text: 15, -2, 0,25, 1/4. */
function spellings(value: number, expect: string): string[] {
  const out = new Set<string>([expect.replace(/^Rational\((-?\d+),(-?\d+)\)$/, "$1/$2")]);
  const frac = expect.match(/^Rational\((-?\d+),(-?\d+)\)$/) ?? expect.match(/^(-?\d+)\/(-?\d+)$/);
  if (frac && Number(frac[2]) > 1) {
    const top = Number(frac[1]);
    out.add(`${top < 0 ? "-" : ""}\\frac{${Math.abs(top)}}{${frac[2]}}`);
  }
  if (Number.isFinite(value)) {
    out.add(String(value));
    out.add(String(Math.round(value * 1000) / 1000).replace(".", "{,}"));
    out.add(String(Math.round(value * 1000) / 1000).replace(".", ","));
  }
  return [...out];
}

const YES_NO = /^kiểm tra|có thuộc|có phải|có là|đúng không|hay không|có\s.*\skhông\s*\?|có cắt|có song song|có vuông góc|đúng hay sai|chẵn hay lẻ|phương trình nào|nào lớn hơn|nào nhỏ hơn/i;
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
  const said = spellings(value, expect).some((text) => {
    const at = answer.indexOf(text);
    if (at < 0) return false;
    const before = answer[at - 1] ?? "";
    const after = answer[at + text.length] ?? "";
    return !/[\d,]/.test(before) && !/\d/.test(after) && !(after === "," && /\d/.test(answer[at + text.length + 1] ?? ""));
  });
  return said ? value : null;
}

/**
 * Câu hỏi đang chỉ có đáp án chữ: nếu là so sánh hai số hoặc hỏi có/không thì cho học sinh tự chọn
 * thay vì chỉ xem đáp án.
 */
export function choiceAsk(drill: GradeDrill): GradeDrill["ask"] | null {
  const answer = drill.answer.trim();
  const which = drill.prompt.match(/^Số nào (lớn|nhỏ) hơn,\s*\$(.+?)\$\s*hay\s*\$(.+?)\$\s*\?$/);
  if (which) {
    const [, size = "", a = "", b = ""] = which;
    const x = Number(a.replace("{,}", "."));
    const y = Number(b.replace("{,}", "."));
    if (!Number.isFinite(x) || !Number.isFinite(y) || x === y) return null;
    // Chọn theo giá trị, rồi đối chiếu với đáp án viết sẵn: hai bên phải cùng chỉ một số.
    const correct = (size === "lớn") === x > y ? 0 : 1;
    if (!answer.includes("$" + (correct ? b : a) + "$")) return null;
    return { kind: "choice", options: ["$" + a + "$", "$" + b + "$"], correct };
  }
  const compare = drill.prompt.match(/^(?:So sánh|Điền dấu giữa)\s*\$(.+?)\$\s*và\s*\$(.+?)\$\.$/);
  if (compare) {
    const [, a = "", b = ""] = compare;
    const sign = answer.match(/\$[^$]*?([<>=])[^$]*?\$/)?.[1];
    if (!sign) return null;
    return {
      kind: "choice",
      options: ["$" + a + "<" + b + "$", "$" + a + ">" + b + "$", "$" + a + "=" + b + "$"],
      correct: sign === "<" ? 0 : sign === ">" ? 1 : 2,
    };
  }
  if (/\?$/.test(drill.prompt) && /(có phải|có thuộc|có nội tiếp|có là|đúng không|hay không|có .* không\s*\?$)/i.test(drill.prompt)) {
    // \b không dùng được sau chữ có dấu như "ó", nên xét chữ cái kế tiếp bằng \p{L}.
    if (/^Có(?!\p{L})/u.test(answer)) return { kind: "choice", options: ["Có.", "Không."], correct: 0 };
    if (/^Không(?!\p{L})/u.test(answer)) return { kind: "choice", options: ["Có.", "Không."], correct: 1 };
  }
  return null;
}

/** Thang độ khó 1–3 sao: câu đầu bám ví dụ, câu giữa đổi dạng, câu cuối vận dụng; bài nâng cao dịch lên một bậc. */
function starsAt(index: number, count: number, hard: boolean): number {
  const base = (count <= 3 ? [1, 1, 2][index] : [1, 1, 2, 3][Math.min(index, 3)]) ?? 2;
  return Math.min(3, base + (hard && index > 0 ? 1 : 0));
}

export function deepen(book: GradeBook): GradeBook {
  return {
    ...book,
    titleEn: titlesEn[String(book.grade)] ?? book.titleEn,
    chapters: book.chapters.map((chapter) => ({
      ...chapter,
      titleEn: titlesEn[`${book.grade}/c/${chapter.id}`] ?? chapter.titleEn,
      lessons: chapter.lessons.map((lesson) => {
        const hard = /vận dụng cao|nâng cao|cực trị|tham số/i.test(lesson.title);
        const drills = lesson.drills.map((drill, index, all) => {
          const starred = drill.stars ? drill : { ...drill, stars: starsAt(index, all.length, hard) };
          if (starred.ask) return starred;
          const value = numberAsk(starred);
          if (value === null) {
            const choice = choiceAsk(starred);
            return choice ? { ...starred, ask: choice } : starred;
          }
          return { ...starred, ask: { kind: "number" as const, value, tolerance: 0.001 } };
        });
        const written = noteFor(book.grade, lesson.id);
        return {
          ...lesson,
          titleEn: titlesEn[`${book.grade}/${lesson.id}`] ?? lesson.titleEn,
          summary: kidSummaries[`${book.grade}/${lesson.id}`] ?? lesson.summary,
          examples: lesson.examples.length < 2 && secondOf(book.grade, lesson.id)
            ? [...lesson.examples, secondOf(book.grade, lesson.id)!]
            : lesson.examples,
          whyTrue: lesson.whyTrue ?? written?.why ?? EXPLAIN[lesson.id]?.why ?? whyTrue(lesson),
          pitfalls: lesson.pitfalls ?? written?.pit ?? EXPLAIN[lesson.id]?.pit ?? pitfall(lesson),
          dataNote: assumed(lesson),
          widget: lesson.widget ?? WIDGET[lesson.id],
          drills,
        };
      }),
    })),
  };
}

function whyTrue(lesson: GradeLesson): string {
  const reason = lesson.examples[0]?.steps.map((step) => step.why).sort((a, b) => b.length - a.length)[0]
    ?? "Quy tắc trong tóm tắt khớp dữ kiện của bài.";
  return reason.startsWith("$") ? `Vì ${reason}` : reason;
}

function pitfall(lesson: GradeLesson): string {
  const blob = `${lesson.title} ${lesson.summary}`.toLowerCase();
  if (blob.includes("giới hạn") || blob.includes("tiệm cận")) {
    return "Rút gọn trước khi thế số. Nếu hai phía khác nhau thì dừng.";
  }
  if (blob.includes("đạo hàm") || blob.includes("cực trị") || blob.includes("khảo sát")) {
    return "Đạo hàm đúng số mũ, rồi xét dấu hai bên điểm đạo hàm bằng không.";
  }
  if (blob.includes("xác suất") || blob.includes("biến cố")) {
    return "Liệt kê lại không gian mẫu trước khi cộng hai xác suất.";
  }
  if (blob.includes("phân số") || blob.includes("một phần")) {
    return "Đưa về cùng một cách chia, rồi mới cộng hoặc so sánh.";
  }
  if (blob.includes("trừ")) {
    return "Trừ từng hàng. Hàng không đủ thì mượn, rồi kiểm bằng phép cộng.";
  }
  if (blob.includes("cộng") || blob.includes("nhân") || blob.includes("chia")) {
    return "Tính từng hàng, rồi kiểm lại bằng phép ngược.";
  }
  return "Giữ đủ điều kiện của bài, rồi kiểm bằng phép tính ngược.";
}
