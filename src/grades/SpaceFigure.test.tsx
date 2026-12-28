import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { allSpaceFigures } from "../content/grades/spaceAll.ts";
import { SpaceFigure } from "./SpaceFigure.tsx";

test("a space figure turns with the arrow keys and resets with Escape", () => {
  const [key, spec] = Object.entries(allSpaceFigures)[0]!;
  const { container } = render(<SpaceFigure spec={spec} />);
  const svg = container.querySelector("svg[role='img']")!;
  expect(svg.getAttribute("aria-label")?.length, key).toBeGreaterThan(30);
  const still = svg.innerHTML;
  fireEvent.click(screen.getByRole("button", { name: "Xoay hình" }));
  const turnable = container.querySelector("svg[role='img']")!;
  fireEvent.keyDown(turnable, { key: "ArrowRight" });
  fireEvent.keyDown(turnable, { key: "ArrowRight" });
  const turned = container.querySelector("svg[role='img']")!.innerHTML;
  expect(turned).not.toBe(still);
  fireEvent.keyDown(container.querySelector("svg[role='img']")!, { key: "Escape" });
  expect(container.querySelector("svg[role='img']")!.innerHTML).not.toBe(turned);
});

test("every figure renders without errors in both languages", () => {
  for (const spec of Object.values(allSpaceFigures)) {
    for (const english of [false, true]) {
      const { container, unmount } = render(<SpaceFigure spec={spec} english={english} />);
      expect(container.querySelector("svg[role='img']")).toBeTruthy();
      unmount();
    }
  }
});
