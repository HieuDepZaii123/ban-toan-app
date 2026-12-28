import { fireEvent, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { choiceOrder, whyById } from "../content/whyFormula.ts";
import { renderAt } from "../test/render.tsx";
import { FormulaPage } from "./FormulaPage.tsx";
import { WhyPage } from "./WhyPage.tsx";

test("the why page lists every formula", () => {
  const view = renderAt("/vi-sao", <WhyPage />);
  expect(screen.getByRole("heading", { name: "Vì sao công thức đúng" })).toBeVisible();
  expect(view.container.querySelector('a[href="/vi-sao?f=nghiem-bac-hai"]')).toBeTruthy();
  expect(view.container.querySelector('a[href="/khong-may-tinh"]')).toBeTruthy();
});

test("a wrong step explains itself and the right one moves on", () => {
  const item = whyById["binh-phuong"]!;
  renderAt("/vi-sao?f=binh-phuong", <WhyPage />);
  expect(screen.getByText("Bước 1 trên 3")).toBeVisible();
  const buttons = () => screen.getByRole("group", { name: "Bước tiếp theo" }).querySelectorAll("button");
  const order = choiceOrder(item.id, 0);
  fireEvent.click(buttons()[order.indexOf(1)]!);
  expect(screen.getByText(item.steps[0]!.wrong[0]!.why.vi)).toBeVisible();
  fireEvent.click(buttons()[order.indexOf(0)]!);
  expect(screen.getByText("Bước 2 trên 3")).toBeVisible();
  for (let i = 1; i < item.steps.length; i += 1) fireEvent.click(buttons()[choiceOrder(item.id, i).indexOf(0)]!);
  expect(screen.getByRole("heading", { name: "Bạn vừa tự dựng lại công thức" })).toBeVisible();
  expect(screen.getByText(/Bạn đã thử 1 bước sai/)).toBeVisible();
  fireEvent.change(screen.getByLabelText("Đáp số của bạn"), { target: { value: "49" } });
  fireEvent.click(screen.getByRole("button", { name: "Kiểm" }));
  expect(screen.getByText(/Đúng rồi/)).toBeVisible();
  expect(screen.queryByText("Bạn đã nói được những ý này chưa?")).toBeNull();
  fireEvent.change(screen.getByLabelText("Lời giải thích của bạn"), { target: { value: "Hình vuông lớn chia thành bốn mảnh, có hai hình chữ nhật." } });
  expect(screen.getByText("Bạn đã nói được những ý này chưa?")).toBeVisible();
});

test("the formula book links a formula to its derivation", () => {
  const view = renderAt("/so-cong-thuc", <FormulaPage />);
  expect(view.container.querySelector('a[href="/vi-sao?f=viete"]')).toBeTruthy();
  expect(view.container.querySelector('a[href="/vi-sao?f=dinh-ly-cosin"]')).toBeTruthy();
});
