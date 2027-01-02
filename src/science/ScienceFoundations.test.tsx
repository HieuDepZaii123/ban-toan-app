import { fireEvent, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { renderAt } from "../test/render.tsx";
import { sciences } from "./catalog.ts";
import { ScienceDesk } from "./ScienceDesk.tsx";
import { ScienceStudy } from "./ScienceStudy.tsx";

test("lists physics and chemistry as general science subjects", () => {
  setLang("vi");
  renderAt("/khoa-hoc", <ScienceDesk path="/khoa-hoc" />);

  expect(screen.getByRole("heading", { name: "Các mảng bên cạnh Toán." })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /Vật lý/ })).toHaveAttribute("href", "/khoa-hoc/vat-ly");
  expect(screen.getByRole("link", { name: /Kinh tế học/ })).toHaveAttribute("href", "/khoa-hoc/kinh-te");
  expect(screen.getByRole("link", { name: /Sinh học/ })).toHaveAttribute("href", "/khoa-hoc/sinh-hoc");
  expect(screen.getByRole("link", { name: /Hóa học/ })).toHaveAttribute("href", "/khoa-hoc/hoa");
});

test("shows physics foundations before the existing practice levels", () => {
  setLang("vi");
  renderAt("/khoa-hoc/vat-ly", <ScienceStudy id="vat-ly" />);

  expect(screen.getByRole("heading", { name: "Kiến thức đại cương về Vật lý" })).toBeInTheDocument();
  expect(screen.getByText(/Âm thanh là sóng cơ nên cần môi trường truyền/)).toBeInTheDocument();
  expect(screen.getByRole("tab", { name: "Cơ bản" })).toBeInTheDocument();
  expect(screen.getByText(/Rơi tự do gần đất/)).toBeInTheDocument();
});

test("shows chemistry foundations and safety guidance in English", () => {
  setLang("en");
  renderAt("/en/khoa-hoc/hoa", <ScienceStudy id="hoa" />);

  expect(screen.getByRole("heading", { name: "Chemistry foundations" })).toBeInTheDocument();
  expect(screen.getByText(/total mass is conserved for a closed system/)).toBeInTheDocument();
  expect(screen.getByText(/Never taste chemicals or mix unknown substances/)).toBeInTheDocument();
  expect(screen.getByRole("tab", { name: "Foundations" })).toBeInTheDocument();
});

test("does not add a physics or chemistry overview to other science areas", () => {
  setLang("vi");
  renderAt("/khoa-hoc/python", <ScienceStudy id="python" />);
  expect(screen.queryByRole("heading", { name: "Kiến thức đại cương về Vật lý" })).not.toBeInTheDocument();
  expect(screen.queryByRole("heading", { name: "Kiến thức đại cương về Hóa học" })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("tab", { name: "Nâng cao" }));
  expect(screen.getByText(/Tổng Riemann/)).toBeInTheDocument();
});

test.each(["vi", "en"] as const)("biology practice in %s resets solutions between levels", (lang) => {
  const vi = lang === "vi";
  setLang(lang);
  renderAt(vi ? "/khoa-hoc/sinh-hoc" : "/en/khoa-hoc/sinh-hoc", <ScienceStudy id="sinh-hoc" />);
  expect(screen.getByRole("heading", { name: vi ? "Kiến thức đại cương về Sinh học" : "Biology foundations" })).toBeInTheDocument();
  expect(screen.getByText(vi ? /khép khí khổng/ : /pores called stomata/)).toBeInTheDocument();
  const tabs = vi ? ["Cơ bản", "Chuẩn thi", "Nâng cao"] : ["Foundations", "Exam practice", "Advanced"];
  const answers = ["45 µm", "25%", vi ? "Khoảng 300 cây" : "About 300 plants"];
  tabs.forEach((name, i) => {
    fireEvent.click(screen.getByRole("tab", { name }));
    expect(screen.queryByText(vi ? "Đáp số:" : "Answer:")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: vi ? "Gợi ý" : "Hint" }));
    expect(screen.queryByText(vi ? "Đáp số:" : "Answer:")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: vi ? "Lời giải" : "Solution" }));
    expect(screen.getByText(vi ? "Đáp số:" : "Answer:").parentElement).toHaveTextContent(answers[i]!);
  });
});

test.each(["vi", "en"] as const)("economics practice in %s resets solutions between levels", (lang) => {
  const vi = lang === "vi";
  setLang(lang);
  renderAt(vi ? "/khoa-hoc/kinh-te" : "/en/khoa-hoc/kinh-te", <ScienceStudy id="kinh-te" />);
  expect(screen.getByRole("heading", { name: vi ? "Kiến thức đại cương về Kinh tế học" : "Economics foundations" })).toBeInTheDocument();
  expect(screen.getByText(vi ? /phương án tốt nhất/ : /best alternative forgone/)).toBeInTheDocument();
  const tabs = vi ? ["Cơ bản", "Chuẩn thi", "Nâng cao"] : ["Foundations", "Exam practice", "Advanced"];
  const answers = vi ? ["8 bánh ngọt", "20 nghìn đồng/ổ, 40 ổ/ngày", "Giảm 4%"]
    : ["8 cakes", "20 thousand VND per loaf, 40 loaves per day", "Down 4%"];
  tabs.forEach((name, i) => {
    fireEvent.click(screen.getByRole("tab", { name }));
    expect(screen.queryByText(vi ? "Đáp số:" : "Answer:")).not.toBeInTheDocument();
    fireEvent.click(screen.getAllByRole("button", { name: vi ? "Gợi ý" : "Hint" })[0]!);
    expect(screen.queryByText(vi ? "Đáp số:" : "Answer:")).not.toBeInTheDocument();
    fireEvent.click(screen.getAllByRole("button", { name: vi ? "Lời giải" : "Solution" })[0]!);
    expect(screen.getByText(vi ? "Đáp số:" : "Answer:").parentElement).toHaveTextContent(answers[i]!);
  });
});

