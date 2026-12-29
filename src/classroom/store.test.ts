import { describe, expect, it } from "vitest";
import type { Assignment, Result } from "./codec.ts";
import { gradebookCsv, type ClassBook } from "./store.ts";

const item = (id: string, title: string, n: number): Assignment => ({ id, title, grade: 10, ids: Array.from({ length: n }, (_, i) => `${id}-${i}`), due: "", reveal: false });
const result = (assignment: string, name: string, picks: number[]): Result => ({ assignment, name, picks, seconds: 60, at: 0 });

describe("gradebookCsv", () => {
  it("puts every student on one row with a mark out of 10 per assignment and an average", () => {
    const a = item("AAAAAA", "Bài 1", 2);
    const b = item("BBBBBB", "Bài 2", 4);
    const book: ClassBook = {
      assignments: [a, b],
      results: { AAAAAA: [result("AAAAAA", "An", [0, 0]), result("AAAAAA", "Bình", [0, 1])], BBBBBB: [result("BBBBBB", "An", [0, 0, 1, 1])] },
    };
    const csv = gradebookCsv(book, (one) => one.ids.map(() => 0));
    const lines = csv.replace("\ufeff", "").split("\n");
    expect(lines[0]).toBe("Tên,Bài 1,Bài 2,Trung bình /10");
    expect(lines[1]).toBe('An,10,5,"7,5"');
    expect(lines[2]).toBe("Bình,5,,5");
  });
});
