import { fireEvent, render, screen, within } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { setLang } from "../lib/store.ts";
import { renderAt } from "../test/render.tsx";
import { LangSwitch } from "../ui/LangSwitch.tsx";
import { ScienceDesk } from "./ScienceDesk.tsx";
import { ScienceStudy } from "./ScienceStudy.tsx";
import { controls, runExample, trials } from "./programmingExamples.ts";
import { programHref, programTopics } from "./programmingIndex.ts";
import { programUnits } from "./programmingLessons.ts";

function input(element: HTMLElement, value: string) {
  fireEvent.change(element, { target: { value } });
}
const button = (name: string | RegExp) => screen.getByRole("button", { name });

test.each(["vi", "en"] as const)("science directory links to Python in %s", lang => {
  setLang("vi");
  const prefix = lang === "vi" ? "" : "/en";
  renderAt(prefix + "/khoa-hoc", <ScienceDesk path="/khoa-hoc" />);
  const name = lang === "vi" ? /Toán trong lập trình/ : /Maths in programming/;
  expect(screen.getByRole("link", { name })).toHaveAttribute("href", prefix + "/khoa-hoc/python");
});

for (const lang of ["vi", "en"] as const) {
  const en = lang === "en";
  const prefix = en ? "/en" : "";
  for (const level of ["basic", "exam", "adv"] as const) {
    test("eight interactive Python lessons · " + lang + " · " + level, () => {
      setLang("vi");
      const group = programTopics.filter(item => item.level === level);
      const { container } = renderAt(prefix + programHref(group[0]!.id), <ScienceStudy id="python" />);
      const prog = within(container.querySelector<HTMLElement>(".prog")!);
      const nav = within(screen.getByRole("navigation", { name: en ? "Programming lessons" : "Chọn bài lập trình" }));
      expect(nav.getAllByRole("button")).toHaveLength(8);
      for (const item of group) {
        const id = item.id;
        fireEvent.click(nav.getByRole("button", { name: item[lang] }));
        expect(location.pathname + location.search).toBe(prefix + programHref(id));
        expect(screen.getByRole("heading", { name: item[lang] })).toBeInTheDocument();
        expect(prog.getByRole("textbox")).toHaveValue("");
        expect(prog.queryByText(en ? "Answer:" : "Đáp số:")).toBeNull();
        const sample = runExample(id, lang);
        const code = screen.getByLabelText(en ? "Python code" : "Mã Python");
        expect(code.textContent).toBe(sample.code);
        expect(container.querySelector("samp")?.textContent).toBe(sample.output);
        const file = screen.getByRole("link", { name: en ? "Save .py" : "Tải .py" });
        expect(file).toHaveAttribute("download", id + ".py");
        expect(decodeURIComponent(file.getAttribute("href")!.split(",")[1]!)).toBe(sample.code + "\n");
        fireEvent.click(screen.getByText(en ? "Try it" : "Thử ngay"));
        expect(screen.getByText(trials[id].result[lang])).toBeInTheDocument();
        expect(container.querySelector("samp")?.textContent).toBe(runExample(id, lang, trials[id].values).output);
        expect(container.querySelector(".prog-paper")!.innerHTML).not.toMatch(/NaN|Infinity|undefined/);
        fireEvent.click(screen.getByText(en ? "Back to example" : "Về ví dụ"));
        for (const [vn, english, min, max, start] of controls[id]) {
          const slider = screen.getByLabelText(en ? english : vn);
          expect(slider).toHaveValue(String(start));
          for (const n of [min, max]) {
            input(slider, String(n));
            expect(container.querySelector(".prog-paper")!.innerHTML).not.toMatch(/NaN|Infinity|undefined/);
          }
          fireEvent.click(screen.getByText(en ? "Reset" : "Đặt lại"));
          expect(slider).toHaveValue(String(start));
        }
        input(prog.getByRole("textbox"), programUnits[id].drill.answer.replaceAll("$", ""));
        fireEvent.click(prog.getByText(en ? "Check" : "Kiểm tra"));
        expect(prog.getByText(en ? "Correct!" : "Chính xác!")).toBeInTheDocument();
        fireEvent.click(prog.getByText(en ? "Hint" : "Gợi ý"));
        const next = prog.getByText(en ? "Next step" : "Bước tiếp");
        fireEvent.click(next);
        expect(container.querySelectorAll("ol.steps li")).toHaveLength(2);
        expect(prog.queryByText(en ? "Answer:" : "Đáp số:")).toBeNull();
        fireEvent.click(next);
        expect(prog.getByText(en ? "Answer:" : "Đáp số:")).toBeInTheDocument();
        expect(container.querySelector(".katex-error")).toBeNull();
      }
    }, 15_000);
  }
}

