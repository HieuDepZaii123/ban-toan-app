import { fireEvent } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { renderAt } from "../test/render.tsx";
import { setLang } from "../lib/store.ts";
import { fmtShare } from "../finance/format.ts";
import { statementsText } from "../finance/statementsText.ts";
import {
  analyzeIncome,
  balanceSheet,
  cashBridge,
  incomeFromLedger,
  incomeStatement,
  marginAndMarkup,
  NEXT_MONTH,
  postLedger,
  SAMPLE_JOURNAL,
  unitEconomics,
} from "../finance/statements.ts";
import { StatementsPage } from "./StatementsPage.tsx";

const all = (container: HTMLElement, selector: string) => [...container.querySelectorAll<HTMLElement>(selector)];
const text = (container: HTMLElement, selector: string) => container.querySelector(selector)?.textContent ?? "";
const line = (container: HTMLElement, id: string) => text(container, `tr.fs-row[data-line="${id}"] td`);
const grand = (container: HTMLElement) => all(container, ".fs-sheet tr.fs-grand td:first-of-type").map(cell => cell.textContent);
const check = (container: HTMLElement) => text(container, ".fs-sheet .cf-note");

function metric(container: HTMLElement, scope: string, label: string): string {
  const cell = all(container, `${scope} .cf-metrics > div`).find(item => item.querySelector("dt")?.textContent === label);
  if (!cell) throw new Error(`Missing metric: ${label}`);
  return cell.querySelector("dd")?.textContent ?? "";
}

afterEach(() => {
  vi.restoreAllMocks();
});

test("the written numbers agree with the accounting model", () => {
  const words = statementsText("vi");
  const ledger = postLedger(SAMPLE_JOURNAL);
  const sheet = balanceSheet(ledger);
  const month = incomeStatement(incomeFromLedger(ledger));

  const table = words.money[1]?.blocks[0];
  if (table?.kind !== "table") throw new Error("expected the cash versus profit table");
  const cash = table.rows.reduce((sum, row) => sum + Number((row[1] ?? "").replace("−", "-")), 0);
  expect(cash).toBe(cashBridge(SAMPLE_JOURNAL).total);

  let profit = 0;
  for (const row of table.rows) {
    const found = /^(Doanh thu|Chi phí thuế|Chi phí|Giá vốn) (\d+)/.exec(row[2] ?? "");
    if (found) profit += (found[1] === "Doanh thu" ? 1 : -1) * Number(found[2]);
  }
  expect(profit).toBe(sheet.periodProfit);
  expect([month.c20, month.c50, month.c60]).toEqual([75, 25, 20]);

  const margins = JSON.stringify(words.margins);
  const cup = marginAndMarkup(15, 40);
  expect(margins).toContain(fmtShare("vi", cup.margin ?? 0));
  expect(margins).toContain(fmtShare("vi", cup.markup ?? 0));
  expect(margins).toContain(fmtShare("vi", marginAndMarkup(100, 150).margin ?? 0));
  expect(marginAndMarkup(100, 200).markup).toBe(1);

  const [before, after] = analyzeIncome(incomeFromLedger(ledger), NEXT_MONTH).grossMargin;
  const traps = JSON.stringify(words.statementReading);
  expect(traps).toContain(`từ ${fmtShare("vi", before ?? 0)} xuống ${fmtShare("vi", after ?? 0)}`);
  expect(traps).toContain("9,3 điểm phần trăm");
  expect((((before ?? 0) - (after ?? 0)) * 100).toFixed(1)).toBe("9.3");
  expect(fmtShare("vi", ((before ?? 0) - (after ?? 0)) / (before ?? 1))).toBe("14,9%");

  const lab = unitEconomics({ price: 40, variable: 15, fixed: 50, quantity: 3000 });
  expect([lab.revenue, lab.variableCost, lab.profit]).toEqual([month.c10, month.c11, month.c50]);
  expect(month.c25 + month.c26 + month.c24).toBe(50);
});

