import { fireEvent, render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { setLang } from "../../lib/store.ts";
import { MlAtlas } from "./MlAtlas.tsx";
import { algorithms } from "./algorithms.ts";

test.each(["vi", "en"] as const)("every new algorithm has a working simulation, evaluation and practice in %s", (lang) => {
  setLang(lang);
  const en = lang === "en";
  render(<MlAtlas lang={lang} />);
  for (const algo of algorithms) {
    const card = document.getElementById(`ml-${algo.id}`) as HTMLDetailsElement;
    const summary = card.querySelector("summary")!;
    expect(summary.textContent).toContain(en ? algo.title[1] : algo.title[0]);
    fireEvent.click(summary);
    const panel = within(card);
    expect(panel.getByText(en ? "Strengths" : "Điểm mạnh")).toBeInTheDocument();
    expect(panel.getByText(en ? "Use cases" : "Trường hợp sử dụng")).toBeInTheDocument();
    const slider = panel.getByRole("slider") as HTMLInputElement;
    const initial = slider.value;
    const svg = panel.getByRole("img");
    const original = svg.innerHTML;
    for (const value of [slider.min, slider.max]) {
      fireEvent.change(slider, { target: { value } });
      expect(svg.outerHTML).not.toMatch(/NaN|Infinity|undefined/);
      expect(card.querySelector(".ml-metrics")!.textContent).not.toMatch(/NaN|undefined/);
    }
    fireEvent.click(panel.getByText(en ? "Reset" : "Đặt lại"));
    expect(slider.value).toBe(initial);
    expect(svg.innerHTML).toBe(original);
    const answer = en ? "Answer:" : "Đáp số:";
    expect(panel.queryByText(answer)).toBeNull();
    fireEvent.click(panel.getByText(en ? "Solution" : "Lời giải"));
    expect(panel.getByText(answer)).toBeInTheDocument();
  }
  setLang("vi");
});

test("the chooser filters by job and constraints and opens the chosen card", () => {
  setLang("vi");
  render(<MlAtlas lang="vi" />);
  const chooser = within(screen.getByRole("group", { name: "Bài toán của tôi hợp với thuật toán nào?" }));
  fireEvent.click(chooser.getByRole("button", { name: "Tìm điểm bất thường" }));
  const picks = within(chooser.getByRole("status"));
  expect(picks.getByRole("link", { name: "Rừng cô lập · Isolation Forest" })).toBeInTheDocument();
  expect(picks.getByRole("link", { name: "DBSCAN · phân cụm theo mật độ" })).toBeInTheDocument();
  fireEvent.click(chooser.getByLabelText("Tôi phải giải thích từng quyết định cho người khác"));
  expect(picks.queryByRole("link", { name: "Rừng cô lập · Isolation Forest" })).toBeNull();
  fireEvent.click(picks.getByRole("link", { name: "DBSCAN · phân cụm theo mật độ" }));
  expect((document.getElementById("ml-dbscan") as HTMLDetailsElement).open).toBe(true);
  fireEvent.click(chooser.getByRole("button", { name: "Phân loại có nhãn" }));
  expect(picks.getByText("Hồi quy logistic · Cơ bản")).toBeInTheDocument();
  expect(screen.getByText("So sánh cả 33 thuật toán")).toBeInTheDocument();
});
