import { expect, test } from "vitest";
import { simulations } from "../catalog.ts";
import { makeFrame } from "./frame.ts";
import { axes } from "./model.ts";

// Lời giải hiện ra cho học sinh: không có số lẻ dài do dấu phẩy động, bản tiếng Anh không lẫn tiếng Việt.
test.each(simulations)("worked answers read cleanly for $id", ({ id }) => {
  const [x, y] = axes[id];
  for (let a = x[2]; a <= x[3]; a++)
    for (let b = y[2]; b <= y[3]; b++) {
      for (const task of makeFrame(id, a, b, "vi").tasks) expect(task.work).not.toMatch(/\d\.\d{5,}/);
      for (const task of makeFrame(id, a, b, "en").tasks) {
        expect(task.work).not.toMatch(/\d\.\d{5,}/);
        expect(task.work).not.toMatch(/[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i);
      }
    }
});

test("Bayes counts people in whole numbers and Riemann never shows a zero answer", () => {
  const [x, y] = axes.bayes;
  for (let a = x[2]; a <= x[3]; a++)
    for (let b = y[2]; b <= y[3]; b++) {
      const [falsePositive, , positives] = makeFrame("bayes", a, b, "vi").tasks;
      expect(Number.isInteger(falsePositive!.answer)).toBe(true);
      expect(Number.isInteger(positives!.answer)).toBe(true);
    }
  const [n, t] = axes.riemann;
  for (let a = n[2]; a <= n[3]; a++)
    for (let b = t[2]; b <= t[3]; b++)
      for (const task of makeFrame("riemann", a, b, "vi").tasks) expect(Number(task.answer.toFixed(2))).not.toBe(0);
});
