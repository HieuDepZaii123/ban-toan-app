import { useState } from "react";
import { fireEvent, screen, within } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { setLang } from "../../lib/store.ts";
import { renderAt } from "../../test/render.tsx";
import { ScienceDesk } from "../ScienceDesk.tsx";
import { ScienceStudy } from "../ScienceStudy.tsx";
import { ScienceLab } from "./ScienceLab.tsx";
import { describe, local } from "./display.ts";
import { modelFor, specs, subjects, type Level, type Settings, type Subject } from "./models.ts";
import { levels, notebook } from "./study.ts";
import { mountViewer } from "./viewport.ts";

function Book({ lang, subject }: { lang: "vi" | "en"; subject: Subject }) {
  const [level, setLevel] = useState<Level>("basic");
  return <ScienceLab subject={subject} lang={lang} level={level} choose={setLevel} />;
}

for (const lang of ["vi", "en"] as const) {
  const { text: t, read } = local(lang);
  const prefix = lang === "vi" ? "" : "/en";
  test("the science home links to each model in " + lang, () => {
    setLang(lang);
    renderAt(prefix + "/khoa-hoc", <ScienceDesk path="/khoa-hoc" />);
    const home = within(screen.getByRole("navigation", { name: t("Phòng thí nghiệm 3D", "3D science lab") }));
    expect(home.getAllByRole("link")).toHaveLength(6);
    for (const subject of Object.keys(subjects) as Subject[]) for (const id of subjects[subject]) {
      const link = home.getByText(read(specs[id].title)).closest("a");
      expect(link).toHaveAttribute("href", prefix + "/khoa-hoc/" + subject + "?phan=3d&mo-hinh=" + id);
    }
  });

  test.each(Object.keys(subjects) as Subject[])("both models, three levels, hints, grading and reset in " + lang + " for %s", subject => {
    renderAt(prefix + "/khoa-hoc/" + subject, <Book subject={subject} lang={lang} />);
    const lab = screen.getByRole("region", { name: t("Phòng thí nghiệm 3D", "3D science lab") });
    const view = within(lab);
    const modes = within(view.getByRole("group", { name: t("Chọn mô hình", "Select model") }));
    const tabs = within(view.getByRole("group", { name: t("Mức thí nghiệm", "Lab level") }));
    for (const id of subjects[subject]) {
      fireEvent.click(modes.getByText(read(specs[id].title)));
      expect(lab).toHaveAttribute("data-experiment", id);
      expect(view.getByRole("img").getAttribute("aria-label")).toContain(read(specs[id].title));
      expect(new URLSearchParams(location.search).get("mo-hinh")).toBe(id);
      for (const level of Object.keys(levels) as Level[]) {
        fireEvent.click(tabs.getByText(read(levels[level])));
        const { options, concept, example, correct, drill, trial } = notebook[id][level];
        expect(view.getByText(read(concept), { exact: true })).toBeVisible();
        expect(view.getByText(read(example), { exact: true })).toBeVisible();
        const values = (s: Settings) => describe(modelFor(id, s), lang).metrics.map(([, value]) => value);
        const readings = () => [...lab.querySelectorAll(".bt3-readout dd:first-of-type")].map(dd => dd.textContent);
        const [first, second] = trial;
        fireEvent.click(view.getByText(second ? t("So sánh trên mô hình", "Compare on the model") : t("Thử trên mô hình", "Try on the model")));
        expect(readings()).toEqual(values(second ?? first));
        expect(view.getByRole("img")).toHaveFocus();
        if (second) {
          expect([...lab.querySelectorAll(".bt3-before")].map(dd => dd.textContent))
            .toEqual(values(first).map(value => t("Mốc · ", "Pinned · ") + value));
          fireEvent.click(view.getByText(t("Đổi với mốc", "Swap with reference")));
          expect(readings()).toEqual(values(first));
        }
        fireEvent.click(view.getByText(t("Khôi phục số liệu trước ví dụ", "Restore pre-example settings")));
        expect(readings()).toEqual(values(specs[id].defaults));
        expect(lab.querySelector(".bt3-before")).toBeNull();
        const task = view.getByRole("group", { name: t("Tự kiểm", "Check yourself") });
        const quiz = within(task);
        expect(task).toHaveTextContent(t(drill.q, drill.qEn));
        const hint = t(drill.steps[0]!, drill.stepsEn[0]!);
        expect(task).not.toHaveTextContent(hint);
        expect(task.querySelector("ol")).toBeNull();
        fireEvent.click(quiz.getByText(t("Gợi ý 3D", "Lab hint")));
        expect(task).toHaveTextContent(hint);
        expect(task.querySelector("ol")).toBeNull();
        fireEvent.click(quiz.getByText(t("Ẩn gợi ý", "Hide clue")));
        fireEvent.click(quiz.getByText(read(options[(correct + 1) % 3]!)));
        expect(task).toHaveTextContent(t("Chưa đúng", "Not quite"));
        fireEvent.click(quiz.getByText(read(options[correct])));
        expect(task).toHaveTextContent(t("Đúng rồi", "Correct."));
        fireEvent.click(quiz.getByText(t("Xem cách giải", "Show reasoning")));
        expect(quiz.getAllByRole("listitem")).toHaveLength(3);
        expect(task.querySelector("strong")).toHaveTextContent(read(options[correct]));
        fireEvent.click(quiz.getByText(t("Ẩn cách giải", "Hide reasoning")));
        expect(task.querySelector("ol")).toBeNull();
        fireEvent.click(quiz.getByText(t("Làm lại", "Try again")));
        expect(task.querySelector('[aria-pressed="true"]')).toBeNull();
      }
    }
  });
}

