import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, expect, test, vi } from "vitest";
import { gradeBooks, lessonsOf } from "../../content/grades/index.ts";
import { RouteProvider } from "../../lib/route.tsx";
import { getData } from "../../lib/store.ts";
import { gradeSimulation } from "../../simulations/catalog.ts";
import { context, normalize, settings } from "../../simulations/model.ts";
import { GradeDesk } from "../GradeDesk.tsx";
import { lessonSolids } from "../lessonSolids.ts";
import { lessonExperiments } from "./catalog.ts";
import { gradeLabs } from "./models.ts";

afterEach(() => vi.unstubAllGlobals());

test("every lesson in all twelve books has exactly one simulation destination", () => {
  const active = new Set<string>();
  expect(gradeBooks.map((b) => b.grade)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  for (const book of gradeBooks) {
    for (const { lesson } of lessonsOf(book)) {
      const slug = book.grade + "/" + lesson.id;
      const sources = [
        gradeSimulation(book.grade, lesson.id),
        // A topic simulation takes the tab. The inline solid remains part of the lesson.
        !gradeSimulation(book.grade, lesson.id) && lessonSolids[slug],
        gradeLabs[lesson.id as keyof typeof gradeLabs],
        lessonExperiments[slug],
      ];
      expect(sources.filter(Boolean), slug).toHaveLength(1);
      if (lessonExperiments[slug]) active.add(slug);
    }
  }
  expect([...active].sort()).toEqual(Object.keys(lessonExperiments).sort());
});

test("each slider changes the picture and has a reachable, nontrivial goal", () => {
  for (const [slug, spec] of Object.entries(lessonExperiments)) {
    const frame = (x: number) => spec.frame(context("vi", normalize(spec, { x })));
    const { initial } = settings(spec);
    expect(frame(initial.x!).reached, slug).toBe(false);
    const [min, max, step] = spec.controls.x!.bounds;
    let solved = false;
    const art = new Set<string>();
    for (let i = 0; i <= Math.round((max - min) / step); i++) {
      const current = frame(min + i * step);
      solved ||= current.reached;
      const svg = renderToStaticMarkup(<svg>{current.art}</svg>);
      expect(svg + current.description + current.equation, slug).not.toMatch(/NaN|Infinity|undefined|—/);
      art.add(svg);
    }
    expect(art.size, slug).toBeGreaterThan(1);
    expect(solved, slug).toBe(true);
    expect(spec.question[0], slug).not.toEqual(spec.question[1]);
  }
}, 60000);

test.each([
  ["1/dem-10", 8, 2],
  ["2/cong-nho", 7, 35],
  ["3/nhan-hai-chu", 4, 48],
  ["4/chia-quy", 6, 90],
  ["5/hang-thap-phan", 2, 3.42],
  ["6/tri-tuyet-doi", -4, 4],
  ["7/nang-suat-in", 15, 8],
  ["8/so-sanh-goi", 10, 0],
  ["9/viete", -2, -4],
  ["10/phuong-sai", 3, 6],
  ["11/tong-cap-so", 5, 15],
  ["12/bayes-cay", 20, 0.5],
  ["1/khoi-hop-lap-phuong", 3, 0],
  ["3/thoi-gian-3", 45, 15],
  ["7/duong-cao-3-duong-7", 8, 2],
  ["10/dinh-li-cosin", 90, 5],
  ["11/ty-so-the-tich", 0.5, 0.125],
  ["12/tiep-dien-cau", 5, 25],
  ["12/van-toc-qd", 4, 4],
] as const)("checks the calculation for %s", (slug, x, expected) => {
  const spec = lessonExperiments[slug]!;
  const ctx = context("en", { x });
  expect(spec.frame(ctx).metrics[1]![1]).toEqual(ctx.approx(expected, 3));
});

test("the lesson link, pin, reset and return keep simulation state separate from practice", async () => {
  vi.stubGlobal("matchMedia", () => ({ matches: false, addEventListener() {}, removeEventListener() {} }));
  window.history.replaceState(null, "", "/en/kien-thuc/1/dem-10");
  const before = getData().right;
  render(
    <RouteProvider>
      <GradeDesk />
    </RouteProvider>,
  );
  fireEvent.click(await screen.findByRole("link", { name: "Simulate" }, { timeout: 20000 }));
  expect(window.location.search).toBe("?tab=mo-phong");
  const slider = await screen.findByRole("slider", { name: "Filled dots" }, { timeout: 20000 });
  const section = within(slider.closest("section")!);
  fireEvent.click(section.getByRole("button", { name: "Pin results" }));
  fireEvent.change(slider, { target: { value: "8" } });
  expect(section.getByRole("img")).toHaveAccessibleName(/Empty dots 2/);
  expect(section.getByText(/Goal met/, { selector: "h3" })).toBeVisible();
  expect(getData().params["sim:grade:1/dem-10"]?.x).toBe(8);
  fireEvent.click(section.getByRole("button", { name: "Reset" }));
  expect(slider).toHaveValue("4");
  fireEvent.click(screen.getByRole("link", { name: "Back to lesson" }));
  await waitFor(() => expect(window.location.search).toBe(""));
  expect(window.location.pathname).toBe("/en/kien-thuc/1/dem-10");
  expect(getData().right).toEqual(before);
}, 60000);
