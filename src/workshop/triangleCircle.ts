import { integers } from "./quadrilateral.ts";

export function compareSides(values: number[]) {
  if (values.length !== 6 || values.some((v) => !Number.isFinite(v) || v <= 0 || v > 1e6 || v < 1e-6)) return null;
  const nums = integers(values);
  const sorted = (start: number) => [start, start + 1, start + 2].sort((i, j) => values[i]! - values[j]!);
  const first = sorted(0),
    second = sorted(3);
  for (const [i, j, k] of [first, second]) if (nums[i!]! + nums[j!]! <= nums[k!]!) return null;
  const a = nums[first[0]!]!,
    b = nums[second[0]!]!;
  const similar = first.every((i, j) => nums[i]! * b === nums[second[j]!]! * a);
  const matches = first.map((i, j) => [i, second[j]!] as const);
  return {
    kind: !similar ? "different" : a === b ? "congruent" : "similar",
    matches,
    ratio: values[second[0]!]! / values[first[0]!]!,
  };
}

export function circleMeasures(r: number, angle: number) {
  if (
    !Number.isFinite(r) ||
    !Number.isFinite(angle) ||
    r <= 0 ||
    r > 1e6 ||
    r < 1e-6 ||
    angle <= 0 ||
    angle >= 360
  )
    return null;
  const circumference = 2 * Math.PI * r,
    area = Math.PI * r * r;
  return {
    circumference,
    area,
    chord: 2 * r * Math.sin((Math.PI * angle) / 360),
    arc: (circumference * angle) / 360,
    sector: (area * angle) / 360,
  };
}
