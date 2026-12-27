import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { ScienceStudy } from "./ScienceStudy.tsx";
import { balances, equation, minVarianceWeight, portfolio, type Entry } from "./ScienceChuyenDe.tsx";

beforeEach(() => {
  localStorage.clear();
  setLang("vi");
});

function openTopic(title: RegExp): HTMLElement {
  const summary = screen.getByText(title);
  const details = summary.closest("details")!;
  details.open = true;
  return details;
}

test("ledger sandbox posts double entries and keeps the equation balanced", () => {
  render(<ScienceStudy id="ke-toan" />);
  const box = within(openTopic(/Sổ cái, tài khoản chữ T/));
  expect(box.getByRole("img", { name: /Tài khoản chữ T của tiền mặt/ })).toBeInTheDocument();
  for (const name of ["Góp vốn 50", "Mua hàng 30", "Bán hàng 25"]) fireEvent.click(box.getByRole("button", { name }));
  expect(box.getByRole("status")).toHaveTextContent("Tài sản 70 = Nợ phải trả và vốn chủ sở hữu 70. Sổ cân.");
  expect(within(box.getByRole("group", { name: "Tiền mặt" })).getByText("Số dư 55")).toBeInTheDocument();
  fireEvent.click(box.getByRole("button", { name: "Bỏ bút toán cuối" }));
  expect(within(box.getByRole("group", { name: "Hàng tồn kho" })).getByText("Số dư 30")).toBeInTheDocument();
});

test("ledger maths matches the worked example", () => {
  const entries: Entry[] = [
    { debit: "cash", credit: "capital", amount: 50, vi: "", en: "" },
    { debit: "inventory", credit: "cash", amount: 20, vi: "", en: "" },
    { debit: "inventory", credit: "payable", amount: 10, vi: "", en: "" },
    { debit: "cash", credit: "revenue", amount: 25, vi: "", en: "" },
    { debit: "cogs", credit: "inventory", amount: 15, vi: "", en: "" },
  ];
  const b = balances(entries);
  expect([b.cash, b.inventory, b.payable, b.capital]).toEqual([55, 15, 10, 50]);
  expect(equation(entries)).toEqual({ assets: 70, sources: 70 });
});

test("portfolio maths: least risk at 20% when uncorrelated, zero risk at a third when ρ = −1", () => {
  expect(minVarianceWeight(0)).toBeCloseTo(0.2, 10);
  expect(portfolio(0.2, 0).s).toBeCloseTo(Math.sqrt(80), 10);
  expect(minVarianceWeight(-1)).toBeCloseTo(1 / 3, 10);
  expect(portfolio(1 / 3, -1).s).toBeCloseTo(0, 10);
  expect(portfolio(0.5, 1).s).toBeCloseTo(15, 10);
});

test("finance page shows the extended topics with applications and skills", () => {
  render(<ScienceStudy id="tai-chinh" />);
  const box = within(openTopic(/Quản lý và tối ưu danh mục/));
  expect(box.getByRole("status")).toHaveTextContent("Rủi ro nhỏ nhất 8,94% khi tỉ trọng tài sản 1 là 20%");
  expect(box.getByText("Ứng dụng thực tế:")).toBeInTheDocument();
  expect(box.getByText("Kỹ năng rèn được:")).toBeInTheDocument();
  expect(screen.getByText(/Quản lý tài chính cá nhân bằng toán/)).toBeInTheDocument();
});
