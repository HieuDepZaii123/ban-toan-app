import { expect, test } from "vitest";
import { economics } from "./economics.ts";
import { extra } from "./readings.ts";

const vi = (id: string) => {
  const post = economics.find((p) => p.id === id);
  if (!post) throw new Error(id);
  return post.body[0];
};
const round = (x: number, d: number) => Math.round(x * 10 ** d) / 10 ** d;

test("economics posts are in the blog, with sources and short ids", () => {
  const ids = new Set(extra.map((p) => p.id));
  for (const p of economics) {
    expect(ids.has(p.id), p.id).toBe(true);
    expect(p.id.length, p.id).toBeLessThanOrEqual(40);
    expect(p.body[0], p.id).toMatch(/\n\nNguồn: /);
    expect(p.body[1], p.id).toMatch(/\n\nSources?: /);
  }
});

test("compound interest and e", () => {
  const f = (n: number) => (1 + 1 / n) ** n;
  expect([f(1), f(2), round(f(4), 4), round(f(12), 4), round(f(365), 4)]).toEqual([2, 2.25, 2.4414, 2.613, 2.7146]);
  expect(vi("bernoulli-lai-kep-so-e")).toContain("2,6130");
  const monthly = 100 * 1.005 ** 12;
  const continuous = 100 * Math.exp(0.06);
  expect([round(monthly, 2), round(continuous, 2)]).toEqual([106.17, 106.18]);
  expect(continuous - 106).toBeLessThan(0.2);
});

test("the bubble tea game has (low, low) as its only equilibrium, and two after the change", () => {
  type Pay = Record<"HH" | "HL" | "LH" | "LL", number>;
  const equilibria = (a: Pay) => {
    // a[XY] là lãi của quán chọn X khi đối thủ chọn Y; trò chơi đối xứng.
    const best = (other: "H" | "L") => (a[`H${other}`] >= a[`L${other}`] ? "H" : "L");
    return (["H", "L"] as const).flatMap((x) => (["H", "L"] as const).filter((y) => best(y) === x && best(x) === y).map((y) => x + y));
  };
  expect(equilibria({ HH: 4, HL: 2, LH: 5, LL: 3 })).toEqual(["LL"]);
  expect(equilibria({ HH: 4, HL: 2, LH: 3.5, LL: 3 })).toEqual(["HH", "LL"]);
});

test("hidden rate of the 0% instalment", () => {
  const pv = (r: number) => (1 - (1 + r) ** -12) / r;
  expect(12 * 0.95).toBeCloseTo(11.4);
  expect(round(pv(0.008), 3)).toBe(11.399);
  let lo = 0.0001, hi = 0.05;
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2;
    if (pv(mid) > 11.4) lo = mid;
    else hi = mid;
  }
  expect(round(lo * 100, 1)).toBe(0.8);
  expect(round(((1 + lo) ** 12 - 1) * 100, 0)).toBe(10);
});

test("marginal versus whole-income tax", () => {
  const marginal = (x: number) => (x <= 10 ? 0.05 * x : 0.5 + 0.1 * (x - 10));
  const whole = (x: number) => (x <= 10 ? 0.05 * x : 0.1 * x);
  expect([round(marginal(10), 2), round(marginal(10.5), 2)]).toEqual([0.5, 0.55]);
  expect([round(10 - marginal(10), 2), round(10.5 - marginal(10.5), 2)]).toEqual([9.5, 9.95]);
  expect([round(whole(10.5), 2), round(10.5 - whole(10.5), 2)]).toEqual([1.05, 9.45]);
  for (let x = 0; x < 30; x += 0.25) expect(x + 0.25 - marginal(x + 0.25)).toBeGreaterThan(x - marginal(x));
});

test("mean and median of the neighbourhood", () => {
  const incomes = [...Array(9).fill(8), 92];
  const mean = (xs: number[]) => xs.reduce((s, x) => s + x, 0) / xs.length;
  const median = (xs: number[]) => {
    const s = [...xs].sort((a, b) => a - b);
    const m = s.length / 2;
    return s.length % 2 ? s[Math.floor(m)]! : (s[m - 1]! + s[m]!) / 2;
  };
  expect([mean(incomes), median(incomes)]).toEqual([16.4, 8]);
  const richer = [...Array(9).fill(8), 102];
  expect([round(mean(richer), 1), median(richer)]).toEqual([17.4, 8]);
});
