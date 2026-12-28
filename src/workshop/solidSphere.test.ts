import { fireEvent, render, screen } from "@testing-library/react";
import { createElement } from "react";
import { beforeEach, expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { SolidSolver } from "./SolidSolver.tsx";
import { SHAPES, solveSolid } from "./solidSolver.ts";
import { sphereCenter } from "./solidSphere.ts";

beforeEach(() => setLang("vi"));

const fact = (id: string, mode: string, values: Record<string, string>, label: string) => {
  const r = solveSolid(id, values, mode, "a", "", "");
  if (!r.ok) throw new Error(r.message);
  return r.solved.facts.find((f) => f.label === label)?.value;
};

test("regular pyramid: R = SA²/(2SO)", () => {
  expect(fact("chop-deu-4", "side", { b: "a√2" }, "Bán kính mặt cầu ngoại tiếp")).toBe("a√6/3");
  expect(fact("chop-deu-4", "side", { b: "a√2" }, "Diện tích mặt cầu")).toBe("8πa²/3");
  expect(fact("chop-deu-4", "height", { h: "a" }, "Bán kính mặt cầu ngoại tiếp")).toBe("3a/4");
});

test("SA perpendicular to the base: the sphere has diameter SC", () => {
  const r = solveSolid("chop-vuong-hcn", {}, "height", "a", "", "");
  if (!r.ok || typeof r.solved.sphere === "string") throw new Error("no sphere");
  expect(r.solved.sphere.steps.join(" ")).toContain("đường kính $SC$");
});

test("cube: R is half the space diagonal", () => {
  expect(fact("hop", "height", {}, "Bán kính mặt cầu ngoại tiếp")).toBe("a√3/2");
  expect(fact("hop", "height", {}, "Thể tích khối cầu")).toBe("πa³√3/2");
});

test("every solid and mode has a sphere through all its vertices", () => {
  for (const shape of SHAPES)
    for (const mode of shape.modes) {
      const r = solveSolid(shape.id, {}, mode.id, "a", "", "");
      if (!r.ok) throw new Error(r.message);
      const sp = r.solved.sphere;
      expect(typeof sp, `${shape.id}/${mode.id}`).not.toBe("string");
      if (typeof sp === "string") continue;
      for (const n of new Set(r.solved.built.faces.flat())) {
        const p = r.solved.P[n]!;
        expect(Math.hypot(p.x - sp.center.x, p.y - sp.center.y, p.z - sp.center.z)).toBeCloseTo(sp.R, 9);
      }
    }
});

test("no sphere through points that are not concyclic", () => {
  const pts = [
    { x: 0, y: 0, z: 0 },
    { x: 2, y: 0, z: 0 },
    { x: 3, y: 1, z: 0 },
    { x: 0, y: 1, z: 0 },
    { x: 0, y: 0, z: 1 },
  ];
  expect(sphereCenter(pts)).toBeNull();
});

test("draws the sphere on demand", () => {
  render(createElement(SolidSolver));
  expect(screen.getByText("Mặt cầu ngoại tiếp")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Vẽ mặt cầu lên hình" }));
  expect(screen.getByRole("img", { name: /mặt cầu ngoại tiếp/ }).querySelector(".solid-sphere-outline")).not.toBeNull();
});