test.each(["vi", "en"] as const)("economics shows expanded concepts and extra drills in %s", (lang) => {
  const vi = lang === "vi";
  setLang(lang);
  renderAt(vi ? "/khoa-hoc/kinh-te" : "/en/khoa-hoc/kinh-te", <ScienceStudy id="kinh-te" />);

  expect(screen.getByText(vi ? /Độ co giãn của cầu theo giá/ : /Price elasticity of demand/)).toBeInTheDocument();
  expect(screen.getByText(vi ? /Kinh tế học hành vi/ : /Behavioral economics/)).toBeInTheDocument();
  expect(screen.getByText(vi ? "Bẫy thu nhập trung bình:" : "Middle-income trap:")).toBeInTheDocument();
  expect(screen.getByText(vi ? "Đường cong Phillips:" : "Phillips curve:")).toBeInTheDocument();
  expect(screen.getByText(vi ? "Kinh tế phi chính thức:" : "Informal economy:")).toBeInTheDocument();
  expect(screen.getByText(vi ? "Phá hủy sáng tạo:" : "Creative destruction:")).toBeInTheDocument();
  expect(screen.getByText(vi ? "Nợ công và bội chi:" : "Public debt and the budget deficit:")).toBeInTheDocument();

  const tabs = vi ? ["Cơ bản", "Chuẩn thi", "Nâng cao"] : ["Foundations", "Exam practice", "Advanced"];
  const extraCounts = [3, 3, 3];
  const lastAnswers = vi
    ? ["150 nghìn đồng", "Nước B, 1 áo", "50%"]
    : ["150 thousand VND", "Country B, 1 shirt", "50%"];

  tabs.forEach((name, i) => {
    fireEvent.click(screen.getByRole("tab", { name }));
    const solutionButtons = screen.getAllByRole("button", { name: vi ? "Lời giải" : "Solution" });
    expect(solutionButtons).toHaveLength(extraCounts[i]!);
    fireEvent.click(solutionButtons[solutionButtons.length - 1]!);
    expect(screen.getByText(vi ? "Đáp số:" : "Answer:").parentElement).toHaveTextContent(lastAnswers[i]!);
  });
});

test("the grouped science index lists each area once and all shortcuts have targets", () => {
  setLang("vi");
  const { container } = renderAt("/khoa-hoc", <ScienceDesk path="/khoa-hoc" />);
  const paths = Array.from(container.querySelectorAll(".science-list a"), a => a.getAttribute("href"));
  expect(paths.sort()).toEqual(sciences.map(s => "/khoa-hoc/" + s.id).sort());
  const links = screen.getByRole("navigation", { name: "Nhóm chủ đề" }).querySelectorAll("a");
  expect(links).toHaveLength(5);
  for (const link of links) expect(document.getElementById(link.hash.slice(1))).toHaveTextContent(link.textContent!);
});

test("the chemistry shortcuts lead to the level tabs, models, exercises and project", () => {
  setLang("vi");
  renderAt("/khoa-hoc/hoa", <ScienceDesk path="/khoa-hoc/hoa" />);
  const links = screen.getByRole("navigation", { name: "Trong chủ đề này" }).querySelectorAll("a");
  expect(links).toHaveLength(4);
  for (const link of links) expect(document.getElementById(link.hash.slice(1))).not.toBeNull();
});

test("science search finds simulations without accents, clears empty results and resumes the last lesson", () => {
  setLang("vi");
  const first = renderAt("/khoa-hoc/python", <ScienceStudy id="python" />);
  const slider = first.container.querySelector("#model-tong-vong-lap input[type=range]")!;
  fireEvent.change(slider, { target: { value: "9" } });
  first.unmount();
  const { container } = renderAt("/khoa-hoc", <ScienceDesk path="/khoa-hoc" />);
  expect(screen.getByRole("link", { name: /^Học tiếp/ })).toHaveAttribute("href", "/khoa-hoc/python?mo-phong=tong-vong-lap");
  const search = screen.getByRole("searchbox", { name: "Tìm theo chủ đề hoặc mô phỏng" });
  fireEvent.change(search, { target: { value: "be nuoc" } });
  expect(container.querySelector(".science-list a[href='/khoa-hoc/lien-mon']")).not.toBeNull();
  expect(screen.getByRole("link", { name: "Vừa bơm vừa xả, khi nào đầy bể?" })).toHaveAttribute("href", "/khoa-hoc/lien-mon?mo-phong=be-nuoc");
  fireEvent.change(search, { target: { value: "zzzzz" } });
  expect(container.querySelectorAll(".science-list a")).toHaveLength(0);
  expect(screen.getByText("Không tìm thấy mảng phù hợp.")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Xóa tìm kiếm" }));
  expect(container.querySelectorAll(".science-list a")).toHaveLength(sciences.length);
});
