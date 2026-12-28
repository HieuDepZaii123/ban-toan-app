import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { CodeTrace, traces } from "./CodeTrace.tsx";

test("stepping through a recorded run highlights the next line and shows the variables", () => {
  const trace = traces[0]!;
  const { container } = render(<CodeTrace code={trace.code} lang="vi" />);
  fireEvent.click(screen.getByRole("button", { name: "Chạy từng bước" }));
  expect(screen.getByRole("status")).toHaveTextContent(
    `sắp chạy dòng ${trace.steps[0]!.line + 1}`,
  );
  const withVars = trace.steps.findIndex(
    (step) => Object.keys(step.vars).length > 0,
  );
  for (let i = 0; i < withVars; i += 1)
    fireEvent.click(screen.getByRole("button", { name: "Bước sau" }));
  const [name, value] = Object.entries(trace.steps[withVars]!.vars)[0]!;
  expect(screen.getByRole("rowheader", { name })).toBeVisible();
  expect(screen.getByRole("status")).toHaveTextContent(value);
  expect(container.querySelectorAll(".code-line.is-now")).toHaveLength(1);
  fireEvent.click(screen.getByRole("button", { name: "Đến cuối" }));
  expect(screen.getByRole("status")).toHaveTextContent(
    `Đã chạy xong sau ${trace.steps.length - 1} bước.`,
  );
  fireEvent.click(screen.getByRole("button", { name: "Dừng" }));
  expect(screen.queryByRole("status")).toBeNull();
});

test("the English edition translates the run note, and code without a recording stays plain", () => {
  const trace = traces[0]!;
  render(<CodeTrace code={trace.code} lang="en" />);
  fireEvent.click(screen.getByRole("button", { name: "Run step by step" }));
  expect(screen.getByRole("status")).toHaveTextContent(
    "Runs the default example of the programming desk.",
  );
  const { container } = render(<CodeTrace code={"print(1)"} lang="vi" />);
  expect(container.querySelector(".code-trace")).toBeNull();
  expect(container.querySelector("pre")?.textContent).toBe("print(1)");
});
