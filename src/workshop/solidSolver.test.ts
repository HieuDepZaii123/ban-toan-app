import { fireEvent, render, screen } from "@testing-library/react";
import { createElement } from "react";
import { beforeEach, expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { SolidSolver } from "./SolidSolver.tsx";
import { NOTES } from "./solidNotes.ts";
import { answer, exact, parseLength, plain, SHAPES, solveSolid } from "./solidSolver.ts";

beforeEach(() => setLang("vi"));

const run = (id: string, mode: string, values: Record<string, string>, questions: string, aux = "") => {
  const r = solveSolid(id, values, mode, "a", aux, questions);
  if (!r.ok) throw new Error(r.message);
  return r.solved;
};
const values = (s: ReturnType<typeof run>) => s.answers.map((a) => ("error" in a ? a.error : a.value));

test("reads lengths written in terms of a and recognises exact values", () => {
  expect(parseLength("a√3/2", 1)).toBeCloseTo(Math.sqrt(3) / 2);
  expect(parseLength("2a", 1)).toBe(2);
  expect(parseLength("1,5", 1)).toBe(1.5);
  expect(parseLength("a√3", 2)).toBeCloseTo(2 * Math.sqrt(3));
  expect(parseLength("a+", 1)).toBeNaN();
  expect(exact(Math.sqrt(42) / 14)).toEqual({ p: 1, q: 42, r: 14 });
  expect(plain(Math.sqrt(6) / 2, 1, true)).toBe("a√6/2");
  expect(plain(2, 3, true)).toBe("2a³");
  expect(plain(1, 1, true)).toBe("a");
});

test("regular square pyramid with a 60° lateral edge", () => {
  const s = run("chop-deu-4", "edge-angle", { phi: "60" }, "d(O, (SCD))\nd(A, (SCD))\nd(AB, SC)\ngóc((SCD), (ABCD))\ngóc(SA, (ABCD))");
  expect(s.facts[0]!.value).toBe("a√6/2");
  expect(s.facts[1]!.value).toBe("a³√6/6");
  expect(values(s)).toEqual(["a√42/14", "a√42/7", "a√42/7", "67,79°", "60°"]);
});

test("pyramid with SA perpendicular to a rectangle", () => {
  const s = run("chop-vuong-hcn", "sc-angle", { b: "a√3", phi: "45" }, "d(A, (SBC))\nd(A, (SBD))\nd(SB, AC)");
  expect(s.facts[0]!.value).toBe("2a");
  expect(values(s)).toEqual(["2a√5/5", "2a√57/19", "2a√57/19"]);
});

test("cube: classic distances and angles", () => {
  const s = run("hop", "height", {}, "d(A, (A'BD))\nd(BD, A'C')\nd(AB', BC')\ngóc(AB', BC')\ngóc(A'C, (ABCD))");
  expect(values(s)).toEqual(["a√3/3", "a", "a√3/3", "60°", "35,26°"]);
  expect(s.facts[3]!.value).toBe("6a²");
});

test("extra points: midpoint, centroid and projection", () => {
  const s = run("chop-vuong-tg", "height", { b: "a√3", h: "a" }, "d(H, (SAC))\nd(G, (ABC))", "H: hình chiếu A lên SB\nG: trọng tâm SBC");
  const H = s.P.H!;
  expect(H.x).toBeCloseTo(0.5);
  expect(H.z).toBeCloseTo(0.5);
  expect(values(s)[1]).toBe("a/3");
});

test("explains bad input instead of guessing", () => {
  const P = SHAPES[0]!.build({ a: 1, phi: 60 }, "edge-angle", true);
  if (typeof P === "string") throw new Error(P);
  expect(answer(P.P, "d(X, (SCD))", true)).toContain("chưa có điểm X");
  expect(answer(P.P, "góc(A, (SCD))", true)).toContain("đường thẳng");
  expect(answer(P.P, "d(A, (SAC))", true)).toMatchObject({ value: "0" });
  expect(solveSolid("chop-deu-4", { phi: "95" }, "edge-angle", "a", "", "")).toMatchObject({ ok: false });
});

test("draws the solid and answers typed questions", () => {
  render(createElement(SolidSolver));
  expect(screen.getByRole("img", { name: /S\.ABCD/ })).toBeInTheDocument();
  expect(screen.getAllByText("= a√42/7").length).toBeGreaterThan(0);
  fireEvent.change(screen.getByLabelText("Câu hỏi"), { target: { value: "d(C, (SAB))" } });
  expect(screen.getByText("= a√42/7")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Hộp chữ nhật, lập phương" }));
  expect(screen.getAllByText("= a√3/3").length).toBeGreaterThan(0);
});

test("every hypothesis and plane note names points that exist in its figure", () => {
  for (const shape of SHAPES) {
    const notes = NOTES[shape.id];
    expect(notes, shape.id).toBeDefined();
    for (const mode of shape.modes) {
      const r = solveSolid(shape.id, {}, mode.id, "a", "", "");
      if (!r.ok) throw new Error(`${shape.id}/${mode.id}: ${r.message}`);
      const marks = [...notes!.base, ...(notes!.modes[mode.id] ? [notes!.modes[mode.id]!] : [])].flatMap((h) => h.marks);
      expect(notes!.modes[mode.id], `${shape.id}/${mode.id}`).toBeDefined();
      for (const m of [...marks, ...notes!.planes.map((p) => ({ kind: "plane", ns: p.ns }))]) for (const n of m.ns) expect(r.solved.P[n], `${shape.id}/${mode.id}: ${m.ns.join("")}`).toBeDefined();
    }
  }
});

test("explains a hypothesis and annotates a plane on demand", () => {
  render(createElement(SolidSolver));
  fireEvent.click(screen.getByRole("button", { name: /hình chóp đều/ }));
  expect(screen.getByText(/Chân đường cao là tâm đáy/)).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "(SAC)" }));
  expect(screen.getByText(/Mặt chéo chứa đường cao/)).toBeInTheDocument();
  expect(screen.getByRole("img").textContent).toContain("(SAC)");
  fireEvent.change(screen.getByLabelText("Góc xoay hình"), { target: { value: "90" } });
  expect(screen.getByRole("img")).toBeInTheDocument();
});
