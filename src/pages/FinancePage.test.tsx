import { fireEvent, waitFor } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { renderAt } from "../test/render.tsx";
import { setLang } from "../lib/store.ts";
import { CASHFLOW_STORAGE_KEY, serializeLedgerState, sampleLedgerState } from "../finance/cashflow.ts";
import { FinancePage } from "./FinancePage.tsx";

function metric(container: HTMLElement, label: string): HTMLElement {
  const cell = [...container.querySelectorAll<HTMLElement>(".cf-metrics > div")].find(item => item.querySelector("dt")?.textContent === label);
  if (!cell) throw new Error(`Missing metric: ${label}`);
  return cell;
}

function metricValue(container: HTMLElement, label: string): string {
  return metric(container, label).querySelector("dd")?.textContent ?? "";
}

function rows(container: HTMLElement): HTMLTableRowElement[] {
  return [...container.querySelectorAll<HTMLTableRowElement>(".cf-table tbody tr")];
}

function stored(): { demo: boolean; opening: number; reserve: number; month: string; entries: Array<{ label: string; amount: number; day: number; category: string }> } {
  return JSON.parse(localStorage.getItem(CASHFLOW_STORAGE_KEY) ?? "{}");
}

afterEach(() => {
  vi.restoreAllMocks();
});

test("Vietnamese sample ledger shows the trough before payday, budget shares, emergency fund and guide", () => {
  setLang("vi");
  const view = renderAt("/quan-ly-tai-chinh", <FinancePage />);
  const { container } = view;

  expect(view.getByRole("heading", { level: 1 }).textContent).toBe("Quản lý tài chính cá nhân");
  expect(container.textContent).toContain("Đang xem dữ liệu mẫu");
  expect(rows(container)).toHaveLength(11);

  expect(metricValue(container, "Số dư đầu kỳ")).toBe("8,00");
  expect(metricValue(container, "Tổng thu")).toBe("+23,00");
  expect(metricValue(container, "Tổng chi")).toBe("17,90");
  expect(metricValue(container, "Số dư cuối kỳ")).toBe("13,10");
  expect(metricValue(container, "Thấp nhất trong tháng")).toBe("-4,40");
  expect(metric(container, "Thấp nhất trong tháng").querySelector("small")?.textContent).toBe("ngày 10");
  expect(metricValue(container, "Cần bù tối thiểu")).toBe("4,40");
  expect(metric(container, "Cần bù tối thiểu").querySelector("small")?.textContent).toBe("trước ngày 4");

  expect(container.querySelector(".cf-stamp")?.textContent).toBe("Âm quỹ tạm thời");
  expect(container.querySelector(".cf-status-detail")?.textContent).toBe("Tổng tháng vẫn dương 5,10 triệu, nhưng quỹ xuống dưới 0 từ ngày 4.");

  const chart = view.getByRole("img", { name: /Biểu đồ số dư trong tháng/ });
  expect(chart.getAttribute("aria-label")).toContain("thấp nhất -4,40 (ngày 10)");
  expect(chart.querySelector(".cf-curve")?.getAttribute("d")).toMatch(/^M /);
  expect(chart.querySelector(".cf-band-neg")).not.toBeNull();
  expect(chart.querySelector(".cf-low-label")?.textContent).toBe("Đáy -4,40 · ngày 10");

  const budgetRows = [...container.querySelectorAll(".cf-budget-row")].map(item => item.textContent ?? "");
  expect(budgetRows).toHaveLength(3);
  expect(budgetRows[0]).toContain("59,1%");
  expect(budgetRows[1]).toContain("18,7%");
  expect(budgetRows[2]).toContain("22,2%");
  expect(container.textContent).toContain("Tiết kiệm 5,10 triệu (22,2% thu nhập)");

  expect(container.textContent).toContain("Quỹ phủ được");
  expect(container.textContent).toContain("3,3 tháng");
  expect(container.textContent).toContain("Đã đạt mốc 3 tháng");

  const forecast = [...container.querySelectorAll(".cf-forecast li")].map(item => item.querySelector("b")?.textContent);
  expect(forecast).toEqual(["18,20", "23,30", "28,40"]);
  expect(container.querySelector(".cf-forecast")?.parentElement?.textContent).toContain("Vẫn không âm trong 3 tháng");

  expect(view.getByRole("heading", { level: 2, name: /Thu nhập cho biết bạn kiếm được bao nhiêu/ })).toBeTruthy();
  expect(view.getByRole("heading", { level: 3, name: /5\. Phản ví dụ và giới hạn/ })).toBeTruthy();
  expect(container.textContent).toContain("Tiền đề 1 — Nghĩa vụ có hạn");
  expect(container.textContent).toContain("tháng dư 5,1 triệu vẫn có ngày âm 4,4 triệu");

  // Expand the daily table to confirm its readings.
  const details = container.querySelector<HTMLDetailsElement>(".cf-days")!;
  details.open = true;
  const days = [...container.querySelectorAll(".cf-days li")];
  expect(days).toHaveLength(31);
  expect(days[3]?.textContent).toBe("Ngày 4-0,50");
  expect(days[9]?.textContent).toContain("-4,40");
  expect(days[30]?.textContent).toContain("13,10");

  const snapshot = stored();
  expect(snapshot.demo).toBe(true);
  expect(snapshot.entries).toHaveLength(11);
});

