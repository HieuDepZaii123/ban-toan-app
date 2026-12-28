import { fireEvent, screen, within } from "@testing-library/react";
import { beforeEach, expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { renderAt } from "../test/render.tsx";
import { CuriousPage } from "./CuriousPage.tsx";
import { PUZZLES, puzzleIndexOn } from "./puzzles.ts";

const NOW = Date.UTC(2026, 11, 28, 18, 0, 0);

beforeEach(() => {
  localStorage.clear();
  setLang("vi");
});

test("today's puzzle checks a typed answer, then explains why", () => {
  renderAt("/to-mo", <CuriousPage now={NOW} />);
  const puzzle = PUZZLES[puzzleIndexOn(NOW)]!;
  const card = within(screen.getByRole("article", { name: puzzle.title.vi }));
  const box = card.getByLabelText("Đáp số của bạn");
  fireEvent.change(box, { target: { value: String(puzzle.answer + 1000) } });
  fireEvent.click(card.getByRole("button", { name: "Kiểm tra" }));
  expect(card.getByRole("status")).toHaveTextContent("Chưa đúng");
  expect(card.queryByText("Vì sao")).not.toBeInTheDocument();
  fireEvent.click(card.getByRole("button", { name: "Gợi ý" }));
  expect(card.getByText(puzzle.hint.vi)).toBeInTheDocument();
  fireEvent.change(box, { target: { value: String(puzzle.answer).replace(".", ",") } });
  fireEvent.click(card.getByRole("button", { name: "Kiểm tra" }));
  expect(card.getByRole("status")).toHaveTextContent("Đúng rồi!");
  expect(card.getByText(puzzle.why.vi)).toBeInTheDocument();
  expect(screen.getByText(`Bạn đã giải 1 trên ${PUZZLES.length} câu.`)).toBeInTheDocument();
  expect(JSON.parse(localStorage.getItem("ban-toan-to-mo") ?? "[]")).toEqual([puzzle.id]);
});

test("browsing to another puzzle and back to today", () => {
  renderAt("/to-mo", <CuriousPage now={NOW} />);
  const next = PUZZLES[(puzzleIndexOn(NOW) + 1) % PUZZLES.length]!;
  fireEvent.click(screen.getByRole("button", { name: "Câu khác →" }));
  expect(screen.getByRole("article", { name: next.title.vi })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Về câu hôm nay" }));
  expect(screen.getByRole("heading", { name: "Câu đố hôm nay" })).toBeInTheDocument();
});

test("a surprise asks for a guess before the slider appears", () => {
  renderAt("/to-mo", <CuriousPage now={NOW} />);
  const card = within(screen.getByRole("article", { name: "Trùng ngày sinh nhật" }));
  expect(card.queryByRole("slider")).not.toBeInTheDocument();
  fireEvent.click(card.getByRole("button", { name: "183 người" }));
  expect(card.getByRole("status")).toHaveTextContent("Hầu hết mọi người cũng đoán như bạn");
  const slider = card.getByRole("slider");
  fireEvent.change(slider, { target: { value: "21" } });
  expect(card.getByText("23 người", { selector: "span" })).toBeInTheDocument();
  expect(card.getByText("Khả năng có hai người trùng ngày sinh: 50,7%")).toBeInTheDocument();
});

test("the English page reads in English", () => {
  setLang("en");
  renderAt("/en/to-mo", <CuriousPage now={NOW} />);
  expect(screen.getByRole("heading", { level: 1, name: "Curiosity corner" })).toBeInTheDocument();
  const card = within(screen.getByRole("article", { name: "Switch or stay?" }));
  fireEvent.click(card.getByRole("button", { name: "Switch, you win 2/3 of the time" }));
  expect(card.getByRole("status")).toHaveTextContent("You guessed right!");
  expect(card.getByText("Switch wins 66.7%, stay wins 33.3%")).toBeInTheDocument();
});
