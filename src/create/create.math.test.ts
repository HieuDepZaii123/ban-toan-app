/**
 * Toán của Xưởng sáng tạo, kiểm độc lập bằng SymPy và vét cạn (scripts/create_sympy.py):
 * đề "tạo số" giải được và lời giải mẫu đúng, số đáp án "tìm cho hết" đủ và không thừa,
 * quy luật đếm cánh hoa và số vòng spirograph đúng với hình vẽ.
 */
import { execFileSync } from "node:child_process";
import { expect, test } from "vitest";
import { artPath, rosePetals, spiroLobes, spiroTurns } from "./art.ts";
import { FIND_ALL } from "./findAll.ts";
import { GAMES, judgeExpr, parseExpr } from "./numbers.ts";
import { decodePuzzle, encodePuzzle, readAnswer } from "./share.ts";

test("every sample solution is accepted by the app's own judge", () => {
  for (const game of GAMES) {
    game.samples.forEach((sample, i) => {
      const r = judgeExpr(game, sample);
      expect(r, `${game.id}: ${sample}`).toMatchObject({ ok: true, target: game.targets[i] });
    });
  }
});

test("the judge works in exact fractions and rejects misuse", () => {
  const hard = GAMES.find((g) => g.id === "kho-3388")!;
  expect(judgeExpr(hard, "8 ÷ (3 − 8 ÷ 3)")).toMatchObject({ ok: true, target: 24 });
  expect(judgeExpr(hard, "8×3")).toMatchObject({ ok: false, why: "digits" });
  expect(judgeExpr(hard, "8/(3-3)+8")).toMatchObject({ ok: false, why: "zero" });
  expect(judgeExpr(hard, "8+8+3+3")).toMatchObject({ ok: false, why: "miss", value: "22" });
  expect(judgeExpr(hard, "8+8+3+3)")).toMatchObject({ ok: false, why: "syntax" });
  expect(judgeExpr(hard, "alert(1)")).toMatchObject({ ok: false, why: "syntax" });
  const fours = GAMES.find((g) => g.id === "bon-so-4")!;
  expect(judgeExpr(fours, "44:44")).toMatchObject({ ok: true, target: 1 });
  expect(judgeExpr(fours, "444/4")).toMatchObject({ ok: false, why: "miss" });
  const ten = GAMES.find((g) => g.id === "muoi-1234")!;
  expect(judgeExpr(ten, "12-3+4")).toMatchObject({ ok: false, why: "digits" });
  expect(parseExpr("2*(3+4)")).toMatchObject({ ok: true, value: { n: 14, d: 1 } });
});

test("find-all answers: duplicates collapse and wrong sets fail", () => {
  const rect = FIND_ALL.find((f) => f.id === "chu-nhat-36")!;
  expect(rect.key([9, 4])).toBe(rect.key([4, 9]));
  expect(rect.check([4, 8])).toBe(false);
  const tri = FIND_ALL.find((f) => f.id === "tam-giac-12")!;
  expect(tri.check([2, 4, 6])).toBe(false);
  expect(tri.check([5, 2, 5])).toBe(true);
});

test("a shared puzzle survives the link and refuses tampering", () => {
  const code = encodePuzzle({ title: "Đố vui", ask: "1 + 1 = ?\nNghĩ kỹ nhé <b>", answer: 2, hint: "", why: "Vì 1 + 1 = 2." });
  expect(code).toMatch(/^[A-Za-z0-9_-]+$/);
  expect(decodePuzzle(code)).toEqual({ title: "Đố vui", ask: "1 + 1 = ?\nNghĩ kỹ nhé <b>", answer: 2, hint: "", why: "Vì 1 + 1 = 2." });
  expect(decodePuzzle("abc!")).toBeNull();
  expect(decodePuzzle(code.slice(0, 10))).toBeNull();
  expect(decodePuzzle(null)).toBeNull();
  expect(readAnswer("7,5")).toBe(7.5);
  expect(readAnswer("5.050")).toBe(5050);
  expect(readAnswer("x")).toBeNull();
});

test("drawings are finite and their counting rules match SymPy", () => {
  for (let k = 1; k <= 12; k++) expect(artPath("rose", { rose: { k }, spiro: { R: 7, r: 3, d: 5 }, lissajous: { a: 3, b: 2, phase: 90 } })).not.toMatch(/NaN/);
  const spiro: [number, number, number, number][] = [];
  for (let R = 3; R <= 20; R++) for (let r = 1; r < R; r++) spiro.push([R, r, spiroTurns(R, r), spiroLobes(R, r)]);
  const data = {
    games: GAMES.map((g) => ({ id: g.id, digits: g.digits, targets: g.targets, join: Boolean(g.join), samples: g.samples })),
    findAll: FIND_ALL.map((f) => {
      const found: number[][] = [];
      const seen = new Set<string>();
      const n = f.fields.length;
      const limit = 40;
      const visit = (prefix: number[]) => {
        if (prefix.length === n) {
          if (f.check(prefix) && !seen.has(f.key(prefix))) {
            seen.add(f.key(prefix));
            found.push(prefix);
          }
          return;
        }
        for (let v = 1; v <= limit; v++) visit([...prefix, v]);
      };
      visit([]);
      return { id: f.id, total: f.total, found };
    }),
    art: { rose: Array.from({ length: 12 }, (_, i) => [i + 1, rosePetals(i + 1)]), spiro },
  };
  const out = execFileSync("python3", ["scripts/create_sympy.py"], { input: JSON.stringify(data), encoding: "utf8" });
  expect(out).toMatch(/đều khớp/);
}, 120_000);
