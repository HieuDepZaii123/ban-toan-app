import { fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { setLang } from "../lib/store.ts";
import { FunctionPlotter } from "./FunctionPlotter.tsx";
import { slots } from "./memory.ts";

beforeEach(() => {
  localStorage.clear();
  setLang("vi");
  vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} });
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  vi.spyOn(HTMLCanvasElement.prototype, "getBoundingClientRect").mockReturnValue({
    left: 0, top: 0, right: 464, bottom: 264, width: 464, height: 264, x: 0, y: 0, toJSON: () => ({}),
  } as DOMRect);
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

function setup() {
  const view = render(<FunctionPlotter mode="rad" registers={{}} slot={slots[0]!} save={() => {}} />);
  const canvas = view.container.querySelector("canvas")!;
  const firstX = () => view.container.querySelector("#calc-plot tbody tr th")!.textContent;
  return { view, canvas, firstX };
}

test("move view drags the axes and the value table follows", () => {
  const { canvas, firstX } = setup();
  expect(firstX()).toBe("-5");
  fireEvent.click(screen.getByRole("button", { name: "Dời khung" }));
  fireEvent.pointerDown(canvas, { pointerId: 1, clientX: 200, clientY: 100 });
  // 400 px bên trong khung ứng với 10 đơn vị, nên kéo sang trái 40 px là dời tâm sang phải 1 đơn vị.
  fireEvent.pointerMove(canvas, { pointerId: 1, clientX: 160, clientY: 100 });
  fireEvent.pointerUp(canvas, { pointerId: 1 });
  expect(firstX()).toBe("-4");
  fireEvent.click(screen.getByRole("button", { name: "Khung mặc định" }));
  expect(firstX()).toBe("-5");
});

test("two-finger pinch zooms around the fingers", () => {
  const { canvas, firstX } = setup();
  fireEvent.pointerDown(canvas, { pointerId: 1, clientX: 132, clientY: 132 });
  fireEvent.pointerDown(canvas, { pointerId: 2, clientX: 332, clientY: 132 });
  fireEvent.pointerMove(canvas, { pointerId: 2, clientX: 532, clientY: 132 });
  fireEvent.pointerUp(canvas, { pointerId: 2 });
  fireEvent.pointerUp(canvas, { pointerId: 1 });
  // Hai ngón tách xa gấp đôi nên khung hẹp còn một nửa, từ 10 đơn vị xuống 5.
  const row = [...document.querySelectorAll("#calc-plot tbody tr th")].map((cell) => Number(cell.textContent));
  expect(row.at(-1)! - row[0]!).toBeCloseTo(5, 6);
  expect(firstX()).not.toBe("-5");
});

test("tangent shows the slope and the cubic preset lists its extrema", () => {
  setup();
  fireEvent.click(screen.getByRole("button", { name: "Tiếp tuyến" }));
  const readout = document.querySelector("#calc-plot .readout")!;
  expect(within(readout as HTMLElement).getByText("f′(0)").nextSibling?.textContent).toBe("1");
  expect(within(readout as HTMLElement).getByText("g′(0)").nextSibling?.textContent).toBe("0");
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "5" } });
  const extrema = screen.getByText("Cực trị gần đúng").parentElement!;
  expect(within(extrema).getByRole("button", { name: /cực đại \(-1; 2\)/ })).toBeInTheDocument();
  expect(within(extrema).getByRole("button", { name: /cực tiểu \(1; -2\)/ })).toBeInTheDocument();
});