test("adding validates and focuses fields, saves to localStorage, survives a remount and deletes rows", () => {
  setLang("vi");
  const view = renderAt("/quan-ly-tai-chinh", <FinancePage />);
  const { container } = view;
  const day = view.getByLabelText(/^Ngày/);
  const label = view.getByLabelText(/^Mô tả/);
  const amount = view.getByLabelText(/^Số tiền/);
  const category = view.getByLabelText(/^Loại giao dịch/);

  fireEvent.change(day, { target: { value: "32" } });
  fireEvent.change(label, { target: { value: "" } });
  fireEvent.change(amount, { target: { value: "abc" } });
  fireEvent.click(view.getByRole("button", { name: "Ghi vào sổ" }));
  expect(amount.getAttribute("aria-invalid")).toBe("true");
  const alert = view.getByRole("alert");
  expect(alert.textContent).toContain("Ngày phải là số nguyên từ 1 đến 31.");
  expect(alert.textContent).toContain("Nhập mô tả ngắn");
  expect(alert.textContent).toContain("Số tiền phải lớn hơn 0");
  expect(document.activeElement).toBe(day);
  expect(rows(container)).toHaveLength(11);

  fireEvent.change(day, { target: { value: "2" } });
  fireEvent.change(label, { target: { value: "Cà phê" } });
  fireEvent.change(amount, { target: { value: "0,5" } });
  fireEvent.change(category, { target: { value: "want" } });
  fireEvent.click(view.getByRole("button", { name: "Ghi vào sổ" }));

  expect(view.queryByRole("alert")).toBeNull();
  expect(rows(container)).toHaveLength(12);
  const added = rows(container)[1]!;
  expect(added.textContent).toContain("Cà phê");
  expect(added.textContent).toContain("Chi mong muốn");
  const addedCells = [...added.querySelectorAll("td")].map(cell => cell.textContent);
  expect(addedCells[0]).toBe("2");
  expect(addedCells[2]).toBe("−0,50");
  expect(addedCells[3]).toBe("1,50");
  expect(container.querySelector(".cf-status")?.textContent).toBe("Đã ghi “Cà phê” ngày 2.");
  expect(label).toHaveValue("");
  expect(amount).toHaveValue("");
  expect(stored().demo).toBe(false);
  expect(stored().entries).toHaveLength(12);
  expect(stored().entries.at(-1)).toMatchObject({ label: "Cà phê", amount: 0.5, day: 2, category: "want" });

  view.unmount();
  const second = renderAt("/quan-ly-tai-chinh", <FinancePage />);
  expect(rows(second.container)).toHaveLength(12);
  expect(second.container.textContent).not.toContain("Đang xem dữ liệu mẫu");
  expect(second.getByText("Cà phê")).toBeTruthy();

  fireEvent.click(second.getByRole("button", { name: "Xóa Cà phê ngày 2" }));
  expect(rows(second.container)).toHaveLength(11);
  expect(stored().entries).toHaveLength(11);
  expect(second.container.querySelector(".cf-status")?.textContent).toBe("Đã xóa “Cà phê” ngày 2.");

  fireEvent.click(second.getByRole("button", { name: "Xóa Tiền nhà ngày 1" }));
  expect(rows(second.container)).toHaveLength(10);
  expect(metricValue(second.container, "Số dư cuối kỳ")).toBe("19,10");
  expect(metricValue(second.container, "Thấp nhất trong tháng")).toBe("1,60");
  expect(metricValue(second.container, "Cần bù tối thiểu")).toBe("0,00");
  expect(second.container.querySelector(".cf-stamp")?.textContent).toBe("Dòng tiền dương");
  expect(second.container.querySelector(".cf-band-neg")).toBeNull();
  expect(stored().entries).toHaveLength(10);
});

