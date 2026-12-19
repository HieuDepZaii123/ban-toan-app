import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { FinanceFormulas } from "./FinanceFormulas.tsx";
import { financeFormulas } from "./financeFormulas.ts";
import { ScienceStudy } from "./ScienceStudy.tsx";

const total = financeFormulas.reduce((n, group) => n + group.items.length, 0);

test.each(["tai-chinh", "dinh-gia", "ke-toan", "cau-truc-von"] as const)("formula book on %s", id => {
  setLang("vi");
  render(<ScienceStudy id={id} />);
  expect(screen.getByText("Sổ công thức tài chính và kế toán")).toBeVisible();
  fireEvent.click(screen.getByText("Sổ công thức tài chính và kế toán"));
  expect(screen.getByText(total + " công thức")).toBeVisible();
});

test("search finds formulas by name, abbreviation and meaning", () => {
  setLang("vi");
  render(<FinanceFormulas />);
  fireEvent.click(screen.getByText("Sổ công thức tài chính và kế toán"));
  const input = screen.getByLabelText("Tìm công thức tài chính");
  const search = (value: string) => fireEvent.change(input, { target: { value } });

  search("hoa von");
  expect(screen.getByText("3 công thức")).toBeVisible();
  expect(screen.getByText("Sản lượng hòa vốn · Q*")).toBeVisible();
  expect(screen.getByText("Doanh thu hòa vốn · R*")).toBeVisible();

  search("WACC");
  expect(screen.getByText("Chi phí vốn bình quân gia quyền · WACC")).toBeVisible();
  expect(screen.getByText(/lá chắn thuế/)).toBeVisible();

  search("zzzz");
  expect(screen.getByText(/Không tìm thấy/)).toBeVisible();

  search("");
  expect(screen.getByText(total + " công thức")).toBeVisible();
});

test("every card shows meaning, timing, reading and example", () => {
  setLang("vi");
  render(<FinanceFormulas />);
  fireEvent.click(screen.getByText("Sổ công thức tài chính và kế toán"));
  const input = screen.getByLabelText("Tìm công thức tài chính");
  const check = (query: string, name: string, example: RegExp) => {
    fireEvent.change(input, { target: { value: query } });
    const heading = screen.getByRole("heading", { name });
    const card = heading.closest("article")!;
    for (const label of ["Ý nghĩa.", "Dùng khi nào.", "Cách đọc cho đúng.", "Ví dụ."]) {
      expect(card.textContent).toContain(label);
    }
    expect(card).toHaveTextContent(example);
  };
  check("phuong trinh ke toan", "Phương trình kế toán", /100 triệu, nợ phải trả 40 triệu/);
  check("lai kep", "Lãi kép", /117,17 triệu/);
  check("dupont", "Phân tích DuPont", /ROE = 15%/);
  expect(document.querySelector(".katex")).not.toBeNull();
});

test("English version keeps the four parts", () => {
  setLang("en");
  render(<ScienceStudy id="dinh-gia" />);
  fireEvent.click(screen.getByText("Finance and accounting formula book"));
  expect(screen.getByText(total + " formulas")).toBeVisible();
  const input = screen.getByLabelText("Search finance formulas");
  fireEvent.change(input, { target: { value: "break-even" } });
  const card = screen.getByRole("heading", { name: "Break-even units · Q*" }).closest("article")!;
  expect(card).toHaveTextContent("When to use.");
  expect(card).toHaveTextContent("150 units");
});
