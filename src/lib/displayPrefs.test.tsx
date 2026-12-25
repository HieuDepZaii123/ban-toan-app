import { useLoop } from "../topic/zero/motion.ts";
import { act, renderHook } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import {
  DISPLAY_EVENT,
  MOTION_PREF_KEY,
  TEXT_SIZE_KEY,
  applyDisplayPrefs,
  initDisplayPrefs,
  prefersCalmMotion,
  readMotionPreference,
  readTextSize,
  setMotionPreference,
  setTextSize,
  systemPrefersReducedMotion,
  useCalmMotion,
  useDisplayPrefs,
} from "./displayPrefs.ts";

function stubMatchMedia(matches: boolean, listeners: Array<() => void> = []) {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches,
    media: query,
    addEventListener: (_type: string, listener: () => void) => listeners.push(listener),
    removeEventListener: () => undefined,
  }));
  return {
    change(next: boolean) {
      matches = next;
      for (const listener of listeners) listener();
    },
  };
}

test("defaults to standard text and system motion when nothing or junk is saved", () => {
  expect(readTextSize()).toBe("normal");
  expect(readMotionPreference()).toBe("system");
  localStorage.setItem(TEXT_SIZE_KEY, "huge");
  localStorage.setItem(MOTION_PREF_KEY, "fast");
  expect(readTextSize()).toBe("normal");
  expect(readMotionPreference()).toBe("system");
  expect(document.documentElement.dataset.textSize).toBeUndefined();
  expect(document.documentElement.dataset.motion).toBeUndefined();
});

test("applies text size and reduced motion to the root and saves them per device", () => {
  const events = vi.fn();
  window.addEventListener(DISPLAY_EVENT, events);
  try {
    setTextSize("large");
    expect(document.documentElement.dataset.textSize).toBe("large");
    expect(localStorage.getItem(TEXT_SIZE_KEY)).toBe("large");
    expect(events).toHaveBeenCalledTimes(1);

    setTextSize("xlarge");
    expect(document.documentElement.dataset.textSize).toBe("xlarge");
    expect(localStorage.getItem(TEXT_SIZE_KEY)).toBe("xlarge");

    setTextSize("normal");
    expect(document.documentElement.dataset.textSize).toBeUndefined();
    expect(localStorage.getItem(TEXT_SIZE_KEY)).toBeNull();

    setMotionPreference("reduce");
    expect(document.documentElement.dataset.motion).toBe("reduce");
    expect(localStorage.getItem(MOTION_PREF_KEY)).toBe("reduce");
    expect(prefersCalmMotion()).toBe(true);

    setMotionPreference("system");
    expect(document.documentElement.dataset.motion).toBeUndefined();
    expect(localStorage.getItem(MOTION_PREF_KEY)).toBeNull();
  } finally {
    window.removeEventListener(DISPLAY_EVENT, events);
  }
});

test("init applies saved preferences and keeps them when storage is blocked", () => {
  localStorage.setItem(TEXT_SIZE_KEY, "xlarge");
  localStorage.setItem(MOTION_PREF_KEY, "reduce");
  initDisplayPrefs();
  expect(document.documentElement.dataset.textSize).toBe("xlarge");
  expect(document.documentElement.dataset.motion).toBe("reduce");

  vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new DOMException("blocked", "SecurityError");
  });
  setTextSize("large");
  setMotionPreference("system");
  expect(document.documentElement.dataset.textSize).toBe("large");
  expect(readTextSize()).toBe("large");
  expect(document.documentElement.dataset.motion).toBeUndefined();
  expect(readMotionPreference()).toBe("system");
});

test("prefersCalmMotion combines the saved setting with the system preference", () => {
  const media = stubMatchMedia(false);
  expect(systemPrefersReducedMotion()).toBe(false);
  expect(prefersCalmMotion()).toBe(false);

  media.change(true);
  expect(systemPrefersReducedMotion()).toBe(true);
  expect(prefersCalmMotion()).toBe(true);

  setMotionPreference("reduce");
  media.change(false);
  expect(systemPrefersReducedMotion()).toBe(false);
  expect(prefersCalmMotion()).toBe(true);
});

test("useDisplayPrefs reacts to changes and useCalmMotion follows both sources", () => {
  const listeners: Array<() => void> = [];
  let current = false;
  vi.stubGlobal("matchMedia", (query: string) => ({
    get matches() { return current; },
    media: query,
    addEventListener: (_type: string, listener: () => void) => listeners.push(listener),
    removeEventListener: () => undefined,
  }));

  const display = renderHook(() => useDisplayPrefs());
  const calm = renderHook(() => useCalmMotion());
  expect(display.result.current).toEqual({ textSize: "normal", motion: "system" });
  expect(calm.result.current).toBe(false);

  act(() => setTextSize("large"));
  expect(display.result.current.textSize).toBe("large");
  expect(display.result.current.motion).toBe("system");

  act(() => setMotionPreference("reduce"));
  expect(display.result.current.motion).toBe("reduce");
  expect(calm.result.current).toBe(true);

  act(() => setMotionPreference("system"));
  expect(display.result.current.motion).toBe("system");
  expect(calm.result.current).toBe(false);

  act(() => {
    current = true;
    for (const listener of listeners) listener();
  });
  expect(calm.result.current).toBe(true);

  act(() => setTextSize("normal"));
  expect(display.result.current.textSize).toBe("normal");
  applyDisplayPrefs();
  expect(document.documentElement.dataset.textSize).toBeUndefined();
});

test("reducing motion pauses an active lesson but keeps the manual Play button usable", () => {
  const loop = renderHook(() => useLoop());
  act(() => loop.result.current.setRunning(true));
  expect(loop.result.current.running).toBe(true);
  act(() => setMotionPreference("reduce"));
  expect(loop.result.current.running).toBe(false);
  act(() => loop.result.current.setRunning(true));
  expect(loop.result.current.running).toBe(true);
  act(() => loop.result.current.setRunning(false));
  expect(loop.result.current.running).toBe(false);
});

test("storage events from another tab re-apply the saved preferences", () => {
  initDisplayPrefs();
  localStorage.setItem(TEXT_SIZE_KEY, "xlarge");
  localStorage.setItem(MOTION_PREF_KEY, "reduce");
  window.dispatchEvent(new StorageEvent("storage", { key: TEXT_SIZE_KEY, newValue: "xlarge" }));
  expect(document.documentElement.dataset.textSize).toBe("xlarge");
  window.dispatchEvent(new StorageEvent("storage", { key: MOTION_PREF_KEY, newValue: "reduce" }));
  expect(document.documentElement.dataset.motion).toBe("reduce");
  window.dispatchEvent(new StorageEvent("storage", { key: "other-key", newValue: "x" }));
  expect(document.documentElement.dataset.textSize).toBe("xlarge");
});