test("opening balance, reserve, month, clear confirmation and sample reload stay consistent", () => {
  setLang("vi");
  const view = renderAt("/quan-ly-tai-chinh", <FinancePage />);
  const { container } = view;
  const opening = view.getByLabelText(/Số dư đầu tháng/);
  const reserve = view.getByLabelText(/Quỹ khẩn cấp hiện có/);
  const month = view.getByLabelText(/^Tháng/);

  fireEvent.change(opening, { target: { value: "abc" } });
  expect(opening.getAttribute("aria-invalid")).toBe("true");
  expect(container.textContent).toContain("Nhập số hợp lệ, có thể âm");
  expect(metricValue(container, "Số dư đầu kỳ")).toBe("8,00");
  expect(rows(container)).toHaveLength(11);

  fireEvent.change(opening, { target: { value: "-1,5" } });
  expect(opening.getAttribute("aria-invalid")).toBe("false");
  expect(metricValue(container, "Số dư đầu kỳ")).toBe("-1,50");
  expect(metricValue(container, "Số dư cuối kỳ")).toBe("3,60");
  expect(metricValue(container, "Thấp nhất trong tháng")).toBe("-13,90");
  expect(container.querySelector(".cf-status-detail")?.textContent).toBe("Tổng tháng vẫn dương 5,10 triệu, nhưng quỹ xuống dưới 0 ngay từ đầu kỳ.");
  expect(stored().opening).toBe(-1.5);

  fireEvent.change(reserve, { target: { value: "-1" } });
  expect(reserve.getAttribute("aria-invalid")).toBe("true");
  expect(container.textContent).toContain("Nhập số không âm");
  fireEvent.change(reserve, { target: { value: "30" } });
  expect(container.textContent).toContain("2,2 tháng");
  expect(container.textContent).toContain("Còn thiếu 10,80 triệu để đủ 3 tháng");
  expect(stored().reserve).toBe(30);

  fireEvent.change(month, { target: { value: "2026-12" } });
  expect(container.querySelector(".cf-ledger-head h2")?.textContent).toBe("Tháng 12 năm 2026");
  expect(stored().month).toBe("2026-12");

  fireEvent.click(view.getByRole("button", { name: "Xóa sổ" }));
  fireEvent.click(view.getByRole("button", { name: "Hủy" }));
  expect(rows(container)).toHaveLength(11);

  fireEvent.click(view.getByRole("button", { name: "Xóa sổ" }));
  fireEvent.click(view.getByRole("button", { name: "Xóa toàn bộ" }));
  expect(rows(container)).toHaveLength(0);
  expect(container.textContent).toContain("Chưa có giao dịch.");
  expect(metricValue(container, "Số dư cuối kỳ")).toBe("0,00");
  expect(metricValue(container, "Số dư đầu kỳ")).toBe("0,00");
  expect(container.querySelector(".cf-stamp")?.textContent).toBe("Chưa có giao dịch");
  expect(container.textContent).toContain("Chưa có khoản thu nào để tính tỷ lệ");
  expect(container.textContent).toContain("Đang để riêng 0,00 triệu");
  expect(stored()).toMatchObject({ opening: 0, reserve: 0, entries: [] });

  fireEvent.click(view.getByRole("button", { name: "Dùng ví dụ" }));
  expect(rows(container)).toHaveLength(11);
  expect(container.textContent).toContain("Đang xem dữ liệu mẫu");
  expect(metricValue(container, "Số dư đầu kỳ")).toBe("8,00");
  expect(metricValue(container, "Số dư cuối kỳ")).toBe("13,10");
  expect(reserve).toHaveValue("45");
  expect(container.querySelector(".cf-ledger-head h2")?.textContent).toBe("Tháng 12 năm 2026");
  expect(stored().demo).toBe(true);
});

