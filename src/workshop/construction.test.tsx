import { beforeEach, expect, test, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { setLang } from "../lib/store.ts";
import { clearPlaneDraft } from "./planeDraft.ts";
import { construct, maxSides, proofs, regularProof, type Shape } from "./construction.ts";

beforeEach(() => clearPlaneDraft());
import { moveLinked, removeLinks, type FigureLink } from "./linkedFigures.ts";
import { PlaneShop } from "./PlaneShop.tsx";
import { angleAt, midpoint, type Pt } from "./plane.ts";

const distance = (a: Pt, b: Pt) => Math.hypot(a.x - b.x, a.y - b.y);
test.each(Object.keys(proofs) as Shape[])("checks %s on a rotated base", shape => {
  const a = { x: 3, y: 5 }, b = { x: -4, y: 9 }, c = { x: 7, y: 17 };
  const { points: p, outline, guides } = construct(shape, a, b, c)!;
  for (const k of outline + guides.join("")) expect(p[k]).toBeDefined();
  expect(construct(shape, a, a, c)).toBeNull();
  expect(proofs[shape].steps.length).toBeGreaterThanOrEqual(2);
  const d = (u: string, v: string) => distance(p[u]!, p[v]!);
  const ab = d("A","B");
  if (shape === "isosceles") expect(d("A","C")).toBeCloseTo(d("B","C"));
  if (shape === "right") expect(d("B","C")).toBeCloseTo(1.25 * ab);
  if (shape === "rightIso") expect(d("B","C")).toBeCloseTo(Math.SQRT2 * ab);
  if (shape === "rectangle" || shape === "trapezoid") expect(d("A","C")).toBeCloseTo(d("B","D"));
  if (shape === "kite" || shape === "rhombus") {
    expect(d("A","D")).toBeCloseTo(ab);
    expect(d("C","D")).toBeCloseTo(d("C","B"));
    expect(angleAt(a,p.O!,b)).toBeCloseTo(90);
    if (shape === "rhombus") expect(d("B","C")).toBeCloseTo(ab);
    else expect(d("O","C")).toBeCloseTo(2*d("O","A"));
  }
  if (shape === "rightTrap") {
    expect(angleAt(b,a,p.D!)).toBeCloseTo(90);
    expect((ab+d("C","D"))*d("A","D")/2).toBeCloseTo(12*ab*ab/25);
  }
  if (shape === "centroid") {
    for (const [u,v] of [["A","M"],["B","N"],["C","P"]] as const) {
      expect(d(u,"G")).toBeCloseTo(2*d("G",v));
      expect(d(u,v)).toBeCloseTo(3*d("G",v));
    }
    expect(construct(shape,a,b,midpoint(a,b))).toBeNull();
  }
  if (outline.length >= 5) {
    const n = outline.length;
    for (let i = 0; i < n; i++) {
      const u = outline[i]!, v = outline[(i+1)%n]!;
      expect(d(u,v)).toBeCloseTo(ab);
      expect(d("O",u)).toBeCloseTo(d("O","A"));
      expect(angleAt(p[u]!,p.O!,p[v]!)).toBeCloseTo(360/n);
    }
  }
});
test("rotated bases preserve the four constructions", () => {
  const a = { x: 3, y: 5 }, b = { x: -4, y: 9 }, c = { x: 7, y: 17 };
  const eq = construct("equilateral", a, b)!.points;
  expect(distance(a, eq.C!)).toBeCloseTo(distance(a, b));
  expect(distance(b, eq.C!)).toBeCloseTo(distance(a, b));
  expect(angleAt(a, eq.M!, eq.C!)).toBeCloseTo(90);
  const square = construct("square", a, b)!.points;
  expect(distance(a, square.C!)).toBeCloseTo(distance(b, square.D!));
  expect(angleAt(a, square.O!, b)).toBeCloseTo(90);
  expect(midpoint(b, construct("parallel", a, b, c)!.points.D!)).toEqual(midpoint(a, c));
  const mid = construct("midline", a, b, c)!.points;
  expect(distance(mid.M!, mid.N!)).toBeCloseTo(distance(b, c) / 2);
  expect(construct("square", a, a)).toBeNull();
  expect(construct("parallel", a, b, midpoint(a, b))).toBeNull();
  expect(construct("midline", a, b, b)).toBeNull();
});

test("chains a square into a triangle midsegment and rejects repeated vertices", () => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  setLang("en");
  render(<PlaneShop />);
  fireEvent.click(screen.getByText("Construct and prove"));
  const press = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
  press("Square");
  expect(screen.getByRole("img", { name: "Square ABCD" })).toBeVisible();
  press("Add to board");
  expect(screen.getByRole("status")).toHaveTextContent("O → E");
  press("Triangle midsegment");
  press("Use board points");
  expect(screen.getByText(/one quarter/)).toBeVisible();
  const select = screen.getByLabelText("Point for C");
  fireEvent.change(select, { target: { value: "A" } });
  expect(screen.getByRole("alert")).toBeVisible();
  expect(screen.queryByText("Proof")).toBeNull();
  fireEvent.change(select, { target: { value: "D" } });
  press("Add to board");
  expect(screen.getByRole("status")).toHaveTextContent("M → F");
});

