import { fireEvent, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { renderAt } from "../test/render.tsx";
import { Challenges } from "./Challenges.tsx";

function draw(tool: "Compa" | "Thước", from: string, to: string) {
  fireEvent.click(screen.getByRole("button", { name: tool }));
  const [first, second] = screen.getAllByRole("combobox");
  fireEvent.change(first!, { target: { value: from } });
  fireEvent.change(second!, { target: { value: to } });
  fireEvent.click(screen.getByRole("button", { name: "Vẽ" }));
}

test("an equilateral triangle in four steps earns two stars and is kept on this device", () => {
  setLang("vi");
  renderAt("/xuong-hinh?cong-cu=thu-thach", <Challenges />);
  expect(screen.getByRole("heading", { name: "Thử thách thước và compa" })).toBeInTheDocument();
  draw("Compa", "0", "1");
  draw("Compa", "1", "0");
  // Each circle also meets line AB (C, D); the two circles meet at E (below) and F (above).
  draw("Thước", "0", "5");
  expect(screen.getByRole("status")).not.toHaveTextContent("Xong");
  draw("Thước", "1", "5");
  expect(screen.getByRole("status")).toHaveTextContent("Xong trong 4 bước, bằng số bước chuẩn. Hai sao!");
  expect(JSON.parse(localStorage.getItem("bt-construct-best") ?? "{}")).toEqual({ "tam-giac-deu": 4 });
  const list = screen.getByRole("group", { name: "Chọn thử thách" });
  expect(within(list).getByRole("button", { name: /Tam giác đều, 2 sao/ })).toBeInTheDocument();
});

test("repeating a figure is refused with a reason, and undo removes the last step", () => {
  setLang("vi");
  renderAt("/xuong-hinh?cong-cu=thu-thach", <Challenges />);
  draw("Compa", "0", "1");
  draw("Compa", "0", "1");
  expect(screen.getByRole("status")).toHaveTextContent("Bước này không vẽ được");
  expect(screen.getByRole("heading", { name: "Các bước (1)" })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Hoàn tác" }));
  expect(screen.getByRole("heading", { name: "Các bước (0)" })).toBeInTheDocument();
});

test("a share link opens the same challenge with the same steps", () => {
  setLang("en");
  renderAt("/en/xuong-hinh?cong-cu=thu-thach&thu-thach=trung-diem&buoc=c0-1.c1-0", <Challenges />);
  expect(screen.getByRole("button", { name: /Midpoint/, pressed: true })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Steps (2)" })).toBeInTheDocument();
  expect(screen.getByText("Circle at A through B")).toBeInTheDocument();
});
