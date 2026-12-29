import { describe, expect, it } from "vitest";
import type { Assignment, Result } from "./codec.ts";
import { addResults, gradebookCsv, resultsCsv, type ClassBook } from "./store.ts";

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

describe("gradebook student identity", () => {
  it("combines case and Unicode variants and takes the newest submission per assignment", () => {
    const a = item("AAAAAA", "Bài 1", 2);
    const b = item("BBBBBB", "Bài 2", 2);
    const book: ClassBook = {
      assignments: [a, b],
      results: {
        AAAAAA: [{ ...result(a.id, "Đặng", [1, 1]), at: 10 }, { ...result(a.id, "ĐẶNG", [0, 0]), at: 20 }],
        BBBBBB: [result(b.id, "đặng".normalize("NFD"), [0, 1])],
      },
    };
    expect(gradebookCsv(book, (one) => one.ids.map(() => 0)).split("\n")).toEqual([
      "\ufeffTên,Bài 1,Bài 2,Trung bình /10", 'Đặng,10,5,"7,5"',
    ]);
  });

  it("uses the same identity for receiving a resubmission", () => {
    const a = item("AAAAAA", "Bài 1", 2);
    const book: ClassBook = { assignments: [a], results: { AAAAAA: [result(a.id, "Đặng", [1, 1])] } };
    const next = addResults(book, a.id, [{ ...result(a.id, "ĐẶNG".normalize("NFD"), [0, 0]), at: 1 }]);
    expect(next.added).toBe(0);
    expect(next.replaced).toBe(1);
    expect(next.book.results[a.id]).toHaveLength(1);
    expect(gradebookCsv(next.book, () => [0, 0]).split("\n")[1]).toBe('ĐẶNG'.normalize("NFD") + ",10,10");
  });

  it("does not merge distinct accented names and leaves missing scores blank", () => {
    const a = item("AAAAAA", "Bài 1", 1);
    const b = item("BBBBBB", "Bài 2", 1);
    const book: ClassBook = { assignments: [a, b], results: { AAAAAA: [result(a.id, "An", [0])], BBBBBB: [result(b.id, "Ân", [0])] } };
    expect(gradebookCsv(book, () => [0]).split("\n").slice(1)).toEqual(["An,10,,10", "Ân,,10,10"]);
  });
});

describe("CSV formula protection", () => {
  it.each(["=1+1", "+1", "-1", "@SUM(1)", "  =1+1", "＝1+1", "＋1", "－1", "＠SUM(1)", "\tname"])("exports %j as text in both reports", (name) => {
    const a = item("AAAAAA", name, 1);
    const row = result(a.id, name, [0]);
    const book: ClassBook = { assignments: [a], results: { AAAAAA: [row] } };
    const safe = name.includes("\t") ? '"' + "'" + name + '"' : "'" + name;
    expect(resultsCsv(a, [row], [0]).split("\n")[1]).toContain(safe + ",");
    expect(gradebookCsv(book, () => [0])).toBe("\ufeffTên," + safe + ",Trung bình /10\n" + safe + ",10,10");
  });

  it("escapes separators, quotes and CR/LF without changing ordinary names or decimal marks", () => {
    const a = item("AAAAAA", '=SUM(1,2)', 4);
    const row = result(a.id, 'An, "A"\r\nB', [0, 0, 0, 1]);
    const book: ClassBook = { assignments: [a], results: { AAAAAA: [row] } };
    expect(gradebookCsv(book, () => [0, 0, 0, 0])).toBe(
      '\ufeffTên,"\'=SUM(1,2)",Trung bình /10\n"An, ""A""\r\nB","7,5","7,5"',
    );
  });
});
