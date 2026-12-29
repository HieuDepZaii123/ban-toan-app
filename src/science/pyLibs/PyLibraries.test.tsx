import { fireEvent, within } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { setLang } from "../../lib/store.ts";
import { renderAt } from "../../test/render.tsx";
import { ScienceStudy } from "../ScienceStudy.tsx";
import { pyLibraries } from "./libraries.ts";
import outputs from "./outputs.json";

const calls = vi.hoisted(() => [] as { code: string; packages: readonly string[] }[]);
// Không tải Pyodide khi kiểm tra giao diện: thay bộ chạy bằng một bản giả.
vi.mock("./pyRunner.ts", () => ({
  isWarm: () => false,
  isPythonWarm: () => false,
  stopPython: () => {},
  runPython: async (code: string, packages: readonly string[], onPhase: (phase: string) => void) => {
    calls.push({ code, packages });
    onPhase("python");
    return code.includes("raise")
      ? { ok: true, stdout: "", clipped: false, error: 'File "<exec>", line 1\nValueError: boom', figures: [] }
      : { ok: true, stdout: "42", clipped: false, error: null, figures: [] };
  },
}));

const stored = outputs as Record<string, { stdout: string; figure?: string }>;

for (const lang of ["vi", "en"] as const) {
  const en = lang === "en";
  const prefix = en ? "/en" : "";
  test("six Python libraries with stored output · " + lang, () => {
    setLang("vi");
    const { container } = renderAt(prefix + "/khoa-hoc/python", <ScienceStudy id="python" />);
    const section = within(container.querySelector<HTMLElement>(".pylib")!);
    expect(section.getByRole("heading", { level: 2, name: en ? "Python libraries for maths" : "Thư viện Python cho toán" })).toBeInTheDocument();
    const tabs = section.getAllByRole("tab");
    expect(tabs.map(tab => tab.textContent)).toEqual(pyLibraries.map(item => item.name));
    for (const library of pyLibraries) {
      fireEvent.click(section.getByRole("tab", { name: library.name }));
      const panel = within(section.getByRole("tabpanel"));
      expect(panel.getByRole("heading", { level: 3, name: library.name })).toBeInTheDocument();
      for (const example of library.examples) {
        const box = within(panel.getByRole("region", { name: new RegExp(example.title[en ? 1 : 0].replace(/[.*+?^${}()|[\]\\]/g, "\\$&")) }));
        expect(box.getByRole("textbox")).toHaveValue(example.code);
        expect(box.getByText((_, node) => node?.tagName === "SAMP" && node.textContent === stored[example.id]!.stdout)).toBeInTheDocument();
        expect(box.queryAllByRole("img")).toHaveLength(stored[example.id]!.figure ? 1 : 0);
        expect(box.getByRole("link")).toHaveAttribute("href", example.lesson.href);
        // Chưa bấm thì chưa tải gì; nút cho biết dung lượng lần đầu.
        expect(box.getByRole("button", { name: en ? /^Run \(first time about \d+ MB\)$/ : /^Chạy \(lần đầu tải khoảng \d+ MB\)$/ })).toBeInTheDocument();
      }
      expect(panel.getAllByRole("group")).toHaveLength(library.drills.length);
    }
  });
}

test("Run sends the edited code and shows the live result", async () => {
  setLang("vi");
  calls.length = 0;
  const { container } = renderAt("/khoa-hoc/python?thu-vien=sympy", <ScienceStudy id="python" />);
  const section = within(container.querySelector<HTMLElement>(".pylib")!);
  expect(section.getByRole("tab", { name: "SymPy" })).toHaveAttribute("aria-selected", "true");
  const first = pyLibraries.find(item => item.id === "sympy")!.examples[0]!;
  const box = within(section.getByRole("region", { name: new RegExp(first.title[0]) }));
  fireEvent.change(box.getByRole("textbox"), { target: { value: "print(6 * 7)" } });
  fireEvent.click(box.getByRole("button", { name: /^Chạy/ }));
  expect(await box.findByText("Kết quả vừa chạy")).toBeInTheDocument();
  expect(box.getByText("42")).toBeInTheDocument();
  expect(calls).toEqual([{ code: "print(6 * 7)", packages: ["sympy"] }]);
  fireEvent.click(box.getByRole("button", { name: "Khôi phục mã" }));
  expect(box.getByRole("textbox")).toHaveValue(first.code);
  expect(box.getByText("Kết quả (đã chạy sẵn)")).toBeInTheDocument();

  fireEvent.change(box.getByRole("textbox"), { target: { value: "raise ValueError('boom')" } });
  fireEvent.click(box.getByRole("button", { name: /^Chạy/ }));
  expect(await box.findByText(/ValueError: boom/)).toBeInTheDocument();
});

test("drill answers are checked exactly", () => {
  setLang("vi");
  const { container } = renderAt("/khoa-hoc/python?thu-vien=scipy", <ScienceStudy id="python" />);
  const panel = within(within(container.querySelector<HTMLElement>(".pylib")!).getByRole("tabpanel"));
  const drill = within(panel.getAllByRole("group")[0]!);
  fireEvent.change(drill.getByRole("textbox", { name: "Câu trả lời" }), { target: { value: "0,375" } });
  fireEvent.click(drill.getByRole("button", { name: "Kiểm tra" }));
  expect(drill.getByText("Chính xác!")).toBeInTheDocument();
});
