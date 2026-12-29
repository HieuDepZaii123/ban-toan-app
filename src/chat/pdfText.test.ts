import { describe, expect, it } from "vitest";
import { pageText, type PdfItem } from "./pdfText.ts";

const item = (str: string, x: number, y: number, size = 10): PdfItem =>
  ({ str, transform: [size, 0, 0, size, x, y], width: str.length * size * 0.5, height: size });

describe("pageText", () => {
  it("puts a formula stored at the end back into its sentence", () => {
    expect(pageText([item("Cho", 0, 100), item("và công sai", 60, 100), item("Câu 6.", 0, 80), item("u1 = 5", 24, 100)]))
      .toBe("Cho u1 = 5 và công sai\nCâu 6.");
  });
  it("marks powers and indexes", () => {
    expect(pageText([item("x", 0, 100), item("2", 5, 104, 7), item("+ u", 12, 100), item("1", 27, 98, 7)]))
      .toBe("x^2 + u_1");
  });
});
