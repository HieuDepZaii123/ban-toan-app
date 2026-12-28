import { fireEvent, render, screen } from "@testing-library/react";
import { createElement } from "react";
import { beforeEach, expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { examine } from "./analyzeFigure.ts";
import { ProblemFigure } from "./ProblemFigure.tsx";
import { parseProblem, PROBLEM_PRESETS } from "./problemText.ts";

beforeEach(() => setLang("vi"));

const statuses = (text: string) => {
  const pb = parseProblem(text);
  expect(pb.errors, text).toEqual([]);
  return pb.goals.map((g) => [g.text, examine(g.kind, g.names.map((n) => pb.points.find((p) => p.name === n)!), pb.links)?.status]);
};

test("every example draws and proves every claim", () => {
  for (const p of PROBLEM_PRESETS) {
    const s = statuses(p.text);
    expect(s.length, p.label).toBeGreaterThan(0);
    for (const [goal, status] of s) expect(status, `${p.label}: ${goal}`).toBe("proved");
  }
});

test("reads textbook wording", () => {
  expect(statuses("Cho tam giác ABC cân tại A, AH là đường cao. Chứng minh H là trung điểm BC")).toEqual([["H là trung điểm BC", "proved"]]);
  expect(statuses("Cho tam giác ABC, G là trọng tâm, M là trung điểm BC. Chứng minh A, G, M thẳng hàng và AG = 2GM")).toEqual([
    ["A, G, M thẳng hàng", "proved"],
    ["AG = 2GM", "proved"],
  ]);
  expect(statuses("Cho tam giác ABC, trung tuyến AM. Trên tia đối của tia MA lấy D sao cho MD = MA. Chứng minh AB = CD và AB ∥ CD")).toEqual([
    ["AB = CD", "proved"],
    ["AB ∥ CD", "proved"],
  ]);
  expect(statuses("Cho tam giác ABC, M là trung điểm AB. Qua M kẻ đường thẳng song song với BC cắt AC tại N. Chứng minh N là trung điểm AC")).toEqual([
    ["N là trung điểm AC", "proved"],
  ]);
  const rect = statuses("Cho tam giác ABC vuông tại A, đường cao AH. Gọi D, E lần lượt là hình chiếu của H lên AB, AC. Chứng minh ADHE là hình chữ nhật");
  expect(rect.map((x) => x[1])).toEqual(["proved", "proved", "proved"]);
});

test("a false claim is flagged, not proved", () => {
  expect(statuses("Cho tam giác ABC, M là trung điểm AB. Chứng minh MC ⊥ AB")).toEqual([["MC ⊥ AB", "different"]]);
});

test("explains what it cannot read", () => {
  const pb = parseProblem("Cho tam giác ABC, X là điểm bí ẩn. Chứng minh XY = AB");
  expect(pb.errors.some((e) => e.includes("Chưa hiểu câu"))).toBe(true);
  expect(pb.errors.some((e) => e.includes("chưa cho điểm"))).toBe(true);
  expect(parseProblem("Cho tam giác ABC, M là trung điểm AB, M là trung điểm AC.").errors[0]).toContain("đã có rồi");
});

test("shows the figure and opens a proof", () => {
  render(createElement(ProblemFigure));
  expect(screen.getByRole("img", { name: "Hình vẽ theo đề" })).toBeInTheDocument();
  expect(screen.getAllByText("Đã chứng minh").length).toBe(2);
  fireEvent.click(screen.getByText("Hai đường cao"));
  expect(screen.getByText("CH ⊥ AB")).toBeInTheDocument();
});
