import { expect, test } from "vitest";
import { extra } from "./readings.ts";

const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;

test("built-in posts have unique ids and both languages", () => {
  expect(new Set(extra.map((p) => p.id)).size).toBe(extra.length);
  for (const p of extra) {
    expect(VI.test(p.title[0] + p.body[0]), p.id).toBe(true);
    // Tên app giữ dấu trong cả bản tiếng Anh, như giao diện.
    expect(VI.test((p.title[1] + p.body[1]).replaceAll("Bàn Toán", "")), p.id).toBe(false);
    expect(p.body[0].split("\n\n").length, p.id).toBe(p.body[1].split("\n\n").length);
  }
  expect(extra.find((p) => p.id === "tang-giam-phan-tram")?.title[1]).toMatch(/10%/);
});

test("numbers quoted in the new posts are right", () => {
  const powMod = (b: number, e: number, m: number) => {
    let r = 1;
    for (let i = 0; i < e; i++) r = (r * b) % m;
    return r;
  };
  // Diffie–Hellman với p = 23, g = 5, a = 6, b = 15.
  expect([powMod(5, 6, 23), powMod(5, 15, 23), powMod(19, 6, 23), powMod(8, 15, 23)]).toEqual([8, 19, 2, 2]);
  // Eratosthenes: 1/50 vòng tròn và 50 lần 5000 stadion.
  expect([360 / 50, 50 * 5000]).toEqual([7.2, 250000]);
  // f(x) = x³ − 3x có cực đại 2 tại −1 và cực tiểu −2 tại 1.
  const f = (x: number) => x ** 3 - 3 * x;
  expect([f(-1), f(1)]).toEqual([2, -2]);
  // log₂x + log₂(x − 2) = 3 chỉ nhận x = 4.
  expect([4 * 2, -2 * -4]).toEqual([8, 8]);
  // Tăng 10% rồi giảm 10%.
  expect(Math.round(200 * 1.1 * 0.9)).toBe(198);
});
