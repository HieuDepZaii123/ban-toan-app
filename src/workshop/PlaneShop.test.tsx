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
  fireEvent.click(screen.getByText("Grid and axes"));
  fireEvent.click(screen.getByRole("button", { name: "Hide axes" }));
  expect(screen.getByRole("button", { name: "Show axes" })).toBeTruthy();
});


test("preserves a keyboard construction across tabs and restores solid edits", async () => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  setLang("en");
  vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} });
  const { WorkshopPage } = await import("../pages/WorkshopPage.tsx");
  render(<RouteProvider><WorkshopPage /></RouteProvider>);
  fireEvent.click(await screen.findByText("Construct with the keyboard", {}, {timeout:3000}));
  const button = (name: string) => screen.getByRole("button", { name });
  fireEvent.click(button("Use coordinates"));
  fireEvent.click(button("Drag"));
  fireEvent.click(button("Use coordinates"));
  fireEvent.change(screen.getByLabelText("x (px)"), { target: { value: "96" } });
  fireEvent.click(button("Move here"));
  expect(screen.getByText("A (96, 72)")).toBeVisible();

  fireEvent.click(button("Dimensions and volume"));
  expect(await screen.findByRole("button",{name:"Undo"},{timeout:3000})).toBeDisabled();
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
  fireEvent.click(button("Slice and unfold polyhedra"));
  fireEvent.click(button("Plane"));
  expect(button("Plane")).toHaveAttribute("aria-pressed", "true");
  fireEvent.click(button("Slice and unfold polyhedra"));
  expect(button("Slice and unfold polyhedra")).toHaveAttribute("aria-pressed", "true");
  fireEvent.click(button("Plane"));
  expect(screen.getByText("A (96, 72)")).toBeVisible();
});

test("keeps a measured triangle across tabs and recomputes after rescaling and dragging", async ({ onTestFinished }) => {
  vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} });
  onTestFinished(() => { vi.unstubAllGlobals(); });
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  setLang("en");
  const { WorkshopPage } = await import("../pages/WorkshopPage.tsx");
  const { container } = render(<RouteProvider><WorkshopPage /></RouteProvider>);
  await screen.findByText("Construct with the keyboard", {}, {timeout:3000});
  const canvas = container.querySelector(".plane-canvas")!;
  const tool = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
  const tap = (clientX: number, clientY: number) => fireEvent.pointerDown(canvas, { clientX, clientY });
  tool("Measure triangle");
  tap(48, 48);
  tap(120, 48);
  tap(48, 144);
  const result = () => screen.getByText("△ABC").parentElement!;
  expect(result()).toHaveTextContent("Perimeter ≈ 12.00");
  expect(result()).toHaveTextContent("Area ≈ 6.00");
  expect(result()).toHaveTextContent("∠A ≈ 90.0°");
  tool("Dimensions and volume");
  tool("Plane");
  expect(result()).toBeVisible();
  fireEvent.click(screen.getByText("Grid and axes"));
  tool("Larger grid");
  expect(result()).toHaveTextContent("Area ≈ 4.41");
  tool("Drag");
  tap(48, 144);
  fireEvent.pointerMove(canvas, { clientX: 180, clientY: 48 });
  expect(screen.getByText(/Points are collinear/)).toBeVisible();
  fireEvent.pointerMove(canvas, { clientX: 48, clientY: 104 });
  fireEvent.pointerUp(canvas);
  expect(result()).toHaveTextContent("Area ≈ 2.57");
});

test("uses actual angle labels and ignores canvas taps while solving equations", () => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  setLang("en");
  const { container } = render(<PlaneShop />);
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

test("opens a workshop tool by URL and keeps other query parameters", async () => {
  const previous = location.href;
  history.replaceState(null, "", "/xuong-hinh?khu=khoi&cong-cu=lap-phuong&view=wide");
  try {
    setLang("en");
    const { WorkshopPage } = await import("../pages/WorkshopPage.tsx");
    const {container} = render(<RouteProvider><WorkshopPage /></RouteProvider>);
    expect(await screen.findByText("Explore a cube", {}, {timeout: 3000})).toBeVisible();
    expect(container.querySelector(".plane-canvas")).toBeNull();
    const tools = screen.getByRole("group", { name: "Workshop tools" });
    expect(tools.querySelectorAll("button")).toHaveLength(34);
    expect(tools.querySelectorAll('[aria-pressed="true"]')).toHaveLength(1);
    fireEvent.click(screen.getByRole("button",{name:"Theorems"}));
    expect(new URLSearchParams(location.search).get("cong-cu")).toBe("dinh-ly");
    fireEvent.click(screen.getByRole("button",{name:"Circumcircle"}));
    expect(new URLSearchParams(location.search).get("view")).toBe("wide");
    expect(new URLSearchParams(location.search).get("cong-cu")).toBe("ngoai-tiep");
    const picker = container.querySelector<HTMLSelectElement>(".workshopNav select")!;
    expect(picker.options).toHaveLength(34);
    expect(picker.value).toBe("ngoai-tiep");
    fireEvent.change(picker, { target: { value: "quy-tich" } });
    expect(new URLSearchParams(location.search).get("cong-cu")).toBe("quy-tich");
    expect(await screen.findByText("Trace point M", {}, {timeout: 5000})).toBeVisible();
    fireEvent.change(picker, { target: { value: "lap-phuong" } });
    expect(screen.getByText("Explore a cube")).toBeVisible();
  } finally {
    history.replaceState(null, "", previous);
  }
});

function freshBoard() {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  setLang("en");
  const { container } = render(<PlaneShop />);
  const canvas = container.querySelector("canvas")!;
  return {
    tool: (name: string) => fireEvent.click(screen.getByRole("button", { name })),
    tap: (x: number, y: number) => fireEvent.pointerDown(canvas, { clientX: x, clientY: y }),
  };
}

test("builds a regular polygon from a centre and a vertex", () => {
  const { tool, tap } = freshBoard();
  tool("Regular polygon");
  tool("4 sides");
  tap(96, 96);
  tap(144, 96);
  expect(screen.getByText(/is a regular 4-gon centred at A\. Each interior angle is 90° and each central angle 90°/)).toBeTruthy();
});

test("rotates a point about a centre by the chosen angle", () => {
  const { tool, tap } = freshBoard();
  tool("Rotation");
  tool("90°");
  tap(96, 96);
  tap(144, 96);
  expect(screen.getByText(/C is the image of B under the rotation about A by 90°: AB = AC/)).toBeTruthy();
});

test("translates a point by a vector, even on the vector's own line", () => {
  const { tool, tap } = freshBoard();
  tool("Translation");
  tap(48, 96);
  tap(96, 96);
  tap(144, 96);
  expect(screen.getByText(/D is the image of C under the translation by vector AB/)).toBeTruthy();
});
