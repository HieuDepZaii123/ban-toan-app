import { fireEvent, screen, within } from "@testing-library/react";
import { beforeEach, expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { renderAt } from "../test/render.tsx";
import { IntlPage } from "./IntlPage.tsx";
import { CURRICULA } from "./curricula.ts";

beforeEach(() => {
  localStorage.clear();
  setLang("vi");
});

test("the hub lists the five curricula, each in its own language", () => {
  renderAt("/quoc-te", <IntlPage path="/quoc-te" />);
  expect(screen.getByRole("heading", { level: 1, name: "Toán theo chương trình các nước" })).toBeInTheDocument();
  for (const c of CURRICULA) {
    const link = screen.getByRole("link", { name: new RegExp(c.name) });
    expect(link).toHaveAttribute("href", `/quoc-te/${c.id}`);
    expect(link.closest("li")).toHaveAttribute("lang", c.lang);
  }
});

test("a French lesson checks a comma decimal and remembers the exercise", () => {
  renderAt("/quoc-te/phap/probabilites-conditionnelles", <IntlPage path="/quoc-te/phap/probabilites-conditionnelles" />);
  expect(screen.getByRole("heading", { level: 1, name: "Probabilités conditionnelles" })).toBeInTheDocument();
  const card = within(screen.getByRole("article", { name: "Exercice 3" }));
  const box = card.getByLabelText("Ta réponse");
  fireEvent.change(box, { target: { value: "0,5" } });
  fireEvent.click(card.getByRole("button", { name: "Vérifier" }));
  expect(card.getByRole("status")).toHaveTextContent("Pas encore");
  fireEvent.click(card.getByRole("button", { name: "Indice" }));
  expect(document.querySelector(".intl-hint annotation")?.textContent).toContain(String.raw`\dfrac{P(A\cap B)}{P(B)}`);
  fireEvent.change(box, { target: { value: "0,47" } });
  fireEvent.click(card.getByRole("button", { name: "Vérifier" }));
  expect(card.getByRole("status")).toHaveTextContent("Bonne réponse !");
  expect(card.getByRole("heading", { name: "Correction" })).toBeInTheDocument();
  expect(screen.getByText("Exercices réussis : 1 sur 3.")).toBeInTheDocument();
  expect(JSON.parse(localStorage.getItem("ban-toan-quoc-te") ?? "[]")).toEqual(["fr-pc-3"]);
});

test("a Japanese lesson accepts a fraction typed with full-width digits", () => {
  renderAt("/quoc-te/nhat/baai-kakuritsu", <IntlPage path="/quoc-te/nhat/baai-kakuritsu" />);
  const card = within(screen.getByRole("article", { name: "問 2" }));
  fireEvent.change(card.getByLabelText("答え"), { target: { value: "５/１６" } });
  fireEvent.click(card.getByRole("button", { name: "答え合わせ" }));
  expect(card.getByRole("status")).toHaveTextContent("正解！");
  expect(screen.getByRole("link", { name: "次の単元 →" })).toHaveAttribute("href", "/quoc-te/nhat/shisu-taisu");
});

test("an English curriculum page groups lessons by course and cites its sources", () => {
  renderAt("/quoc-te/anh", <IntlPage path="/quoc-te/anh" />);
  expect(screen.getByRole("heading", { level: 2, name: "GCSE Mathematics (Higher tier)" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Circle theorems" })).toHaveAttribute("href", "/quoc-te/anh/circle-theorems");
  expect(screen.getByRole("heading", { name: "Official documents consulted" })).toBeInTheDocument();
});

test("an unknown lesson says so in the curriculum's language", () => {
  renderAt("/quoc-te/my/nope", <IntlPage path="/quoc-te/my/nope" />);
  expect(screen.getByRole("heading", { level: 1, name: "There is no lesson here." })).toBeInTheDocument();
});

test("the English edition keeps links inside /en", () => {
  setLang("en");
  renderAt("/en/quoc-te", <IntlPage path="/quoc-te" />);
  expect(screen.getByRole("heading", { level: 1, name: "Maths from other countries' curricula" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /Senior secondary maths in Australia/ })).toHaveAttribute("href", "/en/quoc-te/uc");
});
