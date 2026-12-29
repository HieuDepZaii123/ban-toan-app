/**
 * Đường dẫn và mã kết quả cho tài liệu tự soạn. Mọi thứ nằm sau dấu # của đường dẫn, nên trình
 * duyệt không gửi lên máy chủ; Bàn Toán không lưu tài liệu, tên học sinh hay điểm.
 *
 * - Đường dẫn chia sẻ (#s…): cả tài liệu kèm đáp án và lời giải, người mở tự kiểm tra ngay và có
 *   thể chép về máy để sửa. Ai đọc được mã đường dẫn cũng đọc được đáp án.
 * - Đường dẫn giao bài (#g…): bỏ đáp án và lời giải, trừ khi giáo viên chọn cho xem lời giải sau khi
 *   nộp. Máy giáo viên giữ bản đủ để chấm các mã kết quả BP-… học sinh gửi lại.
 */
import { checksum } from "../classroom/codec.ts";
import { cleanMaterial, cleanText, type Material } from "./model.ts";
import { gradedIndexes, type Response } from "./grade.ts";

export const MAX_LINK = 1_500_000;
export const MAX_NAME = 40;

export type Known = { bank: (id: string) => boolean; lib: (id: string) => boolean };

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let at = 0; at < bytes.length; at += 0x8000) binary += String.fromCharCode(...bytes.subarray(at, at + 0x8000));
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(data: string): Uint8Array<ArrayBuffer> | null {
  if (!/^[A-Za-z0-9_-]*$/.test(data)) return null;
  try {
    const padded = data.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((data.length + 3) % 4);
    return Uint8Array.from(atob(padded), (char) => char.charCodeAt(0));
  } catch {
    return null;
  }
}

async function pipe(bytes: Uint8Array<ArrayBuffer>, stream: { writable: WritableStream<BufferSource>; readable: ReadableStream<Uint8Array> }): Promise<Uint8Array<ArrayBuffer>> {
  const writer = stream.writable.getWriter();
  void writer.write(bytes).then(() => writer.close()).catch(() => undefined);
  const reader = stream.readable.getReader();
  const parts: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    parts.push(value);
    size += value.length;
    if (size > 20_000_000) throw new Error("too large");
  }
  const out = new Uint8Array(size);
  let at = 0;
  for (const part of parts) {
    out.set(part, at);
    at += part.length;
  }
  return out;
}

const canZip = () => typeof CompressionStream !== "undefined" && typeof DecompressionStream !== "undefined";

/** JSON nén deflate rồi base64url, mở đầu bằng "z"; trình duyệt không nén được thì "j" và để nguyên. */
export async function pack(value: unknown): Promise<string> {
  const bytes = new TextEncoder().encode(JSON.stringify(value));
  if (canZip()) {
    try {
      return "z" + toBase64Url(await pipe(bytes, new CompressionStream("deflate-raw")));
    } catch {
      /* rơi xuống dạng không nén */
    }
  }
  return "j" + toBase64Url(bytes);
}

export async function unpack(code: string): Promise<unknown> {
  if (code.length > MAX_LINK) return null;
  const bytes = fromBase64Url(code.slice(1));
  if (!bytes) return null;
  try {
    let raw = bytes;
    if (code[0] === "z") {
      if (!canZip()) return null;
      raw = await pipe(bytes, new DecompressionStream("deflate-raw"));
    } else if (code[0] !== "j") return null;
    return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(raw)) as unknown;
  } catch {
    return null;
  }
}

export type Opened =
  | { mode: "share"; material: Material }
  | { mode: "assign"; material: Material; assignment: string; due: string; reveal: boolean };

export async function shareHash(material: Material): Promise<string> {
  return `#s${await pack(material)}`;
}

export type AssignInfo = { id: string; due: string; reveal: boolean };

/** `material` phải là bản đã bỏ đáp án khi không cho xem lời giải (xem stripAnswers). */
export async function assignHash(material: Material, info: AssignInfo): Promise<string> {
  return `#g${await pack({ v: 1, a: info.id, d: info.due, r: info.reveal ? 1 : 0, m: material })}`;
}

