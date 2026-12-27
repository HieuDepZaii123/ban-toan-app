import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { setLang } from "../lib/store.ts";
import { SolidBench } from "./SolidBench.tsx";
import { cameraDirection, solidBounds } from "./solid3d.ts";

beforeEach(() => {
  setLang("vi");
  vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} });
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

test("the 3D camera looks along the same direction as the wireframe view", () => {
  const close = (got: number[], want: number[]) => got.forEach((value, i) => expect(value).toBeCloseTo(want[i]!, 9));
  close(cameraDirection(0, 0), [0, 0, 1]);
  close(cameraDirection(Math.PI / 2, 0), [1, 0, 0]);
  close(cameraDirection(0, Math.PI / 2), [0, 1, 0]);
  const [x, y, z] = cameraDirection(0.7, 0.45);
  expect(Math.hypot(x, y, z)).toBeCloseTo(1, 12);
});

test("solids are centred so they stay in frame while turning", () => {
  const box = solidBounds({ kind: "hop", params: { a: 2, b: 4, h: 6 } });
  expect(box.center).toEqual([1, 3, 2]);
  expect(box.radius).toBeCloseTo(Math.hypot(1, 3, 2), 9);
  const ball = solidBounds({ kind: "cau", params: { a: 3, b: 1, h: 1 } });
  expect(ball.center).toEqual([0, 0, 0]);
  expect(ball.radius).toBeCloseTo(3, 9);
});

test("without WebGL the bench keeps the wireframe and shows no 3D switch", () => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  render(<SolidBench />);
  expect(screen.queryByRole("button", { name: "Khối 3D" })).toBeNull();
});

test("if the 3D view cannot start, the bench falls back to the wireframe", async () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  vi.spyOn(console, "warn").mockImplementation(() => {});
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation(function (kind: string) {
    return (kind === "webgl2" ? {} : null) as never;
  });
  render(<SolidBench />);
  const toggle = screen.getByRole("button", { name: "Khối 3D" });
  await waitFor(() => expect(toggle).toHaveAttribute("aria-pressed", "false"));
  fireEvent.click(screen.getByRole("button", { name: "Lăng trụ" }));
  expect(screen.getByLabelText("Thanh h")).toBeVisible();
});
