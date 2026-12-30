import { test, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ClassLab, rightTriangle, secant, unpack } from "./ClassLab.tsx";
const board = {
  points: [{ name: "A", x: 4, y: 7 }],
  segs: [],
  links: [],
  circles: [],
  outlines: [],
  measurement: null,
  scale: 24,
  origin: { x: 0, y: 0 },
  axes: true,
  snap: true,
};
test("right triangle", () => {
  expect(rightTriangle(4, 3, false)).toMatchObject({
    c: 5,
    h: 2.4,
    p: 3.2,
    q: 1.8,
  });
  expect(rightTriangle(4, 45, true)?.a).toBeCloseTo(4);
  expect(rightTriangle(4, 90, true)).toBeNull();
  expect(rightTriangle(0, 3, false)).toBeNull();
});
test("secant sweep", () => {
  for (let i = 40; i <= 80; i++)
    for (let j = 0; j <= 19; j++) {
      const b = secant(i / 10, j / 20);
      expect(b.near * b.far).toBeCloseTo(b.t * b.t, 10);
    }
});
test("classroom file", async () => {
  const raw = JSON.stringify({ format: "bt-plane-1", task: "Draw AB", board });
  expect(unpack(raw).board).toEqual(board);
  expect(() => unpack(raw.replace('"scale":24', '"scale":0'))).toThrow();
  const apply = vi.fn();
  render(<ClassLab en board={board} apply={apply} />);
  fireEvent.change(screen.getByLabelText("Given"), { target: { value: "1" } });
  expect(screen.getByLabelText("∠A (°)")).toBeTruthy();
  fireEvent.change(screen.getByLabelText("Choose construction"), {
    target: { files: [{ text: async () => raw, size: raw.length }] },
  });
  const btn = await screen.findByText("Replace current board");
  expect(apply).not.toHaveBeenCalled();
  fireEvent.click(btn);
  expect(apply).toHaveBeenCalledWith(board);
});
