import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { SpaceView } from "./SpaceView.tsx";

beforeEach(() => setLang("vi"));

test("a learner steps through the angle between SC and the base and turns to the true-angle view", () => {
  render(<SpaceView />);
  fireEvent.click(screen.getByRole("button", { name: "Chóp có SA ⊥ đáy chữ nhật" }));
  fireEvent.change(screen.getByRole("combobox", { name: "Câu hỏi" }), { target: { value: "6" } });
  expect(screen.getByText("Bước 1/4")).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "Bước tiếp" }));
  expect(screen.getByText(/hạ SA vuông góc với \(ABCD\)/)).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "Nhìn đúng góc" }));
  expect(screen.getByText("Bước 4/4")).toBeVisible();
  expect(screen.getByText(/góc SCA/)).toBeVisible();
  expect(screen.getByText(/Nhìn thẳng vào mặt phẳng \(SCA\)/)).toBeVisible();
});

test("dragging and the arrow keys turn the figure, and the height slider changes the answer", () => {
  render(<SpaceView />);
  const figure = screen.getByRole("img", { name: /Chóp tứ giác đều/ });
  const before = figure.getAttribute("aria-label");
  fireEvent.keyDown(figure, { key: "ArrowLeft" });
  expect(figure.getAttribute("aria-label")).not.toBe(before);
  fireEvent.change(screen.getByRole("combobox", { name: "Câu hỏi" }), { target: { value: "4" } });
  fireEvent.click(screen.getByRole("button", { name: "Hiện hết" }));
  expect(screen.getByText(/φ = 54,74°/)).toBeVisible();
  fireEvent.change(screen.getByRole("slider", { name: /Chiều cao/ }), { target: { value: "0.7" } });
  expect(screen.queryByText(/φ = 54,74°/)).toBeNull();
});

test("the slice mode explains why a pyramid holds a third of the prism", () => {
  render(<SpaceView />);
  fireEvent.click(screen.getByRole("button", { name: "Lát cắt và thể tích" }));
  fireEvent.change(screen.getByRole("slider", { name: /Độ cao lát cắt/ }), { target: { value: "50" } });
  expect(screen.getByText(/k = 0,5\. Diện tích lát cắt bằng k² = 0,25 lần đáy/)).toBeVisible();
  expect(screen.getByRole("img", { name: "Diện tích lát cắt theo độ cao" })).toBeVisible();
});

test("a learner builds their own figure: own data, an added point and their own question", () => {
  render(<SpaceView />);
  fireEvent.click(screen.getByRole("button", { name: "Chóp có SA ⊥ đáy chữ nhật" }));
  fireEvent.click(screen.getByRole("button", { name: "Tự dựng hình" }));
  fireEvent.change(screen.getByRole("textbox", { name: "Cạnh AD" }), { target: { value: "a" } });
  fireEvent.change(screen.getByRole("textbox", { name: /Điểm thêm/ }), { target: { value: "N: trên SC, SN = 2NC" } });
  fireEvent.change(screen.getByRole("textbox", { name: /Câu hỏi của bạn/ }), { target: { value: "d(N, (ABCD))" } });
  fireEvent.click(screen.getByRole("button", { name: "Hiện hết" }));
  expect(screen.getByText(/Khoảng cách là N\w? = a√2\/3/)).toBeVisible();
  fireEvent.change(screen.getByRole("textbox", { name: /Câu hỏi của bạn/ }), { target: { value: "d(Z, (ABCD))" } });
  expect(screen.getByText(/Hình chưa có điểm Z/)).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "+ trung điểm" }));
  expect(screen.getByRole("textbox", { name: /Điểm thêm/ })).toHaveValue("N: trên SC, SN = 2NC\nM: trung điểm SB");
});