test("Vietnamese page shows the five parts, a balanced sheet and the three-statement links", () => {
  setLang("vi");
  const view = renderAt("/bao-cao-tai-chinh", <StatementsPage />);
  const { container } = view;

  expect(view.getByRole("heading", { level: 1 }).textContent).toBe("Đọc báo cáo tài chính");
  expect(document.title).toBe("Đọc báo cáo tài chính · Bàn Toán");
  expect(all(container, ".fs-section > h2").map(item => item.textContent)).toEqual([
    "1. Doanh thu, chi phí, lợi nhuận",
    "2. Đọc báo cáo kết quả kinh doanh (income statement)",
    "3. Từ sổ cái đến bảng cân đối kế toán",
    "4. Ba báo cáo nối với nhau",
    "5. Dòng tiền và chỉ số doanh nghiệp",
  ]);
  expect(all(container, ".fs-toc a").map(item => item.getAttribute("href"))).toEqual(["#lai-lo", "#kqkd", "#so-cai", "#lien-ket", "#von-luu-dong"]);
  expect(view.getByRole("link", { name: "Sổ dòng tiền" }).getAttribute("href")).toBe("/quan-ly-tai-chinh");
  expect(view.getByRole("link", { name: "Lãi lỗ và bảng cân đối" }).getAttribute("aria-current")).toBe("page");
  expect(view.getByRole("link", { name: /Công báo số 1577 \+ 1578/ }).getAttribute("href")).toMatch(/^https:\/\/congbaocdn\.chinhphu\.vn\/.+99-2025-tt-btc\.pdf$/);

  expect(line(container, "cash")).toBe("101");
  expect(line(container, "equipmentNet")).toBe("118");
  expect(line(container, "retained")).toBe("12");
  expect(grand(container)).toEqual(["294", "294"]);
  expect(check(container)).toBe("✓ Tổng tài sản 294 = Tổng nguồn vốn 294.");
  expect(container.textContent).toContain("Cân đối thử: tổng số dư Nợ 404, tổng số dư Có 404.");
  expect(text(container, '.fs-t[data-account="cash"] p')).toBe("Dư Nợ 101");
  expect(text(container, ".fs-t-wrap summary")).toBe("Sổ cái: 18 tài khoản chữ T");

  expect(all(container, ".fs-link-formula").map(item => item.textContent)).toEqual(["20 − 8 = 12", "350 − 249 = 101", "132 + 162 − 193 = 101"]);
  expect(text(container, 'tr[data-total="operating"] td')).toBe("-21");
  expect(text(container, 'tr[data-total="investing"] td')).toBe("-120");
  expect(text(container, 'tr[data-total="financing"] td')).toBe("+242");
  expect(text(container, 'tr[data-total="change"] td')).toBe("+101");
});

test("posting one entry at a time, tracing a line and forgetting a credit side", () => {
  setLang("vi");
  const view = renderAt("/bao-cao-tai-chinh", <StatementsPage />);
  const { container } = view;
  const progress = () => text(container, ".fs-progress");

  fireEvent.click(view.getByRole("button", { name: "Từ đầu" }));
  expect(progress()).toBe("Đã ghi 0/15 bút toán. Sổ còn trắng tinh.");
  expect(grand(container)).toEqual(["0", "0"]);
  expect(container.textContent).toContain("Ghi bút toán đầu tiên để mở tài khoản.");

  fireEvent.click(view.getByRole("button", { name: "Ghi bút toán tiếp" }));
  expect(progress()).toBe("Đã ghi 1/15 bút toán. #1: Chủ quán góp vốn bằng tiền.");
  expect(line(container, "cash")).toBe("150");
  expect(text(container, 'tr.fs-row[data-line="cash"] .fs-delta')).toBe("+150");

  fireEvent.click(view.getByRole("button", { name: "Lùi" }));
  expect(progress()).toContain("Đã ghi 0/15");
  fireEvent.click(view.getByRole("button", { name: "Ghi hết" }));
  expect(progress()).toContain("Đã ghi 15/15");

  const cashLine = container.querySelector('tr.fs-row[data-line="cash"] .fs-trace-btn') as HTMLButtonElement;
  fireEvent.click(cashLine);
  expect(cashLine.getAttribute("aria-expanded")).toBe("true");
  expect(text(container, ".fs-trace p")).toBe("Tiền = 101 gom từ: Tiền.");
  const effects = all(container, ".fs-trace li b").map(item => Number(item.textContent?.replace("−", "-")));
  expect(effects).toHaveLength(10);
  expect(effects.reduce((sum, value) => sum + value, 0)).toBe(101);
  fireEvent.click(cashLine);
  expect(container.querySelector(".fs-trace")).toBeNull();

  fireEvent.click(view.getByRole("checkbox", { name: "Thử ghi sót vế Có của bút toán mới nhất" }));
  expect(check(container)).toBe("✗ Lệch 8: thiếu vế Có, nên sổ cái không còn cân.");
  expect(grand(container)).toEqual(["302", "294"]);
  fireEvent.click(view.getByRole("checkbox", { name: "Thử ghi sót vế Có của bút toán mới nhất" }));
  expect(check(container)).toContain("✓");
});

