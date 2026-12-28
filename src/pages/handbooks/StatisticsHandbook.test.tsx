import { fireEvent } from "@testing-library/react";
import { vi } from "vitest";
import katex from "katex";
import { expect, test } from "vitest";
import { pages } from "../../content/statisticsHandbook.json";
import { renderAt } from "../../test/render.tsx";
import { FormulaPage } from "../FormulaPage.tsx";

test("the handbook preserves PDF numbering and has valid formulas", () => {
  expect(pages).toHaveLength(24);
  const entries = pages.flatMap(page => page.body.flatMap(block => block.number ? [block.number] : []));
  expect(entries).toEqual(Array.from({length: 70}, (_, i) => i + 1));
  for (const page of pages) {
    for (const text of [page.lead, ...page.body.flatMap(b => "rows" in b && b.rows ? b.rows.flat() : [b.text ?? ""])]) {
      const chunks = text.split("$");
      expect(chunks.length % 2).toBe(1);
      chunks.forEach((tex, i) => {
        if (i % 2) katex.renderToString(tex, { strict: "error", throwOnError: true });
      });
    }
  }
});

test("ANOVA can be found and opened directly", () => {
  const search = renderAt("/so-cong-thuc?q=anova", <FormulaPage />);
  expect(search.container.querySelector('a[href="/so-cong-thuc?xstk=21"]')).toBeTruthy();
  search.unmount();
  const { container } = renderAt("/so-cong-thuc?xstk=21", <FormulaPage />);
  expect(container.querySelector("article table")).toHaveTextContent("12 quan sát");
  expect(container.querySelector("article")).toHaveTextContent("1/512");
  expect(container.querySelector(".katex-error")).toBeNull();
  expect(container.querySelector("a[download]")).toHaveAttribute("href", "/so-tay-xac-suat-thong-ke.pdf");
});

test("the five self-check solutions are initially hidden", () => {
  const { container } = renderAt("/so-cong-thuc?xstk=25", <FormulaPage />);
  expect(container.querySelectorAll("article details:not([open])")).toHaveLength(5);
});

test("conditional frequency uses only retained rolls", () => {
  const view = renderAt("/so-cong-thuc?xstk=4", <FormulaPage />);
  const random = vi.spyOn(Math, "random").mockReturnValue(0.9)
    .mockReturnValueOnce(0).mockReturnValueOnce(0).mockReturnValueOnce(0);
  try {
    fireEvent.click(view.getByText("Gieo thêm 100 lượt"));
    expect(view.container).toHaveTextContent("1/2 ≈ 50%");
    fireEvent.click(view.getByText("Đặt lại"));
    fireEvent.click(view.getByText("Gieo thêm 100 lượt"));
    expect(view.container).toHaveTextContent("Đã gieo 100 lượt, giữ 0 lượt");
  } finally { random.mockRestore(); }
});

test("changing the maximum preserves the middle pair", () => {
  const view = renderAt("/so-cong-thuc?xstk=9", <FormulaPage />);
  fireEvent.change(view.getByRole("slider"), {target:{value:"12"}});
  expect(view.container).toHaveTextContent("8 = 5. Trung vị = (4 + 5) / 2 = 4,5. Điểm 12 không vượt");
});
test("Chi-square is searchable and the lab resets feedback after edits", () => {
  const search = renderAt("/so-cong-thuc?q=chi-square", <FormulaPage />);
  expect(search.container.querySelector('a[href="/so-cong-thuc?xstk=24"]')).toBeTruthy();
  search.unmount();
  const view = renderAt("/so-cong-thuc?xstk=24", <FormulaPage />);
  expect(view.getByRole("status")).toHaveTextContent("16,6667");
  fireEvent.click(view.getByText("Bác bỏ H₀"));
  expect(view.getByText("Đúng rồi.")).toBeVisible();
  fireEvent.change(view.getAllByRole("textbox")[0]!, { target: {value: ""} });
  expect(view.queryByText("Đúng rồi.")).toBeNull();
  expect(view.getByRole("alert")).toHaveTextContent("Nhập đủ");
  fireEvent.click(view.getByText("Nhị thức chính xác"));
  expect(view.getByRole("status")).toHaveTextContent("0,0214844");
  fireEvent.change(view.getByRole("combobox"), {target: {value: "0.01"}});
  fireEvent.click(view.getByText("Chưa bác bỏ H₀"));
  expect(view.getByText("Đúng rồi.")).toBeVisible();
});
