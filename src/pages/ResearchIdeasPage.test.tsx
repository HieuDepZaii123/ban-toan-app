import { expect, test } from "vitest";
import { fireEvent, waitFor } from "@testing-library/react";
import { cards as topics } from "../content/cards.ts";
import { GRADES, loadGradeBook } from "../content/grades/load.ts";
import { chapterProjects } from "../research/chapterProjects.ts";
import { renderAt } from "../test/render.tsx";
import { projects } from "../research/projects.ts";
import { studyBriefs } from "../research/briefs.ts";
import { ResearchIdeasPage } from "./ResearchIdeasPage.tsx";

test("each grade chapter and topic has a bilingual project", async () => {
  const keys = [];
  for (const grade of GRADES) {
    const book = await loadGradeBook(grade);
    for (const chapter of book!.chapters) {
      const key = grade + "/" + chapter.id;
      keys.push(key);
      expect(chapter.lessons[0]?.id).toBeTruthy();
      for (const lang of ["vi", "en"] as const) {
        expect(chapterProjects[key]?.[lang]).toMatch(/^.+\? .+/);
      }
    }
  }
  expect(Object.keys(chapterProjects).sort()).toEqual(keys.sort());
  expect(new Set(projects.map(p => studyBriefs.find(s => s.id === p.study)?.topic))).toEqual(new Set(topics.map(c => c.id)));
});

test("chapter links and grade changes show only matching projects", async () => {
  const { container, findByText } = renderAt("/nghien-cuu?lop=1&muc=c-so-10", <ResearchIdeasPage />);
  await findByText("Xếp 8 hạt thành vòng có đổi số hạt?");
  const visible = () => container.querySelectorAll('[aria-labelledby="du-an"] article');
  expect(visible()).toHaveLength(1);
  expect(visible()[0]?.querySelector("details")?.open).toBe(true);
  fireEvent.change(container.querySelector("#project-grade")!, {target:{value:"12"}});
  await waitFor(() => expect(container.querySelector('option[value="c-xs-12"]')).toBeTruthy());
  fireEvent.change(container.querySelector("#project-topic")!, {target:{value:"probability"}});
  expect(visible()).toHaveLength(2);
  fireEvent.change(container.querySelector("#project-grade")!, {target:{value:"university"}});
  const universityProjects = projects.filter(project => {
    const topic = studyBriefs.find(s => s.id === project.study)?.topic;
    return topics.some(card => card.grade === "university" && card.id === topic);
  });
  expect(visible()).toHaveLength(universityProjects.length);
  for (const project of universityProjects) {
    expect(Array.from(visible()).some(article => article.textContent?.includes(project.vi.title))).toBe(true);
  }
});

for (const lang of ["vi", "en"] as const) {
  test(`research projects open with steps and a matching study in ${lang}`, () => {
    const path = lang === "en" ? "/en/nghien-cuu" : "/nghien-cuu";
    const { container } = renderAt(path, <ResearchIdeasPage />);
    const cards = container.querySelectorAll('[aria-labelledby="du-an"] article');
    expect(cards).toHaveLength(projects.length);
    expect(cards.length).toBeGreaterThanOrEqual(6);
    cards.forEach((card, i) => {
      const project = projects[i]!;
      expect(card.querySelector("h3")?.textContent).toBe(project[lang].title);
      card.querySelector("summary")!.click();
      expect(card.querySelector("details")?.open).toBe(true);
      expect(card.querySelectorAll("li")).toHaveLength(3);
      expect(card.textContent).toContain(project[lang].output);
      expect(card.querySelector(".katex-error")).toBeNull();
      const url = new URL(card.querySelector("a")!.href);
      const study = studyBriefs.find((item) => item.id === project.study);
      expect(study).toBeDefined();
      expect(url.pathname.endsWith("/t/" + study?.topic)).toBe(true);
      expect(url.searchParams.get("tab")).toBe("nc");
      expect(url.searchParams.get("n")).toBe(project.study);
    });
  });
}
