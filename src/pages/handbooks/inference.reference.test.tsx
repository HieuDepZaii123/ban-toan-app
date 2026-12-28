import { fireEvent, render } from "@testing-library/react";
import { expect, test } from "vitest";
import { evaluate, type Method } from "./inference.ts";
import reference from "./inference.scipy.json";
import { TestLab } from "./TestLab.tsx";

// Generated independently by scripts/generate_inference_references.py.
// Only normalCdf uses an approximation (absolute error up to 1.5e-7 for two tails).
const counts = { independence: 252, fit: 252, coin: 255, mean: 262 } satisfies Record<Method, number>;
const levels = [0.01, 0.05, 0.1];

for (const method of Object.keys(counts) as Method[]) {
  test(`${method} agrees with SciPy on ${counts[method]} cases`, () => {
    expect(reference[method]).toHaveLength(counts[method]);
    for (const row of reference[method]) {
      const inputs = row.slice(0, -1).map(String);
      const expected = row.at(-1)!;
      const result = evaluate(method, inputs);
      const label = `${method}(${inputs.join(", ")}) expected p=${expected}`;
      if (typeof result === "string") throw new Error(`${label}, got ${result}`);
      expect(result.p, label).toBeGreaterThanOrEqual(0);
      expect(result.p, label).toBeLessThanOrEqual(1);
      // Relative tolerance catches even an erroneous zero at 1000 heads or tails.
      const tolerance = method === "coin" || method === "fit" ? expected * 1e-12 : 1.5e-7;
      expect(Math.abs(result.p - expected), label).toBeLessThanOrEqual(tolerance);
      for (const alpha of levels) {
        expect(result.p <= alpha, `${label}, α=${alpha}`).toBe(expected <= alpha);
      }
    }
  });
}

test("the lab grades both sides of each Z threshold against SciPy", () => {
  const view = render(<TestLab />);
  fireEvent.click(view.getByText("Z · Một trung bình"));
  const fields = view.getAllByRole("textbox");
  for (const alpha of levels) {
    fireEvent.change(view.getByRole("combobox"), { target: { value: String(alpha) } });
    const nearby = reference.mean.filter(row => Math.abs(row.at(-1)! - alpha) < 0.000011);
    expect(nearby).toHaveLength(4);
    for (const row of nearby) {
      row.slice(0, -1).forEach((value, i) => {
        fireEvent.change(fields[i]!, { target: { value: String(value).replace(".", ",") } });
      });
      const reject = row.at(-1)! <= alpha;
      fireEvent.click(view.getByText(reject ? "Chưa bác bỏ H₀" : "Bác bỏ H₀"));
      expect(view.getByText("Xem lại cách so sánh p với α.")).toBeVisible();
      fireEvent.click(view.getByText(reject ? "Bác bỏ H₀" : "Chưa bác bỏ H₀"));
      expect(view.getByText("Đúng rồi.")).toBeVisible();
    }
  }
});
