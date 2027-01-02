import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, expect, test, vi } from "vitest";
import { setLang } from "../lib/store.ts";
import { ProofBoard } from "./ProofBoard.tsx";
import { clearPlaneDraft, PLANE_DRAFT_KEY } from "./planeDraft.ts";

beforeEach(() => clearPlaneDraft());

test("constructs a circle, follows its radius point and removes it with that point", () => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  setLang("en");
  const { container } = render(<ProofBoard />);
  const canvas = container.querySelector("canvas")!;
  const tool = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
  const tap = (x: number, y: number) => fireEvent.pointerDown(canvas, { clientX: x, clientY: y });
  tool("Compass");
  tap(48, 72);
  tap(48, 72);
  tap(96, 72);
  tool("Select");
  tap(48, 120);
  expect(screen.getByRole("status")).toHaveTextContent("2.00 grid units");
  tool("Drag");
  tap(96, 72);
  fireEvent.pointerMove(canvas, { clientX: 120, clientY: 72 });
  fireEvent.pointerUp(canvas);
  expect(screen.getByRole("status")).toHaveTextContent("3.00 grid units");
  tool("Select");
  tap(120, 72);
  tool("Delete selection");
  tap(48, 144);
  expect(screen.getByRole("button", { name: "Delete selection" })).toBeDisabled();
});

test("draws a parallel through a point using the direction of two chosen points", () => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  setLang("en");
  const { container } = render(<ProofBoard />);
  const canvas = container.querySelector("canvas")!;
  const tool = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
  const tap = (x: number, y: number) => fireEvent.pointerDown(canvas, { clientX: x, clientY: y });
  tool("Parallel");
  expect(screen.getByText(/Pick two points defining a line/)).toBeTruthy();
  tap(48, 72);
  tap(96, 72);
  expect(screen.getByText(/Pick the point to draw the parallel through/)).toBeTruthy();
  tap(48, 144);
  tool("Select");
  tap(96, 144);
  expect(screen.getByText(/One part is selected/)).toBeTruthy();
});

test("constructs the intersection of two segments", () => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  setLang("en");
  const { container } = render(<ProofBoard />);
  const canvas = container.querySelector("canvas")!;
  const tool = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
  const tap = (x: number, y: number) => fireEvent.pointerDown(canvas, { clientX: x, clientY: y });
  tool("Intersection");
  tap(48, 48);
  tap(144, 144);
  tap(48, 144);
  tap(144, 48);
  expect(screen.getByText(/Pick four points/)).toBeTruthy();
});

test("constructs an angle bisector and a perpendicular bisector", () => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  setLang("en");
  const { container } = render(<ProofBoard />);
  const canvas = container.querySelector("canvas")!;
  const tool = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
  const tap = (x: number, y: number) => fireEvent.pointerDown(canvas, { clientX: x, clientY: y });
  tool("Angle bisector");
  tap(48, 72);
  tap(96, 72);
  tap(96, 24);
  tool("Perpendicular bisector");
  tap(144, 72);
  tap(144, 120);
  tool("Select");
  tap(144, 96);
  expect(screen.getByText(/One part is selected/)).toBeTruthy();
});

test("measures an angle, solves an equation and toggles the axes", () => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  setLang("en");
  const { container } = render(<ProofBoard />);
  const canvas = container.querySelector("canvas")!;
  const tool = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
  const tap = (x: number, y: number) => fireEvent.pointerDown(canvas, { clientX: x, clientY: y });
  tool("Measure angle");
  tap(48, 72);
  tap(96, 72);
  tap(96, 24);
  expect(screen.getByText(/Angle ABC = 90.0°/)).toBeTruthy();
  tool("Roots");
  fireEvent.change(screen.getByLabelText("Hệ số b"), { target: { value: "-3" } });
  fireEvent.click(screen.getByRole("button", { name: "Solve" }));
  expect(screen.getByText(/0.000; 3.000/)).toBeTruthy();
  fireEvent.click(screen.getByText("Grid and axes"));
  fireEvent.click(screen.getByRole("button", { name: "Hide axes" }));
  expect(screen.getByRole("button", { name: "Show axes" })).toBeTruthy();
});


test("uses actual angle labels and ignores canvas taps while solving equations", () => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  setLang("en");
  const { container } = render(<ProofBoard />);
  const canvas = container.querySelector("canvas")!;
  const tap = (clientX: number, clientY: number) => fireEvent.pointerDown(canvas, { clientX, clientY });
  fireEvent.click(screen.getByRole("button", { name: "Roots" }));
  tap(200, 200);
  fireEvent.click(screen.getByRole("button", { name: "Point" }));
  tap(48, 48);
  tap(120, 48);
  fireEvent.click(screen.getByRole("button", { name: "Measure angle" }));
  tap(120, 48);
  tap(48, 48);
  tap(48, 144);
  expect(screen.getByRole("status")).toHaveTextContent("Angle BAC = 90.0°");
});

test("supports undo, redo and autosaves the board between mounts", () => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} });
  setLang("en");
  const first = render(<ProofBoard />);
  const canvas = first.container.querySelector("canvas")!;
  const button = (name: string) => screen.getByRole("button", { name });
  const press = (name: string) => fireEvent.click(button(name));
  const tap = (x: number, y: number) => fireEvent.pointerDown(canvas, { clientX: x, clientY: y });
  expect(button("Undo")).toBeDisabled();
  fireEvent.click(screen.getByText("Construct with the keyboard"));
  press("Point");
  tap(48, 72);
  expect(screen.getByText("A (48, 72)")).toBeVisible();
  expect(button("Undo")).toBeEnabled();
  press("Undo");
  expect(screen.queryByText("A (48, 72)")).toBeNull();
  press("Redo");
  expect(screen.getByText("A (48, 72)")).toBeVisible();
  tap(96, 72);
  expect(screen.getByText(/B \(96, 72\)/)).toBeVisible();
  press("Undo");
  expect(screen.queryByText(/B \(96, 72\)/)).toBeNull();
  const saved = JSON.parse(localStorage.getItem(PLANE_DRAFT_KEY) ?? "null");
  expect(saved.points).toHaveLength(1);
  first.unmount();
  render(<ProofBoard />);
  fireEvent.click(screen.getByText("Construct with the keyboard"));
  expect(screen.getByText("A (48, 72)")).toBeVisible();
  expect(screen.getByRole("button", { name: "Export SVG" })).toBeEnabled();
  expect(screen.getByRole("button", { name: "Clear board" })).toBeEnabled();
});

test("snaps to the grid by default and accepts keyboard coordinates in grid units", () => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} });
  setLang("en");
  const { container } = render(<ProofBoard />);
  const canvas = container.querySelector("canvas")!;
  fireEvent.click(screen.getByText("Construct with the keyboard"));
  fireEvent.pointerDown(canvas, { clientX: 52, clientY: 76 });
  expect(screen.getByText("A (48, 72)")).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "Grid units" }));
  fireEvent.change(screen.getByLabelText("x (units)"), { target: { value: "5" } });
  fireEvent.change(screen.getByLabelText("y (units)"), { target: { value: "2" } });
  fireEvent.click(screen.getByRole("button", { name: "Use coordinates" }));
  expect(screen.getByText(/B \(120, 48\)/)).toBeVisible();
  fireEvent.click(screen.getByText("Grid and axes"));
  fireEvent.click(screen.getByRole("button", { name: "Disable grid snap" }));
  fireEvent.pointerDown(canvas, { clientX: 167, clientY: 187 });
  expect(screen.getByText(/C \(167, 187\)/)).toBeVisible();
});
