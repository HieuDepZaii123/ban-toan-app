import { act, fireEvent, render, renderHook, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { setLang } from "../lib/store.ts";
import { useBoardHistory } from "./boardHistory.ts";
import { PlaneShop } from "./PlaneShop.tsx";

type Board = { points: number[]; segs: string[] };

test("undo and redo walk back and forth, and a new change clears what could be redone", () => {
  let clock = 0;
  const restore = vi.fn();
  const { result, rerender } = renderHook(({ board }: { board: Board }) => useBoardHistory(board, restore, { mergeKey: "points", now: () => clock }), {
    initialProps: { board: { points: [], segs: [] } as Board },
  });
  expect(result.current.canUndo).toBe(false);
  const one: Board = { points: [1], segs: [] };
  clock = 1000;
  rerender({ board: one });
  const two: Board = { points: [1], segs: ["AB"] };
  clock = 2000;
  rerender({ board: two });
  expect(result.current.canUndo).toBe(true);
  act(() => result.current.undo());
  expect(restore).toHaveBeenLastCalledWith(one);
  rerender({ board: one });
  expect(result.current.canRedo).toBe(true);
  act(() => result.current.redo());
  expect(restore).toHaveBeenLastCalledWith(two);
  rerender({ board: two });
  act(() => result.current.undo());
  rerender({ board: one });
  clock = 3000;
  rerender({ board: { points: [1, 2], segs: [] } });
  expect(result.current.canRedo).toBe(false);
});

test("quick moves of the points alone count as one step, like dragging a point", () => {
  let clock = 0;
  const restore = vi.fn();
  const segs: string[] = [];
  const start: Board = { points: [0], segs };
  const { result, rerender } = renderHook(({ board }: { board: Board }) => useBoardHistory(board, restore, { mergeKey: "points", now: () => clock }), {
    initialProps: { board: start },
  });
  for (const [at, x] of [[1000, 1], [1100, 2], [1200, 3], [1300, 4]] as const) {
    clock = at;
    rerender({ board: { points: [x], segs } });
  }
  act(() => result.current.undo());
  expect(restore).toHaveBeenLastCalledWith(start);
});

test("the drawing board offers undo, redo and a PNG copy", () => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  setLang("en");
  const { container } = render(<PlaneShop />);
  const canvas = container.querySelector("canvas")!;
  const undo = screen.getByRole("button", { name: "Undo" });
  const redo = screen.getByRole("button", { name: "Redo" });
  expect(undo).toBeDisabled();
  expect(screen.getByRole("button", { name: "Save as PNG" })).toBeDisabled();
  fireEvent.pointerDown(canvas, { clientX: 48, clientY: 72 });
  expect(undo).toBeEnabled();
  expect(screen.getByRole("button", { name: "Save as PNG" })).toBeEnabled();
  fireEvent.click(undo);
  expect(undo).toBeDisabled();
  expect(redo).toBeEnabled();
  expect(screen.getByRole("button", { name: "Save as PNG" })).toBeDisabled();
  fireEvent.keyDown(window, { key: "z", ctrlKey: true, shiftKey: true });
  expect(redo).toBeDisabled();
  expect(undo).toBeEnabled();
});
