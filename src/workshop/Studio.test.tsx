import { test, expect } from "vitest";
import { render, fireEvent, screen } from "@testing-library/react";
import { setLang } from "../lib/store.ts";
import { solid, slice, area, normal } from "./polyhedron.ts";
import { Studio } from "./Studio.tsx";
import { CircleTask } from "./CircleTask.tsx";
const cube = solid(0, 4, 4);
test("central hexagon and complementary volumes", () => {
  const s = slice(cube, [1, 1, 1], 6);
  expect(s.area).toBeCloseTo(12 * Math.sqrt(3));
  expect(s.volume).toBeCloseTo(32);
  expect(s.lengths).toHaveLength(6);
  s.lengths.forEach((x) => expect(x).toBeCloseTo(Math.sqrt(8)));
});
test("supporting and disjoint planes", () => {
  expect(slice(cube, [1, 1, 1], -1).cut).toHaveLength(0);
  expect(slice(cube, [1, 1, 1], 0).cut).toHaveLength(1);
  expect(slice(cube, [1, 1, 0], 0).cut).toHaveLength(2);
  expect(slice(cube, [0, 0, 1], 4).volume).toBe(64);
  expect(slice(cube, [0, 0, 1], 0).area).toBe(16);
  expect(() => slice(cube, [0, 0, 0], 1)).toThrow();
});
test.each([0, 1, 2, 3, 4])(
  "net areas and clipped volumes for model %i",
  (k) => {
    const b = solid(k, 4, 6);
    expect(b.net.map(area).reduce((a, b) => a + b)).toBeCloseTo(
      b.faces.map(area).reduce((a, b) => a + b),
    );
    expect(slice(b, [0, 0, 1], b.h / 2).volume).toBeCloseTo(
      b.volume * ([2, 4].includes(k) ? 7 / 8 : 1 / 2),
    );
    for (const d of [-1, 0, 1, 2, 3, 4, 5])
      expect(
        slice(b, [1, -1, 1], d).volume + slice(b, [-1, 1, -1], -d).volume,
      ).toBeCloseTo(b.volume);
    expect(normal(b.faces[0]!)[2]).toBeGreaterThan(0);
  },
);
test("invalid vertex choices, undo, net and save", () => {
  setLang("en");
  render(<Studio />);
  const click = (s: string) => fireEvent.click(screen.getByText(s));
  click("Three vertices");
  fireEvent.change(screen.getByLabelText("Vertex 2"), {
    target: { value: "0" },
  });
  expect(screen.getByRole("alert")).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: /Undo/ }));
  expect(screen.queryByRole("alert")).toBeNull();
  click("Save solid");
  click("Net");
  click("Load solid");
  expect(screen.getByText("Three vertices")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
});
test("circumcircle keeps its guarantee after moving C", () => {
  setLang("en");
  render(<CircleTask />);
  for (const s of ["Bisect AB", "Bisect CA", "Intersect at O", "Draw (O, OA)"])
    fireEvent.click(screen.getByText(s));
  fireEvent.change(screen.getByRole("slider"), { target: { value: "350" } });
  expect(screen.getByRole("status")).toHaveTextContent("Correct.");
});
