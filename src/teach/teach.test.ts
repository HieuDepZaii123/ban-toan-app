import { describe, expect, test } from "vitest";
import { theory } from "./chance.ts";
import { assignHash, decodeResult, encodeResult, findResultCodes, openHash, shareHash } from "./codec.ts";
import { compileWithParams, normalizeExpr, paramsUsed, substitute } from "./expr.ts";
import { readNumber, scoreMaterial, trueFalseScore } from "./grade.ts";
import { cleanMaterial, stripAnswers, type Material } from "./model.ts";
import { materialToDoc } from "./toDoc.ts";
import { centers, measure } from "./triangle.ts";

const known = { bank: (id: string) => id === "bank-1", lib: (id: string) => id === "coins" };

const sample: Material = {
  v: 1, id: "ABCDEFGH", title: "Phiếu hàm số", grade: 10, updated: 1,
  blocks: [
    { kind: "text", text: "# Ôn tập\nCho $y = x^2$." },
    { kind: "q", q: { kind: "choice", prompt: "Đỉnh của $y = x^2$?", options: ["$(0;0)$", "$(1;1)$", "$(0;1)$"], answer: 0, solution: "Thay $x = 0$." } },
    { kind: "q", q: { kind: "tf", prompt: "Xét $y = x^2$", statements: ["a", "b", "c", "d"], answers: [true, false, true, true], solution: "" } },
    { kind: "bank", id: "bank-1" },
    { kind: "sim", title: "Parabol", sim: { type: "graph", exprs: ["ax^2"], params: [{ name: "a", min: -3, max: 3, step: 0.5, value: 2 }], view: [-5, 5, -5, 5] }, q: { kind: "num", prompt: "a = ?", answer: 2.5, tol: 0.05, solution: "" } },
    { kind: "lib", id: "coins" },
  ],
};

describe("expressions", () => {
  test("teachers can write multiplication the way they write it on paper", () => {
    expect(normalizeExpr("ax^2 + bx + c")).toBe("a*x^2+b*x+c");
    expect(normalizeExpr("2sin(x) + x(x-1)")).toBe("2*sin(x)+x*(x-1)");
    expect(normalizeExpr("πx")).toBe("pi*x");
    expect(normalizeExpr("cat")).toBeNull();
    expect(compileWithParams("ax^2 + bx + c", { a: 1, b: -2, c: -3 })?.(3)).toBe(0);
    expect(compileWithParams("m sqrt(x)", { m: 2 })?.(9)).toBe(6);
    expect(paramsUsed(["ax + b", "m"]).sort()).toEqual(["a", "b", "m"]);
    expect(substitute("ax^2 + bx", { a: 1, b: -2 })).toBe("1*x^2+(-2)*x");
  });
});

describe("marking", () => {
  test("numbers are read the Vietnamese way and true/false follows the 2025 exam scale", () => {
    expect(readNumber("2,5")).toBe(2.5);
    expect(readNumber("3/4")).toBe(0.75);
    expect(readNumber("5.050")).toBe(5050);
    expect(readNumber("abc")).toBeNull();
    expect([0, 1, 2, 3, 4].map((right) => trueFalseScore(right, 4))).toEqual([0, 0.1, 0.25, 0.5, 1]);
    expect(trueFalseScore(1, 2)).toBe(0.5);
  });

  test("a whole worksheet is scored out of 10", () => {
    const total = scoreMaterial(sample, [0, "ĐSĐ-", 3, 2.53], (id) => (id === "bank-1" ? 3 : undefined));
    expect(total.perItem).toEqual([1, 0.5, 1, 1]);
    expect(total.ten).toBe(8.75);
  });
});

describe("links and result codes", () => {
  test("a share link carries the whole material", async () => {
    const opened = await openHash(await shareHash(sample), known);
    expect(opened?.mode).toBe("share");
    expect(opened?.material).toEqual(sample);
  });

  test("an assignment link without solutions carries no answers", async () => {
    const hash = await assignHash(stripAnswers(sample), { id: "QWERTY", due: "2027-01-05", reveal: false });
    const opened = await openHash(hash, known);
    expect(opened?.mode).toBe("assign");
    if (opened?.mode !== "assign") return;
    expect(opened.due).toBe("2027-01-05");
    const choice = opened.material.blocks[1];
    expect(choice?.kind === "q" && choice.q.kind === "choice" && choice.q.answer).toBe(0);
    expect(choice?.kind === "q" && choice.q.solution).toBe("");
    const sim = opened.material.blocks[4];
    expect(sim?.kind === "sim" && sim.q?.answer).toBe(0);
    expect(JSON.stringify(opened.material)).not.toContain("Thay");
  });

  test("broken or foreign links open nothing", async () => {
    expect(await openHash("#sjabc", known)).toBeNull();
    expect(await openHash("#x", known)).toBeNull();
    expect(await openHash("", known)).toBeNull();
  });

  test("a result code round-trips and is checked against the assignment", () => {
    const code = encodeResult({ assignment: "QWERTY", name: "Lan", responses: [0, "ĐSĐĐ", 3, 2.5], seconds: 300, at: 1798200000000 });
    expect(findResultCodes(`Em gửi cô ${code} ạ`)).toEqual([code]);
    const read = decodeResult(code, "QWERTY", sample);
    expect(typeof read === "string" ? read : read.responses).toEqual([0, "ĐSĐĐ", 3, 2.5]);
    expect(decodeResult(code, "OTHERS", sample)).toBe("other-assignment");
    expect(decodeResult(code.slice(0, -1) + (code.endsWith("A") ? "B" : "A"), "QWERTY", sample)).toBe("checksum");
  });
});

