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
      // Formulas render as KaTeX, so compare the prose around them.
      const prose = lesson.summary.split(/\$[^$]*\$/).map(part => part.trim()).filter(part => /\p{L}{2}/u.test(part));
      expect(prose.length).toBeGreaterThan(0);
      expect(prose.every(part => container.textContent?.includes(part))).toBe(lang === "vi");
      // A chapter exercise can follow the three lab drills.
      expect(lesson.drills.filter(d => !d.prompt.startsWith("Vận dụng: "))).toHaveLength(3);
      expect(lesson.drills.length).toBeLessThanOrEqual(4);
      cleanup();
    }, 20000);
  }
  }
}
