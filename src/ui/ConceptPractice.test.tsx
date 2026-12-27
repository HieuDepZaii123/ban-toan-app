import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { renderAt } from "../test/render.tsx";
import { KnowledgeRead } from "../topic/KnowledgeRead.tsx";
import { ScienceStudy } from "../science/ScienceStudy.tsx";
import { FinanceGlossary } from "../science/FinanceGlossary.tsx";
import { FinanceFormulas } from "../science/FinanceFormulas.tsx";
import glossary from "../content/applications/glossary.ts";
import formulas from "../content/applications/formulas.ts";
import { ConceptPractice } from "./ConceptPractice.tsx";

test("Vietnamese entries support retry, independent hints, solutions and equivalent fractions", async () => {
  setLang("vi");
  renderAt("/t/quadratic", <KnowledgeRead topicId="quadratic" />);
  const toggle = await screen.findByRole("button", { name: /Bài tập vận dụng · Hàm số bậc hai/ }, { timeout: 10000 });
  fireEvent.click(toggle);
  // The section also holds a real-world example with its own answer form, so stay inside this practice.
  const practice = within(toggle.closest(".concept-practice") as HTMLElement);
  const form = within(practice.getByRole("form"));
  const answer = form.getByRole("textbox");
  const submit = () => fireEvent.click(form.getByText("Kiểm tra"));
  expect(form.queryByText(/Cần/)).toBeNull();
  fireEvent.click(form.getByText("Gợi ý"));
  expect(form.getByText(/Xét hệ số/)).toBeVisible();
  fireEvent.change(answer, { target: { value: "4/0" } });
  submit();
  expect(form.getByRole("status")).toHaveTextContent("mẫu khác 0");
  fireEvent.change(answer, { target: { value: "0,3" } });
  submit();
  expect(form.getByRole("status")).toHaveTextContent("Chưa đúng");
  fireEvent.change(answer, { target: { value: "6 / 2" } });
  submit();
  expect(form.getByRole("status")).toHaveTextContent("Chính xác!");
  fireEvent.click(form.getByText("Lời giải"));
  expect(form.getByText("Ẩn lời giải")).toBeVisible();
  fireEvent.click(toggle);
  fireEvent.click(toggle);
  expect(practice.getByRole("textbox")).toHaveValue("6 / 2");
  fireEvent.click(practice.getByText("Làm lại"));
  expect(practice.getByRole("textbox")).toHaveValue("");
  expect(screen.queryByText("Ẩn lời giải")).toBeNull();
});

test("English distributions loads its reading and a practice question under Binomial", async () => {
  setLang("en");
  renderAt("/en/t/distributions", <KnowledgeRead topicId="distributions" />);
  fireEvent.click(await screen.findByRole("button", { name: "Apply it · Binomial" }, { timeout: 10000 }));
  expect(screen.getByRole("form").querySelector("p")).toHaveAttribute("lang", "en");
  fireEvent.change(screen.getByRole("textbox"), { target: { value: "12" } });
  fireEvent.click(screen.getByText("Check"));
  expect(screen.getByRole("status")).toHaveTextContent("Correct!");
  fireEvent.click(screen.getByRole("button", { name: "Exercise 2" }));
  expect(screen.getByRole("textbox")).toHaveValue("");
  expect(screen.getByRole("form").querySelector("p")).toHaveTextContent(/customers/i);
  fireEvent.change(screen.getByRole("textbox"), { target: { value: "40" } });
  fireEvent.click(screen.getByText("Check"));
  expect(screen.getByRole("button", { name: "Apply it · Binomial" })).toHaveTextContent("2/2");
});

test("science choices are scoped to their own concepts", () => {
  setLang("vi");
  // The science page now holds lesson links, so it renders inside the router as in the app.
  renderAt("/khoa-hoc/sinh-hoc", <ScienceStudy id="sinh-hoc" />);
  fireEvent.click(screen.getByRole("button", { name: /Bài tập vận dụng · Tế bào/ }));
  fireEvent.click(screen.getByRole("button", { name: /Bài tập vận dụng · Màng tế bào/ }));
  const [one, two] = screen.getAllByRole("radiogroup");
  const first = within(one!.closest("form")!);
  const second = within(two!.closest("form")!);
  fireEvent.click(first.getByText("Kiểm tra"));
  expect(first.getByRole("status")).toHaveTextContent("Hãy chọn");
  fireEvent.click(first.getByLabelText("Cơ quan"));
  fireEvent.click(second.getByLabelText("Từ 2% sang 8%"));
  fireEvent.click(first.getByText("Kiểm tra"));
  expect(first.getByRole("status")).toHaveTextContent("Chính xác!");
  expect(second.getByRole("status")).toBeEmptyDOMElement();
});

