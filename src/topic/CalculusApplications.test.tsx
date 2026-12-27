import { fireEvent, render } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { loadTopic } from "../content/loadTopic.ts";
import { RouteProvider } from "../lib/route.tsx";
import { getData, questionKey, setLang } from "../lib/store.ts";
import CalculusApplications from "./CalculusApplications.tsx";
import { Practice } from "./Practice.tsx";

afterEach(() => {
  window.history.replaceState(null, "", "/");
  setLang("vi");
});

const cases = [
  ["derivative", 6, 6, "72 m²", "lớn nhất", "Maximum", "deriv-fence"],
  ["integral", 6, 4, "48 L", "vừa đầy", "Exactly full", "int-pump"],
  ["calculus-advanced", 8, 20, "30 °C", "Vừa đạt", "Exactly 30", "ca-cooling"],
] as const;

for (const [id, count, input, result, vi, en, related] of cases) {
  test.each(["vi", "en"] as const)(id + " updates its graph and links to every drill in %s", async language => {
    const topic = await loadTopic(id);
    const path = (language === "en" ? "/en" : "") + "/t/" + id;
    window.history.replaceState(null, "", path);
    setLang(language);
    const view = render(<RouteProvider><CalculusApplications topicId={id} /></RouteProvider>);
    const marker = view.container.querySelector("svg circle");
    const initial = marker?.getAttribute("cx");
    const slider = view.getByRole("slider");
    fireEvent.change(slider, { target: { value: String(input) } });
    expect(marker?.getAttribute("cx")).not.toBe(initial);
    expect(view.getByRole("status").textContent).toContain(language === "vi" ? vi : en);
    expect(view.container.querySelector(".calc-pair span strong")?.textContent).toBe(result);
    for (const edge of ["0", slider.getAttribute("max")]) {
      fireEvent.change(slider, { target: { value: edge } });
      expect(Number.isFinite(Number(marker?.getAttribute("cy")))).toBe(true);
      expect(view.getByRole("status").textContent).not.toContain(language === "vi" ? vi : en);
    }
    fireEvent.click(view.getByText(language === "vi" ? "Xem cách giải" : "See the reasoning"));
    expect(view.container.querySelector("details .katex")).not.toBeNull();
    expect(view.container.querySelector(".katex-error")).toBeNull();
    const links = view.getAllByRole("link").map(el => el.getAttribute("href"));
    const ids = topic.questions.slice(-count).map(question => question.id);
    expect(links).toEqual(ids.map(q => path + "?tab=lam&q=" + q));
    expect(new Set(links).size).toBe(count);
    for (const q of ids) {
      const spec = topic.vary.find(item => item.id === q)!;
      const prompts = new Set<string>();
      for (let i = 0; i < 5; i++) {
        const { stem } = spec.draw(() => (i + 0.5) / 5);
        prompts.add(language === "vi" ? stem.prompt : stem.promptEn);
        expect(new Set(stem.choices).size).toBe(4);
      }
      expect(prompts.size).toBe(5);
    }
  });

  test(id + " opens the selected application, shows a hint, grades and redraws", async () => {
    const pack = await loadTopic(id);
    const route = "/t/" + id + "?tab=lam&q=" + related;
    window.history.replaceState(null, "", route);
    const view = render(<RouteProvider><Practice topicId={id} questions={pack.questions} vary={pack.vary} /></RouteProvider>);
    const key = questionKey(id, related);
    const attempt = getData().attempts[key]!;
    const choices = view.container.querySelectorAll<HTMLButtonElement>(".choice");
    expect(choices).toHaveLength(4);
    fireEvent.click(view.getByText("Gợi ý"));
    expect(view.container.querySelector(".hint")).not.toBeNull();
    fireEvent.click(choices[(attempt.pos + 1) % 4]!);
    expect(getData().wrong[key]).toBe((attempt.pos + 1) % 4);
    expect(view.container.querySelectorAll(".solution li")).toHaveLength(3);
    fireEvent.click(view.getByText("Đề mới"));
    expect(view.container.querySelector(".solution")).toBeNull();
    const next = getData().attempts[key]!;
    fireEvent.click(view.container.querySelectorAll<HTMLButtonElement>(".choice")[next.pos]!);
    expect(getData().right[key]).toBeTruthy();
    expect(view.container.querySelector(".katex-error")).toBeNull();
  });
}
