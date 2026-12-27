import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { RouteProvider } from "../lib/route.tsx";
import { Recall } from "./Recall.tsx";
import { RecallList } from "./RecallList.tsx";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2026,11,31,22));
  window.history.replaceState(null, "", "/");
  Object.assign(HTMLDialogElement.prototype, {
    showModal(this: HTMLDialogElement) { this.open = true; },
    close(this: HTMLDialogElement) { this.open = false; },
  });
});
afterEach(() => {
  vi.useRealTimers();
  localStorage.removeItem("ban-toan.recall.v1");
});

function lesson() {
  return render(<RouteProvider><Recall path="/kien-thuc/8/pitago" title="Pitago" titleEn="Pythagoras"
    answer="Quy tắc" trap="Lỗi hay gặp" example="Đề ví dụ" solution="Kết quả mẫu" /></RouteProvider>);
}
const click = (name: RegExp) => fireEvent.click(screen.getByRole("button", {name}));

test.each([[1,/Mai ôn/],[3,/3 ngày/],[7,/7 ngày/]] as const)("review after %i calendar days", (days, label) => {
  const page = lesson();
  click(/Tự kiểm tra/);
  expect(screen.queryByText("Quy tắc")).toBeNull();
  fireEvent.change(screen.getByLabelText(/Nháp/),{target:{value:"private draft"}});
  click(/Đối chiếu/);
  expect(screen.getByText("Lỗi hay gặp")).toBeTruthy();
  fireEvent.change(screen.getByLabelText(/Lần sau em/),{target:{value:"kiểm tra góc"}});
  click(label);
  expect(localStorage.getItem("ban-toan.recall.v1")).not.toContain("private draft");
  page.unmount();
  window.history.replaceState(null, "", "/en/");
  vi.setSystemTime(new Date(2027,0,days,0));
  const home = render(<RouteProvider><RecallList /></RouteProvider>);
  expect(screen.getByText(/1 due/)).toBeTruthy();
  expect(screen.getByRole("link").getAttribute("href")).toBe("/en/kien-thuc/8/pitago");
  home.unmount();
  lesson();
  click(/Test yourself/);
  click(/Check against/);
  expect(screen.getByDisplayValue("kiểm tra góc")).toBeTruthy();
  click(/Remove date/);
  expect(localStorage.getItem("ban-toan.recall.v1")).toBe("[]");
});

test("storage failure keeps the note editable", () => {
  lesson();
  click(/Tự kiểm tra/);
  click(/Đối chiếu/);
  vi.spyOn(Storage.prototype,"setItem").mockImplementation(() => { throw new Error("quota"); });
  click(/Mai ôn/);
  expect(screen.getByRole("alert").textContent).toContain("Không lưu");
  expect(screen.getByRole("dialog")).toBeTruthy();
});

test("review list shows plain titles at once and formula titles with KaTeX", async () => {
  vi.useRealTimers();
  localStorage.setItem("ban-toan.recall.v1", JSON.stringify([
    { path: "/t/quadratic", title: "Hàm số bậc hai", due: 0, note: "" },
    { path: "/t/exp", title: "Mũ $a^x$", due: 0, note: "" },
  ]));
  const { container } = render(<RouteProvider><RecallList /></RouteProvider>);
  expect(screen.getByText("Hàm số bậc hai")).toBeTruthy();
  await vi.waitFor(() => expect(container.querySelector(".katex")).toBeTruthy());
});
