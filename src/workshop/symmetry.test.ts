import { describe as group, expect, it } from "vitest";
import { addPoint, describe, GOALS, image, meetsGoal, strokePath, transforms } from "./symmetry.ts";

group("hoa văn đối xứng", () => {
  it("đếm đúng số bản sao và số trục của Cn và Dn", () => {
    expect(describe({ folds: 6, mirror: true })).toEqual({ group: "D6", copies: 12, axes: 6, angle: 60 });
    expect(describe({ folds: 4, mirror: false })).toEqual({ group: "C4", copies: 4, axes: 0, angle: 90 });
    expect(transforms({ folds: 5, mirror: true })).toHaveLength(10);
  });
  it("quay 90° đưa (1, 0) về (0, 1) và lật đổi dấu tung độ trước khi quay", () => {
    const q = image({ x: 1, y: 0 }, Math.PI / 2, false);
    expect(q.x).toBeCloseTo(0);
    expect(q.y).toBeCloseTo(1);
    const r = image({ x: 0, y: 1 }, 0, true);
    expect(r.y).toBeCloseTo(-1);
  });
  it("mỗi phép biến đổi giữ khoảng cách đến tâm", () => {
    const p = { x: 30, y: -12 };
    for (const t of transforms({ folds: 7, mirror: true })) {
      const q = image(p, t.angle, t.flip);
      expect(Math.hypot(q.x, q.y)).toBeCloseTo(Math.hypot(p.x, p.y));
    }
  });
  it("bỏ điểm quá sát điểm trước và viết đường SVG", () => {
    const pts = addPoint(addPoint([], { x: 10, y: 10 }), { x: 10.3, y: 10.2 });
    expect(pts).toHaveLength(1);
    expect(strokePath([{ x: 10, y: 0 }, { x: 20, y: 0 }], 0, false)).toBe("M10.0 0.0L20.0 0.0");
  });
  it("thử thách chỉ đạt khi đúng nhóm và có nét vẽ thật", () => {
    const snow = GOALS.find((goal) => goal.id === "bong-tuyet")!;
    const stroke = { color: "#000", points: [{ x: 20, y: 0 }, { x: 40, y: 5 }] };
    expect(meetsGoal(snow, { folds: 6, mirror: true }, [stroke])).toBe(true);
    expect(meetsGoal(snow, { folds: 6, mirror: false }, [stroke])).toBe(false);
    expect(meetsGoal(snow, { folds: 6, mirror: true }, [])).toBe(false);
  });
});
