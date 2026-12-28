import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import App from "../App.tsx";
import { setLang } from "../lib/store.ts";

const query = "?khu=thuc-dia&cong-cu=tram-do";
const press = (name: string) => fireEvent.click(screen.getByRole("button", { name }));

test("the workshop keeps a custom exercise, its answer and URL parameters across editions", async () => {
  setLang("vi");
  window.history.replaceState(null, "", "/xuong-hinh" + query + "#svTitle");
  render(<App />);
  fireEvent.click(await screen.findByRole("button", { name: "Chiều cao cây" }, { timeout: 8000 }));
  fireEvent.change(screen.getByRole("slider", { name: /ngang d/ }), { target: { value: "22.5" } });
  press("Ghi vào sổ");
  press("Luyện ngay");
  press("Bài 2");
  fireEvent.change(screen.getByRole("textbox", { name: /Đáp số/ }), { target: { value: "27,47" } });
  press("Tùy chọn");
  press("English");
  expect(location.pathname).toBe("/en/xuong-hinh");
  expect(location.search).toBe(query);
  expect(location.hash).toBe("#svTitle");
  expect(screen.getByRole("button", { name: "Challenge 2" })).toHaveAttribute("aria-pressed", "true");
  expect(screen.getByRole("textbox", { name: /Answer/ })).toHaveValue("27,47");
  expect(document.getElementById("svBookGiven")).toHaveTextContent("22.5 m");
  press("Tiếng Việt");
  expect(location.pathname).toBe("/xuong-hinh");
  expect(screen.getByRole("textbox", { name: /Đáp số/ })).toHaveValue("27,47");
  press("Chiều cao cây");
  expect(screen.getByRole("slider", { name: /ngang d/ })).toHaveValue("22.5");
});

test("a direct English survey link takes precedence over a saved Vietnamese preference", async () => {
  setLang("vi");
  window.history.replaceState(null, "", "/en/xuong-hinh" + query);
  render(<App />);
  expect(await screen.findByRole("button", { name: "River width" }, { timeout: 8000 })).toBeVisible();
  expect(screen.getByText("CH ≈ 25.36 m")).toBeVisible();
  expect(screen.getByRole("searchbox", { name: "Find a tool" })).toBeVisible();
});
