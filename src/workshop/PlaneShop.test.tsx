import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { setLang } from "../lib/store.ts";
import { RouteProvider } from "../lib/route.tsx";
import { PlaneShop } from "./PlaneShop.tsx";

test("constructs a circle, follows its radius point and removes it with that point", () => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  setLang("en");
  const { container } = render(<PlaneShop />);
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
  const { container } = render(<PlaneShop />);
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
  const { container } = render(<PlaneShop />);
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
  const { container } = render(<PlaneShop />);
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
  const { container } = render(<PlaneShop />);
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
  fireEvent.click(screen.getByRole("button", { name: "Hide axes" }));
  expect(screen.getByRole("button", { name: "Show axes" })).toBeTruthy();
});


test("preserves a keyboard construction across tabs and restores solid edits", async () => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  setLang("en");
  vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} });
  const { WorkshopPage } = await import("../pages/WorkshopPage.tsx");
  render(<RouteProvider><WorkshopPage /></RouteProvider>);
  fireEvent.click(screen.getByText("Construct with the keyboard"));
  const button = (name: string) => screen.getByRole("button", { name });
  fireEvent.click(button("Use coordinates"));
  fireEvent.click(button("Drag"));
  fireEvent.click(button("Use coordinates"));
  fireEvent.change(screen.getByLabelText("x (px)"), { target: { value: "96" } });
  fireEvent.click(button("Move here"));
  expect(screen.getByText("A (96, 72)")).toBeVisible();

  fireEvent.click(screen.getByRole("tab", { name: "Solids" }));
  expect(button("Undo")).toBeDisabled();
  fireEvent.click(button("Prism"));
  const a = screen.getByLabelText("Thanh a");
  fireEvent.change(a, { target: { value: "3" } });
  fireEvent.change(screen.getByLabelText("Thanh b"), { target: { value: "4" } });
  fireEvent.change(screen.getByLabelText("Thanh h"), { target: { value: "5" } });
  fireEvent.change(screen.getByLabelText("Thanh h"), { target: { value: "6" } });
  fireEvent.click(button("Show steps"));
  const steps = document.querySelector(".steps-text");
  expect(steps).toHaveTextContent("V = 6 × 6 = 36 cm³");
  expect(steps).toHaveTextContent("84 cm²");
  fireEvent.click(button("Undo"));
  expect(screen.getByLabelText("Thanh h")).toHaveValue("5");
  fireEvent.click(button("Redo"));
  expect(screen.getByLabelText("Thanh h")).toHaveValue("6");
  fireEvent.click(button("Undo"));
  fireEvent.change(a, { target: { value: "4" } });
  expect(button("Redo")).toBeDisabled();
  fireEvent.click(screen.getByRole("tab", { name: "Plane" }));
  expect(screen.getByText("A (96, 72)")).toBeVisible();
});
