import { expect, test } from "vitest";
import { construct } from "./construction.ts";
import { derive, moveLinked, rotateAround, type FigureLink } from "./linkedFigures.ts";

const close = (p: { x: number; y: number } | undefined, x: number, y: number) => {
  expect(p!.x).toBeCloseTo(x, 9);
  expect(p!.y).toBeCloseTo(y, 9);
};

test("rotation turns anticlockwise on screen, where y points down", () => {
  close(rotateAround({ x: 0, y: 0 }, { x: 1, y: 0 }, 90), 0, -1);
  close(rotateAround({ x: 2, y: 2 }, { x: 3, y: 2 }, 180), 1, 2);
  close(derive("turn", [{ x: 0, y: 0 }, { x: 1, y: 0 }], -90)!.Q, 0, 1);
});

test("a regular polygon around a centre keeps every vertex on the circle", () => {
  const square = derive("polyAround", [{ x: 0, y: 0 }, { x: 1, y: 0 }], 4)!;
  close(square.V2, 0, -1);
  close(square.V3, -1, 0);
  close(square.V4, 0, 1);
  const hexagon = derive("polyAround", [{ x: 1, y: 1 }, { x: 3, y: 1 }], 6)!;
  for (const p of Object.values(hexagon)) expect(Math.hypot(p.x - 1, p.y - 1)).toBeCloseTo(2, 9);
  expect(derive("polyAround", [{ x: 0, y: 0 }, { x: 1, y: 0 }], 2)).toBeNull();
  expect(derive("polyAround", [{ x: 0, y: 0 }, { x: 0, y: 0 }], 5)).toBeNull();
});

test("the edge-based regular template is unchanged", () => {
  const a = { x: 0, y: 0 }, b = { x: 2, y: 0 };
  expect(derive("regular", [a, b], 5)).toEqual(construct("regular", a, b, undefined, 5)?.points ?? null);
});

test("translation allows a point on the vector's line and follows dragged anchors", () => {
  close(derive("shift", [{ x: 0, y: 0 }, { x: 2, y: 0 }, { x: 5, y: 0 }])!.Q, 7, 0);
  const links: FigureLink[] = [{ shape: "turn", sides: 90, anchors: ["O", "P"], outputs: { Q: "Q" } }];
  const moved = moveLinked(
    [{ name: "O", x: 0, y: 0 }, { name: "P", x: 1, y: 0 }, { name: "Q", x: 0, y: -1 }], links, "P", { x: 3, y: 0 });
  close(moved!.find((p) => p.name === "Q"), 0, -3);
});
