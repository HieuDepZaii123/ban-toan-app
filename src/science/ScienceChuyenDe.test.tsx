import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { renderAt } from "../test/render.tsx";
import { ScienceStudy } from "./ScienceStudy.tsx";
import { balances, caesar, decayLeft, equation, hardyWeinberg, letterCounts, pendulumPeriod, recessiveAfter, minVarianceWeight, modInverse, portfolio, powMod, rsaToy, statements, type Entry } from "./chuyenDeMath.ts";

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

test("physics, chemistry and biology topics carry their grade and open with worked practice", async () => {
  renderAt("/khoa-hoc/hoa", <ScienceStudy id="hoa" />);
  const box = within(await openTopic(/Lớp 10 · Tính theo phương trình/));
  expect(box.getAllByRole("group", { name: /Bài luyện/ }).length).toBe(2);
  fireEvent.click(box.getAllByRole("button", { name: "Lời giải" })[0]!);
  expect(box.getByText(/Oxygen dư/)).toBeInTheDocument();
});

test("pendulum lab shows a quarter-length string halves the period", async () => {
  renderAt("/khoa-hoc/vat-ly", <ScienceStudy id="vat-ly" />);
  const box = within(await openTopic(/Lớp 11 · Dao động điều hòa/));
  expect(box.getByRole("status")).toHaveTextContent("Dây 1 m dao động với chu kì 2,01 s. Dây 0,25 m có chu kì 1 s, đúng một nửa.");
  fireEvent.change(box.getByRole("slider", { name: "Chiều dài dây l (m)" }), { target: { value: "2" } });
  expect(box.getByRole("status")).toHaveTextContent("Dây 2 m dao động với chu kì 2,84 s.");
});

test("Hardy–Weinberg lab follows p² + 2pq + q²", async () => {
  renderAt("/khoa-hoc/sinh-hoc", <ScienceStudy id="sinh-hoc" />);
  const box = within(await openTopic(/Hardy–Weinberg/));
  expect(box.getByRole("status")).toHaveTextContent("Với p = 60% và q = 40%: AA 36%, Aa 48%, aa 16%.");
  fireEvent.change(box.getByRole("slider", { name: "Tần số alen A (p)" }), { target: { value: "0.5" } });
  expect(box.getByRole("status")).toHaveTextContent("Aa 50%");
});

test("pendulum and Hardy–Weinberg maths", () => {
  expect(pendulumPeriod(1, Math.PI ** 2)).toBeCloseTo(2, 12);
  expect(pendulumPeriod(0.25, Math.PI ** 2)).toBeCloseTo(1, 12);
  const g = hardyWeinberg(0.7);
  expect(g.AA).toBeCloseTo(0.49, 12);
  expect(g.Aa).toBeCloseTo(0.42, 12);
  expect(g.AA + g.Aa + g.aa).toBeCloseTo(1, 12);
});

test("radioactive decay lab halves every half-life", async () => {
  renderAt("/khoa-hoc/vat-ly", <ScienceStudy id="vat-ly" />);
  const box = within(await openTopic(/Lớp 12 · Hạt nhân nguyên tử/));
  expect(box.getByRole("status")).toHaveTextContent("Với T = 8 ngày: sau 8 ngày còn 50%, sau 16 ngày còn 25%");
  fireEvent.change(box.getByRole("slider", { name: "Chu kì bán rã T (ngày)" }), { target: { value: "10" } });
  expect(box.getByRole("status")).toHaveTextContent("sau 30 ngày còn 12,5%");
});

test("selection lab follows q/(1 + nq)", async () => {
  renderAt("/khoa-hoc/sinh-hoc", <ScienceStudy id="sinh-hoc" />);
  const box = within(await openTopic(/chọn lọc tự nhiên làm thay đổi/));
  expect(box.getByRole("status")).toHaveTextContent("Từ q₀ = 0,5: sau 10 thế hệ còn 0,083");
  expect(box.getByRole("status")).toHaveTextContent("Cần khoảng 2 thế hệ để q giảm một nửa.");
});

test("economics topics follow the grade 10–12 economics and law strand", async () => {
  renderAt("/khoa-hoc/kinh-te", <ScienceStudy id="kinh-te" />);
  for (const title of [/Lớp 10 · Ngân sách nhà nước và thuế/, /Lớp 11 · Lạm phát và thất nghiệp/, /Lớp 12 · Bảo hiểm và an sinh xã hội/]) {
    expect(screen.getAllByText(title).length).toBeGreaterThan(0);
  }
  const box = within(await openTopic(/Lớp 10 · Tín dụng, lãi suất danh nghĩa/));
  fireEvent.click(box.getAllByRole("button", { name: "Lời giải" })[1]!);
  expect(box.getAllByText("Đáp số:")).toHaveLength(1);
});

test("decay and selection maths", () => {
  expect(decayLeft(24, 8)).toBeCloseTo(0.125, 12);
  expect(recessiveAfter(0.5, 3)).toBeCloseTo(0.2, 12);
  expect(recessiveAfter(0.02, 50)).toBeCloseTo(0.01, 12);
});

test("topics retelling Kiyosaki's \"Fake\" show another view and their sources", async () => {
  renderAt("/khoa-hoc/kinh-te", <ScienceStudy id="kinh-te" />);
  for (const title of [/Tiền pháp định, lạm phát và sức mua/, /Tiền sinh ra từ nợ, khoản vay và đòn bẩy/, /"Thầy giả", phí và cách kiểm/]) {
    expect(screen.getAllByText(title).length).toBeGreaterThan(0);
  }
  const box = within(await openTopic(/Tài sản, tiêu sản và dòng tiền/));
  expect(within(box.getByRole("region", { name: "Góc nhìn phản biện" })).getByText(/tiền thuê ngầm định/)).toBeInTheDocument();
  const sources = within(box.getByRole("region", { name: "Nguồn" })).getAllByRole("link");
  expect(sources.length).toBeGreaterThanOrEqual(2);
  for (const link of sources) expect(link).toHaveAttribute("href", expect.stringMatching(/^https:\/\//));
  fireEvent.click(box.getAllByRole("button", { name: "Lời giải" })[1]!);
  expect(box.getByText(/theo chính định nghĩa của Kiyosaki đây đang là tiêu sản/)).toBeInTheDocument();
});

test("a #link opens the deep-dive topic it points to", async () => {
  window.location.hash = "#fake-tien-phap-dinh";
  try {
    render(<ScienceStudy id="kinh-te" />);
    await screen.findAllByText("Ứng dụng thực tế:");
    expect(document.getElementById("fake-tien-phap-dinh")).toHaveAttribute("open");
  } finally {
    window.location.hash = "";
  }
});
