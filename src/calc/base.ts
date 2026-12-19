export const BASE_INPUT_LIMIT = 4096;
export const BASES = [2, 8, 10, 16];
const DIGITS = "0123456789ABCDEF";

/** Đổi một số nguyên không âm viết ở cơ số `from` sang cơ số `to` (2, 8, 10 hoặc 16). */
export function convertBase(text: string, from: number, to: number): string | null {
  if (!BASES.includes(from) || !BASES.includes(to) || text.length > BASE_INPUT_LIMIT) return null;
  const clean = text.trim().toUpperCase();
  if (!clean) return null;
  let value = 0n;
  for (const ch of clean) {
    const digit = DIGITS.indexOf(ch);
    if (digit < 0 || digit >= from) return null;
    value = value * BigInt(from) + BigInt(digit);
  }
  return value.toString(to).toUpperCase();
}