test("stress scenarios and 50/30/20 overspending respond to changes", () => {
  setLang("vi");
  const view = renderAt("/quan-ly-tai-chinh", <FinancePage />);
  const { container } = view;
  const scenario = view.getByLabelText(/^Kịch bản kiểm tra/);
  const balances = () => [...container.querySelectorAll(".cf-forecast li b")].map(item => item.textContent);

  fireEvent.change(scenario, { target: { value: "income50" } });
  expect(balances()).toEqual(["6,70", "0,30", "-6,10"]);
  expect(container.textContent).toContain("Kịch bản này âm quỹ vào tháng +2; mức thấp nhất -12,10 triệu.");

  fireEvent.change(scenario, { target: { value: "noincome" } });
  expect(balances()).toEqual(["-4,80", "-22,70", "-40,60"]);
  expect(container.textContent).toContain("Kịch bản này âm quỹ vào tháng +1; mức thấp nhất -40,60 triệu.");

  fireEvent.change(scenario, { target: { value: "cost20" } });
  expect(balances()).toEqual(["14,62", "16,14", "17,66"]);
  // Every month still ends positive, yet month 1 is short before payday.
  expect(container.textContent).toContain("Kịch bản này âm quỹ vào tháng +1; mức thấp nhất -1,78 triệu.");

  fireEvent.change(view.getByLabelText(/^Ngày/), { target: { value: "27" } });
  fireEvent.change(view.getByLabelText(/^Mô tả/), { target: { value: "Mua xe" } });
  fireEvent.change(view.getByLabelText(/^Số tiền/), { target: { value: "10" } });
  fireEvent.change(view.getByLabelText(/^Loại giao dịch/), { target: { value: "want" } });
  fireEvent.click(view.getByRole("button", { name: "Ghi vào sổ" }));

  expect(metricValue(container, "Số dư cuối kỳ")).toBe("3,10");
  expect(container.textContent).toContain("Chi vượt thu 4,90 triệu. Cắt chi mong muốn hoặc tăng thu trước khi tính đến tích lũy.");
  const budgetRows = [...container.querySelectorAll(".cf-budget-row")].map(item => item.textContent ?? "");
  expect(budgetRows[1]).toContain("62,2%");
  expect(container.querySelectorAll(".cf-bar-fill")[2]?.getAttribute("style")).toContain("width: 0%");
});