test("a shared link keeps the lesson when changing language, then navigates across levels", () => {
  setLang("vi");
  const { container } = renderAt("/en/khoa-hoc/python?bai=insertion", <><LangSwitch /><ScienceStudy id="python" /></>);
  const prog = within(container.querySelector<HTMLElement>(".prog")!);
  expect(prog.getByRole("tab", { selected: true })).toHaveTextContent("Exam practice");
  fireEvent.click(button("Tiếng Việt"));
  expect(location.pathname + location.search).toBe(programHref("insertion"));
  expect(screen.getByRole("heading", { name: "Sắp xếp chèn" })).toBeInTheDocument();
  // Phần thư viện Python bên dưới cũng có nút Lời giải, nên chỉ tìm trong bài lập trình.
  fireEvent.click(prog.getByRole("button", { name: "Lời giải" }));
  fireEvent.click(prog.getByRole("button", { name: "Ẩn lời giải" }));
  expect(screen.queryByText("Đáp số:")).toBeNull();
  fireEvent.click(prog.getByRole("button", { name: "Lời giải" }));
  fireEvent.click(button(/Bài tiếp theo/));
  expect(screen.getByRole("heading", { name: "Tích phân số" })).toHaveFocus();
  expect(prog.getByRole("tab", { selected: true })).toHaveTextContent("Nâng cao");
  expect(screen.queryByText("Đáp số:")).toBeNull();
  fireEvent.click(button(/Bài trước/));
  expect(location.search).toBe("?bai=insertion");
});

test("previous and next focus the new title below a wrapping header", () => {
  setLang("vi");
  renderAt(programHref("insertion"), <div className="desk"><header className="bar" /><ScienceStudy id="python" /></div>);
  const bounds = vi.spyOn(screen.getByRole("banner"), "getBoundingClientRect");
  bounds.mockReturnValueOnce(new DOMRect(0, 0, 320, 140.6));
  fireEvent.click(button(/Bài tiếp theo/));
  const title = screen.getByRole("heading", { name: "Tích phân số" });
  expect(title).toHaveFocus();
  expect(title.style.scrollMarginTop).toBe("153px");
  bounds.mockReturnValueOnce(new DOMRect(0, 0, 1264, 96));
  fireEvent.click(button(/Bài trước/));
  expect(screen.getByRole("heading", { name: "Sắp xếp chèn" }).style.scrollMarginTop).toBe("108px");
});

test("unknown lessons fall back to the first unit, tabs work by keyboard, mobile selection updates the URL", () => {
  setLang("vi");
  const { container } = renderAt("/khoa-hoc/python?bai=missing", <ScienceStudy id="python" />);
  const prog = within(container.querySelector<HTMLElement>(".prog")!);
  expect(screen.getByRole("heading", { name: "Vòng lặp và tổng" })).toBeInTheDocument();
  for (const [key, level] of [["ArrowLeft", "Nâng cao"], ["ArrowRight", "Cơ bản"], ["End", "Nâng cao"], ["Home", "Cơ bản"]]) {
    fireEvent.keyDown(prog.getByRole("tab", { selected: true }), { key });
    const tab = prog.getByRole("tab", { selected: true });
    expect(tab).toHaveTextContent(level!);
    expect(tab).toHaveFocus();
  }
  input(container.querySelector("select")!, "precision");
  expect(location.search).toBe("?bai=precision");
  expect(container.querySelector("samp")?.textContent).toBe("0.30000000000000004\nFalse\nTrue");
});

