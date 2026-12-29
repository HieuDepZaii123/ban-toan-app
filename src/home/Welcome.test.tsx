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
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Không chỉ giải được bài toán, mà còn hiểu được Toán học.");
  view.unmount();
  setLang("en");
  const en = renderAt("/", <Welcome />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Not just solving the problem, but understanding mathematics.");
  en.unmount();
  saveInterfaceLanguage("fr");
  const fr = renderAt("/", <Welcome />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Pas seulement résoudre le problème, mais comprendre les mathématiques.");
  fr.unmount();
  saveInterfaceLanguage("ja");
  renderAt("/", <Welcome />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("問題が解けるだけでなく、 数学そのものが分かる。");
});

test("the footer carries the brand line", () => {
  renderAt("/", <SiteFooter />);
  expect(screen.getByText("Không chỉ giải được bài toán, mà còn hiểu được Toán học.")).toBeVisible();
});
