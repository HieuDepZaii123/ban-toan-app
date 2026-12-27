import { fireEvent, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { saveInterfaceLanguage } from "../ui/interfaceLanguage.ts";
import { setLang } from "../lib/store.ts";
import { renderAt } from "../test/render.tsx";
import { DataLab } from "./DataLab.tsx";
import { ScienceStudy } from "./ScienceStudy.tsx";

for (const lang of ["vi", "en"] as const) {
  const vi = lang === "vi";

  test(`data analysis lessons, foundations and 3-level drills work in ${lang}`, () => {
    setLang(lang);
    renderAt(vi ? "/khoa-hoc/du-lieu" : "/en/khoa-hoc/du-lieu", <ScienceStudy id="du-lieu" />);

    expect(
      screen.getByRole("heading", {
        name: vi ? "Kiến thức đại cương về Phân tích dữ liệu" : "Data analysis foundations",
      }),
    ).toBeVisible();
    expect(screen.getByRole("heading", { name: vi ? "Xưởng phân tích dữ liệu trực tiếp" : "Interactive data analysis lab" })).toBeVisible();

    const tabs = vi ? ["Cơ bản", "Chuẩn thi", "Nâng cao"] : ["Foundations", "Exam practice", "Advanced"];
    const primaryAnswers = vi
      ? ["Trung bình 5, trung vị 4", "8/3", "2,5"]
      : ["Mean 5, median 4", "8/3", "2.5"];

    tabs.forEach((tabName, idx) => {
      fireEvent.click(screen.getByRole("tab", { name: tabName }));
      const groups = screen.getAllByRole("group").filter((el) =>
        el.getAttribute("aria-label")?.startsWith(vi ? "Bài luyện" : "Practice"),
      );
      expect(groups).toHaveLength(4);
      const first = within(groups[0]!);
      fireEvent.click(first.getByRole("button", { name: vi ? "Gợi ý" : "Hint" }));
      expect(groups[0]).not.toHaveTextContent(vi ? "Đáp số:" : "Answer:");
      fireEvent.click(first.getByRole("button", { name: vi ? "Lời giải" : "Solution" }));
      expect(groups[0]).toHaveTextContent(primaryAnswers[idx]!);
    });
  });

  test(`DataLab switches modes, applies samples and accepts custom input in ${lang}`, () => {
    setLang(lang);
    renderAt(vi ? "/khoa-hoc/du-lieu" : "/en/khoa-hoc/du-lieu", <DataLab lang={lang} />);

    // 1. Summary & Outliers mode (default)
    const box = () => screen.getByRole("textbox");
    expect(box()).toHaveValue("12, 13, 14, 15, 16, 18, 42");
    expect(screen.getByRole("status")).toHaveTextContent(/42/);

    // Custom input with an invalid token
    fireEvent.change(box(), { target: { value: "2, 4, 6, 8, bad" } });
    expect(screen.getByRole("alert")).toHaveTextContent("bad");
    expect(screen.getByRole("status")).toHaveTextContent(vi ? "Không có điểm nào vượt hàng rào" : "No points exceed the fences");

    // Reset sample
    fireEvent.click(screen.getByRole("button", { name: vi ? "Khôi phục mẫu" : "Reset sample" }));
    expect(box()).toHaveValue("12, 13, 14, 15, 16, 18, 42");

    // 2. Regression & Residuals mode
    fireEvent.click(screen.getByRole("button", { name: vi ? "2. Hồi quy & Phần dư" : "2. Regression & Residuals" }));
    fireEvent.click(screen.getByRole("button", { name: vi ? "Phần dư dạng chữ U" : "U-shaped residuals" }));
    expect(screen.getByRole("table")).toHaveTextContent("11.8".replace(".", vi ? "," : "."));
    expect(screen.getByRole("img", { name: vi ? "Biểu đồ phần dư theo x" : "Residuals versus x" })).toBeVisible();

    // Custom regression input
    fireEvent.change(box(), { target: { value: "1, 2\n2, 4\n3, 6" } });
    expect(screen.getByRole("status")).toHaveTextContent(vi ? "Hệ số góc b = 2" : "Slope b = 2");

    // 3. Cleaning & Coverage mode
    fireEvent.click(screen.getByRole("button", { name: vi ? "3. Làm sạch & Độ phủ" : "3. Cleaning & Coverage" }));
    expect(screen.getByRole("status")).toHaveTextContent(vi ? "5 mã sạch" : "5 clean IDs");
    fireEvent.click(screen.getByRole("button", { name: vi ? "Bảng có xung đột mã" : "Table with ID conflict" }));
    expect(screen.getByRole("alert")).toHaveTextContent("A1");
  });
}

test("delivery sample reports denominators and does not publish disputed results", () => {
  setLang("vi");
  renderAt("/khoa-hoc/du-lieu", <DataLab lang="vi" />);
  fireEvent.click(screen.getByRole("button", {name:/3\. Làm sạch/}));
  fireEvent.click(screen.getByRole("button", {name:"Dự án giao hàng"}));
  expect(screen.getByText("1/2 · 50%")).toBeVisible();
  expect(screen.getByText("3/3 · 100%")).toBeVisible();
  expect(screen.getByText("4/5 · 80%")).toBeVisible();
  expect(screen.getByText(/66,67%.*83,33%/)).toBeVisible();
  expect(screen.getAllByRole("row")).toHaveLength(7);
  fireEvent.change(screen.getByRole("textbox"), {target:{value:"order_id,area,on_time\nD,A,1\n,A,1"}});
  expect(screen.getByRole("alert")).toHaveTextContent(/thiếu mã.*Dòng 3/);
  expect(screen.getByText(/Sửa các dòng/)).toBeVisible();
  expect(screen.queryByText("Gộp")).toBeNull();
});

test("Simpson sliders demonstrate reversal, equality and equal mix", () => {
  setLang("vi");
  renderAt("/khoa-hoc/du-lieu", <DataLab lang="vi" />);
  fireEvent.click(screen.getByRole("button", {name:/4\. Nghịch lý Simpson/}));
  const out = screen.getByRole("status");
  expect(out).toHaveTextContent(/45%.*75%.*Đảo chiều/);
  fireEvent.change(screen.getAllByRole("slider")[0]!, {target:{value:"70"}});
  expect(out).toHaveTextContent(/75%.*75%.*cùng tỉ lệ/);
  fireEvent.click(screen.getByText("Cùng cơ cấu 50/50"));
  expect(out).toHaveTextContent(/65%.*55%/);
  fireEvent.click(screen.getByText("Cơ cấu ban đầu"));
  expect(out).toHaveTextContent(/45%.*75%/);
});

test("stack repeated dots, include maximum in histogram, label both plot axes", () => {
  setLang("en");
  renderAt("/en/khoa-hoc/du-lieu", <DataLab lang="en" />);
  fireEvent.change(screen.getByRole("textbox"), {target:{value:"8 8 8 10"}});
  const dots = Array.from(screen.getByRole("img").querySelectorAll("circle"));
  expect(new Set(dots.map(dot => dot.getAttribute("cy"))).size).toBe(3);
  fireEvent.click(screen.getByText("Frequency histogram"));
  expect(screen.getByText("[9; 10]").parentElement?.querySelector("b")).toHaveTextContent("1");
  fireEvent.click(screen.getByRole("button", {name:/2\. Regression/}));
  for (const svg of screen.getAllByRole("img")) {
    expect(svg.querySelectorAll("text").length).toBeGreaterThanOrEqual(8);
  }
});

for (const [lang, title, lab, simpson, result] of [
  ["fr", "Bases de l’analyse de données", "Atelier interactif d’analyse de données", "4. Paradoxe de Simpson", "Inversion"],
  ["ja", "データ分析の基礎", "データ分析を試そう", "4. シンプソンのパラドックス", "逆転"],
] as const) {
  test("uses localised explanations, buttons and dynamic outputs in " + lang, async () => {
    setLang("en");
    saveInterfaceLanguage(lang);
    const view = renderAt("/en/khoa-hoc/du-lieu", <ScienceStudy id="du-lieu" />);
    try {
      expect(await screen.findByRole("heading", {name:title}, {timeout:5000})).toBeVisible();
      expect(screen.getByRole("heading", {name:lab})).toBeVisible();
      expect(screen.getByRole("status")).not.toHaveTextContent(/Tukey fences|\{\d+\}/);
      fireEvent.click(screen.getByRole("button", {name:/^2\. /}));
      fireEvent.change(screen.getByRole("textbox"), {target:{value:"1,2\n2,2"}});
      expect(screen.getByText(/Quand y est constant|y が一定/)).toBeVisible();
      fireEvent.click(screen.getByRole("button", {name:/^3\. /}));
      expect(screen.getByRole("status")).toHaveTextContent(/Doublons supprimés|重複行/);
      expect(screen.getByRole("status").textContent).not.toMatch(/\{\d+\}/);
      fireEvent.click(screen.getByRole("button", {name:simpson}));
      expect(screen.getByRole("status")).toHaveTextContent(result);
    } finally {
      view.unmount();
      saveInterfaceLanguage("en");
    }
  });
}
