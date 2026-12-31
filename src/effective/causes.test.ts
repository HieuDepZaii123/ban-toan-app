import { describe, expect, it } from "vitest";
import { causeCounts, noteCause, readCauses } from "./causes.ts";

const DAY = 86_400_000;

describe("nguyên nhân sai", () => {
  it("chọn lại ngay trong cùng lần sai thì thay, không đếm hai lần", () => {
    let rows = noteCause([], "q1", "calc", 1000);
    rows = noteCause(rows, "q1", "method", 2000);
    expect(rows).toEqual([{ id: "q1", cause: "method", at: 2000 }]);
    rows = noteCause(rows, "q2", "calc", 3000);
    rows = noteCause(rows, "q1", "calc", 3000 + 20 * 60_000);
    expect(rows).toHaveLength(3);
  });

  it("đếm theo 30 ngày gần đây, nhiều nhất trước", () => {
    const now = 100 * DAY;
    const rows = [
      { id: "a", cause: "calc" as const, at: now - DAY },
      { id: "b", cause: "calc" as const, at: now - 2 * DAY },
      { id: "c", cause: "reading" as const, at: now - 3 * DAY },
      { id: "d", cause: "method" as const, at: now - 40 * DAY },
    ];
    expect(causeCounts(rows, now)).toEqual([{ cause: "calc", count: 2 }, { cause: "reading", count: 1 }]);
  });

  it("bỏ dữ liệu hỏng", () => {
    expect(readCauses([{ id: "a", cause: "calc", at: 1 }, { id: "b", cause: "x", at: 1 }, null, "x"])).toEqual([{ id: "a", cause: "calc", at: 1 }]);
    expect(readCauses({})).toEqual([]);
  });
});
