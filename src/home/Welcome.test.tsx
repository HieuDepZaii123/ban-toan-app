import { screen } from "@testing-library/react";
import { beforeEach, expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { renderAt } from "../test/render.tsx";
import { saveInterfaceLanguage } from "../ui/interfaceLanguage.ts";
import { SiteFooter } from "../ui/SiteFooter.tsx";
import { Welcome } from "./Welcome.tsx";

beforeEach(() => {
  localStorage.clear();
  saveInterfaceLanguage("vi");
  setLang("vi");
});

test("the home heading is the brand line in every interface language", () => {
  const view = renderAt("/", <Welcome />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Học cách tư duy, phân tích và giải quyết vấn đề bằng toán học.");
  view.unmount();
  setLang("en");
  const en = renderAt("/", <Welcome />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Learn to think, analyse and solve problems with maths.");
  en.unmount();
  saveInterfaceLanguage("fr");
  const fr = renderAt("/", <Welcome />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Apprendre à réfléchir, à analyser et à résoudre des problèmes avec les mathématiques.");
  fr.unmount();
  saveInterfaceLanguage("ja");
  renderAt("/", <Welcome />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("数学を通して考え、分析し、 問題を解決する力を身につける。");
});

test("the footer carries the brand line", () => {
  renderAt("/", <SiteFooter />);
  expect(screen.getByText("Học cách tư duy, phân tích và giải quyết vấn đề bằng toán học.")).toBeVisible();
});
