import { beforeEach, expect, test, vi } from "vitest";
import { fireEvent, screen, within } from "@testing-library/react";
import { setLang } from "../lib/store.ts";
import { renderAt } from "../test/render.tsx";
import { ScienceFieldwork } from "../science/Fieldwork.tsx";
import Journey from "./Journey.tsx";
import { addAttempt, emptyBook, goals, journeyHref, plan, readBook, saveBook, storageKey } from "./record.ts";

beforeEach(() => { localStorage.clear(); setLang("vi"); });

test("ranking uses history only to break ties and retains the baseline by goal", () => {
  let b = emptyBook();
  for (let i=1; i<=24; i++) {
    b = addAttempt(b, { at:i, draw:i%5, correct:[true,true,false,false,true,true] });
  }
  expect(b.histories[0]).toHaveLength(20);
  expect(b.histories[0]![0]!.at).toBe(1);
  expect(b.histories[1]).toEqual([]);
  expect(plan(goals[0], b.histories[0]!)[0]?.skill).toBe("fractions");
  b = addAttempt(b,{at:25,draw:0,correct:[true,false,true,false,true,true]});
  expect(plan(goals[0],b.histories[0]!)[0]?.skill).toBe("fractions");
  expect(saveBook(b)).toBe(true);
  expect(readBook()).toEqual(b);
  localStorage.setItem(storageKey, '{"goal":9}');
  expect(readBook()).toEqual(emptyBook());
});

test("assessment grades fractions, reopens a targeted plan and prepares a draft only on request", () => {
  const draft = vi.fn();
  window.addEventListener("journey:draft", draft);
  const view = renderAt(journeyHref, <Journey />);
  fireEvent.click(screen.getByText(/Đánh giá đầu vào/));
  const input = screen.getByLabelText("Đáp án của bạn");
  fireEvent.change(input, {target:{value:"1/0"}});
  expect(screen.getByRole("alert")).toBeVisible();
  // First draw: 2+3, 19-6, 6/9, 1/4+1/8, triangle with 30° & 49°, apex 35°.
  for (const [i, value] of ["5","13","2/3","0,375","101","0"].entries()) {
    fireEvent.change(input, {target:{value}});
    fireEvent.click(screen.getByText(i===5 ? "Xem kết quả" : "Câu tiếp"));
  }
  expect(screen.getByText("5/6")).toBeVisible();
  expect(screen.getByText(/1\. Tam giác/)).toBeVisible();
  view.unmount();
  renderAt(journeyHref, <Journey />);
  expect(screen.getByText("5/6")).toBeVisible();
  expect(draft).not.toHaveBeenCalled();
  fireEvent.click(screen.getByText(/Nhờ gia sư/));
  fireEvent.click(screen.getByText("Mở bản nháp với gia sư"));
  expect(draft.mock.calls[0]![0].detail).toContain("Tam giác");
  window.removeEventListener("journey:draft",draft);
  expect(screen.getByText("So sánh quyền lợi và giá")).toHaveAttribute("href","/nang-cap?goi=plus");
  fireEvent.click(screen.getByText("Ôn thi THPT"));
  expect(screen.queryByText("5/6")).toBeNull();
  fireEvent.click(screen.getByText("Xóa dữ liệu hành trình"));
  fireEvent.click(screen.getByText("Xóa điểm và báo cáo dự án"));
  expect(readBook()).toEqual(emptyBook());
});

test("a project report requires current checks, persists its evidence and is downloadable", () => {
  const view = renderAt("/en/khoa-hoc/du-lieu?du-an=1", <ScienceFieldwork id="du-lieu" />);
  const region = within(screen.getByRole("region", {name:"Applied project"}));
  const fields = region.getAllByRole("textbox");
  const check = region.getAllByRole("button",{name:"Check"});
  const save = region.getByText("Save to portfolio");
  ["80","60","Four orders were on time, one outcome is unknown."].forEach((value,i) =>
    fireEvent.change(fields[i]!, {target:{value}}));
  check.forEach(btn=>fireEvent.click(btn));
  expect(region.getByText(/Review check 2/)).toBeVisible();
  fireEvent.change(fields[1]!,{target:{value:"66.67"}});
  expect(save).toBeDisabled();
  fireEvent.click(check[1]!);
  fireEvent.click(save);
  expect(readBook().portfolio[0]?.marks).toEqual([true,true]);
  view.unmount();
  renderAt("/en"+journeyHref,<Journey />);
  expect(decodeURIComponent(screen.getByText("Download portfolio").getAttribute("href")!)).toContain("Four orders were on time");
  expect(screen.getByText("Revisit project")).toHaveAttribute("href","/en/khoa-hoc/du-lieu?du-an=1");
});

