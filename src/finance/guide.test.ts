import { expect, test } from "vitest";
import { guideMeta, guideSections } from "./guide.ts";

test("the cash-flow argument exists in both languages with the same section structure", () => {
  const vi = guideSections("vi");
  const en = guideSections("en");
  expect(vi.map(section => section.id)).toEqual(en.map(section => section.id));
  expect(vi.map(section => section.id)).toEqual(["dinh-nghia", "vi-sao", "chung-minh", "vi-du", "phan-vi-du", "quy-tac", "gioi-han"]);
  for (const [lang, sections, meta] of [["vi", vi, guideMeta.vi], ["en", en, guideMeta.en]] as const) {
    expect(meta.title.length).toBeGreaterThan(30);
    expect(meta.lead.length).toBeGreaterThan(30);
    expect(sections).toHaveLength(7);
    for (const section of sections) {
      expect(section.title.length).toBeGreaterThan(8);
      expect(section.blocks.length).toBeGreaterThan(0);
      const text = JSON.stringify(section.blocks);
      expect(text).not.toMatch(/undefined|NaN/);
      if (lang === "vi") expect(text).toMatch(/[ăâđêôơư]/i);
      else expect(text).not.toMatch(/[ăâđêôơư]/i);
    }
  }
});

test("the argument covers premises, an everyday example, counterexamples and limits", () => {
  const vi = JSON.stringify(guideSections("vi"));
  for (const phrase of ["Tiền đề 1", "Tiền đề 2", "Tiền đề 3", "Kết luận", "Ví dụ thường ngày", "Phản ví dụ", "giới hạn", "−4,4", "5,1", "50/30/20", "3–6 tháng", "localStorage"]) {
    expect(vi).toContain(phrase.replace("−", "\u2212"));
  }
  const en = JSON.stringify(guideSections("en"));
  for (const phrase of ["Premise 1", "Premise 2", "Premise 3", "Conclusion", "Everyday example", "Counterexamples", "limits", "−4.4", "5.1", "50/30/20", "3–6 months", "localStorage"]) {
    expect(en).toContain(phrase.replace("−", "\u2212"));
  }
});

test("the proof states four theorems, each followed by its proof", () => {
  for (const [lang, theorem, proof] of [["vi", "Định lý", "Chứng minh."], ["en", "Theorem", "Proof."]] as const) {
    const section = guideSections(lang).find(item => item.id === "chung-minh")!;
    const statements = section.blocks.flatMap((block, index) => (block.kind === "formula" ? [{ title: block.lines[0]!, after: section.blocks[index + 1] }] : []));
    expect(statements.map(item => item.title.split(" — ")[0])).toEqual([1, 2, 3, 4].map(number => `${theorem} ${number}`));
    for (const { after } of statements) {
      expect(after?.kind).toBe("p");
      if (after?.kind !== "p") continue;
      expect(after.text.startsWith(proof)).toBe(true);
      expect(after.text).toContain("∎");
    }
  }
});

test("the worked table in the guide matches the sample ledger arithmetic", () => {
  for (const lang of ["vi", "en"] as const) {
    const table = guideSections(lang).find(section => section.id === "vi-du")!.blocks.find(block => block.kind === "table");
    expect(table?.kind).toBe("table");
    if (table?.kind !== "table") continue;
    expect(table.rows.map(row => row[0])).toEqual(["1", "4", "5", "8", "10", "12"]);
    const expected = lang === "vi"
      ? ["2,0", "−0,5", "−1,7", "−3,7", "−4,4", "15,6"]
      : ["2.0", "−0.5", "−1.7", "−3.7", "−4.4", "15.6"];
    expect(table.rows.map(row => row[2])).toEqual(expected);
  }
});