describe("cleaning what comes from a link or a file", () => {
  test("remote images, unknown ids, control characters and huge values are dropped or clamped", () => {
    const raw = {
      v: 1, id: "ABCDEFGH", title: "Bad\u0000 title", grade: 99,
      blocks: [
        { kind: "image", src: "https://tracker.example/pixel.png", caption: "x" },
        { kind: "image", src: "data:image/png;base64,iVBORw0KGgo=", caption: "ok" },
        { kind: "bank", id: "not-in-bank" },
        { kind: "lib", id: "nope" },
        { kind: "q", q: { kind: "choice", prompt: "?", options: ["a"], answer: 0 } },
        { kind: "q", q: { kind: "choice", prompt: "?", options: ["a", "b"], answer: 9 } },
        { kind: "sim", sim: { type: "triangle", points: [[-5, 99], [1, 1], [2, 2]], lines: ["median", "evil"], measures: [] } },
        { kind: "script", text: "<script>" },
      ],
    };
    const clean = cleanMaterial(raw, known.bank, known.lib)!;
    expect(clean.title).toBe("Bad title");
    expect(clean.grade).toBe(12);
    expect(clean.blocks.map((block) => block.kind)).toEqual(["image", "q", "sim"]);
    const q = clean.blocks[1];
    expect(q?.kind === "q" && q.q.kind === "choice" && q.q.answer).toBe(1);
    const sim = clean.blocks[2];
    expect(sim?.kind === "sim" && sim.sim.type === "triangle" && sim.sim.points[0]).toEqual([0, 10]);
    expect(sim?.kind === "sim" && sim.sim.type === "triangle" && sim.sim.lines).toEqual(["median"]);
  });
});

describe("simulation maths", () => {
  test("probabilities and triangle centres match hand calculations", () => {
    const base = { type: "chance", rule: "eq", k: 7, red: 3, blue: 2, draws: 1, theory: true } as const;
    expect(theory({ ...base, setup: "dice2" })).toMatchObject({ num: 1, den: 6 });
    expect(theory({ ...base, setup: "die", rule: "ge", k: 5 })).toMatchObject({ num: 1, den: 3 });
    expect(theory({ ...base, setup: "urn", draws: 2 })).toMatchObject({ num: 3, den: 10 });
    const m = measure([[0, 0], [4, 0], [0, 3]]);
    expect([m.a, m.b, m.c, m.area]).toEqual([5, 3, 4, 6]);
    expect(m.A).toBeCloseTo(90);
    expect(centers([[0, 0], [4, 0], [0, 3]])).toMatchObject({ O: [2, 1.5], R: 2.5, r: 1 });
  });
});

describe("printing", () => {
  test("a worksheet becomes a print draft with an answer key at the end", () => {
    const doc = materialToDoc(sample, (id) => (id === "bank-1" ? { prompt: "1 + 1 = ?", choices: ["1", "2", "3", "4"], answer: 1 } : undefined), true, () => "Tung đồng xu");
    expect(doc).toContain("# Phiếu hàm số");
    expect(doc).toContain("**Câu 1.** Đỉnh của $y = x^2$?");
    expect(doc).toContain("a) a (Đúng / Sai)");
    expect(doc).toContain("**Câu 3.** 1 + 1 = ?");
    expect(doc).toContain("## Đáp án");
    expect(doc).toContain("- Câu 1: A");
    expect(doc).toContain("- Câu 2: a) Đ, b) S, c) Đ, d) Đ");
    expect(doc).toContain("- Câu 3: B");
    expect(doc).toContain("- Câu 4: 2,5 (sai số 0,05)");
    expect(materialToDoc(sample, () => undefined, false)).not.toContain("Đáp án");
  });
});
