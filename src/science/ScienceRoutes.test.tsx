import { fireEvent, render, screen } from "@testing-library/react";
import App from "../App.tsx";
import { expect, test } from "vitest";
import { flushSave, setLang } from "../lib/store.ts";
import { renderAt } from "../test/render.tsx";
import { ScienceDesk } from "./ScienceDesk.tsx";

const finance = ["ke-toan", "tai-chinh", "cau-truc-von", "dinh-gia"];

test("switching editions through the app keeps the book fair chapter and order", async () => {
  setLang("vi");
  const path = "/khoa-hoc/kinh-te";
  window.history.replaceState(null, "", path);
  render(<App />);
  fireEvent.click(await screen.findByText("4. Mua sách", {}, { timeout: 5000 }));
  fireEvent.click(screen.getByText("Nếu tặng thêm một túi thì sao?"));
  expect(screen.getByText(/Mua được 2 cuốn/)).toHaveTextContent("36.000 đ");
  fireEvent.click(screen.getByRole("button", { name: "Tùy chọn" }));
  fireEvent.click(screen.getByRole("button", { name: "English" }));
  expect(location.pathname).toBe("/en" + path);
  expect(screen.getByText("Meet me at the book fair")).toBeVisible();
  expect(screen.getByText(/You can buy 2 books/)).toHaveTextContent("36,000 VND");
});

test.each(finance)("opening /en/khoa-hoc/%s overrides a saved Vietnamese preference", (slug) => {
  setLang("vi");
  const path = "/khoa-hoc/" + slug;
  renderAt("/en" + path, <ScienceDesk path={path} />);
  const summary = screen.getByText("Finance and accounting formula book");
  fireEvent.click(summary);
  const book = summary.closest("details")!;
  expect(book.querySelectorAll("article .katex")).toHaveLength(35);
  expect(book.querySelector(".katex-error")).toBeNull();
  fireEvent.change(screen.getByLabelText("Search finance formulas"), { target: { value: "WACC" } });
  expect(book.querySelector("article h4")?.textContent).toContain("WACC");
  expect(screen.getByText("1 formula")).toBeVisible();
  fireEvent.click(screen.getByText("Financial glossary"));
  fireEvent.change(screen.getByLabelText("Search by name or abbreviation"), { target: { value: "WACC" } });
  expect(screen.getByText("1 term")).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "Settings" }));
  expect(screen.getByRole("button", { name: "English" })).toHaveAttribute("aria-pressed", "true");
});

test("switching language on a science page keeps the topic and search parameters", () => {
  setLang("vi");
  const path = "/khoa-hoc/ke-toan";
  renderAt(path + "?from=menu", <ScienceDesk path={path} />);
  fireEvent.click(screen.getByRole("button", { name: "Tùy chọn" }));
  fireEvent.click(screen.getByRole("button", { name: "English" }));
  expect(location.pathname + location.search).toBe("/en" + path + "?from=menu");
  expect(screen.getByText("Finance and accounting formula book")).toBeVisible();
  flushSave();
  expect(JSON.parse(localStorage.getItem("ban-toan")!).lang).toBe("en");
});

test("DevOps is available on the web development page", async () => {
  setLang("vi");
  const path = "/khoa-hoc/lap-trinh-web";
  renderAt(path, <ScienceDesk path={path} />);
  expect(await screen.findByRole("heading", { name: "DevOps: từ mã nguồn đến phát hành an toàn" }, { timeout: 5000 })).toBeVisible();
});
