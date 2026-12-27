import { render, waitFor } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { RouteProvider } from "../lib/route.tsx";
import { setLang } from "../lib/store.ts";
import { saveInterfaceLanguage } from "../ui/interfaceLanguage.ts";
import { KnowledgeRead } from "./KnowledgeRead.tsx";

afterEach(() => {
  saveInterfaceLanguage("vi");
  setLang("vi");
});

const topics = [
  ["derivative", "Số e, hàm mũ và công thức Leibniz", "Euler’s number, exponentials and the Leibniz rule"],
  ["integral", "Công thức Leibniz cho tích phân phụ thuộc tham số", "Leibniz rule for parameter-dependent integrals"],
  ["calculus-advanced", "Phương trình vi phân tuyến tính", "Linear differential equations"],
] as const;

for (const [id, vi, en] of topics) {
  test.each(["vi", "en", "fr", "ja"] as const)("renders " + id + " in %s with typeset formulas", async (language) => {
    const edition = language === "vi" ? "vi" : "en";
    setLang(edition);
    saveInterfaceLanguage(language);
    window.history.replaceState(null, "", (edition === "vi" ? "" : "/en") + "/t/" + id);
    const title = language === "vi" ? vi : language === "en" ? en
      : language === "fr" ? (await import(`../content/i18n/fr/${id}.json`)).default[vi]
      : (await import(`../content/i18n/ja/${id}.json`)).default[vi];
    const { container } = render(<RouteProvider><KnowledgeRead topicId={id} /></RouteProvider>);
    await waitFor(() => {
      const sections = Array.from(container.querySelectorAll(".kn-section summary"), el => el.textContent);
      expect(sections).toContain(title);
    }, { timeout: 15_000 });
    expect(container.querySelector(".kn-section .katex")).not.toBeNull();
    expect(container.querySelector(".katex-error")).toBeNull();
  }, 20_000);
}