test("English edition translates the ledger, guide, title and accepts English input", () => {
  setLang("en");
  const view = renderAt("/en/quan-ly-tai-chinh", <FinancePage />);
  const { container } = view;

  expect(view.getByRole("heading", { level: 1 }).textContent).toBe("Personal finance");
  expect(document.title).toBe("Personal finance · Bàn Toán");
  expect(container.querySelector(".cf-ledger-head h2")?.textContent).toBe("Unnamed month");
  expect(container.textContent).toContain("You are viewing sample data.");
  expect(view.getByRole("button", { name: "Load example" })).toBeTruthy();
  expect(view.getByRole("button", { name: "Add to ledger" })).toBeTruthy();
  expect(container.querySelector(".cf-stamp")?.textContent).toBe("Temporary cash shortfall");
  expect(container.querySelector(".cf-status-detail")?.textContent).toBe("The month still ends +5.10 million, but cash goes below zero from day 4.");
  expect(metricValue(container, "Lowest in month")).toBe("-4.40");
  expect(metric(container, "Lowest in month").querySelector("small")?.textContent).toBe("day 10");
  expect(rows(container)[0]!.textContent).toContain("Rent");
  expect(rows(container)[0]!.textContent).toContain("Essential spending");

  const forecast = [...container.querySelectorAll(".cf-forecast li b")].map(item => item.textContent);
  expect(forecast).toEqual(["18.20", "23.30", "28.40"]);
  expect(container.querySelector(".cf-forecast")?.textContent).toContain("Month +3");
  expect(view.getByRole("heading", { level: 2, name: /Income tells you how much you earn/ })).toBeTruthy();
  expect(view.getByRole("heading", { level: 3, name: /5\. Counterexamples and limits/ })).toBeTruthy();
  expect(container.textContent).toContain("Premise 1 — Dues have deadlines");
  expect(container.textContent).toContain("3–6 months");

  const opening = view.getByLabelText(/Opening balance/);
  fireEvent.change(opening, { target: { value: "-1.5" } });
  expect(metricValue(container, "Opening balance")).toBe("-1.50");
  expect(metricValue(container, "Closing balance")).toBe("3.60");
  expect(container.querySelector(".cf-status-detail")?.textContent).toBe("The month still ends +5.10 million, but cash goes below zero right from the opening balance.");

  fireEvent.change(view.getByLabelText(/^Day \(1/), { target: { value: "3" } });
  fireEvent.change(view.getByLabelText(/^Description/), { target: { value: "Coffee, milk" } });
  fireEvent.change(view.getByLabelText(/^Amount/), { target: { value: "1.5" } });
  fireEvent.change(view.getByLabelText(/^Category/), { target: { value: "want" } });
  fireEvent.click(view.getByRole("button", { name: "Add to ledger" }));
  expect(rows(container)).toHaveLength(12);
  expect(container.querySelector(".cf-status")?.textContent).toBe("Added “Coffee, milk” on day 3.");
  expect(stored().entries.at(-1)).toMatchObject({ label: "Coffee, milk", amount: 1.5, day: 3, category: "want" });
});

test("same-day order changes the trough while the closing balance stays flat", () => {
  setLang("en");
  const entries = [
    { id: "a", day: 5, label: "Bill", amount: 4, category: "essential" as const },
    { id: "b", day: 5, label: "Pay", amount: 4, category: "salary" as const },
  ];
  const state = (list: typeof entries) => serializeLedgerState({ month: "2026-11", opening: 0, reserve: 10, entries: list });
  localStorage.setItem(CASHFLOW_STORAGE_KEY, state(entries));
  const view = renderAt("/en/quan-ly-tai-chinh", <FinancePage />);
  const { container } = view;
  expect(container.querySelector(".cf-ledger-head h2")?.textContent).toBe("November 2026");
  expect(rows(container)).toHaveLength(2);
  expect(rows(container)[0]!.textContent).toContain("Bill");
  expect(rows(container)[1]!.textContent).toContain("Pay");
  expect(container.querySelector(".cf-stamp")?.textContent).toBe("Temporary cash shortfall");
  expect(container.querySelector(".cf-status-detail")?.textContent).toBe("The month breaks even overall, but cash dips below zero from day 5.");
  // A dip inside one day must still be drawn inside the plot (viewBox height 230, plot bottom 200).
  expect(Number(container.querySelector(".cf-low-dot")?.getAttribute("cy"))).toBeLessThanOrEqual(200);
  expect(container.querySelector(".cf-band-neg")).not.toBeNull();
  expect(metricValue(container, "Lowest in month")).toBe("-4.00");
  expect(metric(container, "Lowest in month").querySelector("small")?.textContent).toBe("day 5");
  expect(metricValue(container, "Buffer needed")).toBe("4.00");
  expect(metricValue(container, "Closing balance")).toBe("0.00");
  const shares = [...container.querySelectorAll(".cf-budget-row .cf-budget-top b")].map(item => item.textContent ?? "");
  expect(shares[0]).toMatch(/^100%/);
  expect(shares[1]).toMatch(/^0%/);
  expect(shares[2]).toMatch(/^0%/);
  view.unmount();

  localStorage.setItem(CASHFLOW_STORAGE_KEY, state([entries[1]!, entries[0]!]));
  const ordered = renderAt("/en/quan-ly-tai-chinh", <FinancePage />);
  expect(ordered.container.querySelector(".cf-stamp")?.textContent).toBe("Balanced cash flow");
  expect(ordered.container.querySelector(".cf-status-detail")?.textContent).toBe("Total inflows equal total outflows; the balance stays non-negative all month.");
  expect(metricValue(ordered.container, "Lowest in month")).toBe("0.00");
  expect(metricValue(ordered.container, "Closing balance")).toBe("0.00");
});

test("corrupt storage falls back to a clean sample and reports it", () => {
  setLang("en");
  localStorage.setItem(CASHFLOW_STORAGE_KEY, "{broken");
  const view = renderAt("/en/quan-ly-tai-chinh", <FinancePage />);
  expect(view.getByRole("alert").textContent).toContain("The saved copy could not be read");
  expect(rows(view.container)).toHaveLength(11);
  expect(stored().entries).toHaveLength(11);
  expect(stored().demo).toBe(true);
});

test("storage read or write failures keep the ledger usable and warn the reader", async () => {
  setLang("vi");
  const getItem = vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
    throw new Error("denied");
  });
  const first = renderAt("/quan-ly-tai-chinh", <FinancePage />);
  expect(first.getByRole("alert").textContent).toContain("Trình duyệt không cho lưu cục bộ lúc này");
  expect(rows(first.container)).toHaveLength(11);
  getItem.mockRestore();
  first.unmount();

  const setItem = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new Error("quota");
  });
  try {
    const second = renderAt("/quan-ly-tai-chinh", <FinancePage />);
    await waitFor(() => expect(second.getByRole("alert").textContent).toContain("Trình duyệt không cho lưu cục bộ lúc này"));
    fireEvent.click(second.getByRole("button", { name: "Dùng ví dụ" }));
    expect(rows(second.container)).toHaveLength(11);
    await waitFor(() => expect(second.getByRole("alert").textContent).toContain("Trình duyệt không cho lưu cục bộ lúc này"));
  } finally {
    setItem.mockRestore();
  }
});

