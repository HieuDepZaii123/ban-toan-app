import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { fairDefaults, fairPlan, fabricRows } from "./bookFair.ts";
import { BookFairLab } from "./BookFairLab.tsx";

test("33 cases, three gifts and four books reconcile to the ledger", () => {
  expect(fairPlan(fairDefaults)).toMatchObject({
    n: 33, printing: 312, perItem: 330, sheets: 3, fabric: 240, labour: 396, stall: 150,
    total: 1098, revenue: 1350, balance: 252, books: 4, remainder: 12, ready: 29, finish: 134,
  });
  expect(fairPlan({ ...fairDefaults, gifts: 4 })).toMatchObject({ total: 1194, sheets: 4, books: 2, remainder: 36 });
  expect(fairPlan({ ...fairDefaults, gifts: 0 })).toMatchObject({ printing: 300, screen: 300, perItem: 300 });
  expect(fairPlan({ ...fairDefaults, mixed: false })).toMatchObject({ sheets: 4, capacity: 10 });
  expect(fairPlan({ ...fairDefaults, price: 20 })).toMatchObject({ books: 0, balance: -498, remainder: 0 });
  expect(() => fairPlan({ ...fairDefaults, bookPrice: 0 })).toThrow(RangeError);
});

test("layouts fit the fabric and cover the order with the fewest sheets for each layout", () => {
  for (const mixed of [false, true]) {
    const rows = fabricRows(mixed);
    expect(rows.reduce((sum, row) => sum + row.height, 0)).toBeLessThanOrEqual(70);
    for (const row of rows) {
      expect(row.width * row.height).toBe(600);
      expect(row.width * row.count).toBeLessThanOrEqual(100);
    }
    for (let sales = 1; sales <= 60; sales++) {
      const { sheets, capacity, n } = fairPlan({ ...fairDefaults, sales, mixed });
      expect(capacity * sheets).toBeGreaterThanOrEqual(n);
      expect(capacity * (sheets - 1)).toBeLessThan(n);
    }
  }
});

test("compare the schedule with consecutive handoffs, including ties and exact deadlines", () => {
  for (const sewing of [1, 4, 8]) for (const packing of [1, 2, 4, 8]) {
    for (const minutes of [0, 6, 30, 120, 134, 135]) {
      let finish = 0;
      let ready = 0;
      for (let i = 1; i <= 33; i++) {
        finish = Math.max(i * sewing, finish) + packing;
        if (finish <= minutes) ready++;
      }
      expect(fairPlan({ ...fairDefaults, minutes, sewing, packing })).toMatchObject({ finish, ready });
    }
  }
});

test("chapters share a live order across changes, languages and reset", () => {
  const { rerender } = render(<BookFairLab lang="vi" />);
  const click = (name: RegExp) => fireEvent.click(screen.getByRole("button", { name }));
  click(/Thử bỏ ba/);
  expect(screen.getByText(/Hai cách bằng giá/)).toBeVisible();
  click(/Thêm ba túi/);
  click(/2. Cắt vải/);
  expect(screen.getByRole("img", { name: /Sơ đồ cắt vải 100 × 70 cm · 5 \+ 3 \+ 3/ })).toBeVisible();
  expect(screen.getByText("100 cm")).not.toHaveAttribute("transform");
  expect(screen.getByText("70 cm")).toHaveAttribute("transform", expect.stringContaining("rotate"));
  click(/Xếp cùng chiều/);
  expect(screen.getByText(/10 miếng mỗi tấm/)).toHaveTextContent("320.000");
  click(/Xoay hai hàng/);
  click(/3. Giao hàng/);
  expect(screen.getByText(/Kịp 29\/33/)).toBeVisible();
  click(/Bắt đầu sớm/);
  expect(screen.getByText(/Kịp 33\/33/)).toHaveTextContent("Dư 1 phút");
  click(/Chuyện tiếp theo/);
  expect(screen.getByText(/Mua được 4 cuốn/)).toBeVisible();
  click(/Nếu tặng thêm/);
  expect(screen.getByText(/Mua được 2 cuốn/)).toHaveTextContent("36.000");
  rerender(<BookFairLab lang="en" />);
  expect(screen.getByText(/You can buy 2 books/)).toHaveTextContent("36,000");
  click(/Reset order/);
  expect(screen.getByText(/You can buy 4 books/)).toHaveTextContent("12,000");
  fireEvent.change(screen.getByRole("slider", { name: /Case price/ }), { target: { value: "20" } });
  expect(screen.getByText(/Costs exceed sales by/)).toHaveTextContent("498,000");
});

