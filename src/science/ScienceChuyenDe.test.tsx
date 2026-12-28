import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { ScienceStudy } from "./ScienceStudy.tsx";
import { balances, caesar, equation, letterCounts, minVarianceWeight, modInverse, portfolio, powMod, rsaToy, statements, type Entry } from "./chuyenDeMath.ts";

beforeEach(() => {
  localStorage.clear();
  setLang("vi");
});

async function openTopic(title: RegExp): Promise<HTMLElement> {
  const summary = screen.getByText(title);
  const details = summary.closest("details")!;
  details.open = true;
  fireEvent(details, new Event("toggle"));
  await screen.findAllByText("Ứng dụng thực tế:");
  return details;
}

test("ledger sandbox posts double entries and keeps the equation balanced", async () => {
  render(<ScienceStudy id="ke-toan" />);
  const box = within(await openTopic(/Sổ cái, tài khoản chữ T/));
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

test("finance page shows the extended topics with applications and skills", async () => {
  render(<ScienceStudy id="tai-chinh" />);
  const box = within(await openTopic(/Quản lý và tối ưu danh mục/));
  expect(box.getByRole("status")).toHaveTextContent("Rủi ro nhỏ nhất 8,94% khi tỉ trọng tài sản 1 là 20%");
  expect(box.getByText("Ứng dụng thực tế:")).toBeInTheDocument();
  expect(box.getByText("Kỹ năng rèn được:")).toBeInTheDocument();
  expect(screen.getByText(/Quản lý tài chính cá nhân bằng toán/)).toBeInTheDocument();
});

test("closed topics render nothing inside, so the lesson's own practice stays unique", () => {
  render(<ScienceStudy id="ke-toan" />);
  expect(screen.getByText(/Sổ cái, tài khoản chữ T/)).toBeInTheDocument();
  expect(screen.queryByText("Ứng dụng thực tế:")).toBeNull();
});

test("extended ledger: loan, depreciation, credit sale, allowance and write-off still balance", async () => {
  render(<ScienceStudy id="ke-toan" />);
  const box = within(await openTopic(/Sổ cái, tài khoản chữ T/));
  for (const name of ["Góp vốn 50", "Mua hàng 30", "Bán hàng 25", "Trả thuê 5", "Trả nợ 10", "Vay 30", "Mua máy 60", "Khấu hao 12", "Bán chịu 40", "Lập dự phòng 4", "Xóa sổ nợ 3", "Thu nợ 20"]) {
    fireEvent.click(box.getByRole("button", { name }));
  }
  expect(box.getByRole("status")).toHaveTextContent("Tài sản 109 = Nợ phải trả và vốn chủ sở hữu 109. Sổ cân.");
  const income = within(box.getByRole("region", { name: "Kết quả kinh doanh" }));
  expect(income.getByText("Lợi nhuận").nextSibling).toHaveTextContent("29");
  const sheet = within(box.getByRole("region", { name: "Bảng cân đối kế toán" }));
  expect(sheet.getByText("Tài sản dài hạn (giá trị còn lại)").nextSibling).toHaveTextContent("48");
  expect(within(box.getByRole("group", { name: "Dự phòng phải thu khó đòi" })).getByText("Số dư 1")).toBeInTheDocument();
});

test("statements: write-off leaves net receivables and profit unchanged", () => {
  const base: Entry[] = [
    { debit: "receivable", credit: "revenue", amount: 40, vi: "", en: "" },
    { debit: "badDebt", credit: "allowance", amount: 4, vi: "", en: "" },
  ];
  const before = statements(base);
  const after = statements([...base, { debit: "allowance", credit: "receivable", amount: 3, vi: "", en: "" }]);
  expect([before.current, before.profit]).toEqual([36, 36]);
  expect([after.current, after.profit]).toEqual([36, 36]);
  expect(equation(base)).toEqual({ assets: 36, sources: 36 });
});

test("accounting page lists the new extended topics", () => {
  render(<ScienceStudy id="ke-toan" />);
  for (const title of [/Doanh thu, chi phí, lợi nhuận/, /Khấu hao tài sản cố định/, /Nợ xấu, dự phòng và xóa sổ/, /Bảng cân đối kế toán/]) {
    expect(screen.getAllByText(title).length).toBeGreaterThan(0);
  }
});

test("small-number RSA lab finds the private key and decrypts", async () => {
  render(<ScienceStudy id="thuat-toan" />);
  const box = within(await openTopic(/An ninh mạng: RSA và trao đổi khóa/));
  expect(box.getByRole("status")).toHaveTextContent("e · d = 161 = 4 · 40 + 1. Giải mã ra 2, đúng tin 2.");
  fireEvent.change(box.getByRole("combobox", { name: "e" }), { target: { value: "5" } });
  expect(box.getByRole("status")).toHaveTextContent("e = 5 có ước chung với φ = 40");
});

test("Caesar lab shifts the text and guesses the key from letter frequency", async () => {
  render(<ScienceStudy id="thuat-toan" />);
  const box = within(await openTopic(/An ninh mạng: mật mã Caesar/));
  expect(box.getByText(/^PHHW PH DW/)).toBeInTheDocument();
  expect(box.getByRole("status")).toHaveTextContent("Chữ gặp nhiều nhất là H, nên đoán k = 3. Đoán đúng.");
});

test("cybersecurity maths matches the worked examples", () => {
  expect(powMod(2790, 2753, 3233)).toBe(65);
  expect(powMod(65, 17, 3233)).toBe(2790);
  expect(powMod(19, 6, 23)).toBe(powMod(8, 15, 23));
  expect(modInverse(17, 3120)).toBe(2753);
  expect(modInverse(4, 26)).toBeNull();
  expect(rsaToy(5, 11, 7)).toEqual({ n: 55, phi: 40, d: 23 });
  expect(caesar("Hello, Việt Nam", 3)).toBe("KHOOR, YLHW QDP");
  expect(caesar(caesar("ATTACK AT DAWN", 7), -7)).toBe("ATTACK AT DAWN");
  expect(letterCounts("aab")[0]).toBe(2);
});
