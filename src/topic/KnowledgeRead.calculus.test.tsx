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
  ["limit", "Định lí kẹp và giới hạn của biểu thức dao động", "The squeeze theorem and oscillating expressions"],
  ["survey", "Quy trình khảo sát một hàm số", "Procedure for investigating a function"],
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
      const sections = Array.from(container.querySelectorAll(".kn-section > summary"), el => el.textContent);
      expect(sections).toContain(title);
    }, { timeout: 15_000 });
    if (id !== "calculus-advanced") {
      const prompts = container.querySelectorAll(".kn-check");
      expect(prompts.length).toBe(id === "derivative" ? 1 : 2);
      for (const prompt of prompts) {
        const answer = prompt.querySelector("details")!;
        expect(answer.open).toBe(false);
        answer.querySelector("summary")!.click();
        expect(answer.open).toBe(true);
        expect(answer.querySelector(".katex")).not.toBeNull();
        answer.querySelector("summary")!.click();
        expect(answer.open).toBe(false);
      }
    }
    expect(container.querySelector(".kn-section .katex")).not.toBeNull();
    expect(container.querySelector(".katex-error")).toBeNull();
  }, 20_000);
}
