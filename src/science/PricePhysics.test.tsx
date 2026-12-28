import { fireEvent, screen, within } from "@testing-library/react";
import katex from "katex";
import { expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { renderAt } from "../test/render.tsx";
import { PricePhysicsLab } from "./PricePhysicsLab.tsx";
import {
  binaryEntropyBits,
  brownianStdDev,
  halfLifeRemaining,
  pricePhysics,
  type PricePhysicsConcept,
} from "./pricePhysics.ts";
import { ScienceStudy } from "./ScienceStudy.tsx";

function mathStrings(concept: PricePhysicsConcept) {
  const texts = [
    ...concept.physics,
    ...concept.finance,
    ...concept.formula,
    ...concept.limits,
    ...concept.example,
    concept.drill.q,
    concept.drill.qEn ?? "",
    ...concept.drill.steps,
    ...(concept.drill.stepsEn ?? []),
    concept.drill.answer,
    concept.drill.answerEn ?? "",
  ];
  return texts.flatMap((text) => text.match(/\$[^$]+\$/g) ?? []).map((part) => part.slice(1, -1));
}

test("physics-finance formulas parse with KaTeX in both languages", () => {
  let count = 0;
  for (const concept of pricePhysics) {
    const formulas = mathStrings(concept);
    expect(formulas.length).toBeGreaterThan(0);
    for (const formula of formulas) {
      expect(() => katex.renderToString(formula, { throwOnError: true })).not.toThrow();
      count += 1;
    }
  }
  expect(count).toBeGreaterThan(120);
});

test("physics-finance helper calculations match independent values", () => {
  expect(brownianStdDev(30, 1 / 3)).toBeCloseTo(17.320508, 5);
  expect(brownianStdDev(20, 1 / 4)).toBeCloseTo(10, 10);
  expect(brownianStdDev(20, 1 / 12)).toBeCloseTo(5.773503, 5);
  expect(halfLifeRemaining(60, 10, 40)).toBeCloseTo(3.75, 10);
  expect(halfLifeRemaining(80, 20, 60)).toBeCloseTo(10, 10);
  expect(halfLifeRemaining(80, 20, 120)).toBeCloseTo(1.25, 10);
  expect(binaryEntropyBits(0.5)).toBeCloseTo(1, 12);
  expect(binaryEntropyBits(0.9)).toBeCloseTo(0.468996, 5);
  expect(binaryEntropyBits(0.8)).toBeCloseTo(0.721928, 5);
  expect(binaryEntropyBits(0)).toBe(0);
  expect(binaryEntropyBits(1)).toBe(0);
});

for (const lang of ["vi", "en"] as const) {
  const vi = lang === "vi";

  test(`physics of price movements: concepts, labs and practice · ${lang}`, () => {
    setLang(lang);
    const { container } = renderAt(vi ? "/khoa-hoc/tai-chinh" : "/en/khoa-hoc/tai-chinh", <PricePhysicsLab lang={lang} />);
    const section = container.querySelector("#vat-ly-bien-dong-gia") as HTMLElement;
    const panel = within(section);

    expect(panel.getByRole("heading", { name: vi ? "Vật lý của biến động giá" : "Physics of price movements" })).toBeVisible();
    expect(panel.getByRole("button", { name: vi ? /Chuyển động Brown/ : /Brownian motion/ })).toHaveAttribute("aria-pressed", "true");
    expect(panel.getByText(vi ? /hạt phấn hoa/ : /pollen grain/)).toBeVisible();
    expect(panel.getByText(vi ? /Bachelier \(1900\)/ : /Bachelier \(1900\)/)).toBeVisible();

    const sliders = () => panel.getAllByRole("slider") as HTMLInputElement[];
    const output = () => section.querySelector("output")!.textContent ?? "";
    expect(output()).toBe("20%");
    expect(panel.getByRole("img", { name: vi ? /trong 12 tháng.*20%/ : /over 12 months.*20%/ })).toBeVisible();
    fireEvent.change(sliders()[0]!, { target: { value: "40" } });
    expect(output()).toBe("40%");
    fireEvent.change(sliders()[1]!, { target: { value: "3" } });
    expect(output()).toBe("20%");
    expect(panel.getByRole("img", { name: vi ? /trong 3 tháng.*20%/ : /over 3 months.*20%/ })).toBeVisible();

    fireEvent.click(panel.getByRole("button", { name: vi ? "2. Phân rã alpha" : "2. Alpha decay" }));
    expect(panel.getByRole("heading", { name: vi ? /Phân rã alpha/ : /Alpha decay/ })).toBeVisible();
    expect(panel.getByText(vi ? /helium-4/ : /helium-4/)).toBeVisible();
    expect(panel.getByText(vi ? /Jensen/ : /Jensen/)).toBeVisible();
    expect(panel.getByText(vi ? /còn lại tỷ lệ/ : /the fraction of the initial effect left/)).toBeVisible();
    expect(output()).toContain(vi ? "12,5 bps" : "12.5 bps");
    expect(output()).toContain(vi ? "3 chu kỳ bán rã" : "3 half-lives");
    fireEvent.change(sliders()[0]!, { target: { value: "80" } });
    fireEvent.change(sliders()[1]!, { target: { value: "10" } });
    fireEvent.change(sliders()[2]!, { target: { value: "40" } });
    expect(output()).toContain(vi ? "5 bps" : "5 bps");
    expect(output()).toContain(vi ? "4 chu kỳ bán rã" : "4 half-lives");

    fireEvent.click(panel.getByRole("button", { name: vi ? "3. Entropy" : "3. Entropy" }));
    expect(panel.getByRole("heading", { name: vi ? /Entropy: đo mức bất định/ : /Entropy: a measure of uncertainty/ })).toBeVisible();
    expect(output()).toContain("1 bit");
    expect(output()).not.toContain("1 bits");
    fireEvent.change(sliders()[0]!, { target: { value: "90" } });
    expect(output()).toContain(vi ? "0,469 bit" : "0.469 bits");
    expect(panel.getByRole("img", { name: vi ? /p = 90%.*0,469 bit/ : /p = 90%.*0.469 bits/ })).toBeVisible();
    fireEvent.change(sliders()[0]!, { target: { value: "100" } });
    expect(output()).toContain(vi ? "0 bit" : "0 bits");

    const group = panel.getByRole("group", { name: vi ? "Bài luyện" : "Practice" });
    expect(group).not.toHaveTextContent("0,722 bit");
    expect(group).not.toHaveTextContent("0.722 bits");
    fireEvent.click(within(group).getByRole("button", { name: vi ? "Lời giải" : "Solution" }));
    expect(group.textContent).toMatch(vi ? /0,7219/ : /0\.7219/);
    expect(group.textContent).toMatch(vi ? /0,722/ : /0\.722/);

    fireEvent.click(panel.getByRole("button", { name: vi ? "1. Chuyển động Brown" : "1. Brownian motion" }));
    const brownianGroup = panel.getByRole("group", { name: vi ? "Bài luyện" : "Practice" });
    expect(within(brownianGroup).getByRole("button", { name: vi ? "Lời giải" : "Solution" })).toHaveAttribute("aria-expanded", "false");
    expect(brownianGroup.querySelector("ol")).toBeNull();
    expect(brownianGroup.textContent).not.toMatch(vi ? /17,3/ : /17\.3/);
    expect(panel.getByRole("button", { name: vi ? "2. Phân rã alpha" : "2. Alpha decay" })).toBeVisible();

    expect(panel.getByRole("link", { name: vi ? /trang Vật lý/ : /Physics page/ })).toHaveAttribute(
      "href",
      vi ? "/khoa-hoc/vat-ly#vat-ly-trong-tai-chinh" : "/en/khoa-hoc/vat-ly#vat-ly-trong-tai-chinh",
    );
  });

  test(`physics page bridges to price movements · ${lang}`, () => {
    setLang(lang);
    renderAt(vi ? "/khoa-hoc/vat-ly" : "/en/khoa-hoc/vat-ly", <ScienceStudy id="vat-ly" />);
    const bridge = document.getElementById("vat-ly-trong-tai-chinh")!;
    const panel = within(bridge);
    expect(panel.getByRole("heading", { name: vi ? "Vật lý gặp chuyển động giá" : "Physics meets price movements" })).toBeVisible();
    expect(screen.getByText(vi ? /Entropy là đại lượng trạng thái/ : /Entropy is a state quantity/)).toBeVisible();
    expect(screen.getByText(vi ? /hạt alpha/ : /alpha particle/)).toBeVisible();
    expect(screen.getByText(vi ? /va chạm ngẫu nhiên/ : /strike them at random/)).toBeVisible();
    expect(panel.getByText(/va chạm ngẫu nhiên|Random collisions/i).closest("li")).toBeVisible();
    expect(panel.getByText(/Số hạt nhân còn lại|remaining nuclei/).closest("li")).toBeVisible();
    expect(panel.getByText(/Entropy nhiệt động lực học|Thermodynamic entropy/).closest("li")).toBeVisible();
    const link = panel.getByRole("link", {
      name: vi ? "Mở phần Vật lý của biến động giá trong Toán trong tài chính" : "Open Physics of price movements in Maths in finance",
    });
    expect(link).toHaveAttribute("href", vi ? "/khoa-hoc/tai-chinh#vat-ly-bien-dong-gia" : "/en/khoa-hoc/tai-chinh#vat-ly-bien-dong-gia");
  });
}

test("the finance page shows all three linked physics concepts", () => {
  setLang("vi");
  renderAt("/khoa-hoc/tai-chinh", <ScienceStudy id="tai-chinh" />);
  const bridge = document.getElementById("vat-ly-bien-dong-gia")!;
  expect(within(bridge).getByRole("button", { name: "1. Chuyển động Brown" })).toBeVisible();
  expect(within(bridge).getByRole("button", { name: "2. Phân rã alpha" })).toBeVisible();
  expect(within(bridge).getByRole("button", { name: "3. Entropy" })).toBeVisible();
  expect(screen.getAllByText(/Vật lý trong biến động giá/).length).toBeGreaterThan(0);
});