test("an own entry is validated, posted, and removed", () => {
  setLang("vi");
  const view = renderAt("/bao-cao-tai-chinh", <StatementsPage />);
  const { container } = view;
  const amount = view.getByLabelText(/^Số tiền/) as HTMLInputElement;
  const submit = () => fireEvent.click(view.getByRole("button", { name: "Ghi bút toán" }));

  fireEvent.change(amount, { target: { value: "abc" } });
  submit();
  expect(view.getByRole("alert").textContent).toBe("Số tiền phải lớn hơn 0 và không quá 1.000.000.");
  expect(amount.getAttribute("aria-invalid")).toBe("true");

  fireEvent.change(view.getByLabelText("Ghi Nợ"), { target: { value: "cash" } });
  fireEvent.change(amount, { target: { value: "20" } });
  submit();
  expect(view.getByRole("alert").textContent).toBe("Vế Nợ và vế Có phải là hai tài khoản khác nhau.");

  fireEvent.change(view.getByLabelText("Ghi Nợ"), { target: { value: "payables" } });
  fireEvent.change(amount, { target: { value: "20" } });
  submit();
  expect(view.queryByRole("alert")).toBeNull();
  expect(text(container, ".fs-progress")).toBe("Đã ghi 16/16 bút toán. #16: Bút toán tự ghi.");
  expect(line(container, "payables")).toBe("0");
  expect(line(container, "cash")).toBe("81");
  expect(grand(container)).toEqual(["274", "274"]);
  expect(amount.value).toBe("");

  fireEvent.change(view.getByLabelText("Ghi Nợ"), { target: { value: "admin" } });
  fireEvent.change(amount, { target: { value: "500" } });
  submit();
  expect(container.textContent).toContain("Tiền đang âm.");

  fireEvent.click(view.getByRole("button", { name: "Xóa bút toán tự ghi" }));
  expect(text(container, ".fs-progress")).toContain("Đã ghi 15/15");
  expect(line(container, "cash")).toBe("101");
});

