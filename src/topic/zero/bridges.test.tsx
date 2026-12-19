import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { setLang } from "../../lib/store.ts";
import { BridgeFigures } from "./bridges.tsx";

vi.mock("../../labs/Graph.tsx", () => ({ Graph: () => null }));

test.each(["sequence", "limit", "integral"])("keeps the Riemann readout in math mode only for formulas on %s", (topicId) => {
  for (const lang of ["vi", "en"] as const) {
    setLang(lang);
    const view = render(<BridgeFigures topicId={topicId} />);
    const slider = screen.getByRole("slider", { name: lang === "vi" ? "Số dải n" : "Number of strips n" });
    const read = slider.closest("figure")!.querySelector(".fz-read")!;
    for (const n of [10, 1, 17, 30]) {
      fireEvent.change(slider, { target: { value: String(n) } });
      const formulas = Array.from(read.querySelectorAll("annotation"), (node) => node.textContent);
      expect(formulas).toContain(String(2 * n));
      expect(formulas).toContain("\\frac{1}{4}");
      expect(formulas).toContain("\\frac{1}{3}\\approx0" + (lang === "vi" ? "{,}" : ".") + "333333");
      expect(read.querySelector(".katex-error")).toBeNull();
      const plain = read.cloneNode(true) as Element;
      plain.querySelectorAll(".katex").forEach((node) => node.remove());
      expect(plain.textContent).not.toMatch(/\$|\\[a-z]+/i);
      expect(plain.textContent).toContain(lang === "vi" ? "Gấp đôi" : "Doubling");
    }
    view.unmount();
  }
});
