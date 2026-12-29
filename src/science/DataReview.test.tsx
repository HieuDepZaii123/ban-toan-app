import { fireEvent, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { renderAt } from "../test/render.tsx";
import { reviewData } from "./dataReview.ts";
import { DataReview } from "./DataReview.tsx";
import { ScienceDesk } from "./ScienceDesk.tsx";

test("matches the wait-time exercise, keeping flagged observations", () => {
  const s = reviewData("1;2;4;5;6;8;10;30")!.stats!;
  expect(s.fences).toEqual({ low: -6, high: 18, q1: 3, q3: 9 });
  expect(s.flagged).toEqual([{ row: 8, value: 30 }]);
  expect(s.mean).toBe(8.25);
  expect(s.median).toBe(5.5);
});

test("preserves cell positions, repeats and zero, ignoring only missing or malformed values", () => {
  const r = reviewData("-2,5\tNA\t0\r\n\r\noops;0;2.5\n")!;
  expect(r.missing).toEqual([2, 4]);
  expect(r.invalid).toEqual([5]);
  expect(r.stats!.frequencies.get(0)).toBe(2);
  expect(r.stats!.sd).toBeCloseTo(Math.sqrt(12.5 / 4));
  expect(reviewData("1;1;1;1;1")!.stats!.flagged).toEqual([]);
  expect(reviewData("4")!.stats!.fences).toBeNull();
  expect(reviewData(" ;invalid")!.stats).toBeNull();
  expect(reviewData("1;".repeat(500))).toBeNull();
});

test("opens on the data analysis route, updates both charts and clears stale results", async () => {
  const path = "/khoa-hoc/du-lieu";
  renderAt(path, <ScienceDesk path={path} />);
  expect(await screen.findByText(/ô 8 \(30\)/)).toBeVisible();
  fireEvent.change(screen.getByLabelText("Dãy số"), { target: { value: "0;;0;bad" } });
  expect(screen.getByText("2/4 ô hợp lệ")).toBeVisible();
  const chart = screen.getByRole("img", { name: "Theo thứ tự nhập" });
  expect(chart.querySelector("path[fill=none]")?.getAttribute("d")).toMatch(/^M[^L]+M/);
  fireEvent.click(screen.getByRole("button", { name: "Tần số" }));
  expect(screen.getByText("2", { selector: ".review-bars b" })).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "Xóa" }));
  expect(screen.queryByText("2/4 ô hợp lệ")).toBeNull();
  expect(screen.getByText("Nhập số để bắt đầu.")).toBeVisible();
});

test("English labels and constant-value plot", () => {
  renderAt("/en/khoa-hoc/du-lieu", <DataReview />);
  fireEvent.change(screen.getByLabelText("Values"), { target: { value: "0;0;0;0" } });
  expect(screen.getByRole("img").innerHTML).not.toMatch(/NaN|Infinity/);
  expect(screen.getByText(/No values outside/)).toBeVisible();
});

test("projects load the right chart, grade reports and preserve the learner's own data", () => {
  renderAt("/khoa-hoc/du-lieu", <DataReview />);
  fireEvent.change(screen.getByLabelText("Dãy số"), { target: { value: "9;8;7" } });
  for (const [i, a, b, choice] of [[1, 5, 6, 1], [2, 39, 5, 0], [3, 8, 12, 1]] as const) {
    fireEvent.click(screen.getByRole("button", { name: new RegExp("Dự án " + i) }));
    expect(screen.getByLabelText("Dãy số")).toHaveAttribute("readonly");
    expect(screen.getByRole("button", { name: "Tần số" })).toHaveAttribute("aria-pressed", String(i === 2));
    const [, first, second] = screen.getAllByRole("textbox");
    expect(first).toHaveValue("");
    fireEvent.change(first!, { target: { value: String(a) } });
    fireEvent.change(second!, { target: { value: String(b) } });
    fireEvent.click(screen.getAllByRole("radio")[1-choice]!);
    fireEvent.click(screen.getByText("Kiểm tra báo cáo"));
    expect(screen.getByRole("status")).toHaveTextContent("kiểm tra lại");
    fireEvent.click(screen.getAllByRole("radio")[choice]!);
    expect(screen.queryByRole("status")).toBeNull();
    fireEvent.click(screen.getByText("Kiểm tra báo cáo"));
    expect(screen.getByRole("status")).toHaveTextContent("Hoàn thành");
  }
  fireEvent.click(screen.getByText("Dữ liệu của bạn"));
  expect(screen.getByLabelText("Dãy số")).toHaveValue("9;8;7");
});

test("braking project plots elapsed seconds and distinguishes position from distance", () => {
  renderAt("/khoa-hoc/du-lieu", <DataReview />);
  fireEvent.click(screen.getByText(/Dự án 4 · Xe phanh/));
  const chart = screen.getByRole("img", { name: "Tọa độ theo thời gian" });
  const positions = [0, 1, 2, 3, 4].map(t => 5 + 12 * t - t ** 2);
  expect(Array.from(chart.querySelectorAll("title"), el => el.textContent))
    .toEqual(positions.map((x, t) => t + " s · " + x + " m"));
  const fields = screen.getAllByRole("textbox").slice(1);
  ["32", "6", "36"].forEach((value, i) => fireEvent.change(fields[i]!, { target: { value } }));
  fireEvent.click(screen.getByLabelText("Xe dừng trước vạch."));
  fireEvent.click(screen.getByText("Kiểm tra báo cáo"));
  expect(screen.getByRole("status")).toHaveTextContent("kiểm tra lại");
  fireEvent.change(fields[2]!, { target: { value: "41" } });
  fireEvent.click(screen.getByText("Kiểm tra báo cáo"));
  expect(screen.getByRole("status")).toHaveTextContent("Hoàn thành dự án!");
  expect(screen.getByRole("status")).toHaveTextContent("45 − 41 = 4 m");
});

test("decimal IQR fences include both endpoints but not values beyond them", () => {
  const middle = ";0.1;0.1;0.2;0.2;0.3;0.3;";
  expect(reviewData("-0.2" + middle + "0.6")!.stats!.flagged).toEqual([]);
  expect(reviewData("-0.2001" + middle + "0.6001")!.stats!.flagged.map(p => p.row)).toEqual([1, 8]);
});
