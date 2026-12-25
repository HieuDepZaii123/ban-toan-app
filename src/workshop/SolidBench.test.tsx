import { useLayoutEffect } from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { setLang } from "../lib/store.ts";
import { LessonSolid, SolidBench } from "./SolidBench.tsx";

beforeEach(() => {
  setLang("vi");
  vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} });
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

function expectArea(label: RegExp, value: string) {
  const readout = screen.getByText(label);
  expect(readout.querySelector(".katex-html")?.textContent).toBe(`S=${value}cm2`);
  expect(readout.querySelector("msup")?.textContent).toBe("cm2");
  const visible = readout.cloneNode(true) as HTMLElement;
  visible.querySelector(".katex-mathml")?.remove();
  expect(visible.textContent).not.toMatch(/\\|\$|\^/);
}

test("opening the geometry quiz does not overwrite a prism selected as soon as the controls mount", () => {
  function SelectOnMount() {
    useLayoutEffect(() => {
      screen.getByRole("button", { name: "Lăng trụ" }).click();
    }, []);
    return <SolidBench />;
  }
  render(<SelectOnMount />);
  expect(screen.getByRole("button", { name: "Lăng trụ" })).toHaveAttribute("aria-pressed", "true");
  expect(screen.getByLabelText("Thanh h")).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "Bài sau" }));
  expect(screen.getByLabelText("Thanh h")).toHaveValue("5");
  fireEvent.click(screen.getByRole("button", { name: "Bài trước" }));
  expect(screen.getByRole("button", { name: "Chóp" })).toHaveAttribute("aria-pressed", "true");
  expect(screen.queryByLabelText("Thanh h")).toBeNull();
});

test("workshop prism area follows the height and language", () => {
  render(<SolidBench />);
  fireEvent.click(screen.getByRole("button", { name: "Lăng trụ" }));
  fireEvent.change(screen.getByLabelText("Thanh a"), { target: { value: "3" } });
  fireEvent.change(screen.getByLabelText("Thanh b"), { target: { value: "4" } });
  fireEvent.change(screen.getByLabelText("Thanh h"), { target: { value: "6" } });
  expectArea(/^Diện tích toàn phần/, "84");
  act(() => setLang("en"));
  fireEvent.change(screen.getByLabelText("Thanh h"), { target: { value: "8" } });
  expectArea(/^Total surface area/, "108");
});

test("embedded box renders square centimetres in both languages and retains its volume", () => {
  const { container } = render(<LessonSolid model={{ kind: "hop", params: { a: 2, b: 3, h: 4 } }} />);
  expectArea(/^Diện tích toàn phần/, "52");
  expect(container.querySelector(".katex-html")).toHaveTextContent("=24cm3");
  act(() => setLang("en"));
  expectArea(/^Total surface area/, "52");
});