test("the time trial offers only the minutes left before the 240-minute limit", () => {
  render(<BookFairLab lang="vi" />);
  const click = (name: RegExp) => fireEvent.click(screen.getByRole("button", { name }));
  click(/3\. Giao hàng/);
  const slider = () => screen.getByRole("slider", { name: /Số phút có sẵn/ }) as HTMLInputElement;
  fireEvent.change(slider(), { target: { value: "230" } });
  const trial = screen.getByRole("button", { name: /Bắt đầu sớm hơn 10 phút/ });
  expect(trial).toBeEnabled();
  fireEvent.click(trial);
  expect(slider().value).toBe("240");
  expect(screen.getByRole("button", { name: /Đã ở mức tối đa 240 phút/ })).toBeDisabled();
  expect(screen.getByText(/Kịp 33\/33/)).toHaveTextContent("Dư 106 phút");
});

test("the pickup can be checked to the minute on both sides of the deadline", () => {
  const { rerender } = render(<BookFairLab lang="vi" />);
  fireEvent.click(screen.getByRole("button", { name: /3\. Giao hàng/ }));
  const slider = screen.getByRole("slider", { name: /Số phút có sẵn/ });
  expect(slider).toHaveAttribute("step", "1");
  fireEvent.change(slider, { target: { value: "133" } });
  expect(screen.getByText("Kịp 32/33 túi. Thiếu 1 phút.")).toBeVisible();
  fireEvent.change(slider, { target: { value: "134" } });
  expect(screen.getByText("Kịp 33/33 túi. Vừa đúng giờ.")).toBeVisible();
  rerender(<BookFairLab lang="en" />);
  expect(screen.getByText("33/33 ready. Exactly on time.")).toBeVisible();
  fireEvent.change(slider, { target: { value: "135" } });
  expect(screen.getByText("33/33 ready. 1 minute to spare.")).toBeVisible();
});

test("fabric question tracks all paid and free cases, including a single case", () => {
  const { rerender } = render(<BookFairLab lang="vi" />);
  fireEvent.change(screen.getByRole("slider", { name: "Túi bán" }), { target: { value: "60" } });
  fireEvent.click(screen.getByRole("button", { name: /2\. Cắt vải/ }));
  expect(screen.getByRole("heading", { level: 4 })).toHaveTextContent("63 túi");
  fireEvent.change(screen.getByRole("slider", { name: "Túi tặng" }), { target: { value: "0" } });
  expect(screen.getByRole("heading", { level: 4 })).toHaveTextContent("60 túi");
  rerender(<BookFairLab lang="en" />);
  fireEvent.change(screen.getByRole("slider", { name: "Paid cases" }), { target: { value: "1" } });
  expect(screen.getByRole("heading", { level: 4 })).toHaveTextContent("for 1 case?");
});

test("next story and read again focus the incoming chapter, not the button at the bottom", () => {
  render(<BookFairLab lang="vi" />);
  for (let i = 0; i < 4; i++) {
    const next = screen.getByRole("button", { name: /Chuyện tiếp theo|Đọc lại từ đầu/ });
    next.focus();
    fireEvent.click(next);
    expect(screen.getByRole("heading", { level: 3 })).toHaveFocus();
  }
  expect(screen.getByText("Ba chiếc túi không ghi tên")).toHaveFocus();
});

test("only suggest moving pickup when the order fits within the time control", () => {
  const { rerender } = render(<BookFairLab lang="vi" />);
  expect(screen.getByRole("status")).toHaveTextContent("Thử chỉnh giờ");
  fireEvent.change(screen.getByRole("slider", { name: "Túi bán" }), { target: { value: "60" } });
  fireEvent.click(screen.getByRole("button", { name: /3\. Giao hàng/ }));
  fireEvent.change(screen.getByRole("slider", { name: "Số phút có sẵn" }), { target: { value: "240" } });
  expect(screen.getByRole("status")).toHaveTextContent("254 phút, vượt giới hạn 240 phút");
  expect(screen.getByText(/Kịp 59\/63/)).toHaveTextContent("Thiếu 14 phút");
  fireEvent.click(screen.getByRole("button", { name: /4\. Mua sách/ }));
  expect(screen.getByText(/14 cuốn sách nếu giao đủ đơn/)).toBeVisible();
  rerender(<BookFairLab lang="en" />);
  expect(screen.getByRole("status")).toHaveTextContent("Try fewer cases");
  fireEvent.change(screen.getByRole("slider", { name: "Paid cases" }), { target: { value: "56" } });
  expect(screen.queryByRole("status")).not.toBeInTheDocument();
});
