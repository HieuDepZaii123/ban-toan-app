import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { methodsData } from "../methods/catalog.ts";
import { MethodsPage } from "./MethodsPage.tsx";

const hrefs = () => [...document.querySelectorAll(".study-list a")].map((a) => a.getAttribute("href"));

afterEach(() => {
  cleanup();
  window.history.replaceState(null, "", "/");
});

test("picking a grade shows only that grade's methods and keeps it in the address", () => {
  window.history.replaceState(null, "", "/phuong-phap");
  render(<MethodsPage path="/phuong-phap" />);
  expect(hrefs()).toContain("/phuong-phap/luong-giac");
  expect(hrefs()).not.toContain("/phuong-phap/trung-binh-cong");
  fireEvent.click(screen.getByRole("button", { name: "Lớp 4" }));
  expect(hrefs()).toEqual(["/phuong-phap/trung-binh-cong"]);
  expect(window.location.search).toBe("?lop=4");
});

test("every method is reachable from one of the chips", () => {
  window.history.replaceState(null, "", "/phuong-phap");
  render(<MethodsPage path="/phuong-phap" />);
  const seen = new Set<string | null>();
  for (const chip of screen.getByRole("group", { name: "Lọc theo lớp" }).querySelectorAll("button")) {
    fireEvent.click(chip);
    for (const href of hrefs()) seen.add(href);
  }
  expect(seen.size).toBe(methodsData.methods.length);
});

test("a grade method goes back to its own grade", () => {
  render(<MethodsPage path="/phuong-phap/trung-binh-cong" />);
  expect(screen.getByRole("link", { name: "Về trang chọn cách" }).getAttribute("href")).toBe("/phuong-phap?lop=4");
});
