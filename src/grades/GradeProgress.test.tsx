import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { renderAt } from "../test/render.tsx";
import { GradeDesk } from "./GradeDesk.tsx";
import fifth02 from "../content/grades/fifth/lop02.ts";
import fifth05 from "../content/grades/fifth/lop05.ts";
import { doneCount, markDone, readDone } from "./progress.ts";

const key = "ban-toan-grade-done";

async function practice() {
  const title = await screen.findByRole("heading", { name: "Tự luyện" }, { timeout: 10000 });
  return within(title.closest("article")!);
}

type Practice = Awaited<ReturnType<typeof practice>>;

/** Trả lời câu "xét đúng sai", là câu cuối của bài: mỗi ý có hai nút Đúng, Sai theo thứ tự. */
function judge(drills: Practice, truth: boolean[]) {
  const radios = drills.getAllByRole("radio").slice(-2 * truth.length);
  truth.forEach((yes, i) => fireEvent.click(radios[2 * i + (yes ? 0 : 1)]!));
  fireEvent.click(drills.getAllByText("Kiểm tra").at(-1)!);
}

test("written work needs explicit review for each answer before the lesson counts", async () => {
  const before = ["5/khai-niem-thap-phan", "5/hang-thap-phan", "5/cong-tru-thap-phan", "5/nhan-thap-phan", "5/chia-thap-phan"];
  localStorage.setItem(key, JSON.stringify(before));
  renderAt("/kien-thuc/5/lam-tron", <GradeDesk />);
  const drills = await practice();
  expect(drills.queryByText("Tôi đã đối chiếu lời giải")).toBeNull();
  // Bốn câu đầu tự đối chiếu, câu thứ năm chọn một đáp án và được chấm.
  for (const reveal of drills.getAllByText("Xem đáp án").slice(0, 4)) {
    fireEvent.click(reveal);
    expect(readDone()).toEqual(before);
    fireEvent.click(drills.getByText("Tôi đã đối chiếu lời giải"));
  }
  expect(drills.getByText("4/4")).toBeVisible();
  expect(drills.getByText("0/1")).toBeVisible();
  expect(readDone()).toEqual(before);
  const { ask } = fifth05["lam-tron"]!;
  if (ask?.kind !== "choice") throw new Error("Câu thứ năm phải là câu chọn");
  fireEvent.click(drills.getAllByRole("radio")[ask.correct]!);
  fireEvent.click(drills.getByText("Kiểm tra"));
  expect(readDone()).toEqual([...before, "5/lam-tron"]);
  fireEvent.click(screen.getByText("Về các bài lớp 5"));
  const resume = await screen.findByRole("link", { name: /Học tiếp/ });
  expect(resume).toHaveAttribute("href", "/kien-thuc/5/mot-phan-tram");
  expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "6");
});

test("revealing a graded answer earns no credit, and retries preserve the last correct value", async () => {
  renderAt("/kien-thuc/1/dem-10", <GradeDesk />);
  const drills = await practice();
  fireEvent.click(drills.getAllByText("Xem đáp án")[0]!);
  expect(drills.queryByText("Tôi đã đối chiếu lời giải")).toBeNull();
  const inputs = drills.getAllByRole("textbox");
  const buttons = drills.getAllByText("Kiểm tra");
  fireEvent.change(inputs[0]!, { target: { value: "9" } });
  fireEvent.click(buttons[0]!);
  expect(drills.getByText(/Chưa đúng/)).toBeVisible();
  for (const [i, answer] of ["8", "5", "4", "2"].entries()) {
    expect(readDone()).toEqual([]);
    fireEvent.change(inputs[i]!, { target: { value: answer } });
    expect(drills.queryByText(/Chưa đúng/)).toBeNull();
    fireEvent.click(buttons[i]!);
    expect(inputs[i]).toHaveAttribute("readonly");
    expect(buttons[i]).toBeDisabled();
  }
  expect(drills.getByText("4/5")).toBeVisible();
  expect(readDone()).toEqual([]);
  judge(drills, [true, false, true, false]);
  expect(drills.getByText("5/5")).toBeVisible();
  expect(readDone()).toEqual(["1/dem-10"]);
  expect(screen.getByRole("link", { name: /Bài tiếp theo/ })).toHaveAttribute("href", "/kien-thuc/1/so-sanh");
});

test("an old link opens a replacement without assigning the old score to it", async () => {
  localStorage.setItem(key, JSON.stringify(["3/buoc-dao-ham", "3/trung-vi-phat-so"]));
  renderAt("/kien-thuc/3/buoc-dao-ham", <GradeDesk />);
  await practice();
  expect(screen.getByText("English edition")).toHaveAttribute("href", "/en/kien-thuc/3/on-cong-ba-chu");
  expect(doneCount(3, ["on-cong-ba-chu", "tong-hai-o-3"], readDone())).toBe(0);
  expect(markDone(3, "on-cong-ba-chu")).toBe(true);
  expect(readDone()).toEqual(["3/buoc-dao-ham", "3/trung-vi-phat-so", "3/on-cong-ba-chu"]);
});

