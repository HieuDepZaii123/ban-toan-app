import { fireEvent, render, screen } from "@testing-library/react";
import { createElement } from "react";
import { beforeEach, expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { RoundSolver } from "./RoundSolver.tsx";
import { ROUND_KINDS, solveRound, type RoundKind } from "./roundSolver.ts";

beforeEach(() => setLang("vi"));

const facts = (kind: RoundKind, mode: string, values: Record<string, string> = {}, cut = false) => {
  const r = solveRound(kind, mode, values, "a", cut);
  if (!r.ok) throw new Error(r.message);
  return Object.fromEntries(r.solved.facts.map((f) => [f.label, f.value]));
};

test("cone from r and slant height: the 3-4-5 triangle", () => {
  const f = facts("non", "r-l", { r: "3a", l: "5a" });
  expect(f["Chiều cao h"]).toBe("4a");
  expect(f["Diện tích xung quanh"]).toBe("15πa²");
  expect(f["Diện tích toàn phần"]).toBe("24πa²");
  expect(f["Thể tích"]).toBe("12πa³");
});

test("cone whose axial section is equilateral, and a section through the apex", () => {
  const f = facts("non", "thiet-dien", { r: "a" }, true);
  expect(f["Chiều cao h"]).toBe("a√3");
  expect(f["Góc ở đỉnh"]).toBe("60°");
  expect(f["Diện tích thiết diện qua đỉnh"]).toBe("12a²√2/11");
});

test("cylinder with a square axial section and a section parallel to the axis", () => {
  const f = facts("tru", "vuong", { r: "a" }, true);
  expect(f["Thể tích"]).toBe("2πa³");
  expect(f["Diện tích thiết diện song song trục"]).toBe("2a²√3");
});

test("sphere from a plane section", () => {
  const f = facts("cau", "cut-r", { dd: "a", rr: "a√3" });
  expect(f["Bán kính R"]).toBe("2a");
  expect(f["Thể tích khối cầu"]).toBe("32πa³/3");
});

test("every kind and mode solves with its sample data", () => {
  for (const k of ROUND_KINDS)
    for (const m of k.modes)
      for (const cut of [false, true]) expect(solveRound(k.id, m.id, {}, "a", cut).ok, `${k.id}/${m.id}/${cut}`).toBe(true);
});

test("explains impossible data", () => {
  expect(solveRound("non", "r-l", { r: "5a", l: "3a" }, "a", false)).toMatchObject({ ok: false });
  expect(solveRound("tru", "r-h", { d: "2a" }, "a", true)).toMatchObject({ ok: false });
  expect(solveRound("cau", "R", { d: "a" }, "a", true)).toMatchObject({ ok: false });
});

test("draws the solid and its cross-section", () => {
  render(createElement(RoundSolver));
  expect(screen.getByText("2πa²")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("checkbox"));
  expect(screen.getByRole("img", { name: /Thiết diện qua đỉnh/ })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Mặt cầu" }));
  expect(screen.getByText("4πa³/3")).toBeInTheDocument();
});
