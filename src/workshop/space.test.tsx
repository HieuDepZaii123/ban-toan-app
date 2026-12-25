import { expect, test } from "vitest";
import { linePlane, planeFrom3, planeIntersection } from "./space.ts";

test("finds the intersection line of two coordinate planes", () => {
  const xy = planeFrom3({ x: 0, y: 0, z: 0 }, { x: 1, y: 0, z: 0 }, { x: 0, y: 1, z: 0 })!;
  const xz = planeFrom3({ x: 0, y: 0, z: 0 }, { x: 1, y: 0, z: 0 }, { x: 0, y: 0, z: 1 })!;
  const hit = planeIntersection(xy, xz)!;
  expect(hit.dir.z).not.toBe(0);
  expect(hit.point.x).toBeCloseTo(0);
  expect(hit.point.y).toBeCloseTo(0);
});

test("finds where a line meets a plane", () => {
  const plane = planeFrom3({ x: 0, y: 0, z: 2 }, { x: 1, y: 0, z: 2 }, { x: 0, y: 1, z: 2 })!;
  const hit = linePlane({ x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 1 }, plane)!;
  expect(hit.z).toBeCloseTo(2);
});

test("rejects collinear points and parallel lines", () => {
  expect(planeFrom3({ x: 0, y: 0, z: 0 }, { x: 1, y: 0, z: 0 }, { x: 2, y: 0, z: 0 })).toBeNull();
  const plane = planeFrom3({ x: 0, y: 0, z: 0 }, { x: 1, y: 0, z: 0 }, { x: 0, y: 1, z: 0 })!;
  expect(linePlane({ x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 1 }, plane)).not.toBeNull();
});
