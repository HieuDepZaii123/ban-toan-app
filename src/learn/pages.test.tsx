import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { renderAt } from "../test/render.tsx";
import { AdaptivePage } from "./AdaptivePage.tsx";
import { KnowledgeMapPage } from "./KnowledgeMapPage.tsx";
import { learnLog, resetLearnForTest, skillStates } from "./mastery.ts";
import fifth05 from "../content/grades/fifth/lop05.ts";
import { RetryPage } from "./RetryPage.tsx";

test("the map lists a grade's concepts with what each needs first", () => {
  renderAt("/ban-do-kien-thuc?lop=1", <KnowledgeMapPage />);
  expect(screen.getByRole("heading", { level: 1, name: "Bản đồ kiến thức" })).toBeInTheDocument();
  const card = screen.getByRole("heading", { name: "Phép cộng và phép trừ trong phạm vi 10" }).closest("article")!;
  expect(within(card).getByRole("link", { name: /Các số đến 10/ })).toHaveAttribute("href", "/ban-do-kien-thuc?k=1.so-10");
  expect(within(card).getByRole("link", { name: "Luyện thích ứng chương này" })).toHaveAttribute("href", "/luyen-thich-ung?k=1.cong-tru");
  // Off by default.
  expect(screen.getByRole("checkbox", { name: /Góp kết quả học ẩn danh/ })).not.toBeChecked();
});

test("a focused concept shows the path underneath and marks a gap", () => {
  resetLearnForTest([0, 1, 2].map((i) => ({ s: "chuc", i: `chuc#${i}`, ok: false, t: 1_800_000_000_000 + i, m: "a" as const, g: 0.05 })));
  renderAt("/ban-do-kien-thuc?k=2.cong-tru", <KnowledgeMapPage />);
  const path = screen.getByRole("region", { name: "Đường đi tới đây" });
  expect(within(path).getByText("Chỗ còn hổng:")).toBeInTheDocument();
  expect(within(path).getAllByRole("link", { name: /Các số đến 100/ }).length).toBeGreaterThan(0);
  // The open card lists its lessons with a practice link each.
  expect(screen.getAllByRole("link", { name: "Luyện" })[0]).toHaveAttribute("href", "/luyen-thich-ung?bai=cong-nho");
});

test("adaptive practice marks the first check and records it as the learner's answer", async () => {
  renderAt("/luyen-thich-ung?k=1.cong-tru", <AdaptivePage />);
  const box = await screen.findByRole("textbox", { name: /Đáp số bài/ }, { timeout: 8000 });
  fireEvent.change(box, { target: { value: "7" } });
  fireEvent.click(screen.getByRole("button", { name: "Kiểm tra" }));
  await waitFor(() => expect(learnLog()).toHaveLength(1));
  expect(learnLog()[0]).toMatchObject({ s: "cong-10", i: "cong-10#0", ok: true, m: "a" });
  expect(screen.getByText("Phiên này: đúng 1/1 câu.")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Câu tiếp" }));
  expect(await screen.findByRole("textbox", { name: /Đáp số bài/ })).toHaveValue("");
});

test("adaptive practice without a target offers a chooser", () => {
  renderAt("/luyen-thich-ung", <AdaptivePage />);
  expect(screen.getByRole("combobox", { name: "Lớp" })).toHaveValue("6");
  expect(screen.getByRole("link", { name: "Số nguyên" })).toHaveAttribute("href", "/luyen-thich-ung?k=6.so-nguyen");
});

test("retry puts a missed exercise first and counts the retry", async () => {
  resetLearnForTest([
    { s: "cong-10", i: "cong-10#1", ok: true, t: Date.now() - 1000, m: "l", g: 0.05 },
    { s: "cong-10", i: "cong-10#0", ok: false, t: Date.now() - 500, m: "l", g: 0.05 },
  ]);
  renderAt("/lam-lai", <RetryPage />);
  expect(screen.getByRole("heading", { name: "Làm lại bây giờ" })).toBeInTheDocument();
  const box = await screen.findByRole("textbox", { name: /Đáp số bài 1/ }, { timeout: 8000 });
  fireEvent.change(box, { target: { value: "7" } });
  fireEvent.click(screen.getByRole("button", { name: "Kiểm tra" }));
  await waitFor(() => expect(learnLog()).toHaveLength(3));
  expect(learnLog()[2]).toMatchObject({ i: "cong-10#0", ok: true, m: "r" });
  fireEvent.click(screen.getByRole("button", { name: "Xong" }));
  expect(await screen.findByText("Hôm nay không còn câu nào đến hạn.")).toBeInTheDocument();
});

test("two correct checks do not label the skill as mastered", async () => {
  resetLearnForTest([0, 1].map((index) => ({
    s: "cong-10", i: `cong-10#${index}`, ok: true, t: 1_800_000_000_000 + index, m: "a" as const, g: 0.05,
  })));
  renderAt("/luyen-thich-ung?bai=cong-10", <AdaptivePage />);
  expect(screen.getByText("Cần thêm bằng chứng")).toBeInTheDocument();
  expect(screen.queryByText("Vững", { exact: true })).not.toBeInTheDocument();
  expect(screen.getByText(/đúng 2 câu mới không trợ giúp/)).toBeInTheDocument();
});

test("a single-item bank remains retryable after the recent-history limit and never certifies mastery", async () => {
  renderAt("/luyen-thich-ung?bai=lam-tron", <AdaptivePage />);
  const { ask } = fifth05["lam-tron"]!;
  if (ask?.kind !== "choice") throw new Error("Expected a single graded choice");
  for (let i = 0; i < 5; i++) {
    const radios = await screen.findAllByRole("radio", {}, { timeout: 8000 });
    expect(radios[ask.correct]).not.toBeChecked();
    fireEvent.click(radios[ask.correct]!);
    fireEvent.click(screen.getByRole("button", { name: "Kiểm tra" }));
    await waitFor(() => expect(learnLog()).toHaveLength(i + 1));
    fireEvent.click(screen.getByRole("button", { name: "Câu tiếp" }));
  }
  expect(skillStates(learnLog()).get("lam-tron")?.freshRight).toBe(1);
  expect(screen.getByText(/Đã hết câu chưa gặp/)).toBeInTheDocument();
});
