import { cleanup, render, waitFor } from "@testing-library/react";
import { expect, test } from "vitest";
import { RouteProvider } from "../lib/route.tsx";
import { GradeDesk } from "./GradeDesk.tsx";
import { gradeBooks } from "../content/grades/index.ts";

for (const { grade, chapters } of gradeBooks) {
  for (const prefix of ["hoc-may-", "hoc-may-tiep-"]) {
  const lesson = chapters.flatMap(c => c.lessons).find(l => l.id === prefix + grade)!;
  for (const lang of ["vi", "en"]) {
    test(`grade ${grade} ${prefix} ML lab in ${lang}`, async () => {
      window.history.replaceState(null, "", `${lang === "en" ? "/en" : ""}/kien-thuc/${grade}/${lesson.id}`);
      const { container } = render(<RouteProvider><GradeDesk /></RouteProvider>);
      await waitFor(() => expect(container.querySelector(".model-lab input[type=range]")).toBeTruthy(), { timeout: 15000 });
      expect(container.textContent).toContain(lang === "vi" ? lesson.title : lesson.titleEn);
      expect(container.textContent?.includes(lesson.summary)).toBe(lang === "vi");
      expect(lesson.drills).toHaveLength(3);
      cleanup();
    }, 20000);
  }
  }
}
