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
