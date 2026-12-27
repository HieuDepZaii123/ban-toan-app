import { fireEvent, render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { ScienceStudy } from "./ScienceStudy.tsx";

test.each(["tai-chinh", "dinh-gia", "ke-toan", "cau-truc-von"] as const)("lookup in %s", id => {
  setLang("vi");
  render(<ScienceStudy id={id} />);
  fireEvent.click(screen.getByText("Tra cứu thuật ngữ tài chính"));
  const input = screen.getByRole("searchbox");
  const search = (value: string) => fireEvent.change(input, {target: {value}});
  search("don bay");
  expect(screen.getByText("Đòn bẩy tài chính")).toBeVisible();
  search("tax shield");
  expect(screen.getByText(/tiết kiệm 20 tiền thuế/)).toBeVisible();
  search("zzzz");
  expect(screen.getByText(/Không tìm thấy/)).toBeVisible();
  search("");
  expect(screen.getByText("75 thuật ngữ")).toBeVisible();
});

test("English glossary supports punctuation in abbreviations", () => {
  setLang("en");
  render(<ScienceStudy id="dinh-gia" />);
  fireEvent.click(screen.getByText("Financial glossary"));
  fireEvent.change(screen.getByRole("searchbox"), {target: {value: "P/E"}});
  expect(screen.getByText(/Zero EPS/)).toBeVisible();
});

test.each(["vi", "en"] as const)("credit sale separates profit from cash (%s)", lang => {
  setLang(lang);
  render(<ScienceStudy id="dinh-gia" />);
  fireEvent.click(screen.getByText(/Tra cứu thuật ngữ tài chính|Financial glossary/));
  fireEvent.click(screen.getByText(/Thử bán chịu|Try a credit sale/));
  const slider = screen.getByRole("slider", {name: /Khách trả trong tháng|Collected this month/});
  for (const paid of [60, 0, 80, 100]) {
    fireEvent.change(slider, {target: {value: String(paid)}});
    expect(screen.getByText(/^(Dòng tiền kinh doanh|Operating cash flow) =/)).toHaveTextContent("= " + (paid - 80));
    expect(screen.getByText(/^(Phải thu|Receivables) =/)).toHaveTextContent("= " + (100 - paid));
    expect(screen.getByText(/30 − 10 = 20/)).toBeVisible();
  }
});

test.each([["ROE", "15%"], ["thanh toan nhanh", "0,75"], ["EV/EBITDA", "8 lần"], ["EBIT", "lãi ròng là 7"], ["FCF", "còn 15"]])("lookup %s", (query, example) => {
  setLang("vi");
  render(<ScienceStudy id="dinh-gia" />);
  fireEvent.click(screen.getByText("Tra cứu thuật ngữ tài chính"));
  const input = screen.getByRole("searchbox");
  fireEvent.change(input, {target: {value: query}});
  expect(screen.getByText("1 thuật ngữ")).toBeVisible();
  expect(within(input.closest("details")!).getByRole("definition")).toHaveTextContent(example);
});

test.each(["vi", "en"] as const)("compare bond yields and project returns (%s)", lang => {
  setLang(lang);
  render(<ScienceStudy id="dinh-gia" />);
  fireEvent.click(screen.getByText(/Tra cứu thuật ngữ tài chính|Financial glossary/));
  const input = screen.getByRole("searchbox");
  const pct = (rate: number) => (rate * 100).toFixed(2).replace(".", lang === "vi" ? "," : ".") + "%";
  for (const [value, result] of [
    ["Current yield", pct(5 / 95)],
    ["YTM", pct(105 / 95 - 1)],
    ["MDD", "25%"],
    ["IRR", "12%"],
    ["chi phi co hoi", "60"],
  ]) {
    fireEvent.change(input, {target: {value}});
    expect(within(input.closest("details")!).getByRole("definition")).toHaveTextContent(result!);
  }
});

test.each(["vi", "en"] as const)("portfolio and valuation examples (%s)", lang => {
  setLang(lang);
  render(<ScienceStudy id="dinh-gia" />);
  fireEvent.click(screen.getByText(/Tra cứu thuật ngữ tài chính|Financial glossary/));
  const input = screen.getByRole("searchbox");
  for (const [value, expected] of [
    ["tai can bang", "72"],
    ["dividend yield", "5%"],
    ["dividend payout ratio", "50%"],
    ["P/B", lang === "vi" ? "1,5 lần" : "1.5 times"],
    ["DDM", lang === "vi" ? "25.000 đồng" : "25,000 VND"],
  ] as const) {
    fireEvent.change(input, {target: {value}});
    expect(within(input.closest("details")!).getByRole("definition")).toHaveTextContent(expected);
  }
});

test.each(["vi", "en"] as const)("portfolio regression glossary (%s)", lang => {
  setLang(lang);
  render(<ScienceStudy id="tai-chinh" />);
  fireEvent.click(screen.getByText(/Tra cứu thuật ngữ tài chính|Financial glossary/));
  const input = screen.getByRole("searchbox");
  for (const [names, result] of [
    [["alpha", "α"], lang === "vi" ? "0,3%" : "0.3%"],
    [["beta", "β"], lang === "vi" ? "1,2 điểm phần trăm" : "1.2 percentage point"],
    [["R^2", "R²", "R2", "R-squared", "he so xac dinh"], "64%"],
  ] as const) {
    for (const value of names) {
      fireEvent.change(input, {target: {value}});
      expect(within(input.closest("details")!).getByRole("definition")).toHaveTextContent(result);
    }
  }
});

test.each(["vi", "en"] as const)("coupon search distinguishes interest, rate and discount (%s)", async lang => {
  setLang(lang);
  render(<ScienceStudy id="tai-chinh" />);
  const toggle = screen.getByText(/Tra cứu thuật ngữ tài chính|Financial glossary/);
  fireEvent.click(toggle);
  const details = toggle.closest("details")!;
  fireEvent(details, new Event("toggle"));
  const book = within(details);
  const search = book.getByRole("searchbox");
  fireEvent.change(search, {target: {value: "coupon"}});
  expect(book.getAllByRole("definition")).toHaveLength(3);
  for (const [name, value] of [[/Tiền lãi định kỳ của trái phiếu|Bond coupon/, "60"], [/Phiếu giảm giá|Shopping coupon/, "220"]] as const) {
    const apply = await book.findByRole("button", {name});
    fireEvent.click(apply);
    const exercise = within(apply.closest("dd")!);
    fireEvent.change(exercise.getByRole("textbox"), {target: {value}});
    fireEvent.click(exercise.getByRole("button", {name: /^(Kiểm tra|Check)$/}));
    expect(exercise.getByRole("status")).toHaveTextContent(/Chính xác|Correct/);
  }
  fireEvent.change(search, {target: {value: "coupon rate"}});
  expect(book.getByRole("definition")).toHaveTextContent(/6[,.]32%/);
});