/** Đọc phần sau dấu #. Null khi đường dẫn hỏng hoặc bị cắt. */
export async function openHash(hash: string, known: Known): Promise<Opened | null> {
  const body = hash.replace(/^#/, "").trim();
  const kind = body[0];
  const raw = await unpack(body.slice(1));
  if (!raw || typeof raw !== "object") return null;
  if (kind === "s") {
    const material = cleanMaterial(raw, known.bank, known.lib);
    return material && material.blocks.length ? { mode: "share", material } : null;
  }
  if (kind === "g") {
    const o = raw as Record<string, unknown>;
    if (o.v !== 1 || typeof o.a !== "string" || !/^[A-Z0-9]{6}$/.test(o.a)) return null;
    const material = cleanMaterial(o.m, known.bank, known.lib);
    if (!material || material.blocks.length === 0) return null;
    const due = typeof o.d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(o.d) ? o.d : "";
    return { mode: "assign", material, assignment: o.a, due, reveal: o.r === 1 };
  }
  return null;
}

// ---------- Mã kết quả ----------

export type TeachResult = { assignment: string; name: string; responses: Response[]; seconds: number; at: number };

function encodeResponse(value: Response): Response {
  if (typeof value === "number") return Number.isFinite(value) ? Number(value.toPrecision(12)) : null;
  if (typeof value === "string") return value.replace(/[^ĐS-]/g, "-").slice(0, 4);
  return null;
}

/** Mã học sinh gửi lại, dạng BP-<dữ liệu>-<mã kiểm>. Mã kiểm chỉ bắt lỗi chép thiếu, không chống gian lận. */
export function encodeResult(result: TeachResult): string {
  const json = JSON.stringify({
    v: 1,
    a: result.assignment,
    n: cleanText(result.name, MAX_NAME).replace(/\n/g, " ").trim(),
    r: result.responses.map(encodeResponse),
    s: Math.max(0, Math.round(result.seconds)),
    f: Math.round(result.at / 60000),
  });
  const body = toBase64Url(new TextEncoder().encode(json));
  return `BP-${body}-${checksum(body)}`;
}

export type ResultError = "format" | "checksum" | "other-assignment" | "length";

/** Đọc mã kết quả cho bài `assignment`, dựa vào bản tài liệu đầy đủ trên máy giáo viên. */
export function decodeResult(code: string, assignment: string, material: Material): TeachResult | ResultError {
  const match = /^BP-([A-Za-z0-9_-]+)-([0-9A-Z]{4})$/.exec(code.replace(/\s+/g, ""));
  if (!match) return "format";
  const body = match[1] ?? "";
  if (checksum(body) !== match[2]) return "checksum";
  const bytes = fromBase64Url(body);
  if (!bytes) return "format";
  let raw: Record<string, unknown>;
  try {
    raw = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes)) as Record<string, unknown>;
  } catch {
    return "format";
  }
  if (!raw || raw.v !== 1 || !Array.isArray(raw.r)) return "format";
  if (raw.a !== assignment) return "other-assignment";
  const count = gradedIndexes(material).length;
  if (raw.r.length !== count) return "length";
  const responses = raw.r.map((item: unknown): Response => {
    if (typeof item === "number" && Number.isFinite(item)) return item;
    if (typeof item === "string" && /^[ĐS-]{0,4}$/.test(item)) return item;
    return null;
  });
  const name = cleanText(raw.n, MAX_NAME).replace(/\n/g, " ").trim();
  return {
    assignment,
    name: name || "Chưa ghi tên",
    responses,
    seconds: typeof raw.s === "number" && raw.s >= 0 ? Math.round(raw.s) : 0,
    at: typeof raw.f === "number" ? raw.f * 60000 : 0,
  };
}

export function findResultCodes(text: string): string[] {
  return [...text.matchAll(/BP-[A-Za-z0-9_-]+-[0-9A-Z]{4}/g)].map((match) => match[0]);
}
