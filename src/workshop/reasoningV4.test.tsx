import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { GeometryGuide } from "./GeometryGuide.tsx";
import {compareSides, circleMeasures} from "./triangleCircle.ts";
import { fourPoints, pyramid } from "./space.ts";
import { examine } from "./analyzeFigure.ts";
import { classifyQuad } from "./quadrilateral.ts";
import { SolidConstruct } from "./SolidConstruct.tsx";
import { ReasoningPanel } from "./ReasoningPanel.tsx";

const pt = (x: number, y: number, z = 0) => ({ x, y, z });
const a = pt(0, 0),
  b = pt(2, 0),
  c = pt(2, 2),
  d = pt(0, 2),
  s = pt(1, 1, 2);
test("near-parallel and exact tests remain distinct", () => {
  const path = [a, b, pt(0, 1e-12), pt(2, 1e-12)].map((p, i) => ({ ...p, name: "ABCD"[i]! }));
  expect(examine("parallel", path, [])?.snapshot).toBe(true);
  path[3]!.y += 1e-12;
  const result = examine("parallel", path, []);
  expect(result?.status).not.toBe("proved");
  const q = [a, b, d, pt(2, 2.00000000001)].map((p, i) => ({ ...p, name: "ABCD"[i]! }));
  const near = examine("parallel", q, [])!;
  expect(near).toMatchObject({ status: "observed", snapshot: false });
  setLang("en");
  render(<ReasoningPanel result={near} path={q} links={[]} probe={null} />);
  fireEvent.click(screen.getByText("Review reasoning"));
  fireEvent.click(screen.getByText("Check this figure"));
  expect(screen.getByText(/relation fails/)).toBeVisible();
});
test("vectors, circle and noncoplanarity", () => {
  expect(fourPoints(a, b, c, d)).toMatchObject({ circle: "on", vectorRelation: "opposite" });
  expect(fourPoints(a, b, d, c)?.vectorRelation).toBe("equal");
  expect(fourPoints(a, b, d, pt(3, 3))?.circle).toBe("off");
  expect(fourPoints(a, b, d, pt(0, 0, 2))).toMatchObject({ circle: "outsidePlane", altitudeAtA: true });
  expect(fourPoints(a, b, pt(0, 0, 1), pt(0, 2, 1))).toMatchObject({ relation: "skew", dot: 0 });
  expect(fourPoints(a, b, pt(3, 0), c)?.circle).toBe("flat");
  expect(fourPoints(a, b, c, a)?.circle).toBe("duplicate");
  expect(
    fourPoints(pt(-1000, -1000, -1000), pt(1000, 1000, -1000), pt(1000, 1000, 1000), pt(-1000, -1000, 1000))
      ?.circle,
  ).toBe("on");
});
test("pyramid requires convex base and external apex", () => {
  expect(pyramid(a, b, c, d, s)).toMatchObject({ regular: true, first: 8, second: 8 });
  expect(pyramid(a, d, c, b, s)?.issue).toBeNull();
  expect(pyramid(a, b, c, d, pt(0, 0, 2))).toMatchObject({ regular: false });
  expect(pyramid(a, b, d, c, s)?.issue).toBe("order");
  expect(pyramid(a, b, c, d, a)?.issue).toBe("apex");
  expect(pyramid(a, b, c, s, d)?.issue).toBe("plane");
});
test("five classes and excluded cases", () => {
  expect(classifyQuad([a, b, c, d])?.kind).toBe("square");
  expect(classifyQuad([a, b, pt(2, 1), pt(0, 1)])?.kind).toBe("rectangle");
  expect(classifyQuad([a, b, pt(3, 2), d])?.kind).toBe("trapezoid");
  expect(classifyQuad([a, b, pt(3, 2), pt(1, 2)])?.kind).toBe("parallelogram");
  expect(classifyQuad([a, pt(5, 0), pt(8, 4), pt(3, 4)])?.kind).toBe("rhombus");
  for (const p of [
    [a, c, b, d],
    [a, b, b, d],
    [a, b, c, s],
  ])
    expect(classifyQuad(p)).toBeNull();
});
test("side ratios independent of order, no degenerate triangles", () => {
  expect(compareSides([3, 4, 5, 10, 6, 8])).toMatchObject({ kind: "similar", ratio: 2 });
  expect(compareSides([3, 4, 5, 5, 4, 3])?.kind).toBe("congruent");
  expect(compareSides([3, 4, 5, 6, 8, 10.000001])?.kind).toBe("different");
  expect(compareSides([0.1, 0.2, 0.3, 3, 4, 5])).toBeNull();
});
test("major arc, semicircle and invalid radius", () => {
  expect(circleMeasures(5, 180)).toMatchObject({ chord: 10, area: 25 * Math.PI, circumference: 10 * Math.PI });
  expect(circleMeasures(5, 270)?.sector).toBeCloseTo((75 * Math.PI) / 4);
  expect(circleMeasures(0, 120)).toBeNull();
});
test("Vietnamese guide updates its circle and triangle calculations", async () => {
  setLang("vi");
  render(<GeometryGuide />);
  fireEvent.click(screen.getByText("Sổ tay suy luận hình phẳng"));
  fireEvent.click(await screen.findByText("Tam giác bằng nhau và đồng dạng"));
  expect(screen.getByText(/Đồng dạng, không bằng nhau/)).toBeVisible();
  fireEvent.change(screen.getByLabelText("DE"), { target: { value: "7" } });
  expect(screen.getByText(/Không đồng dạng vì/)).toBeVisible();
  fireEvent.click(screen.getByText("Đường tròn, cung và tiếp tuyến"));
  fireEvent.change(screen.getByRole("slider"), { target: { value: "240" } });
  expect(screen.getByText(/θ\/2 = 120°/)).toBeVisible();
});
test("example builds a regular pyramid, avoids duplicate sample points", () => {
  setLang("en");
  render(<SolidConstruct />);
  for (const name of ["Quadrilateral pyramid", "Regular pyramid example", "Regular pyramid example"])
    fireEvent.click(screen.getByText(name));
  expect(screen.getByText(/Regular pyramid since/)).toBeVisible();
  expect(screen.getByText(/8\/3/)).toBeVisible();
  expect(screen.getAllByText(/^[A-Z] \(2.0; 2.0; 0.0\)/)).toHaveLength(1);
});
