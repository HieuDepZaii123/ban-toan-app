import { fireEvent, render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { ScienceStudy } from "./ScienceStudy.tsx";
import { scienceLessons } from "./lessons.ts";

const LEVELS = ["basic", "exam", "adv"] as const;

function layerDrills(id: "tai-chinh" | "ke-toan" | "thong-ke", level: number) {
  const layer = scienceLessons[id][LEVELS[level]!];
  return [layer.drill, ...(layer.extraDrills ?? []).filter(drill => !drill.tradingId)];
}

const examples = [
  ["tai-chinh", 1, "418,75 và 984,27", "418.75 and 984.27"],
  ["tai-chinh", 1, "17,18 triệu", "17.18 million"],
  ["tai-chinh", 0, "Premium 2%", "2% premium"],
  ["tai-chinh", 1, "188 đơn vị tiền", "188 monetary units"],
  ["tai-chinh", 2, "1,8 điểm phần trăm", "1.8 percentage points"],
  ["ke-toan", 0, "55 triệu đồng", "55 million VND"],
  ["ke-toan", 1, "Có Phải trả người bán 7", "credit Accounts Payable 7"],
  ["thong-ke", 0, "z = −1,5", "z = −1.5"],
  ["thong-ke", 2, "Chưa bác bỏ H₀", "Fail to reject H₀"],
] as const;

for (const lang of ["vi", "en"] as const) {
  const vi = lang === "vi";
  for (const [id, level, vn, en] of examples) {
    test(`${lang} ${id} level ${level} shows a hint before the worked answer`, () => {
      setLang(lang);
      render(<ScienceStudy id={id} />);
      expect(screen.getByRole("heading", {name: /Giá so với|Price versus|ghi sổ kép|double entry|z-score/i})).toBeVisible();
      const tabs = screen.getAllByRole("tab");
      fireEvent.click(tabs[level]!);
      const number = layerDrills(id, level).findIndex(drill => (vi ? drill.answer : drill.answerEn ?? drill.answer).includes(vi ? vn : en)) + 1;
      expect(number).toBeGreaterThan(0);
      const block = screen.getByRole("group", {name: (vi ? "Bài luyện " : "Practice ") + number});
      const click = (name: string) => fireEvent.click(within(block).getByRole("button", {name}));
      click(vi ? "Gợi ý" : "Hint");
      expect(block).not.toHaveTextContent(vi ? vn : en);
      click(vi ? "Lời giải" : "Solution");
      expect(block).toHaveTextContent(vi ? vn : en);
      click(vi ? "Ẩn lời giải" : "Hide solution");
      expect(block).not.toHaveTextContent(vi ? vn : en);
    });
  }
}
for (const lang of ["vi", "en"] as const) {
  test(lang + " VN30 case and two independent solutions", () => {
    setLang(lang);
    render(<ScienceStudy id="tai-chinh" />);
    fireEvent.click(screen.getAllByRole("tab")[2]!);
    const vi = lang === "vi";
    expect(screen.getByText(/VPB, HDB, TCB/)).toBeVisible();
    const drills = layerDrills("tai-chinh", 2);
    const cases = [/2[,.]45/, /E\(d\)/].map(answer => ({
      answer,
      n: drills.findIndex(drill => answer.test(drill.answer) || answer.test(drill.answerEn ?? "")) + 1,
    }));
    for (const { n, answer } of cases) {
      expect(n).toBeGreaterThan(0);
      const block = screen.getByRole("group", { name: (vi ? "Bài luyện " : "Practice ") + n });
      const click = (name: string) => fireEvent.click(within(block).getByRole("button", { name }));
      click(vi ? "Gợi ý" : "Hint");
      expect(block).not.toHaveTextContent(answer);
      click(vi ? "Lời giải" : "Solution");
      expect(block).toHaveTextContent(answer);
      click(vi ? "Ẩn lời giải" : "Hide solution");
      expect(block).not.toHaveTextContent(answer);
    }
  });
}
