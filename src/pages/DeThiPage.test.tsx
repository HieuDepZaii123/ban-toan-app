import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { gradeBooks } from "../content/grades/index.ts";
import { buildExam } from "../exams/build.ts";
import { gradeExams } from "../exams/catalog.ts";
import { HAND_EXAM_ITEMS } from "../exams/handwritten.ts";
import { readScores } from "../exams/scores.ts";
import { renderAt } from "../test/render.tsx";
import { DeThiPage } from "./DeThiPage.tsx";

const book4 = gradeBooks.find((book) => book.grade === 4)!;

test("the library lists every grade and every topic", () => {
  renderAt("/de-thi", <DeThiPage path="/de-thi" />);
  const grades = within(screen.getByRole("region", { name: "Đề theo lớp" })).getAllByRole("link");
  expect(grades.map((link) => link.getAttribute("href"))).toEqual(Array.from({ length: 12 }, (_, at) => `/de-thi/lop-${at + 1}`));
  expect(screen.getByRole("link", { name: "Đại số tuyến tính" })).toHaveAttribute("href", "/de-thi/chu-de/linear-algebra");
  expect(screen.getByRole("link", { name: "Tích phân" })).toHaveAttribute("href", "/de-thi/chu-de/integral");
});

test("a grade page lists the four term papers and one test per chapter", async () => {
  renderAt("/de-thi/lop-4", <DeThiPage path="/de-thi/lop-4" />);
  expect(await screen.findByRole("link", { name: "Đề kiểm tra giữa học kì I · Lớp 4" }, { timeout: 8000 })).toHaveAttribute("href", "/de-thi/lop-4/giua-hk1");
  expect(screen.getByRole("link", { name: "Đề kiểm tra cuối học kì II · Lớp 4" })).toBeInTheDocument();
  const chapters = within(screen.getByRole("region", { name: "Đề kiểm tra từng chương" })).getAllByRole("link");
  expect(chapters).toHaveLength(book4.chapters.length);
});

test("a paper marks the auto-marked part at once and counts the self-marked written answers", async () => {
  const def = gradeExams(book4).find((item) => item.id === "giua-hk1")!;
  const paper = buildExam(def, { books: [book4], hand: HAND_EXAM_ITEMS }, 1);
  renderAt("/de-thi/lop-4/giua-hk1", <DeThiPage path="/de-thi/lop-4/giua-hk1" />);
  expect(await screen.findByRole("heading", { name: /^Phần I\. Trắc nghiệm/ }, { timeout: 8000 })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /^Phần II\. Tự luận/ })).toBeInTheDocument();
  // Câu đầu tiên làm đúng.
  const first = paper.parts[0]!.items[0]!;
  const questions = screen.getAllByRole("listitem").filter((node) => node.classList.contains("exam-q"));
  expect(questions).toHaveLength(paper.parts.reduce((sum, part) => sum + part.items.length, 0));
  const one = questions[0]!;
  if (first.kind === "choice") fireEvent.click(within(one).getAllByRole("radio")[first.correct]!);
  else if (first.kind === "number") fireEvent.change(within(one).getByRole("textbox"), { target: { value: first.ask.kind === "number" ? String(first.ask.value) : `${first.ask.numerator}/${first.ask.denominator}` } });
  else if (first.kind === "truefalse") first.truth.forEach((truth, i) => fireEvent.click(within(one).getAllByRole("radio")[i * 2 + (truth ? 0 : 1)]!));
  fireEvent.click(screen.getByRole("button", { name: "Nộp bài và xem lời giải" }));
  const each = paper.parts[0]!.each;
  await waitFor(() => expect(screen.getByRole("heading", { name: `Điểm: ${String(Math.round(each * 4) / 4).replace(".", ",")}/10` })).toBeInTheDocument());
  // Tự chấm một câu tự luận đúng và đủ thì điểm tăng đúng bằng điểm của câu đó.
  const essay = screen.getAllByRole("group", { name: "Tự chấm câu này" })[0]!;
  fireEvent.click(within(essay).getByRole("radio", { name: "Đúng và đủ" }));
  const total = Math.round((each + paper.parts[1]!.each) * 4) / 4;
  await waitFor(() => expect(screen.getByRole("heading", { name: `Điểm: ${String(total).replace(".", ",")}/10` })).toBeInTheDocument());
  expect(readScores()["/de-thi/lop-4/giua-hk1"]).toBe(total);
  const misses = JSON.parse(localStorage.getItem("ban-toan-misses") ?? "[]") as { id: string }[];
  expect(misses.length).toBe(paper.parts[0]!.items.length - 1);
  expect(misses.every((row) => row.id.startsWith("de:"))).toBe(true);
});

test("a grade 12 term paper keeps the 2025 structure and offers three versions", async () => {
  renderAt("/de-thi/lop-12/cuoi-hk1/de-2", <DeThiPage path="/de-thi/lop-12/cuoi-hk1/de-2" />);
  expect(await screen.findByRole("heading", { name: "Phần I. Trắc nghiệm (3 điểm)" }, { timeout: 15000 })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Phần II. Đúng/Sai (4 điểm)" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Phần III. Trả lời ngắn (3 điểm)" })).toBeInTheDocument();
  expect(screen.getAllByRole("listitem").filter((node) => node.classList.contains("exam-q"))).toHaveLength(22);
  expect(screen.getByRole("link", { name: "2" })).toHaveAttribute("aria-current", "page");
  expect(screen.getByRole("link", { name: "3" })).toHaveAttribute("href", "/de-thi/lop-12/cuoi-hk1/de-3");
}, 30000);

test("a university topic paper and an unknown paper", async () => {
  renderAt("/de-thi/chu-de/linear-algebra", <DeThiPage path="/de-thi/chu-de/linear-algebra" />);
  expect(await screen.findByRole("heading", { name: "Đề kiểm tra chủ đề: Đại số tuyến tính" }, { timeout: 8000 })).toBeInTheDocument();
  expect(screen.getAllByRole("listitem").filter((node) => node.classList.contains("exam-q"))).toHaveLength(12);
});

test("an unknown paper says so", async () => {
  renderAt("/de-thi/lop-3/khong-co", <DeThiPage path="/de-thi/lop-3/khong-co" />);
  expect(await screen.findByRole("heading", { name: "Không tìm thấy đề này" }, { timeout: 8000 })).toBeInTheDocument();
});