test("the dice sample filters the 36 ordered pairs before counting outcomes", () => {
  setLang("vi");
  const { container } = renderAt(programHref("dice"), <ScienceStudy id="python" />);
  fireEvent.click(button("Từ đầu"));
  expect(container.querySelectorAll(".prog-cells span")).toHaveLength(36);
  expect(container.querySelectorAll("del")).toHaveLength(0);
  fireEvent.click(button("Bước sau"));
  expect(container.querySelectorAll("del")).toHaveLength(25);
  fireEvent.click(button("Cuối"));
  expect(container.querySelector("samp")).toHaveTextContent("1/11");
  input(screen.getByLabelText("Tổng cần tìm"), "9");
  expect(container.querySelectorAll(".prog-cells strong")).toHaveLength(2);
  expect(container.querySelector("samp")).toHaveTextContent("2/11");
  fireEvent.click(button("Bước trước"));
  expect(screen.getByText(/Chỉ giữ 11 cặp/)).toBeInTheDocument();
});

test("exact grading distinguishes equivalent fractions, approximate values and invalid answers", () => {
  setLang("vi");
  const { container } = renderAt(programHref("integral"), <ScienceStudy id="python" />);
  const prog = within(container.querySelector<HTMLElement>(".prog")!);
  const grade = (text: string) => {
    input(prog.getByRole("textbox"), text);
    fireEvent.click(prog.getByRole("button", { name: "Kiểm tra" }));
    return prog.getByRole("status");
  };
  for (const value of ["", "3/0", "0/0", "2/3/4", "1e3", "abc"]) {
    expect(grade(value)).toHaveTextContent("mẫu khác 0");
  }
  expect(grade("0,3333333333333333")).toHaveTextContent("Chưa đúng");
  expect(grade("−2 / −6")).toHaveTextContent("Chính xác");
  expect(grade("9007199254740993/27021597764222979")).toHaveTextContent("Chính xác");
  expect(grade("9007199254740992/27021597764222979")).toHaveTextContent("Chưa đúng");
  fireEvent.click(button("Ma trận và phép quay"));
  expect(grade("−3,00")).toHaveTextContent("Chính xác");
  expect(grade("-3.0")).toHaveTextContent("Chính xác");
  expect(prog.queryByText("Đáp số:")).toBeNull();
});

test("degenerate equations keep zero, linear, constant and repeated-root cases distinct", () => {
  setLang("vi");
  const { container } = renderAt(programHref("roots"), <ScienceStudy id="python" />);
  const coefficients = (a: number, b: number, c: number) => {
    [a, b, c].forEach((value, i) => input(screen.getByLabelText("Hệ số " + "abc"[i]), String(value)));
    return container.querySelector("samp")?.textContent;
  };
  expect(coefficients(0, 0, 0)).toBe("R");
  expect(coefficients(0, 0, 1)).toBe("[]");
  expect(coefficients(0, -1, 9)).toBe("9.0");
  expect(Number(container.querySelector(".prog-figure circle")?.getAttribute("cx"))).toBeLessThan(320);
  expect(coefficients(-3, 0, 0)).toBe("0.0");
  expect(coefficients(1, 0, 1)).toBe("[]");
  expect(coefficients(1, -5, 6)).toBe("2.0 3.0");
});

test("copy reflects the active inputs and offers manual fallback when unavailable", async () => {
  setLang("en");
  const writeText = vi.fn().mockResolvedValueOnce(undefined).mockRejectedValueOnce(new Error("denied"));
  vi.stubGlobal("navigator", { clipboard: { writeText } });
  render(<ScienceStudy id="python" />);
  fireEvent.click(button("Copy"));
  expect(await screen.findByText("Copied")).toBeInTheDocument();
  input(screen.getByLabelText("Upper bound n"), "12");
  fireEvent.click(button("Copy"));
  expect(writeText).toHaveBeenLastCalledWith(runExample("sum", "en", [12]).code);
  expect(await screen.findByText(/Select the code/)).toBeInTheDocument();
  fireEvent.click(button("Reset"));
  expect(screen.queryByText(/Select the code/)).toBeNull();
});
