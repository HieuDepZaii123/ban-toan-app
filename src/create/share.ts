/**
 * Câu đố tự ra: gói câu đố của người học vào đường dẫn để gửi bạn bè. Câu đố nằm trong chính
 * đường dẫn, không lưu lên máy chủ nào. Khi mở, chữ chỉ hiện như chữ thường, không chạy mã.
 */
export type MyPuzzle = { title: string; ask: string; answer: number; hint: string; why: string };

export const LIMITS = { title: 80, ask: 600, hint: 300, why: 600 } as const;

function toBase64Url(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(code: string): string {
  const b64 = code.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(b64 + "=".repeat((4 - (b64.length % 4)) % 4));
  return new TextDecoder().decode(Uint8Array.from(binary, (c) => c.charCodeAt(0)));
}

const clean = (value: unknown, max: number): string =>
  typeof value === "string"
    ? Array.from(value)
        // Bỏ ký tự điều khiển (trừ xuống dòng và tab) để chữ hiện ra đúng như chữ.
        .filter((ch) => ch === "\n" || ch === "\t" || (ch.charCodeAt(0) >= 32 && ch.charCodeAt(0) !== 127))
        .join("")
        .trim()
        .slice(0, max)
    : "";

export function encodePuzzle(p: MyPuzzle): string {
  return toBase64Url(JSON.stringify({ v: 1, t: p.title, q: p.ask, a: p.answer, h: p.hint, w: p.why }));
}

/** Trả về câu đố nếu mã hợp lệ, ngược lại null. */
export function decodePuzzle(code: string | null): MyPuzzle | null {
  if (!code || code.length > 4000 || !/^[A-Za-z0-9_-]+$/.test(code)) return null;
  try {
    const raw: unknown = JSON.parse(fromBase64Url(code));
    if (!raw || typeof raw !== "object") return null;
    const o = raw as Record<string, unknown>;
    const answer = typeof o.a === "number" && Number.isFinite(o.a) ? o.a : null;
    const puzzle = {
      title: clean(o.t, LIMITS.title),
      ask: clean(o.q, LIMITS.ask),
      answer: answer ?? NaN,
      hint: clean(o.h, LIMITS.hint),
      why: clean(o.w, LIMITS.why),
    };
    return o.v === 1 && answer !== null && puzzle.title && puzzle.ask ? puzzle : null;
  } catch {
    return null;
  }
}

/** Đọc số người học gõ: dấu phẩy thập phân, dấu cách và dấu chấm ngăn nghìn kiểu "5.050". */
export function readAnswer(input: string): number | null {
  let s = input.trim().replace(/\s+/g, "");
  if (!s) return null;
  if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, "");
  s = s.replace(",", ".");
  if (!/^-?(\d+\.?\d*|\.\d+)$/.test(s)) return null;
  const value = Number(s);
  return Number.isFinite(value) ? value : null;
}

export const sameAnswer = (a: number, b: number) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b));
