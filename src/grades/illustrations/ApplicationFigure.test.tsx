import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { applications } from "../../content/grades/applications.ts";
import { ApplicationFigure } from "./ApplicationFigure.tsx";

function mockMatchMedia(reduced: boolean) {
  const listeners = new Set<(event: MediaQueryListEvent) => void>();
  const mql = {
    matches: reduced,
    media: "(prefers-reduced-motion: reduce)",
    onchange: null,
    addEventListener: (_type: string, cb: (event: MediaQueryListEvent) => void) => listeners.add(cb),
    removeEventListener: (_type: string, cb: (event: MediaQueryListEvent) => void) => listeners.delete(cb),
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  };
  Object.defineProperty(window, "matchMedia", { writable: true, value: vi.fn(() => mql) });
  return {
    setReduced(value: boolean) {
      mql.matches = value;
      for (const cb of listeners) cb({ matches: value } as MediaQueryListEvent);
    },
  };
}

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

test("renders an accessible SVG diagram for every application lesson", () => {
  mockMatchMedia(false);
  const keys = Object.keys(applications);
  expect(keys.length).toBe(321);
  for (const key of keys) {
    const { container, unmount } = render(<ApplicationFigure lesson={key} />);
    const svg = container.querySelector("svg[role='img']");
    expect(svg, key).toBeTruthy();
    expect(svg!.getAttribute("aria-label")?.trim().length, key).toBeGreaterThan(5);
    unmount();
  }
});

test("shows playback controls, scrubs progress, and respects reduced motion", () => {
  const previous = globalThis.SVGGeometryElement;
  Object.defineProperty(globalThis, "SVGGeometryElement", {
    configurable: true,
    value: class SVGGeometryElement extends SVGElement {},
  });
  const media = mockMatchMedia(false);
  try {
    const { container } = render(<ApplicationFigure lesson="12/dien-tich" />);
    const controls = container.querySelector<HTMLElement>(".sketch-controls")!;
    const button = controls.querySelector("button")!;
    const slider = controls.querySelector<HTMLInputElement>("input[type='range']")!;

    expect(controls.hidden).toBe(false);
    expect(button.textContent?.trim()).toBe("Phát lại");
    expect(slider.value).toBe("100");

    fireEvent.input(slider, { target: { value: "40" } });
    expect(slider.value).toBe("40");
    expect(slider.getAttribute("aria-valuetext")).toBe("40%");
    expect(button.textContent?.trim()).toBe("Tiếp tục");

    fireEvent(window, new Event("beforeprint"));
    expect(slider.value).toBe("100");
    expect(button.textContent?.trim()).toBe("Phát lại");

    media.setReduced(true);
    expect(controls.hidden).toBe(true);
  } finally {
    Object.defineProperty(globalThis, "SVGGeometryElement", { configurable: true, value: previous });
  }
});
