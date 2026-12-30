import { fireEvent, render, screen, within } from "@testing-library/react";
import { test, expect, vi, beforeEach } from "vitest";
import { PlaneShop } from "./PlaneShop.tsx";
import { clearPlaneDraft } from "./planeDraft.ts";
import { setLang } from "../lib/store.ts";

beforeEach(() => {
  clearPlaneDraft();
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  setLang("en");
});
test.each([
  "Triangle midsegment",
  "Varignon and four midpoints",
  "Intersecting chords",
])(
  "sample proof %s",
  async (name) => {
    const { container } = render(<PlaneShop />);
    const canvas = container.querySelector("canvas");
    fireEvent.click(screen.getByText("Construction and proof space"));
    const panel = within(
      await screen.findByLabelText(
        "Investigation notebook",
        {},
        { timeout: 15000 },
      ),
    );
    fireEvent.click(panel.getByRole("button", { name }));
    fireEvent.click(panel.getByText("Pin measurements"));
    expect(panel.getByText(/Earlier ·/)).toBeTruthy();
    fireEvent.click(panel.getByText("Check and prove"));
    expect(panel.getByText("Proved from the construction")).toBeTruthy();
    fireEvent.click(screen.getByText("Return to board"));
    expect(container.querySelector("canvas")).toBe(canvas);
    expect(screen.queryByLabelText("Investigation notebook")).toBeNull();
  },
  30000,
);
test("an apparent midpoint is not a general proof", async () => {
  setLang("vi");
  const { container } = render(<PlaneShop />);
  fireEvent.click(screen.getByText("Không gian dựng hình và chứng minh"));
  const panel = within(await screen.findByLabelText("Sổ thực hành"));
  const canvas = container.querySelector("canvas")!;
  for (const x of [48, 192, 120])
    fireEvent.pointerDown(canvas, { clientX: x, clientY: 72 });
  fireEvent.click(panel.getByText("Kiểm tra và chứng minh"));
  expect(
    panel.getByText("Khớp số đo, chưa có chứng minh tổng quát"),
  ).toBeTruthy();
}, 20000);