test("a 3D link scrolls only to the requested lab and switching models clears fieldwork anchors", () => {
  const original = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "scrollIntoView");
  const targets: HTMLElement[] = [];
  Object.defineProperty(HTMLElement.prototype, "scrollIntoView", {
    configurable: true, value(this: HTMLElement) { targets.push(this); },
  });
  try {
    const first = renderAt("/khoa-hoc/hoa?phan=3d&mo-hinh=crystal", <ScienceStudy id="hoa" />);
    expect(targets.map(el => el.id)).toEqual(["phong-thi-nghiem-3d"]);
    first.unmount();
    targets.length = 0;
    const next = renderAt("/khoa-hoc/hoa?du-an=1&tu=menu", <ScienceStudy id="hoa" />);
    expect(targets.length).toBe(1);
    expect(targets[0]?.id).not.toBe("phong-thi-nghiem-3d");
    fireEvent.click(next.container.querySelector(".bt3 > header button:last-child")!);
    expect(location.search).toBe("?tu=menu&phan=3d&mo-hinh=crystal");
    expect(targets.at(-1)?.id).toBe("phong-thi-nghiem-3d");
  } finally {
    if (original) Object.defineProperty(HTMLElement.prototype, "scrollIntoView", original);
    else Reflect.deleteProperty(HTMLElement.prototype, "scrollIntoView");
  }
});

test("deep links, main lesson level and local reference are synchronised without copying the new drills into the old list", () => {
  setLang("vi");
  renderAt("/khoa-hoc/sinh-hoc?phan=3d&mo-hinh=leaf&tu=menu", <ScienceStudy id="sinh-hoc" />);
  const lab = screen.getByRole("region", { name: "Phòng thí nghiệm 3D" });
  const view = within(lab);
  expect(lab).toHaveAttribute("data-experiment", "leaf");
  fireEvent.click(view.getByRole("button", { name: "Ghim để so sánh" }));
  fireEvent.change(view.getByRole("slider", { name: "Góc nghiêng · θ" }), { target: { value: "60" } });
  expect(view.getByText("4 W")).toBeVisible();
  expect(view.getByText("Mốc · 6,93 W")).toBeVisible();
  fireEvent.click(view.getByText("So sánh trên mô hình"));
  expect(view.getByText("Mốc · 8 W")).toBeVisible();
  expect(view.getByText("0 W")).toBeVisible();
  fireEvent.click(view.getByText("Khôi phục số liệu trước ví dụ"));
  expect(view.getByText("4 W")).toBeVisible();
  expect(view.getByText("Mốc · 6,93 W")).toBeVisible();
  fireEvent.click(view.getByRole("button", { name: "Chuẩn thi" }));
  expect(screen.getByRole("tab", { name: "Chuẩn thi" })).toHaveAttribute("aria-selected", "true");
  expect(screen.getAllByText(notebook.leaf.exam.drill.q)).toHaveLength(1);
  fireEvent.click(view.getByText("Xem cách giải"));
  fireEvent.click(screen.getByRole("tab", { name: "Nâng cao" }));
  expect(view.getByText("Xem cách giải")).toHaveAttribute("aria-expanded", "false");
  fireEvent.click(view.getByText("Diện tích màng tế bào"));
  expect(location.search).toContain("tu=menu");
  expect(view.queryByText("Mốc · 6,93 W")).not.toBeInTheDocument();
  fireEvent.click(view.getByText("Lá đón ánh sáng"));
  expect(view.getByText("4 W")).toBeVisible();
  fireEvent.click(view.getByText("Đặt lại thông số"));
  expect(view.getByText("6,93 W")).toBeVisible();
  fireEvent.click(view.getByText("Bỏ mốc so sánh"));
  expect(view.queryByText("Mốc · 6,93 W")).not.toBeInTheDocument();
});

