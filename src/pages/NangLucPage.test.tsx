import { fireEvent, screen, within } from "@testing-library/react";
import { beforeEach, expect, test } from "vitest";
import { COMPETENCIES } from "../content/nangLuc/index.ts";
import { renderAt } from "../test/render.tsx";
import { NangLucPage } from "./NangLucPage.tsx";

beforeEach(() => localStorage.clear());

const card = (title: string | RegExp) => screen.getByRole("heading", { name: title }).closest("article")!;

test("the hub links all eight skills", () => {
  const view = renderAt("/nang-luc", <NangLucPage path="/nang-luc" />);
  expect(screen.getByRole("heading", { level: 1, name: "Tám năng lực tư duy toán học" })).toBeVisible();
  for (const c of COMPETENCIES) expect(view.container.querySelector(`a[href="/nang-luc/${c.id}"]`)).toBeTruthy();
  expect(screen.getAllByText("Đã làm 0/9 bài")).toHaveLength(8);
});

test("a counterexample is checked against the claim", () => {
  renderAt("/nang-luc/phan-vi-du?khoi=1-5", <NangLucPage path="/nang-luc/phan-vi-du" />);
  const item = within(card(/Tận cùng là/));
  const input = item.getByLabelText("Phản ví dụ của bạn");
  fireEvent.change(input, { target: { value: "12" } });
  fireEvent.click(item.getByRole("button", { name: "Kiểm" }));
  expect(item.getByText("Với 12 câu nói vẫn đúng. Thử một số khác.")).toBeVisible();
  fireEvent.change(input, { target: { value: "22" } });
  fireEvent.click(item.getByRole("button", { name: "Kiểm" }));
  expect(item.getByText("Đúng: 22 là một phản ví dụ, câu nói sai.")).toBeVisible();
  expect(JSON.parse(localStorage.getItem("bt-nang-luc-v1")!)).toEqual(["phan-vi-du-tan-cung-2"]);
});

test("spotting the flawed line explains the mistake", () => {
  renderAt("/nang-luc/phan-bien?khoi=1-5", <NangLucPage path="/nang-luc/phan-bien" />);
  const item = within(card("Bạn Minh tính nhẩm"));
  const lines = item.getByRole("group", { name: "Chọn dòng sai" }).querySelectorAll("button");
  fireEvent.click(lines[0]!);
  expect(item.getByText("Chưa đúng. Thử lại, hoặc mở gợi ý.")).toBeVisible();
  fireEvent.click(lines[2]!);
  expect(item.getByText("Đúng rồi.")).toBeVisible();
  expect(item.getByText("Soát từng dòng xem nó có làm đúng điều dòng trước đã hứa không.")).toBeVisible();
});

test("a proof is built step by step and names its Lean theorem", () => {
  renderAt("/nang-luc/chung-minh?khoi=6-9", <NangLucPage path="/nang-luc/chung-minh" />);
  const item = within(card("Tích hai số liên tiếp"));
  const pick = (pattern: RegExp) => {
    const buttons = [...item.getByRole("group", { name: /Chọn bước/ }).querySelectorAll("button")];
    fireEvent.click(buttons.find((b) => pattern.test(b.textContent ?? ""))!);
  };
  pick(/Cả hai trường hợp/);
  expect(item.getByText(/Bước này chưa dùng được ở đây/)).toBeVisible();
  pick(/Xét hai trường hợp/);
  pick(/chẵn thì/);
  pick(/lẻ thì/);
  pick(/Cả hai trường hợp/);
  expect(item.getByText("Bạn đã xếp xong chứng minh.")).toBeVisible();
  expect(item.getByText("consecutiveEven")).toBeVisible();
});

test("a comparison asks which method fits a new case", () => {
  renderAt("/nang-luc/so-sanh?khoi=10-12", <NangLucPage path="/nang-luc/so-sanh" />);
  const item = within(card("Tích phân ba cách"));
  fireEvent.change(item.getByLabelText("Đáp số của bạn"), { target: { value: "4" } });
  fireEvent.click(item.getByRole("button", { name: "Kiểm" }));
  expect(item.getByText("Đúng rồi.")).toBeVisible();
  const follow = item.getByRole("group", { name: "Chọn cách" }).querySelectorAll("button");
  fireEvent.click(follow[2]!);
  expect(item.getByText(/chia nhỏ rồi cộng/)).toBeVisible();
});

test("the English edition shows English names", () => {
  renderAt("/en/nang-luc/mo-hinh", <NangLucPage path="/nang-luc/mo-hinh" />);
  expect(screen.getByRole("heading", { level: 1, name: "Modelling real problems" })).toBeVisible();
  expect(screen.getByRole("tab", { name: /Grades 6–9/ })).toHaveAttribute("aria-selected", "true");
});

test("an unknown skill says so", () => {
  renderAt("/nang-luc/khong-co", <NangLucPage path="/nang-luc/khong-co" />);
  expect(screen.getByRole("heading", { name: "Không có năng lực này" })).toBeVisible();
});
