import { act, renderHook } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import type { Range } from "../content/params.ts";
import { writeParams } from "../lib/store.ts";
import { useLessonState } from "./lessonState.ts";
import { pointerPoint } from "./pointer.ts";

vi.mock("../lib/store.ts", () => ({
  readParams: (_id: string, initial: Record<string, number>) => ({ ...initial }),
  writeParams: vi.fn(),
}));
const initial = { scene: 0, x: 3 };
const ranges: Range = { scene: [0, 2, 1], x: [-10, 10, 1] };

test("play resets once, pause preserves and persists latest animation value", () => {
  const { result } = renderHook(() => useLessonState("test", initial, ranges));
  const start = vi.fn(() => result.current.patch({ x: 0 }, true));
  act(() => result.current.togglePlayback(true, start));
  expect(start).not.toHaveBeenCalled();
  expect(result.current.playing).toBe(false);
  act(() => result.current.togglePlayback(false, start));
  expect(result.current.playing).toBe(true);
  expect(result.current.values.x).toBe(0);
  act(() => result.current.patch({ x: 7 }, true));
  act(() => result.current.togglePlayback(false, start));
  expect(start).toHaveBeenCalledTimes(1);
  expect(result.current.playing).toBe(false);
  expect(result.current.values.x).toBe(7);
  expect(writeParams).toHaveBeenLastCalledWith("test", { scene: 0, x: 7 });
});

test("changing scene stops playback and keeps unrelated parameters", () => {
  const { result } = renderHook(() => useLessonState("test", initial, ranges));
  act(() => result.current.play());
  act(() => result.current.choose(2));
  expect(result.current.playing).toBe(false);
  expect(result.current.values).toEqual({ scene: 2, x: 3 });
  expect(writeParams).toHaveBeenLastCalledWith("test", { scene: 2, x: 3 });
});

test("pointer coordinates account for container offset, including outside drag", () => {
  const target = { getBoundingClientRect: () => ({ left: 120, top: -20 }) };
  expect(pointerPoint({ currentTarget: target, clientX: 130, clientY: 40 })).toEqual({ x: 10, y: 60 });
  expect(pointerPoint({ currentTarget: target, clientX: 100, clientY: 40 })).toEqual({ x: -20, y: 60 });
});