test("finance lookup keeps the exercise with the term after filtering", async () => {
  setLang("vi");
  const { container } = render(<><FinanceGlossary /><FinanceFormulas /></>);
  const names = Array.from(container.querySelectorAll("dt strong"), t => t.textContent);
  expect(names.sort()).toEqual(Object.keys(glossary).sort());
  expect(container.querySelectorAll(".concept-toggle")).toHaveLength(0);
  fireEvent.click(screen.getByText("Tra cứu thuật ngữ tài chính"));
  await waitFor(() => expect(container.querySelectorAll("dd .concept-toggle")).toHaveLength(names.length));
  expect(container.querySelectorAll("article .concept-toggle")).toHaveLength(0);
  fireEvent.click(screen.getByText("Sổ công thức tài chính và kế toán"));
  await waitFor(() => expect(container.querySelectorAll("article .concept-toggle")).toHaveLength(Object.keys(formulas).length));
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "Vốn gốc" } });
  fireEvent.click(screen.getByRole("button", { name: "Bài tập vận dụng · Vốn gốc" }));
  const practice = within(screen.getByRole("form"));
  expect(practice.getByText(/36 triệu đồng/)).toBeVisible();
  fireEvent.change(practice.getByRole("textbox"), { target: { value: "33" } });
  fireEvent.click(practice.getByText("Kiểm tra"));
  expect(practice.getByRole("status")).toHaveTextContent("Chính xác!");
});

test("a tiny probability is not rounded to zero and decimal commas work", () => {
  setLang("vi");
  render(<ConceptPractice name="Xác suất" exercises={[{
    vi: ["Tính xác suất", "Đếm trường hợp", "Chia cho tổng số"],
    en: ["Find the probability", "Count cases", "Divide by the total"],
    answer: 1 / 10000000,
  }, {
    vi: ["Đếm kết quả", "Liệt kê", "Có 3 kết quả"],
    en: ["Count outcomes", "List them", "There are 3 outcomes"],
    answer: 3,
  }]} />);
  fireEvent.click(screen.getByRole("button"));
  for (const value of ["0", "0,0000001"]) {
    fireEvent.change(screen.getByRole("textbox"), { target: { value } });
    fireEvent.click(screen.getByText("Kiểm tra"));
    expect(screen.getByRole("status")).toHaveTextContent(value === "0" ? "Chưa đúng" : "Chính xác!");
  }
});

test("moving between an input and a choice preserves separate work, feedback and hints", async () => {
  setLang("vi");
  renderAt("/t/quadratic", <KnowledgeRead topicId="quadratic" />);
  const toggle = await screen.findByRole("button", { name: "Bài tập vận dụng · Hàm số bậc hai" }, { timeout: 10000 });
  const practice = within(toggle.closest(".concept-practice") as HTMLElement);
  fireEvent.click(toggle);
  const first = practice.getByRole("button", { name: "Bài 1", pressed: true });
  const second = practice.getByRole("button", { name: "Bài 2", pressed: false });
  fireEvent.change(practice.getByRole("textbox"), { target: { value: "6 / 2" } });
  fireEvent.click(practice.getByText("Kiểm tra"));
  fireEvent.click(practice.getByText("Gợi ý"));
  expect(toggle).toHaveTextContent("1/2");
  fireEvent.click(second);
  expect(practice.queryByRole("textbox")).toBeNull();
  expect(practice.getByRole("status")).toBeEmptyDOMElement();
  expect(practice.getByText("Gợi ý")).toHaveAttribute("aria-expanded", "false");
  fireEvent.click(practice.getAllByRole("radio")[0]!);
  fireEvent.click(practice.getByText("Kiểm tra"));
  expect(practice.getByRole("status")).toHaveTextContent("Chưa đúng");
  fireEvent.click(practice.getAllByRole("radio")[1]!);
  fireEvent.click(practice.getByText("Kiểm tra"));
  fireEvent.click(practice.getByText("Lời giải"));
  expect(toggle).toHaveTextContent("2/2");
  fireEvent.click(first);
  expect(practice.getByRole("textbox")).toHaveValue("6 / 2");
  expect(practice.getByText("Gợi ý")).toHaveAttribute("aria-expanded", "true");
  expect(practice.queryByText("Ẩn lời giải")).toBeNull();
  fireEvent.click(practice.getByText("Làm lại"));
  expect(toggle).toHaveTextContent("1/2");
  fireEvent.click(second);
  expect(practice.getAllByRole("radio")[1]).toBeChecked();
  expect(practice.getByRole("status")).toHaveTextContent("Chính xác!");
  expect(practice.getByText("Ẩn lời giải")).toBeVisible();
  fireEvent.click(toggle);
  fireEvent.click(toggle);
  expect(practice.getByRole("button", { name: /Bài 2/, pressed: true })).toBeVisible();
});