test("the grade 4 bookmark keeps its completion without granting a grade 10 credit", async () => {
  const original = ["4/tong-hieu", "3/chia-deu"];
  localStorage.setItem(key, JSON.stringify(original));
  const page = renderAt("/kien-thuc/4", <GradeDesk />);
  expect(await screen.findByRole("progressbar")).toHaveAttribute("aria-valuenow", "1");
  expect(screen.getByLabelText("Đã xong").closest("a")).toHaveAttribute("href", "/kien-thuc/4/tong-hieu-4");
  expect(doneCount(10, ["tong-hieu"], readDone())).toBe(0);
  expect(localStorage.getItem(key)).toBe(JSON.stringify(original));
  page.unmount();

  const both = [...original, "4/tong-hieu-4", "10/tong-hieu"];
  localStorage.setItem(key, JSON.stringify(both));
  renderAt("/kien-thuc/4/tong-hieu", <GradeDesk />);
  await practice();
  expect(screen.getByText("English edition")).toHaveAttribute("href", "/en/kien-thuc/4/tong-hieu-4");
  expect(readDone()).toEqual(["4/tong-hieu-4", "3/chia-deu", "10/tong-hieu"]);
  expect(localStorage.getItem(key)).toBe(JSON.stringify(both));
});

test("the trigonometry lesson uses a readable browser title", async () => {
  renderAt("/kien-thuc/11/pt-asin-bcos", <GradeDesk />);
  await practice();
  await waitFor(() => expect(document.title).toBe("Phương trình a sin x+b cos x=c · Lớp 11"));
});

test("the English next lesson stays in the English edition", async () => {
  renderAt("/en/kien-thuc/1/dem-10", <GradeDesk />);
  const next = await screen.findByRole("link", { name: /Next lesson/ }, { timeout: 10000 });
  expect(next).toHaveAttribute("href", "/en/kien-thuc/1/so-sanh");
  fireEvent.click(next);
  expect(await screen.findByRole("link", { name: /Previous lesson/ })).toHaveAttribute("href", "/en/kien-thuc/1/dem-10");
});

test("unreadable and full storage keep this session's completions and preserve previous data", () => {
  localStorage.setItem(key, "{");
  expect(markDone(1, "so-sanh")).toBe(false);
  expect(localStorage.getItem(key)).toBe("{");
  localStorage.setItem(key, JSON.stringify(["2/old"]));
  vi.spyOn(Storage.prototype, "setItem").mockImplementationOnce(() => { throw new DOMException("Full", "QuotaExceededError"); });
  expect(markDone(1, "dem-10")).toBe(false);
  expect(readDone()).toEqual(["2/old", "1/so-sanh", "1/dem-10"]);
  expect(markDone(1, "dem-10")).toBe(true);
  expect(JSON.parse(localStorage.getItem(key)!)).toEqual(["2/old", "1/so-sanh", "1/dem-10"]);
});

test("mixed practice requires both self-review and a correct answer, even if storage is full", async () => {
  renderAt("/kien-thuc/2/so-sanh-tram", <GradeDesk />);
  const drills = await practice();
  for (const reveal of drills.getAllByText("Xem đáp án")) fireEvent.click(reveal);
  for (const button of drills.getAllByText("Tôi đã đối chiếu lời giải")) fireEvent.click(button);
  expect(drills.getByText("1/1")).toBeVisible();
  expect(drills.getByText("0/4")).toBeVisible();
  // "Số nào lớn hơn" nay là câu chọn có chấm điểm; bài luyện thứ tư là ô điền số.
  const bigger = drills.getAllByRole("radio").find((radio) => radio.closest("label")?.textContent?.startsWith("802"))!;
  fireEvent.click(bigger);
  fireEvent.click(drills.getAllByText("Kiểm tra")[0]!);
  const [first, fourth] = drills.getAllByRole("textbox");
  fireEvent.change(fourth!, { target: { value: "400" } });
  fireEvent.click(drills.getAllByText("Kiểm tra")[2]!);
  const { ask } = fifth02["so-sanh-tram"]!;
  if (ask?.kind !== "truefalse") throw new Error("Câu thứ năm phải là câu xét đúng sai");
  judge(drills, ask.truth);
  expect(readDone()).toEqual([]);
  fireEvent.change(first!, { target: { value: "708" } });
  // Bộ nhớ đầy cho mọi lần ghi của lần kiểm tra này (cả nhật ký mức thành thạo lẫn tiến độ bài).
  const full = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new DOMException("Full", "QuotaExceededError"); });
  fireEvent.click(drills.getAllByText("Kiểm tra")[1]!);
  expect(drills.getByText(/chỉ giữ tiến độ/)).toBeVisible();
  expect(readDone()).toEqual(["2/so-sanh-tram"]);
  expect(localStorage.getItem(key)).toBeNull();
  full.mockRestore();
  expect(markDone(2, "so-sanh-tram")).toBe(true);
});
