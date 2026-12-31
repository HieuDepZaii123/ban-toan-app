import { describe, expect, it } from "vitest";
import { thptById } from "../thpt/bank.ts";
import { buildPaper, emptyAnswers } from "../thpt/exam2025.ts";
import { markAnswers, pacing, readMarks } from "./pacing.ts";

const MIN = 60_000;

describe("nhịp làm đề", () => {
  const paper = buildPaper(12345);

  it("ghi mốc lần đầu một câu được trả lời xong, Phần II khi đủ bốn ý", () => {
    const a = emptyAnswers();
    a.mcq[paper.mcq[0]!] = 1;
    let marks = markAnswers({}, a, 2 * MIN);
    expect(marks).toEqual({ [`mcq:${paper.mcq[0]}`]: 2 * MIN });
    // Đổi đáp án không đổi mốc.
    a.mcq[paper.mcq[0]!] = 2;
    expect(markAnswers(marks, a, 9 * MIN)).toBe(marks);
    for (const si of [0, 1, 2]) a.tf[`0:${si}`] = true;
    marks = markAnswers(marks, a, 10 * MIN);
    expect(marks["tf:0"]).toBeUndefined();
    a.tf["0:3"] = false;
    marks = markAnswers(marks, a, 12 * MIN);
    expect(marks["tf:0"]).toBe(12 * MIN);
    a.short[paper.short[0]!] = "  ";
    expect(markAnswers(marks, a, 13 * MIN)[`short:${paper.short[0]}`]).toBeUndefined();
  });

  it("tính thời gian từng câu, chỉ ra câu chậm mà sai và câu sai vì vội", () => {
    const a = emptyAnswers();
    const marks: Record<string, number> = {};
    paper.mcq.forEach((id, i) => {
      const q = thptById.get(id)!;
      // Câu 3 làm rất lâu và sai; câu 5 làm rất nhanh và sai; còn lại 2 phút mỗi câu, đúng.
      a.mcq[id] = i === 2 || i === 4 ? (q.answer + 1) % 4 : q.answer;
    });
    let at = 0;
    paper.mcq.forEach((id, i) => {
      at += i === 2 ? 9 * MIN : i === 4 ? 0.3 * MIN : 2 * MIN;
      marks[`mcq:${id}`] = at;
    });
    const result = pacing(paper, a, marks, at + 5 * MIN, (id) => thptById.get(id))!;
    expect(result.parts[0]).toMatchObject({ part: "I", answered: 12, total: 12, budget: 25 });
    expect(result.parts[0]!.minutes).toBeCloseTo(9 + 0.3 + 10 * 2);
    expect(result.slow.map((slot) => slot.number)).toEqual([3]);
    expect(result.slow[0]!.right).toBe(false);
    expect(result.hasty.map((slot) => slot.number)).toEqual([5]);
    expect(result.tail).toBeCloseTo(5);
  });

  it("quá ít mốc thì không phân tích", () => {
    expect(pacing(paper, emptyAnswers(), { [`mcq:${paper.mcq[0]}`]: MIN }, 90 * MIN, (id) => thptById.get(id))).toBeNull();
  });

  it("bỏ mốc hỏng", () => {
    expect(readMarks({ "mcq:a-1": 5, "tf:2": 7, "tf:x": 1, "mcq:b": -1, other: 3 })).toEqual({ "mcq:a-1": 5, "tf:2": 7 });
  });
});