test("income statement can be edited, switched to shares and reset", () => {
  setLang("vi");
  const view = renderAt("/bao-cao-tai-chinh", <StatementsPage />);
  const { container } = view;
  const row = (code: string) => all(container, `.fs-statement tr[data-code="${code}"] td.cf-num`).map(cell => cell.querySelector("input")?.value ?? cell.textContent);

  expect(row("10")).toEqual(["120", "141", "+21"]);
  expect(row("60")).toEqual(["20", "16", "-4"]);
  expect(text(container, ".fs-verdict")).toBe("Bán nhiều hơn mà lãi ít đi: tăng doanh thu chưa phải là thắng.");
  expect(container.textContent).toContain("Doanh thu thuần tăng 17,5% (120 → 141).");
  const bridge = all(container, ".fs-bridge li b").map(item => Number(item.textContent?.replace("−", "-")));
  expect(bridge.reduce((sum, value) => sum + value, 0)).toBe(-4);

  fireEvent.click(view.getByRole("button", { name: "% doanh thu thuần" }));
  expect(row("20")).toEqual(["62,5%", "53,2%", "-9,3"]);
  fireEvent.click(view.getByRole("button", { name: "Số tiền" }));

  const sales = view.getByLabelText("Mã 01, Tháng 1") as HTMLInputElement;
  fireEvent.change(sales, { target: { value: "200" } });
  expect(row("60")[0]).toBe("100");
  fireEvent.change(sales, { target: { value: "x" } });
  expect(sales.getAttribute("aria-invalid")).toBe("true");
  expect(view.getByRole("alert").textContent).toContain("01 (Tháng 1)");
  expect(row("60")[0]).toBe("100");

  fireEvent.change(view.getByLabelText("Mã 24, Tháng 2"), { target: { value: "5" } });
  expect(container.textContent).toContain("Mã 24 là một phần của mã 23");

  fireEvent.click(view.getByRole("button", { name: "Số mẫu" }));
  expect(row("60")).toEqual(["20", "16", "-4"]);
});

test("break-even lab reacts to volume and to a price below variable cost", () => {
  setLang("vi");
  const view = renderAt("/bao-cao-tai-chinh", <StatementsPage />);
  const { container } = view;
  const verdict = () => text(container, ".fs-lab .cf-note");

  expect(metric(container, ".fs-lab", "Lợi nhuận trước thuế")).toBe("25 triệu");
  expect(metric(container, ".fs-lab", "Điểm hòa vốn")).toBe("2.000 ly");
  expect(metric(container, ".fs-lab", "Biên an toàn")).toBe("33,3%");

  fireEvent.change(view.getByLabelText(/^Số ly bán trong tháng/), { target: { value: "1000" } });
  expect(verdict()).toBe("Đang lỗ 25 triệu. Cần bán thêm 1.000 ly nữa mới hòa vốn (2.000 ly).");

  fireEvent.change(view.getByLabelText(/^Giá bán một ly/), { target: { value: "10" } });
  expect(verdict()).toContain("Mỗi ly bán ra lỗ thêm 5 nghìn");
  expect(metric(container, ".fs-lab", "Điểm hòa vốn")).toBe("—");

  fireEvent.change(view.getByLabelText(/^Giá bán một ly/), { target: { value: "0" } });
  expect(view.getByRole("alert").textContent).toContain("giá bán một ly");
  expect(verdict()).toContain("Mỗi ly bán ra lỗ thêm 5 nghìn");
});

test("English edition has no Vietnamese left in the page body and follows a section link", () => {
  setLang("en");
  const scrolled: string[] = [];
  const original = Element.prototype.scrollIntoView;
  Element.prototype.scrollIntoView = function scrollIntoView(this: Element) { scrolled.push(this.id); };
  try {
    const view = renderAt("/en/bao-cao-tai-chinh#so-cai", <StatementsPage />);
    const { container } = view;

    expect(scrolled).toEqual(["so-cai"]);
    expect(view.getByRole("heading", { level: 1 }).textContent).toBe("Reading financial statements");
    expect(document.title).toBe("Reading financial statements · Bàn Toán");
    expect(check(container)).toBe("✓ Total assets 294 = liabilities and equity 294.");
    expect(view.getByRole("link", { name: "Cash-flow ledger" }).getAttribute("href")).toBe("/en/quan-ly-tai-chinh");
    expect(view.getByRole("link", { name: "Open the cash-flow ledger" }).getAttribute("href")).toBe("/en/quan-ly-tai-chinh");

    const body = `${text(container, ".cf-tabs")} ${text(container, ".fs-page")}`;
    expect(body.match(/[ăâđêôơưàảãáạằắẳẵặầấẩẫậèẻẽéẹềếểễệìỉĩíịòỏõóọồốổỗộờớởỡợùủũúụừứửữựỳỷỹýỵ]+/giu)).toBeNull();
  } finally {
    Element.prototype.scrollIntoView = original;
  }
});
