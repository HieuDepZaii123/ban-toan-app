import { render, waitFor } from "@testing-library/react";
import { expect, test } from "vitest";
import { GradeDesk } from "./GradeDesk.tsx";
import { RouteProvider } from "../lib/route.tsx";

test("the English grade lesson renders translated lesson content", async () => {
  window.history.replaceState(null, "", "/en/kien-thuc/8/binh-hanh");
  const { container } = render(
    <RouteProvider>
      <GradeDesk />
    </RouteProvider>,
  );
  await waitFor(
    () => expect(container.textContent).toContain("Parallelograms and rectangles"),
    { timeout: 20_000 },
  );
  expect(container.textContent).toContain("A parallelogram has opposite sides");
  expect(container.textContent).not.toContain("Hình bình hành");
}, 30_000);
