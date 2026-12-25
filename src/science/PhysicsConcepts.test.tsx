import { fireEvent, screen, within } from "@testing-library/react";
import katex from "katex";
import { expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { renderAt } from "../test/render.tsx";
import { PhysicsConceptsLab } from "./PhysicsConceptsLab.tsx";
import { ScienceStudy } from "./ScienceStudy.tsx";
import {
  blackbodyFluxWm2,
  fringeSpacingMm,
  peakFromRms,
  photonEnergyEv,
  physicsConcepts,
  resistorCurrent,
  resistorPower,
  straightWireFieldMicroTesla,
  wienWavelengthNm,
  type PhysicsConcept,
} from "./physicsConcepts.ts";

function mathStrings(concept: PhysicsConcept) {
  const texts = [
    ...concept.core,
    ...concept.formula,
    ...concept.use,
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

test("physics concept formulas parse with KaTeX in both languages", () => {
  let count = 0;
  for (const concept of physicsConcepts) {
    const formulas = mathStrings(concept);
    expect(formulas.length).toBeGreaterThan(0);
    for (const formula of formulas) {
      expect(() => katex.renderToString(formula, { throwOnError: true })).not.toThrow();
      count += 1;
    }
  }
  expect(physicsConcepts).toHaveLength(7);
  expect(count).toBeGreaterThan(120);
});

test("physics concept helpers match independent values", () => {
  expect(photonEnergyEv(550)).toBeCloseTo(2.254258, 5);
  expect(photonEnergyEv(500)).toBeCloseTo(2.479684, 5);
  expect(photonEnergyEv(400)).toBeCloseTo(3.099605, 5);
  expect(photonEnergyEv(700)).toBeCloseTo(1.771203, 5);
  expect(wienWavelengthNm(5772)).toBeCloseTo(502.039, 2);
  expect(wienWavelengthNm(4000)).toBeCloseTo(724.443, 2);
  expect(wienWavelengthNm(310)).toBeCloseTo(9347.651, 2);
  expect(blackbodyFluxWm2(5772) / 6.293859e7).toBeCloseTo(1, 4);
  expect(blackbodyFluxWm2(310) / 523.671).toBeCloseTo(1, 4);
  expect(fringeSpacingMm(600, 0.5, 2)).toBeCloseTo(2.4, 10);
  expect(fringeSpacingMm(500, 0.25, 1.5)).toBeCloseTo(3.0, 10);
  expect(fringeSpacingMm(700, 1, 3)).toBeCloseTo(2.1, 10);
  expect(peakFromRms(220)).toBeCloseTo(311.12698, 4);
  expect(resistorCurrent(220, 484)).toBeCloseTo(0.454545, 6);
  expect(resistorPower(220, 484)).toBeCloseTo(100, 10);
  expect(resistorPower(220, 121)).toBeCloseTo(400, 10);
  expect(straightWireFieldMicroTesla(10, 0.1)).toBeCloseTo(20, 10);
  expect(straightWireFieldMicroTesla(10, 0.05)).toBeCloseTo(40, 10);
});

for (const lang of ["vi", "en"] as const) {
  const vi = lang === "vi";

  test(`physics concepts lab: tabs, labs and practice · ${lang}`, () => {
    setLang(lang);
    const { container } = renderAt(vi ? "/khoa-hoc/vat-ly" : "/en/khoa-hoc/vat-ly", <PhysicsConceptsLab lang={lang} />);
    const section = container.querySelector("#vat-ly-song-dien-tu") as HTMLElement;
    const panel = within(section);
    const output = () => section.querySelector("output")!.textContent ?? "";
    const sliders = () => panel.getAllByRole("slider") as HTMLInputElement[];

    expect(panel.getByRole("heading", { name: vi ? "Vật lý sóng, bức xạ và điện từ" : "Waves, radiation and electromagnetism" })).toBeVisible();
    expect(panel.getByRole("button", { name: vi ? "1. Quang phổ" : "1. Spectrum" })).toHaveAttribute("aria-pressed", "true");
    expect(panel.getByText(vi ? /Bốn vạch nhìn thấy của hydrogen/ : /The four visible hydrogen lines/)).toBeVisible();

    expect(output()).toBe(vi ? "2,254 eV" : "2.254 eV");
    expect(panel.getByRole("img", { name: vi ? /550 nm, màu lục xấp xỉ/ : /550 nm, approximate colour green/ })).toBeVisible();
    fireEvent.change(sliders()[0]!, { target: { value: "500" } });
    expect(output()).toBe(vi ? "2,480 eV" : "2.480 eV");

    fireEvent.click(panel.getByRole("button", { name: vi ? "2. Bức xạ nhiệt" : "2. Thermal radiation" }));
    expect(panel.getByRole("heading", { name: vi ? /Bức xạ nhiệt: vật càng nóng/ : /Thermal radiation: hotter objects/ })).toBeVisible();
    expect(output()).toBe(vi ? "502 nm · 6,29 × 10⁷ W/m²" : "502 nm · 6.29 × 10⁷ W/m²");
    fireEvent.change(sliders()[0]!, { target: { value: "4000" } });
    expect(output()).toBe(vi ? "724 nm · 1,45 × 10⁷ W/m²" : "724 nm · 1.45 × 10⁷ W/m²");
    expect(panel.getByRole("img", { name: vi ? /bước sóng đỉnh 724 nm/ : /peak wavelength 724 nm/ })).toBeVisible();

    fireEvent.click(panel.getByRole("button", { name: vi ? "3. Giao thoa sóng" : "3. Wave interference" }));
    expect(panel.getByRole("heading", { name: vi ? /Giao thoa sóng: hai sóng gặp nhau/ : /Wave interference: two waves meet/ })).toBeVisible();
    expect(output()).toBe(vi ? "2,40 mm" : "2.40 mm");
    expect(sliders()).toHaveLength(3);
    fireEvent.change(sliders()[1]!, { target: { value: "1" } });
    expect(output()).toBe(vi ? "1,20 mm" : "1.20 mm");
    expect(panel.getByRole("img", { name: vi ? /vạch sáng cách nhau 1,20 mm/ : /bright fringes spaced 1.20 mm/ })).toBeVisible();
    fireEvent.change(sliders()[2]!, { target: { value: "0.5" } });
    const pattern = panel.getByRole("img", { name: /0[,.]30 mm/ });
    const period = () => Number(pattern.querySelector("linearGradient")?.getAttribute("x2")) - 160;
    expect(period()).toBeCloseTo(272 / 18);
    expect(pattern).toHaveTextContent(vi ? "−2,7 mm" : "−2.7 mm");
    fireEvent.click(panel.getByRole("button", { name: /2×/ }));
    expect(period()).toBeCloseTo(272 / 9);
    expect(output()).toBe(vi ? "0,30 mm" : "0.30 mm");


    fireEvent.click(panel.getByRole("button", { name: vi ? "4. Dòng điện AC/DC" : "4. AC/DC current" }));
    expect(panel.getByRole("heading", { name: vi ? /Dòng điện một chiều và xoay chiều/ : /Direct and alternating current/ })).toBeVisible();
    expect(output()).toBe(vi
      ? "U₀ ≈ 311,1 V · I_rms ≈ 0,455 A · P ≈ 100,0 W"
      : "U₀ ≈ 311.1 V · I_rms ≈ 0.455 A · P ≈ 100.0 W");
    fireEvent.change(sliders()[1]!, { target: { value: "121" } });
    expect(output()).toBe(vi
      ? "U₀ ≈ 311,1 V · I_rms ≈ 1,818 A · P ≈ 400,0 W"
      : "U₀ ≈ 311.1 V · I_rms ≈ 1.818 A · P ≈ 400.0 W");
    expect(panel.getByRole("img", { name: vi ? /biên độ U₀ xấp xỉ 311,1 V/ : /peak value U₀ about 311.1 V/ })).toBeVisible();
    fireEvent.click(panel.getByRole("button", { name: vi ? "Một chiều (DC)" : "Direct current (DC)" }));
    expect(output()).toBe(vi
      ? "U = 220,0 V · I = 1,818 A · P = 400,0 W"
      : "U = 220.0 V · I = 1.818 A · P = 400.0 W");
    expect(output()).not.toContain("U₀");
    expect(panel.getByRole("slider", { name: vi ? "Điện áp một chiều U (V)" : "Direct voltage U (V)" })).toBeVisible();
    expect(panel.getByRole("img", { name: vi ? /Dạng sóng một chiều phẳng/ : /Flat direct-current waveform/ })).toBeVisible();

    fireEvent.click(panel.getByRole("button", { name: vi ? "5. Từ trường" : "5. Magnetic field" }));
    expect(panel.getByRole("heading", { name: vi ? /Từ trường: lực từ tác dụng từ xa/ : /Magnetic fields: magnetic forces act at a distance/ })).toBeVisible();
    expect(output()).toBe(vi ? "20,0 µT" : "20.0 µT");
    expect(panel.getByRole("img", { name: vi ? /I = 10 A, r = 10 cm, B = 20,0 µT/ : /I = 10 A, r = 10 cm, B = 20.0 µT/ })).toBeVisible();
    fireEvent.change(sliders()[1]!, { target: { value: "5" } });
    expect(output()).toBe(vi ? "40,0 µT" : "40.0 µT");
    expect(panel.getByRole("img", { name: vi ? /B = 40,0 µT/ : /B = 40.0 µT/ })).toBeVisible();

    const group = panel.getByRole("group", { name: vi ? "Bài luyện" : "Practice" });
    const answerPattern = vi ? /Khoảng[\s\S]*40/ : /About[\s\S]*40/;
    expect(group.textContent).not.toMatch(answerPattern);
    fireEvent.click(within(group).getByRole("button", { name: vi ? "Lời giải" : "Solution" }));
    expect(group.textContent).toMatch(answerPattern);

    fireEvent.click(panel.getByRole("button", { name: vi ? "1. Quang phổ" : "1. Spectrum" }));
    const fresh = panel.getByRole("group", { name: vi ? "Bài luyện" : "Practice" });
    expect(fresh.querySelector("ol")).toBeNull();
    expect(within(fresh).getByRole("button", { name: vi ? "Lời giải" : "Solution" })).toHaveAttribute("aria-expanded", "false");
    expect(fresh.textContent).not.toMatch(vi ? /Khoảng[\s\S]*2,480/ : /About[\s\S]*2\.480/);
    const choose = (name: RegExp) => fireEvent.click(panel.getByRole("button", { name }));
    choose(/^(Phát xạ|Emission)$/);
    expect(panel.getByText(/Balmer/)).toBeVisible();
    choose(/^(Hấp thụ|Absorption)$/);
    expect(section.querySelectorAll('rect[fill="#101622"]')).toHaveLength(4);
    choose(/^6\./);
    expect(output()).toMatch(/19[,.]47°/);
    choose(/Đổi chiều|Reverse light/);
    fireEvent.change(sliders()[0]!, { target: { value: "41" } });
    expect(output()).toMatch(/79[,.]77°/);
    fireEvent.change(sliders()[0]!, { target: { value: "42" } });
    expect(output()).toMatch(/toàn phần|Total internal/);
    choose(/^7\./);
    expect(output()).toMatch(/-19[,.]74/);
    choose(/Gia tốc không đổi|Constant acceleration/);
    fireEvent.change(sliders()[0]!, { target: { value: "2" } });
    expect(output()).toMatch(/4[,.]00.*= 0[,.]00.*-2[,.]00/);

  });
}

test("physics page shows the new lab and foundation concepts in Vietnamese", () => {
  setLang("vi");
  renderAt("/khoa-hoc/vat-ly", <ScienceStudy id="vat-ly" />);
  expect(screen.getByRole("heading", { name: "Vật lý sóng, bức xạ và điện từ" })).toBeVisible();
  expect(document.getElementById("vat-ly-song-dien-tu")).toBeInTheDocument();
  expect(screen.getByText(/Quang phổ phân bố cường độ/)).toBeVisible();
  expect(screen.getByText(/Dòng một chiều \(DC\) chạy/)).toBeVisible();
  expect(screen.getByText(/Từ trường là trường vectơ/)).toBeVisible();
  expect(screen.getByText(/Cảm ứng điện từ và máy biến áp/)).toBeVisible();
  expect(screen.getByRole("button", { name: "1. Quang phổ" })).toBeVisible();
  expect(document.getElementById("vat-ly-trong-tai-chinh")).toBeInTheDocument();
});

test("physics page shows the new lab and foundation concepts in English", () => {
  setLang("en");
  renderAt("/en/khoa-hoc/vat-ly", <ScienceStudy id="vat-ly" />);
  expect(screen.getByRole("heading", { name: "Waves, radiation and electromagnetism" })).toBeVisible();
  expect(screen.getByText(/A spectrum distributes intensity/)).toBeVisible();
  expect(screen.getByText(/Direct current \(DC\) flows/)).toBeVisible();
  expect(screen.getByText(/A magnetic field is a vector field/)).toBeVisible();
  expect(screen.getByText(/Electromagnetic induction and transformers/)).toBeVisible();
  expect(screen.getByRole("button", { name: "1. Spectrum" })).toBeVisible();
});