test("CSV export creates a file and handles a browser that refuses", () => {
  setLang("vi");
  vi.useFakeTimers();
  const descriptor = Object.getOwnPropertyDescriptor(URL, "createObjectURL");
  const revokeDescriptor = Object.getOwnPropertyDescriptor(URL, "revokeObjectURL");
  const create = vi.fn((_blob: Blob): string => "blob:ledger");
  Object.defineProperty(URL, "createObjectURL", { configurable: true, writable: true, value: create });
  Object.defineProperty(URL, "revokeObjectURL", { configurable: true, writable: true, value: vi.fn() });
  const click = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => undefined);
  try {
    const view = renderAt("/quan-ly-tai-chinh", <FinancePage />);
    fireEvent.click(view.getByRole("button", { name: "Xuất CSV" }));
    expect(create).toHaveBeenCalledTimes(1);
    const blob = create.mock.calls[0]![0];
    expect(blob).toBeInstanceOf(Blob);
    expect(blob.type).toBe("text/csv;charset=utf-8");
    expect(click).toHaveBeenCalledTimes(1);
    expect(view.container.querySelector(".cf-status")?.textContent).toBe("Đã tạo tệp CSV giao dịch.");
    vi.runAllTimers();

    create.mockImplementationOnce(() => {
      throw new Error("blocked");
    });
    fireEvent.click(view.getByRole("button", { name: "Xuất CSV" }));
    expect(view.container.querySelector(".cf-status")?.textContent).toBe("Trình duyệt không tạo được tệp CSV. Hãy thử lại.");
  } finally {
    vi.useRealTimers();
    click.mockRestore();
    if (descriptor) Object.defineProperty(URL, "createObjectURL", descriptor);
    else delete (URL as unknown as { createObjectURL?: unknown }).createObjectURL;
    if (revokeDescriptor) Object.defineProperty(URL, "revokeObjectURL", revokeDescriptor);
    else delete (URL as unknown as { revokeObjectURL?: unknown }).revokeObjectURL;
  }
});

test("sample snapshot writing and reading agree with the stored key", () => {
  setLang("en");
  const view = renderAt("/quan-ly-tai-chinh", <FinancePage />);
  const raw = localStorage.getItem(CASHFLOW_STORAGE_KEY);
  expect(raw).toBeTruthy();
  const parsed = JSON.parse(raw!) as { v: number; demo: boolean; entries: unknown[] };
  expect(parsed.v).toBe(1);
  expect(parsed.demo).toBe(true);
  expect(parsed.entries).toHaveLength(sampleLedgerState().entries.length);
  expect(view.getByText("Monthly salary")).toBeTruthy();
});
