import { render, waitFor } from "@testing-library/react";
import { expect, test } from "vitest";
import { GradeDesk } from "./GradeDesk.tsx";
import { RouteProvider } from "../lib/route.tsx";
import { dangByGrade } from "../content/grades/dang/index.ts";

test("the grade 12 problem-types page lists every type with its method", async () => {
  window.history.replaceState(null, "", "/kien-thuc/12/dang");
  const { container } = render(
    <RouteProvider>
      <GradeDesk />
    </RouteProvider>,
  );
  await waitFor(
    () =>
      expect(container.textContent).toContain("Dạng bài và phương pháp giải"),
    { timeout: 20_000 },
  );
  expect(container.querySelectorAll(".dang-card")).toHaveLength(
    dangByGrade[12]!.length,
  );
  expect(container.textContent).toContain("Xét tính đơn điệu và tìm tham số");
}, 30_000);

test("the English edition shows the problem types in English", async () => {
  window.history.replaceState(null, "", "/en/kien-thuc/12/dang");
  const { container } = render(
    <RouteProvider>
      <GradeDesk />
    </RouteProvider>,
  );
  await waitFor(
    () =>
      expect(container.textContent).toContain(
        "Problem types and solving methods",
      ),
    { timeout: 20_000 },
  );
  expect(container.textContent).toContain(
    "Monotonicity and finding a parameter",
  );
}, 30_000);

test("grade 8 types show real-life use and skills for the new methods", async () => {
  window.history.replaceState(null, "", "/kien-thuc/8/dang");
  const { container } = render(
    <RouteProvider>
      <GradeDesk />
    </RouteProvider>,
  );
  await waitFor(
    () => expect(container.textContent).toContain("Chia đa thức một biến"),
    { timeout: 20_000 },
  );
  expect(container.querySelectorAll(".dang-card")).toHaveLength(dangByGrade[8]!.length);
  expect(container.textContent).toContain("Ứng dụng thực tế của định lý Thalès");
  expect(container.textContent).toContain("Kỹ năng rèn được");
}, 30_000);
