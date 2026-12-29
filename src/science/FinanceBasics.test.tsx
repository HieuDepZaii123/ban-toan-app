import { fireEvent, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { renderAt } from "../test/render.tsx";
import { ScienceStudy } from "./ScienceStudy.tsx";

const examples = [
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
      renderAt(`/khoa-hoc/${id}`, <ScienceStudy id={id} />);
      expect(screen.getByRole("heading", {name: /Giá so với|Price versus|ghi sổ kép|double entry|z-score/i})).toBeVisible();
      const tabs = screen.getAllByRole("tab");
      fireEvent.click(tabs[level]!);
      const block = screen.getByRole("group", {name: vi ? "Bài luyện 2" : "Practice 2"});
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
    renderAt("/khoa-hoc/tai-chinh", <ScienceStudy id="tai-chinh" />);
    fireEvent.click(screen.getAllByRole("tab")[2]!);
    const vi = lang === "vi";
    expect(screen.getByText(/VPB, HDB, TCB/)).toBeVisible();
    for (const n of [6, 7]) {
      const block = screen.getByRole("group", { name: (vi ? "Bài luyện " : "Practice ") + n });
      const click = (name: string) => fireEvent.click(within(block).getByRole("button", { name }));
      const answer = n === 6 ? /2[,.]45/ : /E\(d\)/;
      click(vi ? "Gợi ý" : "Hint");
      expect(block).not.toHaveTextContent(answer);
      click(vi ? "Lời giải" : "Solution");
      expect(block).toHaveTextContent(answer);
      click(vi ? "Ẩn lời giải" : "Hide solution");
      expect(block).not.toHaveTextContent(answer);
    }
  });
}

test.each(["vi", "en"] as const)("%s compounding drills show their worked answers", lang => {
  setLang(lang);
  renderAt("/khoa-hoc/tai-chinh", <ScienceStudy id="tai-chinh" />);
  fireEvent.click(screen.getAllByRole("tab")[1]!);
  const blocks = screen.getAllByRole("group", {name: lang === "vi" ? /^Bài luyện / : /^Practice /}).slice(-2);
  const answers = lang === "vi" ? ["418,75 và 984,27", "17,18 triệu"] : ["418.75 and 984.27", "17.18 million"];
  blocks.forEach((block, i) => {
    fireEvent.click(within(block).getByRole("button", {name: lang === "vi" ? "Lời giải" : "Solution"}));
    expect(block).toHaveTextContent(answers[i]!);
  });
});