test("regular figures keep the radius, edge and central angle across the slider", () => {
  const a = { x: -2, y: 4 }, b = { x: 7, y: -5 };
  for (let n = 3; n <= maxSides; n++) {
    const { points, outline } = construct("regular", a, b, undefined, n)!;
    expect(new Set(outline).size).toBe(n);
    expect(outline).not.toContain("O");
    const o = points.O!;
    for (let i = 0; i < n; i++) {
      const p = points[outline[i]!]!, q = points[outline[(i + 1) % n]!]!;
      expect(distance(p, q)).toBeCloseTo(distance(a, b), 9);
      expect(distance(p, o)).toBeCloseTo(distance(a, o), 9);
      expect(angleAt(p, o, q)).toBeCloseTo(360 / n, 9);
    }
    expect(regularProof(n).claim[1]).toContain("All " + n + " sides");
  }
  for (const n of [2, 3.5, maxSides + 1, NaN])
    expect(construct("regular", a, b, undefined, n)).toBeNull();
  expect(regularProof(7).claim[0]).toContain("(900/7)°");
});

test("dependent points follow a shared anchor in order and survive unlinking safely", () => {
  const links: FigureLink[] = [
    { shape: "square", sides: 4, anchors: ["A", "B"], outputs: { C: "C", D: "D", O: "E" } },
    { shape: "midline", sides: 3, anchors: ["D", "B", "C"], outputs: { M: "F", N: "G" } },
  ];
  const points = [..."ABCDEFG"].map(name => ({ name, x: 0, y: 0 }));
  const changed = moveLinked(points, links, "B", { x: 4, y: 3 })!;
  const [a, b, c, d, o, m, n] = changed;
  expect(distance(d!,a!)).toBeCloseTo(5);
  expect(distance(m!,n!)).toBeCloseTo(2.5);
  expect(angleAt(b!,a!,d!)).toBeCloseTo(90);
  expect(o).toMatchObject(midpoint(a!,c!));
  expect(moveLinked(changed, links, "B", a!)).toBeNull();
  expect(moveLinked(changed, links, "C", a!)).toBeNull();
  expect(removeLinks(links, "A")).toEqual(links.slice(1));
  const rest = removeLinks(links, "D");
  expect(rest).toHaveLength(1);
  expect(rest[0]!.outputs).toEqual({C:"C",O:"E"});
  expect(points[1]!.x).toBe(0);
});

test("a board polygon follows anchor drags until unlinked", () => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  setLang("en");
  const {container} = render(<PlaneShop />);
  const board = container.querySelector("canvas")!;
  const press = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
  const tap = (clientX:number,clientY:number) => fireEvent.pointerDown(board, {clientX,clientY});
  fireEvent.click(screen.getByText("Grid and axes"));
  fireEvent.click(screen.getByRole("button", { name: "Disable grid snap" }));
  tap(80,250);
  tap(200,250);
  fireEvent.click(screen.getByText("Construct and prove"));
  press("Custom polygon");
  const slider = screen.getByRole("slider", {name:"Sides"});
  fireEvent.change(slider,{target:{value:"24"}});
  expect(screen.getByText(/All 24 sides/)).toBeVisible();
  fireEvent.change(slider,{target:{value:"4"}});
  press("Use board points");
  press("Add to board");
  press("100%");
  press("Drag");
  function drag(x:number,y:number,toX:number,toY:number) {
    tap(x,y);
    fireEvent.pointerMove(board, {clientX:toX,clientY:toY});
    fireEvent.pointerUp(board);
  }
  drag(200,250,240,250);
  expect(screen.getByText(/C \(240, 90\)/)).toBeTruthy();
  drag(240,90,233,80);
  expect(screen.getByText(/This point follows/)).toBeVisible();
  press("Unlink all figures");
  drag(240,90,233,80);
  expect(screen.getByText(/C \(233, 80\)/)).toBeTruthy();
});
