import { isGraded, type Block, type Material, type Question } from "./model.ts";

/**
 * Câu trả lời của học sinh cho một khối có câu hỏi: số thứ tự phương án (trắc nghiệm, câu có sẵn),
 * dãy Đ/S/- (đúng/sai), số (điền số), hoặc null khi bỏ trống. Không có chữ tự do.
 */
export type Response = number | string | null;

/** Đọc số học sinh gõ: 2,5 hay 2.5, "5.050" kiểu ngăn nghìn, phân số 3/4, số âm. */
export function readNumber(input: string): number | null {
  let s = input.trim().replace(/\s+/g, "").replace(/−/g, "-");
  if (!s) return null;
  const fraction = /^(-?\d+(?:[.,]\d+)?)\/(-?\d+(?:[.,]\d+)?)$/.exec(s);
  if (fraction) {
    const top = Number((fraction[1] ?? "").replace(",", "."));
    const bottom = Number((fraction[2] ?? "").replace(",", "."));
    return bottom === 0 || !Number.isFinite(top / bottom) ? null : top / bottom;
  }
  if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, "");
  s = s.replace(",", ".");
  if (!/^-?(\d+\.?\d*|\.\d+)$/.test(s)) return null;
  const value = Number(s);
  return Number.isFinite(value) ? value : null;
}

export function numberRight(value: number, answer: number, tol: number): boolean {
  return Math.abs(value - answer) <= Math.max(tol, 1e-9 * Math.max(1, Math.abs(answer)));
}

/**
 * Điểm câu đúng/sai theo cách chấm đề THPT từ 2025 khi câu có đủ bốn ý: đúng 1 ý 0,1; 2 ý 0,25;
 * 3 ý 0,5; 4 ý 1 điểm. Câu ít ý hơn tính theo tỉ lệ ý đúng.
 */
export function trueFalseScore(right: number, count: number): number {
  if (count === 4) return [0, 0.1, 0.25, 0.5, 1][right] ?? 0;
  return count ? right / count : 0;
}

export type Scored = { score: number; max: 1; answered: boolean };

export function scoreQuestion(q: Question, response: Response): Scored {
  if (q.kind === "choice") {
    const answered = typeof response === "number" && response >= 0;
    return { score: answered && response === q.answer ? 1 : 0, max: 1, answered };
  }
  if (q.kind === "tf") {
    const marks = typeof response === "string" ? response : "";
    let right = 0;
    q.answers.forEach((truth, at) => {
      const mark = marks[at];
      if ((mark === "Đ" && truth) || (mark === "S" && !truth)) right += 1;
    });
    return { score: trueFalseScore(right, q.statements.length), max: 1, answered: /[ĐS]/.test(marks) };
  }
  const answered = typeof response === "number" && Number.isFinite(response);
  return { score: answered && numberRight(response, q.answer, q.tol) ? 1 : 0, max: 1, answered };
}

/** Đáp án của câu có sẵn trong ngân hàng, theo mã câu. */
export type BankAnswer = (id: string) => number | undefined;

export function scoreBlock(block: Block, response: Response, bankAnswer: BankAnswer): Scored | null {
  if (block.kind === "q") return scoreQuestion(block.q, response);
  if (block.kind === "sim" && block.q) return scoreQuestion(block.q, response);
  if (block.kind === "bank") {
    const answered = typeof response === "number" && response >= 0;
    return { score: answered && bankAnswer(block.id) === response ? 1 : 0, max: 1, answered };
  }
  return null;
}

/** Chỉ số các khối có câu hỏi, theo thứ tự trong tài liệu. Câu trả lời đi theo đúng thứ tự này. */
export function gradedIndexes(material: Material): number[] {
  return material.blocks.flatMap((block, at) => (isGraded(block) ? [at] : []));
}

export type Total = { score: number; max: number; ten: number; perItem: number[] };

/** Chấm cả bài. `responses[i]` ứng với khối có câu hỏi thứ i. Điểm thang 10 làm tròn 0,01. */
export function scoreMaterial(material: Material, responses: readonly Response[], bankAnswer: BankAnswer): Total {
  const perItem = gradedIndexes(material).map((index, at) => scoreBlock(material.blocks[index]!, responses[at] ?? null, bankAnswer)?.score ?? 0);
  const score = perItem.reduce((sum, item) => sum + item, 0);
  const max = perItem.length;
  return { score, max, ten: max ? Math.round((score / max) * 1000) / 100 : 0, perItem };
}
