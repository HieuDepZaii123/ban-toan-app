import { fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { setLang } from "../../lib/store.ts";
import { saveInterfaceLanguage } from "../../ui/interfaceLanguage.ts";
import { renderAt } from "../../test/render.tsx";
import { ScienceStudy } from "../ScienceStudy.tsx";
import { scienceLessons } from "../lessons.ts";
import { FinancePractice } from "./FinancePractice.tsx";
import { translator } from "./copy.ts";
import french from "../../content/i18n/fr/science.json";
import japanese from "../../content/i18n/ja/science.json";

afterEach(() => saveInterfaceLanguage("en"));

function enter(name: string, value: string) {
  fireEvent.change(screen.getByRole("textbox", { name }), { target: { value } });
}
function press(name: string) {
  fireEvent.click(screen.getByRole("button", { name }));
}

test("the finance page keeps the worksheet while switching lesson levels", () => {
  setLang("vi");
  const { container } = renderAt("/khoa-hoc/tai-chinh", <ScienceStudy id="tai-chinh" />);
  const panel = within(screen.getByRole("region", { name: "Tài chính ứng dụng" }));
  const input = panel.getByRole("textbox", { name: "Góp cuối tháng" });
  fireEvent.change(input, { target: { value: "4,8" } });
  fireEvent.click(screen.getByRole("tab", { name: "Nâng cao" }));
  expect(input).toHaveValue("4,8");
  expect(container.querySelector(".af")).toBeVisible();
  expect(container.querySelector(".katex-error")).toBeNull();
});

test("the new worksheet is limited to the finance topic", () => {
  setLang("en");
  render(<ScienceStudy id="kinh-te" />);
  expect(screen.queryByRole("heading", { name: "Applied finance" })).toBeNull();
});

test.each(["vi", "en"] as const)("each %s level has the applied exercise with an independent hint and solution", lang => {
  setLang(lang);
  const vi = lang === "vi";
  render(<ScienceStudy id="tai-chinh" />);
  const levels = within(screen.getByRole("tablist", { name: vi ? "Mức bài" : "Lesson level" })).getAllByRole("tab");
  (["basic", "exam", "adv"] as const).forEach((level, i) => {
    fireEvent.click(levels[i]!);
    const layer = scienceLessons["tai-chinh"][level];
    const item = layer.extraDrills![1]!;
    const steps = vi ? item.steps : item.stepsEn!;
    const answer = vi ? item.answer : item.answerEn!;
    expect(answer).toContain((vi ? ["38.800", "2.488", "−2,5"] : ["38,800", "2,488", "−2.5"])[i]!);
    const group = within(screen.getByRole("group", { name: vi ? "Bài luyện 3" : "Practice 3" }));
    expect(group.getByText(vi ? item.q : item.qEn!, { exact: false })).toBeVisible();
    fireEvent.click(group.getByRole("button", { name: vi ? "Gợi ý" : "Hint" }));
    expect(group.getByText(steps[0]!)).toBeVisible();
    expect(group.queryByText(steps[1]!)).toBeNull();
    fireEvent.click(group.getByRole("button", { name: vi ? "Lời giải" : "Solution" }));
    expect(group.getByText(answer, { exact: false })).toBeVisible();
    fireEvent.click(group.getByRole("button", { name: vi ? "Ẩn lời giải" : "Hide solution" }));
    expect(group.queryByText(steps[0]!)).toBeNull();
    const texts = [layer.bitsEn!.at(-1)!, item.qEn!, ...item.stepsEn!, item.answerEn!];
    for (const dictionary of [french, japanese]) for (const key of texts)
      expect((dictionary as Record<string, string>)[key]).toBeTruthy();
  });
}, 20000);

test.each(["vi", "en", "fr", "ja"] as const)("all %s scenarios expose labelled fields, graphs and calculation steps", locale => {
  const t = translator(locale);
  const { container } = render(<FinancePractice locale={locale} />);
  for (const key of ["savings", "debt", "project"] as const) {
    press(t(key));
    expect(screen.getByRole("button", { name: t(key) })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("img").getAttribute("aria-label")).toContain(t("unit"));
    expect(container.querySelectorAll(".af-field input").length).toBeGreaterThanOrEqual(4);
    for (const field of container.querySelectorAll(".af-field input")) expect(field).toHaveAccessibleName();
    const method = screen.getByText(t("method")).closest("details")!;
    if (!method.open) fireEvent.click(screen.getByText(t("method")));
    expect(within(method).getByRole("link")).toHaveAttribute("href", expect.stringMatching(/^https:\/\//));
    expect(container.textContent).not.toMatch(/\{\d\}|NaN|undefined|Infinity|�/);
  }
});

test("savings update in real time, edit both decimal styles, apply the minimum and reset", () => {
  render(<FinancePractice locale="vi" />);
  expect(screen.getByText(/Còn thiếu 4,08/)).toBeVisible();
  expect(screen.getByText(/Còn thiếu 4,08/)).toHaveClass("af-warn");
  expect(screen.getByText("2,561")).toBeVisible();
  press("Thử mức góp tối thiểu");
  expect(screen.getByLabelText("Góp cuối tháng")).toHaveValue("2,561");
  expect(screen.getByText(/^Đủ học phí/)).toBeVisible();
  expect(screen.getByText(/^Đủ học phí/)).toHaveClass("af-good");
  enter("Lãi gửi (%/năm)", "0");
  enter("Tăng giá (%/năm)", "0");
  enter("Học phí hôm nay", "70");
  enter("Góp cuối tháng", "2.5");
  expect(screen.getByText("Số dư vừa đủ trả học phí.")).toBeVisible();
  expect(screen.getByText("Số dư vừa đủ trả học phí.")).toHaveClass("af-good");
  const slider = screen.getByRole("slider");
  fireEvent.change(slider, { target: { value: "2" } });
  expect(slider.getAttribute("aria-valuetext")).toContain("Số dư 15");
  press("Thu gọn");
  expect(screen.queryByRole("slider")).toBeNull();
  press("Mở bảng tính");
  expect(screen.getByLabelText("Góp cuối tháng")).toHaveValue("2.5");
  press("Khôi phục ví dụ");
  expect(screen.getByLabelText("Góp cuối tháng")).toHaveValue("2,4");
});

test("no stale result for blank, out-of-range or non-decimal input, with errors linked to fields", () => {
  render(<FinancePractice locale="en" />);
  for (const invalid of ["0", "", "361", "0x10", "1.5"]) {
    enter("Months", invalid);
    expect(screen.getByRole("alert")).toBeVisible();
    expect(screen.getByLabelText("Months")).toHaveAccessibleDescription("Enter 1–360 whole months.");
    expect(screen.queryByRole("img")).toBeNull();
    expect(screen.queryByText("Cash flows and CSV download")).toBeNull();
  }
  press("Loan repayments");
  enter("Monthly limit", "5,15");
  press("Saving for tuition");
  expect(screen.getByLabelText("Months")).toHaveValue("1.5");
  press("Restore example");
  press("Loan repayments");
  expect(screen.getByLabelText("Monthly limit")).toHaveValue("5,15");
});

test("loans expose a single month, a zero rate and the detailed schedule for both options", async () => {
  render(<FinancePractice locale="en" />);
  press("Loan repayments");
  expect(screen.getByText(/Level payments fit. Equal principal exceeds the limit for 2/)).toBeVisible();
  fireEvent.click(screen.getByText("Cash flows and CSV download"));
  const table = await screen.findByRole("table");
  expect(within(table).getAllByRole("row")).toHaveLength(13);
  expect(table).toHaveTextContent("10.661855");
  press("Equal principal");
  expect(table).toHaveTextContent("11.2");
  const download = screen.getByRole("link", { name: "Download CSV" });
  expect(decodeURIComponent(download.getAttribute("href")!)).toContain("Equal principal · Payment");
  enter("Loan rate (% p.a.)", "0");
  enter("Months", "1");
  expect(screen.queryByRole("slider")).toBeNull();
  expect(screen.getByText(/Total interest is the same/)).toBeVisible();
  expect(within(table).getAllByRole("row")).toHaveLength(2);
  expect(screen.getByRole("img").outerHTML).not.toMatch(/NaN|Infinity/);
});

test("negative cash flows, terminal year changes, and indexed errors are reversible", () => {
  render(<FinancePractice locale="en" />);
  press("Project appraisal");
  expect(screen.getByText("Base NPV").parentElement).toHaveTextContent("17.57");
  expect(screen.getByText("Reduced-inflow NPV").parentElement).toHaveTextContent("-8.85");
  press("Remove last year");
  press("Remove last year");
  enter("Year 1", "55");
  enter("Year 2", "−12,1");
  enter("Initial outlay", "100");
  enter("Net resale value", "84.7");
  expect(screen.getByText(/just break even/)).toBeVisible();
  enter("Inflow cut (%)", "25");
  expect(screen.getByText(/shortfall of 2.5/)).toBeVisible();
  enter("Year 2", "");
  expect(screen.getByLabelText("Year 2")).toHaveAttribute("aria-invalid", "true");
  press("Remove last year");
  expect(screen.getByRole("button", { name: "Remove last year" })).toBeDisabled();
  expect(screen.queryByRole("alert")).toBeNull();
  press("Add year");
  expect(screen.getByLabelText("Year 2")).toHaveValue("");
  for (let i = 2; i < 12; i++) press("Add year");
  expect(screen.getByRole("button", { name: "Add year" })).toBeDisabled();
  expect(screen.getByLabelText("Year 4")).toHaveValue("45");
});

test("six numerical checkpoints grade independently and reject stale answers after changes", () => {
  render(<FinancePractice locale="vi" />);
  fireEvent.click(screen.getByText("Tự kiểm tra theo số vừa nhập"));
  const tasks = [
    ["Tích lũy học phí", "12,45", "8,78"],
    ["Lịch trả nợ", "0.2", "10,10"],
    ["Đánh giá dự án", "36,2", "−13,85"],
  ];
  for (const [mode, first, second] of tasks) {
    press(mode!);
    const [q1, q2] = screen.getAllByRole("form").map(x => within(x));
    expect(q1!.getByLabelText("Đáp án câu 1")).toHaveValue("");
    fireEvent.click(q1!.getByText("Kiểm tra"));
    expect(q1!.getByRole("status")).toHaveTextContent("Nhập một số");
    enter("Đáp án câu 1", "0x10");
    fireEvent.click(q1!.getByRole("button"));
    expect(q1!.getByRole("status")).toHaveTextContent("Chưa đúng");
    for (const [i, answer] of [first!, second!].entries()) {
      const q = [q1!, q2!][i]!;
      enter("Đáp án câu " + (i + 1), answer);
      fireEvent.click(q.getByRole("button"));
      expect(q.getByRole("status")).toHaveTextContent("Đúng rồi.");
      fireEvent.click(q.getByText("Xem gợi ý"));
      const solution = q.getByText("Xem cách giải");
      expect(solution.closest("details")!.open).toBe(false);
      fireEvent.click(solution);
      expect(solution.closest("details")!).toHaveTextContent("≈");
    }
  }
  press("Tích lũy học phí");
  expect(screen.getByLabelText("Đáp án câu 1")).toHaveValue("12,45");
  enter("Góp cuối tháng", "3,5");
  expect(screen.getByLabelText("Đáp án câu 1")).toHaveValue("");
  expect(screen.queryByText("Đúng rồi.")).toBeNull();
});

test("practice cases use the lesson numbers and restore custom entries, attempts and slider defaults", () => {
  render(<FinancePractice locale="vi" />);
  enter("Góp cuối tháng", "2,5");
  fireEvent.click(screen.getByText("Tự kiểm tra theo số vừa nhập"));
  enter("Đáp án câu 1", "12,55");
  fireEvent.click(within(screen.getAllByRole("form")[0]!).getByText("Kiểm tra"));
  expect(screen.getByText("Đúng rồi.")).toBeVisible();
  press("Thử bài Cơ bản");
  expect(screen.getByLabelText("Đáp án câu 1")).toHaveValue("");
  expect(screen.getByText(/Còn thiếu 0,0388/)).toBeVisible();
  expect(screen.getByText(/16,3014.*0,0014/)).toBeVisible();
  enter("Góp cuối tháng", "3");
  press("Khôi phục ví dụ");
  expect(screen.getByLabelText("Góp cuối tháng")).toHaveValue("2");
  expect(screen.getByRole("slider")).toHaveValue("2");
  press("Lịch trả nợ");
  press("Thử bài Chuẩn thi");
  expect(screen.getByText(/vượt trần trong 1 tháng đầu.*0,002488/)).toBeVisible();
  press("Đánh giá dự án");
  press("Thử bài Nâng cao");
  expect(screen.getByText("20%")).toBeVisible();
  expect(screen.getByText("NPV khi giảm thu").parentElement).toHaveTextContent("-2,5");
  press("Tích lũy học phí");
  press("Quay lại số liệu của tôi");
  expect(screen.getByLabelText("Góp cuối tháng")).toHaveValue("2,5");
  expect(screen.getByLabelText("Đáp án câu 1")).toHaveValue("12,55");
  expect(screen.getByText("Đúng rồi.")).toBeVisible();
  expect(screen.getByRole("slider")).toHaveValue("24");
});

test("experiment buttons try a sufficient budget and probe both sides of break-even", () => {
  render(<FinancePractice locale="vi" />);
  press("Lịch trả nợ");
  press("Thử trần 11,2 triệu");
  expect(screen.getByLabelText("Trần trả mỗi tháng")).toHaveValue("11,2");
  expect(screen.getByText(/Cả hai lịch đều nằm/)).toBeVisible();
  expect(screen.getByRole("button", { name: "Thử trần 11,2 triệu" })).toHaveAttribute("aria-pressed", "true");
  enter("Số tiền vay", "100000");
  enter("Số tháng", "1");
  expect(screen.getByText(/vượt giới hạn ô nhập/)).toBeVisible();
  expect(screen.queryByRole("button", { name: /^Thử trần/ })).toBeNull();
  press("Đánh giá dự án");
  press("Thử giảm 13%");
  expect(screen.getByText(/dự án vẫn dư/)).toBeVisible();
  press("Thử giảm 14%");
  expect(screen.getByText(/Giảm thu làm dự án thiếu/)).toBeVisible();
  press("Thử bài Nâng cao");
  press("Thử giảm 20%");
  expect(screen.getByText(/vừa đủ bù vốn/)).toBeVisible();
  press("Thử giảm 21%");
  expect(screen.getByText(/Giảm thu làm dự án thiếu 0,5/)).toBeVisible();
});

test("learner rounding and the revealed answer agree at exact half cents", () => {
  render(<FinancePractice locale="en" />);
  enter("Starting balance", "1");
  enter("Monthly deposit", "0");
  fireEvent.click(screen.getByText("Check your own figures"));
  const form = within(screen.getAllByRole("form")[0]!);
  enter("Answer 1", "1.005");
  fireEvent.click(form.getByText("Check"));
  expect(form.getByRole("status")).toHaveTextContent("Try again");
  enter("Answer 1", "1.01");
  fireEvent.click(form.getByText("Check"));
  expect(form.getByRole("status")).toHaveTextContent("Correct.");
  fireEvent.click(form.getByText("Show working"));
  expect(form.getByText("1.01")).toBeVisible();
});