test("a foreign model key cannot load a different subject or lose the original content", () => {
  renderAt("/en/khoa-hoc/hoa?phan=3d&mo-hinh=__proto__", <ScienceStudy id="hoa" />);
  const lab = screen.getByRole("region", { name: "3D science lab" });
  expect(lab).toHaveAttribute("data-experiment", "molecule");
  expect(screen.getByText("How many moles are in 36 g of water?")).toBeInTheDocument();
  const view = within(lab);
  fireEvent.click(view.getByText("CH₄"));
  expect(view.getByText("109.5°")).toBeVisible();
  fireEvent.click(view.getByText("Crystal unit cell"));
  fireEvent.click(view.getByText("FCC"));
  expect(view.getByText("74.05%")).toBeVisible();
  expect(view.getByText("12")).toBeVisible();
});

test("Three.js renders all six scenes in SVG, rotates, seeks, stops when hidden and releases the animation loop", () => {
  const frames = new Map<number, FrameRequestCallback>();
  let index = 0;
  vi.stubGlobal("requestAnimationFrame", (fn: FrameRequestCallback) => { frames.set(++index, fn); return index; });
  vi.stubGlobal("cancelAnimationFrame", (id: number) => { frames.delete(id); });
  const host = document.createElement("div");
  Object.defineProperties(host, { clientWidth: { value: 450 }, clientHeight: { value: 300 } });
  let hidden = false;
  vi.spyOn(document, "hidden", "get").mockImplementation(() => hidden);
  const engine = vi.fn();
  const onFrame = vi.fn();
  const viewer = mountViewer(host, true, engine, onFrame);
  const draw = () => {
    const callbacks = [...frames.values()];
    frames.clear();
    callbacks.forEach(fn => fn(index * 70));
    expect(host.querySelector("svg path")).not.toBeNull();
    expect(host.innerHTML).not.toMatch(/NaN|Infinity/);
    return host.querySelector("svg")!.innerHTML;
  };
  try {
    expect(engine).toHaveBeenCalledWith("svg");
    for (const id of Object.values(subjects).flat()) {
      viewer.show(modelFor(id, specs[id].defaults), "vi");
      const first = draw();
      viewer.move("right");
      expect(draw() === first).toBe(false);
      viewer.move("reset");
      expect(draw() === first).toBe(true);
      if (id === "membrane" || id === "helix") {
        viewer.move("step");
        expect(draw() === first).toBe(false);
        expect(onFrame).toHaveBeenLastCalledWith(1 / 16, expect.objectContaining({ id }), "vi");
        viewer.play(true);
        viewer.seek(.5);
        expect(draw() === first).toBe(false);
        expect(onFrame).toHaveBeenLastCalledWith(.5, expect.objectContaining({ id }), "vi");
        expect(frames.size).toBe(0);
        viewer.seek(1.3);
        draw();
        expect(onFrame).toHaveBeenLastCalledWith(1, expect.objectContaining({ id }), "vi");
        viewer.seek(NaN);
        expect(frames.size).toBe(0);
        viewer.seek(-.1);
        expect(draw() === first).toBe(true);
      }
      expect(frames.size).toBe(0);
    }
    viewer.play(true);
    draw();
    expect(frames.size).toBe(1);
    hidden = true;
    document.dispatchEvent(new Event("visibilitychange"));
    expect(frames.size).toBe(0);
    hidden = false;
    document.dispatchEvent(new Event("visibilitychange"));
    expect(frames.size).toBe(1);
    expect(engine).not.toHaveBeenCalledWith("error");
  } finally {
    viewer.destroy();
  }
  expect(frames.size).toBe(0);
  expect(host.children).toHaveLength(0);
});

test("SVG stays interactive when a visible browser stops sending frames and leaves no pending timer", () => {
  vi.useFakeTimers();
  vi.stubGlobal("requestAnimationFrame", () => 1);
  vi.stubGlobal("cancelAnimationFrame", vi.fn());
  vi.spyOn(document, "hidden", "get").mockReturnValue(false);
  const host = document.createElement("div");
  Object.defineProperties(host, { clientWidth: { value: 320 }, clientHeight: { value: 260 } });
  const clock = vi.fn();
  const viewer = mountViewer(host, true, vi.fn(), clock);
  try {
    viewer.show(modelFor("helix", [10, 20, 0]), "en");
    vi.advanceTimersByTime(500);
    expect(host.querySelector("svg path")).not.toBeNull();
    viewer.seek(.25);
    vi.advanceTimersByTime(80);
    expect(clock).toHaveBeenLastCalledWith(.25, expect.objectContaining({ id: "helix" }), "en");
    viewer.play(true);
    vi.advanceTimersByTime(180);
    expect(clock.mock.calls.length).toBeGreaterThan(2);
    viewer.destroy();
    expect(vi.getTimerCount()).toBe(0);
  } finally {
    if (host.children.length) viewer.destroy();
    vi.useRealTimers();
  }
});
