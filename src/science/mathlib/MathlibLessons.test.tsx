import { fireEvent, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { setLang } from "../../lib/store.ts";
import { renderAt } from "../../test/render.tsx";
import { ScienceStudy } from "../ScienceStudy.tsx";
import { leanDrills, leanExamples } from "./lessons.ts";
import { leanWebHref } from "./leanWeb.ts";

for (const lang of ["vi", "en"] as const) {
  const en = lang === "en";
  test("Mathlib proofs with Lean 4 Web links · " + lang, () => {
    setLang("vi");
    const { container } = renderAt((en ? "/en" : "") + "/khoa-hoc/python", <ScienceStudy id="python" />);
    const section = within(container.querySelector<HTMLElement>("#mathlib-lean")!);
    expect(section.getByRole("heading", { level: 2 })).toHaveTextContent(en ? "Mathlib: proofs a computer checks" : "Mathlib: chứng minh để máy kiểm");
    const cards = container.querySelectorAll<HTMLElement>("#mathlib-lean .pylib-example");
    expect(cards).toHaveLength(leanExamples.length);
    leanExamples.forEach((example, i) => {
      const card = within(cards[i]!);
      expect(card.getByText((_, node) => node?.tagName === "CODE" && node.textContent === example.code)).toBeInTheDocument();
      expect(card.getByRole("link", { name: en ? "Open on Lean 4 Web" : "Mở trên Lean 4 Web" })).toHaveAttribute("href", leanWebHref(example.code));
      expect(card.getByRole("link", { name: example.lesson.label[en ? 1 : 0] })).toHaveAttribute("href", example.lesson.href);
    });
    expect(section.getAllByRole("group")).toHaveLength(leanDrills.length);
  });
}

test("a Lean drill accepts the number that makes the proof compile", () => {
  setLang("vi");
  const { container } = renderAt("/khoa-hoc/python?thu-vien=mathlib", <ScienceStudy id="python" />);
  const drill = within(within(container.querySelector<HTMLElement>("#mathlib-lean")!).getAllByRole("group")[1]!);
  fireEvent.change(drill.getByRole("textbox", { name: "Câu trả lời" }), { target: { value: "385" } });
  fireEvent.click(drill.getByRole("button", { name: "Kiểm tra" }));
  expect(drill.getByText("Chính xác!")).toBeInTheDocument();
});
