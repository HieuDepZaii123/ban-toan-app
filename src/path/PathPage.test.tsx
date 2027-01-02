import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { fakeServer, renderAt } from "../test/render.tsx";
import { LICENSE_KEY } from "../premium/license.ts";
import { PathPage } from "../pages/PathPage.tsx";
import { REVIEW_KEY } from "../thpt/review.ts";
import { DAY, dayKey, FREE_DAYS, PATH_KEY, readPath } from "./path.ts";

const KEY = `bt_${"k".repeat(40)}`;
const examIn = (days: number) => dayKey(Date.now() + days * DAY);

beforeEach(() => {
  setLang("en");
  localStorage.clear();
});

function saved() {
  return readPath(JSON.parse(localStorage.getItem(PATH_KEY) || "null"));
}

function tier(name: "pro" | "plus") {
  localStorage.setItem(LICENSE_KEY, KEY);
  fakeServer({ "GET /api/premium/status": () => ({ body: { active: true, premiumUntil: Date.now() + 30 * DAY, tier: name } }) });
}

describe("lộ trình riêng", () => {
  test("lấy lớp và ngày thi đã nhập ở Hôm nay", async () => {
    localStorage.setItem("bt-today-plan", JSON.stringify({ grade: "12", exam: examIn(60) }));
    const user = userEvent.setup();
    renderAt("/lo-trinh", <PathPage />);
    expect(await screen.findByText(/^Grade 12 · exam .* · 20 min a day$/)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Start with a 12-question check" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Change" }));
    expect(screen.getByRole("button", { name: "Grade 12" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByLabelText("Exam day")).toHaveValue(examIn(60));
  });

  test("kiểm tra đầu vào xong thì có bản đồ mạnh yếu và việc hôm nay; bản miễn phí thấy bảy ngày", async () => {
    localStorage.setItem("bt-today-plan", JSON.stringify({ grade: null, exam: examIn(60) }));
    const user = userEvent.setup();
    renderAt("/lo-trinh", <PathPage />);
    await user.click(await screen.findByRole("button", { name: "Grade 12" }));
    await user.click(screen.getByRole("button", { name: "Start the check" }));
    expect(screen.getByText(/Placement check · question 1 of 12/)).toBeInTheDocument();
    for (let i = 0; i < 12; i += 1) await user.click(screen.getByRole("button", { name: "I don't know this one" }));
    const state = saved();
    expect(state.diag!.done).not.toBeNull();
    expect(state.rows.filter((row) => row.m === "d")).toHaveLength(12);
    expect(screen.getByRole("heading", { name: "What to do today" })).toBeInTheDocument();
    expect(screen.getByText(/12 of 20 topics measured/)).toBeInTheDocument();
    expect(screen.getAllByText("Weak · 33%").length).toBeGreaterThan(0);
    expect(screen.getByText(`${60 - FREE_DAYS} more days are in your path to exam day.`)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "See Pro" })).toHaveAttribute("href", "/nang-cap?goi=pro");
    expect(screen.getByRole("button", { name: "Retake the placement check" })).toBeInTheDocument();
  });

  test("làm bài hôm nay: câu sai vào Ôn lỗi sai, xong thì lộ trình lập lại", async () => {
    localStorage.setItem("bt-today-plan", JSON.stringify({ grade: "12", exam: examIn(40) }));
    const user = userEvent.setup();
    renderAt("/lo-trinh", <PathPage />);
    await user.click(await screen.findByRole("button", { name: "Skip, show the path now" }));
    await user.click(screen.getByRole("button", { name: "Start" }));
    for (let i = 0; i < 5; i += 1) {
      await user.click(within(screen.getByRole("group", { name: "Choices" })).getAllByRole("button")[0]!);
      await user.click(screen.getByRole("button", { name: i < 4 ? "Next question" : "See the result" }));
    }
    expect(screen.getByText(/Your path has been re-planned from this/)).toBeInTheDocument();
    const rows = saved().rows.filter((row) => row.m === "p");
    expect(rows).toHaveLength(5);
    const wrong = rows.filter((row) => !row.ok).length;
    const review = JSON.parse(localStorage.getItem(REVIEW_KEY) || "{\"cards\":[]}") as { cards: unknown[] };
    expect(review.cards).toHaveLength(wrong);
    await user.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("button", { name: "Start" })).not.toBeInTheDocument();
  });

  test("gói Pro thấy trọn lịch tới ngày thi", async () => {
    tier("pro");
    localStorage.setItem("bt-today-plan", JSON.stringify({ grade: "12", exam: examIn(90) }));
    renderAt("/lo-trinh", <PathPage />);
    expect(await screen.findByText(/The weeks after, up to exam day/)).toBeInTheDocument();
    expect(screen.queryByText(/more days are in your path/)).not.toBeInTheDocument();
  });

  test("gói Plus vẫn thấy bảy ngày, có thêm ôn lỗi sai trong việc hôm nay", async () => {
    tier("plus");
    localStorage.setItem("bt-today-plan", JSON.stringify({ grade: "12", exam: examIn(90) }));
    localStorage.setItem(PATH_KEY, JSON.stringify({ minutes: 40 }));
    renderAt("/lo-trinh", <PathPage />);
    expect(await screen.findByText("Mistake review due today")).toBeInTheDocument();
    expect(screen.getByText(/more days are in your path to exam day/)).toBeInTheDocument();
  });

  test("người mới thấy lợi ích, cách chạy và phần nào miễn phí", async () => {
    localStorage.setItem("bt-today-plan", JSON.stringify({ grade: "12", exam: examIn(60) }));
    renderAt("/lo-trinh", <PathPage />);
    const about = await screen.findByRole("region", { name: "About your path" });
    expect(within(about).getByRole("heading", { name: "How the path helps you" })).toBeInTheDocument();
    expect(within(about).getByText("Know what to do each day")).toBeInTheDocument();
    expect(within(about).getByText("Remember longer than cramming")).toBeInTheDocument();
    expect(within(about).getAllByRole("listitem").length).toBeGreaterThanOrEqual(13);
    expect(within(about).getByText("Free · your plan")).toBeInTheDocument();
    expect(within(about).getByRole("link", { name: "See Pro" })).toHaveAttribute("href", "/nang-cap?goi=pro");
  });

  test("gói Pro thấy gói của mình, không có lời mời nâng cấp", async () => {
    tier("pro");
    localStorage.setItem("bt-today-plan", JSON.stringify({ grade: "12", exam: examIn(60) }));
    renderAt("/lo-trinh", <PathPage />);
    const about = await screen.findByRole("region", { name: "About your path" });
    expect(await within(about).findByText("Pro and Premium · your plan")).toBeInTheDocument();
    expect(within(about).queryByRole("link", { name: "See Pro" })).not.toBeInTheDocument();
  });

  test("người đã có kết quả thấy phần giới thiệu gọn lại, mở ra khi bấm", async () => {
    localStorage.setItem("bt-today-plan", JSON.stringify({ grade: "12", exam: examIn(60) }));
    const user = userEvent.setup();
    renderAt("/lo-trinh", <PathPage />);
    await user.click(await screen.findByRole("button", { name: "Start the check" }));
    for (let i = 0; i < 12; i += 1) await user.click(screen.getByRole("button", { name: "I don't know this one" }));
    expect(screen.queryByRole("region", { name: "About your path" })).not.toBeInTheDocument();
    expect(screen.getByText(/Solid: 75% and up/)).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "How the path helps you" })).not.toBeInTheDocument();
    await user.click(screen.getByText("How the path helps you, and how it works"));
    expect(await screen.findByRole("heading", { name: "How the path helps you" })).toBeInTheDocument();
  });

  test("đổi ngày thi ở đây thì trang Hôm nay cũng đổi", async () => {
    const user = userEvent.setup();
    renderAt("/lo-trinh", <PathPage />);
    await user.click(await screen.findByRole("button", { name: "Grade 11" }));
    expect(JSON.parse(localStorage.getItem("bt-today-plan")!)).toMatchObject({ grade: "11" });
    expect(screen.getByText(/Bàn Toán plans four weeks ahead/)).toBeInTheDocument();
  });
});
