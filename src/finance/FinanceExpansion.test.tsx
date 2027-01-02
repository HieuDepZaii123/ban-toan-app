import { fireEvent, render, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { BusinessAnalysis } from "./BusinessAnalysis.tsx";
import { SavingsPlanner } from "./SavingsPlanner.tsx";

test("business scenario updates reports, catches overcollection and resets", () => {
  const view = render(<BusinessAnalysis lang="vi" />);
  fireEvent.change(view.getByLabelText("Thu hồi công nợ"), { target: { value: "20" } });
  const cashRow = view.getByRole("rowheader", { name: "Tiền cuối kỳ" }).closest("tr")!;
  expect(within(cashRow).getByText("121")).toBeTruthy();
  fireEvent.change(view.getByLabelText("Thu hồi công nợ"), { target: { value: "21" } });
  expect(view.queryByRole("table")).toBeNull();
  expect(view.getByLabelText("Thu hồi công nợ").getAttribute("aria-invalid")).toBe("true");
  fireEvent.click(view.getByRole("button", { name: "Đặt lại kịch bản" }));
  expect(view.getByRole("table")).toBeTruthy();
  fireEvent.change(view.getByLabelText("Mua tồn kho bằng tiền"), { target: { value: "200" } });
  expect(view.getByText(/Kịch bản thiếu tiền mặt/)).toBeTruthy();
});

test("English business labels and decimal comma inputs work", () => {
  const view = render(<BusinessAnalysis lang="en" />);
  fireEvent.change(view.getByLabelText("Collect receivables"), { target: { value: "1,5" } });
  const cashRow = view.getByRole("rowheader", { name: "Closing cash" }).closest("tr")!;
  expect(within(cashRow).getByText("102.5")).toBeTruthy();
});

test("savings validates horizon, accepts decimal comma and reacts to ledger props", () => {
  const view = render(<SavingsPlanner lang="vi" surplus={5.1} hasEntries cashShortfall />);
  expect(view.getByText(/Sổ vẫn có lúc âm quỹ/)).toBeTruthy();
  fireEvent.change(view.getByLabelText("Thời hạn (tháng)"), { target: { value: "1.5" } });
  expect(view.getByText("Nhập số tháng nguyên từ 1 đến 600.")).toBeTruthy();
  expect(view.queryByText("Cần góp mỗi tháng")).toBeNull();
  fireEvent.change(view.getByLabelText("Thời hạn (tháng)"), { target: { value: "24" } });
  fireEvent.change(view.getByLabelText("Lãi suất danh nghĩa (%/năm)"), { target: { value: "0" } });
  fireEvent.change(view.getByLabelText("Lạm phát giả định (%/năm)"), { target: { value: "0" } });
  fireEvent.change(view.getByLabelText("Đã dành riêng cho mục tiêu (triệu đồng)"), { target: { value: "10,0" } });
  expect(view.getByText("3,75 triệu đồng")).toBeTruthy();
  view.rerender(<SavingsPlanner lang="vi" surplus={-1} hasEntries cashShortfall={false} />);
  expect(view.getByText(/còn thiếu 4,75 triệu/)).toBeTruthy();
  view.rerender(<SavingsPlanner lang="en" surplus={0} hasEntries={false} cashShortfall={false} />);
  expect(view.getByText("Add ledger entries to compare monthly affordability.")).toBeTruthy();
  expect(view.getByText("3.75 million VND")).toBeTruthy();
});
