import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { INTERVAL_DAYS } from "../thpt/review.ts";
import { EXAM_MINUTES_2025, FOCUS_TOPICS, buildPaper, tfPoints } from "../thpt/exam2025.ts";
import { DAILY_GOAL } from "../lib/daily.ts";
import { REFUND_DAYS } from "../premium/terms.ts";
import { MAX_ITEMS } from "../classroom/codec.ts";
import { PROBLEM_PRESETS, parseProblem, proveGoal } from "../workshop/problemText.ts";
import { essays } from "./essays.ts";
import { guides } from "./guides.ts";
import { extra } from "./readings.ts";

const vi = (id: string) => {
  const post = [...guides, ...essays].find((p) => p.id === id);
  if (!post) throw new Error(id);
  return post.body[0];
};
const source = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");

test("new posts are listed first and every id fits the comment threads", () => {
  expect(extra.slice(0, guides.length + essays.length).map((p) => p.id)).toEqual([...guides, ...essays].map((p) => p.id));
  for (const p of [...guides, ...essays]) expect(p.id.length, p.id).toBeLessThanOrEqual(40);
});

test("the Today guide matches the Today page", () => {
  expect(DAILY_GOAL).toBe(10);
  expect(vi("bat-dau-voi-ban-toan")).toContain(`đủ ${DAILY_GOAL} câu đúng`);
  expect(source("../pages/TodayPage.tsx")).toContain("Bàn Toán không tự lấy lịch thi chính thức");
});

test("review intervals quoted in the posts are the app's", () => {
  expect(INTERVAL_DAYS).toEqual([1, 3, 7, 14]);
  for (const id of ["so-loi-va-duong-cong-quen", "premium-gom-nhung-gi", "tu-kiem-tra-cung-la-hoc"])
    expect(vi(id), id).toContain("1, 3, 7");
});

test("the marking example and quotas", () => {
  // 2x + 6 = 0 cho x = −3, còn bài làm sai dấu cho x = 3.
  expect(-6 / 2).toBe(-3);
  expect(2 * -3 + 6).toBe(0);
  expect(2 * 3 + 6).not.toBe(0);
  const upgrade = source("../premium/Upgrade.tsx");
  for (const phrase of ["3 lượt chấm mỗi tuần", "40 lượt chấm mỗi ngày", "8 câu mỗi ngày", "40 câu mỗi ngày", "Không tự gia hạn", "MoMo, VietQR, chuyển khoản hoặc USDT/USDC"])
    expect(upgrade, phrase).toContain(phrase);
  expect(source("../check/CheckPage.tsx")).toContain("Máy chấm có thể nhầm");
  expect(REFUND_DAYS).toBe(7);
  expect(vi("premium-gom-nhung-gi")).toContain(`hoàn tiền trong ${REFUND_DAYS} ngày`);
});

test("the Varignon problem is a preset the tool draws and proves", () => {
  const text = PROBLEM_PRESETS.find((p) => p.label === "Varignon")?.text ?? "";
  expect(vi("tu-de-bai-ve-hinh")).toContain(text.replace(/\.$/, ""));
  const pb = parseProblem(text);
  expect(pb.errors).toEqual([]);
  expect(pb.goals.length).toBeGreaterThan(0);
  for (const goal of pb.goals) expect(proveGoal(pb, goal)?.status, goal.text).toBe("proved");
});

test("mock exam structure and scale", () => {
  const paper = buildPaper(2025);
  expect([paper.mcq.length, paper.tf.length, paper.short.length]).toEqual([12, 4, 6]);
  expect(EXAM_MINUTES_2025).toBe(90);
  expect(FOCUS_TOPICS).toBe(3);
  expect([1, 2, 3, 4].map(tfPoints)).toEqual([0.1, 0.25, 0.5, 1]);
  expect(12 * 0.25 + 4 * tfPoints(4) + 6 * 0.5).toBe(10);
  expect(source("../premium/Upgrade.tsx")).toContain("không phải đề chính thức của Bộ");
});

test("expected scores in the guessing analysis", () => {
  const choose = (n: number, k: number): number => (k === 0 || k === n ? 1 : choose(n - 1, k - 1) + choose(n - 1, k));
  const expected = (sure: number) => {
    const n = 4 - sure;
    let sum = 0;
    for (let k = 0; k <= n; k++) sum += (choose(n, k) / 2 ** n) * tfPoints(sure + k);
    return sum;
  };
  expect([0, 1, 2, 3, 4].map((s) => Math.round(expected(s) * 1e5) / 1e5)).toEqual([0.30625, 0.41875, 0.5625, 0.75, 1]);
  expect(Math.round(4 * expected(0) * 1000) / 1000).toBe(1.225);
  expect((12 * 0.25) / 4).toBe(0.75);
  // Phần điểm thêm của từng ý đúng.
  expect([0.1, 0.25 - 0.1, 0.5 - 0.25, 1 - 0.5].map((x) => Math.round(x * 100) / 100)).toEqual([0.1, 0.15, 0.25, 0.5]);
});

test("classroom and parent details", () => {
  expect(MAX_ITEMS).toBe(40);
  expect(source("../classroom/ClassroomPage.tsx")).toContain("Mã bắt đầu bằng BT-");
  expect(source("../classroom/AssignmentPage.tsx")).toContain("Bàn Toán không gửi tên hay bài làm của bạn đi đâu");
  const parent = source("../parent/ParentPage.tsx");
  for (const phrase of ["4 đến 8 chữ số", "lời giải chỉ hiện ở câu con đã làm"]) expect(parent, phrase).toContain(phrase);
});
