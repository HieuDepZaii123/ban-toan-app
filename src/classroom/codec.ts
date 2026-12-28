/**
 * Lớp học không cần tài khoản. Bài giao nằm trọn trong đường dẫn (sau dấu #, nên trình duyệt
 * không gửi nó lên máy chủ), và kết quả của học sinh là một mã ngắn mà học sinh tự gửi lại cho
 * giáo viên. Máy chủ của Bàn Toán không lưu bài giao, tên học sinh hay điểm.
 *
 * Mã kiểm ở cuối mã kết quả chỉ để bắt lỗi chép thiếu hay gõ nhầm. Nó không chống được gian lận,
 * vì không có máy chủ nào giữ đáp án gốc.
 */

export const MAX_ITEMS = 40;
export const MAX_TITLE = 80;
export const MAX_NAME = 40;

export type Assignment = {
  /** Mã bài, 6 ký tự, để ghép kết quả với đúng bài. */
  id: string;
  title: string;
  grade: number;
  /** Mã câu trong ngân hàng câu luyện lớp 1–12. */
  ids: string[];
  /** Hạn nộp dạng YYYY-MM-DD, hoặc rỗng. */
  due: string;
  /** Cho học sinh xem lời giải sau khi nộp. */
  reveal: boolean;
};

export type Result = {
  /** Mã bài. */
  assignment: string;
  name: string;
  /** Lựa chọn từng câu theo thứ tự bài: 0–3, hoặc -1 nếu bỏ trống. */
  picks: number[];
  /** Thời gian làm, tính bằng giây. */
  seconds: number;
  /** Lúc nộp, mili giây kể từ 1970. */
  at: number;
};

function toBase64Url(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(data: string): string | null {
  if (!/^[A-Za-z0-9_-]*$/.test(data)) return null;
  try {
    const padded = data.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((data.length + 3) % 4);
    const binary = atob(padded);
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    return null;
  }
}

/** FNV-1a 32 bit, rút về 4 ký tự để học sinh chép lại không quá dài. */
export function checksum(text: string): string {
  let hash = 0x811c9dc5;
  for (let at = 0; at < text.length; at += 1) {
    hash ^= text.charCodeAt(at);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return (hash % 1679616).toString(36).toUpperCase().padStart(4, "0");
}

const ID_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

/** Mã bài ngẫu nhiên, bỏ các ký tự dễ nhầm như O và 0, I và 1. */
export function newAssignmentId(random: () => number = Math.random): string {
  let id = "";
  for (let at = 0; at < 6; at += 1) id += ID_CHARS.charAt(Math.floor(random() * ID_CHARS.length));
  return id;
}

const cleanText = (value: unknown, max: number) =>
  typeof value === "string" ? value.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max) : "";

/** Phần sau dấu # của đường dẫn bài. */
export function encodeAssignment(item: Assignment): string {
  return toBase64Url(JSON.stringify({ v: 1, i: item.id, t: item.title, g: item.grade, q: item.ids, d: item.due, r: item.reveal ? 1 : 0 }));
}

/**
 * Đọc bài từ phần sau dấu #. Trả null nếu đường dẫn hỏng. Câu không còn trong ngân hàng bị bỏ
 * qua, và bài không còn câu nào cũng là null.
 */
export function decodeAssignment(hash: string, known: (id: string) => boolean): Assignment | null {
  const text = fromBase64Url(hash.replace(/^#/, "").trim());
  if (!text) return null;
  let raw: Record<string, unknown>;
  try {
    raw = JSON.parse(text) as Record<string, unknown>;
  } catch {
    return null;
  }
  if (!raw || typeof raw !== "object" || raw.v !== 1) return null;
  const rawId = raw.i;
  const rawGrade = raw.g;
  const rawIds = raw.q;
  const rawDue = raw.d;
  const id = typeof rawId === "string" && /^[A-Z0-9]{6}$/.test(rawId) ? rawId : null;
  const grade = typeof rawGrade === "number" && Number.isInteger(rawGrade) && rawGrade >= 1 && rawGrade <= 12 ? rawGrade : null;
  const ids = Array.isArray(rawIds) ? rawIds.filter((item): item is string => typeof item === "string" && known(item)).slice(0, MAX_ITEMS) : [];
  if (!id || grade === null || ids.length === 0) return null;
  const due = typeof rawDue === "string" && /^\d{4}-\d{2}-\d{2}$/.test(rawDue) ? rawDue : "";
  return { id, title: cleanText(raw.t, MAX_TITLE) || "Bài giao", grade, ids, due, reveal: raw.r === 1 };
}

/** Mã kết quả học sinh gửi lại, dạng BT-<dữ liệu>-<mã kiểm>. */
export function encodeResult(result: Result): string {
  const body = toBase64Url(JSON.stringify({
    v: 1,
    a: result.assignment,
    n: cleanText(result.name, MAX_NAME),
    p: result.picks.map((pick) => (pick >= 0 && pick <= 3 ? String(pick) : "-")).join(""),
    s: Math.max(0, Math.round(result.seconds)),
    f: Math.round(result.at / 60000),
  }));
  return `BT-${body}-${checksum(body)}`;
}

export type ResultError = "format" | "checksum" | "other-assignment" | "length";

/** Đọc một mã kết quả cho đúng bài `assignment`. */
export function decodeResult(code: string, assignment: Assignment): Result | ResultError {
  const match = /^BT-([A-Za-z0-9_-]+)-([0-9A-Z]{4})$/.exec(code.replace(/\s+/g, ""));
  if (!match) return "format";
  const body = match[1] ?? "";
  const sum = match[2] ?? "";
  if (checksum(body) !== sum) return "checksum";
  const text = fromBase64Url(body);
  if (!text) return "format";
  let raw: Record<string, unknown>;
  try {
    raw = JSON.parse(text) as Record<string, unknown>;
  } catch {
    return "format";
  }
  const picks = raw?.p;
  if (!raw || raw.v !== 1 || typeof picks !== "string") return "format";
  if (raw.a !== assignment.id) return "other-assignment";
  if (picks.length !== assignment.ids.length || !/^[0-3-]*$/.test(picks)) return "length";
  const name = cleanText(raw.n, MAX_NAME);
  return {
    assignment: assignment.id,
    name: name || "Chưa ghi tên",
    picks: [...picks].map((char) => (char === "-" ? -1 : Number(char))),
    seconds: typeof raw.s === "number" && raw.s >= 0 ? Math.round(raw.s) : 0,
    at: typeof raw.f === "number" ? raw.f * 60000 : 0,
  };
}

/** Lấy mọi mã kết quả trong một đoạn văn dán vào (có thể kèm lời nhắn Zalo, xuống dòng...). */
export function findResultCodes(text: string): string[] {
  return [...text.matchAll(/BT-[A-Za-z0-9_-]+-[0-9A-Z]{4}/g)].map((match) => match[0]);
}
