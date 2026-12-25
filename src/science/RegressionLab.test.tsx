import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { fitReturns } from "./fitReturns.ts";
import { RegressionLab } from "./RegressionLab.tsx";

test("OLS coefficients and residuals across slider range", () => {
  const sample = fitReturns(4.5, true);
  expect(sample.a).toBeCloseTo(0.3);
  expect(sample.b).toBeCloseTo(1.2);
  expect(sample.c).toBeCloseTo(0.8);
  for (let i = -40; i <= 70; i++) {
    const simple = fitReturns(i / 10, false),
      full = fitReturns(i / 10, true);
    expect(full.r2).toBeGreaterThanOrEqual(simple.r2 - 1e-12);
    for (const model of [simple, full]) {
      expect(model.r2).toBeLessThanOrEqual(1);
      expect(model.r2).toBeGreaterThanOrEqual(0);
      for (const key of ["x", "z", "constant"] as const) {
        if (key === "z" && model === simple) continue;
        expect(
          model.rows.reduce(
            (s, p) => s + (p.y - p.fit) * (key === "constant" ? 1 : p[key]),
            0,
          ),
        ).toBeCloseTo(0, 10);
      }
    }
  }
});
test.each(["vi", "en"] as const)("switch, adjust and reset (%s)", (lang) => {
  setLang(lang);
  render(<RegressionLab />);
  fireEvent.click(
    screen.getByRole("button", { name: /Hồi quy bội|Multiple regression/ }),
  );
  expect(screen.getByText(/γ ≈ 0[,.]8/)).toBeVisible();
  fireEvent.change(screen.getByRole("slider"), { target: { value: "-4" } });
  expect(screen.getByText(/γ ≈ -1[,.]325/)).toBeVisible();
  fireEvent.click(
    screen.getByRole("button", { name: /Đặt lại hồi quy|Reset regression/ }),
  );
  expect(screen.getByRole("slider")).toHaveValue("4.5");
});