test("reassessment changes priorities and keeps the original result", () => {
  saveBook(addAttempt(emptyBook(), { at: 10, correct: [false,false,true,true,true,true], draw: 0 }));
  renderAt(journeyHref, <Journey />);
  expect(screen.getByText(/1\. Cộng và trừ/)).toBeVisible();
  fireEvent.click(screen.getByText(/Đánh giá lại/));
  for (const [i, value] of ["9","14","0","0","0","0"].entries()) {
    fireEvent.change(screen.getByLabelText("Đáp án của bạn"), {target:{value}});
    fireEvent.click(screen.getByText(i===5 ? "Xem kết quả" : "Câu tiếp"));
  }
  expect(screen.getByText("0/2 → 2/2")).toBeVisible();
  expect(screen.getByText(/1\. Phân số/)).toBeVisible();
  expect(readBook().histories[0]).toHaveLength(2);
});

test("exam goal links to the correct plan and a practice hint does not change assessment scores", () => {
  saveBook(addAttempt({...emptyBook(), goal:2}, {at:1, correct:[false,false,true,true,true,true], draw:0}));
  renderAt("/en"+journeyHref, <Journey />);
  const first = screen.getByText(/1\. Linear equations/).closest("details")!;
  fireEvent.change(within(first).getByLabelText("Practice answer"), {target:{value:"999"}});
  fireEvent.click(within(first).getByText("Check"));
  expect(within(first).getByRole("status")).toHaveTextContent("Try again");
  expect(screen.getByText("4/6")).toBeVisible();
  expect(screen.getByText("Compare plans and prices")).toHaveAttribute("href","/en/nang-cap?goi=pro");
});

test("another tab can change goals and save an attempt without replacing an open question set", () => {
  renderAt(journeyHref, <Journey />);
  const enter = (value: string) => fireEvent.change(screen.getByLabelText("Đáp án của bạn"), { target: { value } });
  const next = () => fireEvent.click(screen.getByText("Câu tiếp"));
  fireEvent.click(screen.getByText(/Đánh giá đầu vào/));
  enter("5");
  next();
  enter("13");
  const other = addAttempt(emptyBook(), { at: 1, draw: 0, correct: Array(6).fill(false) });
  saveBook({ ...other, goal: 1 });
  fireEvent(window, new StorageEvent("storage", { key: storageKey }));
  expect(screen.getByLabelText("Đáp án của bạn")).toHaveValue("13");
  expect(screen.getByText("2 / 6")).toBeVisible();
  fireEvent.click(screen.getByText("Câu trước"));
  expect(screen.getByLabelText("Đáp án của bạn")).toHaveValue("5");
  next();
  for (const value of ["2/3", "0.375", "101", "72.5"]) {
    next();
    enter(value);
  }
  fireEvent.click(screen.getByText("Xem kết quả"));
  expect(screen.getByText("6/6")).toBeVisible();
  const result = readBook();
  expect(result.goal).toBe(1);
  expect(result.histories[0]).toHaveLength(2);
  expect(result.histories[0]![0]).toEqual(other.histories[0]![0]);
  expect(result.histories[0]![1]!.draw).toBe(0);
  expect(result.histories[1]).toEqual([]);
});

test("cancelling an in-flight assessment returns to the updated book without saving", () => {
  renderAt(journeyHref, <Journey />);
  fireEvent.click(screen.getByText(/Đánh giá đầu vào/));
  saveBook({ ...emptyBook(), goal: 2 });
  fireEvent(window, new StorageEvent("storage", { key: storageKey }));
  fireEvent.click(screen.getByText("Hủy lượt làm"));
  expect(screen.getByText("Ôn thi THPT")).toHaveAttribute("aria-pressed", "true");
  expect(readBook().histories).toEqual(emptyBook().histories);
});
