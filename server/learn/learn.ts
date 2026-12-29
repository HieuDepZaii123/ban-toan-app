/**
 * Đo hiệu quả học thật, ẩn danh (bảng learning_events, các view learning_*).
 *
 * Chỉ nhận từ người học đã tự bật «Góp kết quả học ẩn danh» (src/learn/outcomes.ts, mặc định tắt). Mỗi
 * dòng: mã người học ngẫu nhiên của một máy (không gắn tài khoản), mã kỹ năng và mã câu có trong bản đồ
 * kiến thức, đúng/sai, chế độ, mức thành thạo sau câu (0–100, bước 5), số ngày từ lần làm trước của câu
 * và lần thứ mấy làm kỹ năng. Không có tên, email, địa chỉ mạng, trình duyệt, chữ gõ hay đáp án.
 * Người học xin xóa được mọi dòng của mã mình (DELETE /api/learn). Dòng cũ hơn KEEP_DAYS ngày bị xóa.
 */
import type { SqlClient } from "../db/sql.ts";
import { ensureSchema } from "../db/schema.ts";
import { SKILL_CONCEPTS } from "../../src/learn/skillIndex.generated.ts";

export const LEARN_MAX_BYTES = 12 * 1024;
export const KEEP_DAYS = 365;
const DAY = 86_400_000;
const PER_REQUEST = 25;
const PER_LEARNER_HOUR = 400;
const MODES = ["l", "a", "p", "r"] as const;

/** Câu hợp lệ: "<mã bài>#<chỉ số câu chấm tự động>". */
const ITEMS = new Map<string, Set<number>>();
for (const concept of SKILL_CONCEPTS) {
  for (const lesson of concept.lessons) ITEMS.set(lesson.id, new Set(lesson.auto.map((code) => Math.floor(code / 10))));
}

export type LearnEventRow = {
  skill: string;
  item: string;
  correct: boolean;
  mode: (typeof MODES)[number];
  mastery: number;
  gap: number | null;
  attempt: number;
};

const LEARNER = /^[a-z0-9]{16,32}$/;

export function cleanLearnEvent(input: unknown): LearnEventRow | null {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const raw = input as Record<string, unknown>;
  const known = new Set(["skill", "item", "ok", "mode", "mastery", "gap", "n"]);
  if (Object.keys(raw).some((key) => !known.has(key))) return null;
  const skill = typeof raw.skill === "string" ? raw.skill : "";
  const indexes = ITEMS.get(skill);
  if (!indexes) return null;
  const item = typeof raw.item === "string" ? raw.item : "";
  const match = /^(.+)#(\d{1,3})$/.exec(item);
  if (!match || match[1] !== skill || !indexes.has(Number(match[2]))) return null;
  if (typeof raw.ok !== "boolean") return null;
  const mode = MODES.find((value) => value === raw.mode);
  if (!mode) return null;
  const mastery = typeof raw.mastery === "number" && Number.isInteger(raw.mastery) && raw.mastery >= 0 && raw.mastery <= 100 && raw.mastery % 5 === 0 ? raw.mastery : null;
  if (mastery === null) return null;
  const gap = raw.gap === null || raw.gap === undefined ? null
    : typeof raw.gap === "number" && Number.isInteger(raw.gap) && raw.gap >= 0 && raw.gap <= 3650 ? raw.gap : undefined;
  if (gap === undefined) return null;
  const attempt = typeof raw.n === "number" && Number.isInteger(raw.n) && raw.n >= 1 && raw.n <= 999 ? raw.n : null;
  if (attempt === null) return null;
  return { skill, item, correct: raw.ok, mode, mastery, gap, attempt };
}

function json(status: number, body: unknown): Response {
  return Response.json(body, { status, headers: { "cache-control": "no-store" } });
}

export function learnApi(db: SqlClient, env: { now: () => number }) {
  const counts = new Map<string, { hour: number; n: number }>();
  let lastPrune = 0;

  function allowed(learner: string, add: number, now: number): boolean {
    const hour = Math.floor(now / 3_600_000);
    const current = counts.get(learner);
    const n = current && current.hour === hour ? current.n : 0;
    if (n + add > PER_LEARNER_HOUR) return false;
    if (counts.size > 50_000) counts.clear();
    counts.set(learner, { hour, n: n + add });
    return true;
  }

  async function body(request: Request): Promise<Record<string, unknown> | null> {
    try {
      const parsed: unknown = JSON.parse(await request.text());
      return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? (parsed as Record<string, unknown>) : null;
    } catch {
      return null;
    }
  }

  async function record(request: Request): Promise<Response> {
    const data = await body(request);
    if (!data) return json(400, { error: "json" });
    const learner = typeof data.learner === "string" && LEARNER.test(data.learner) ? data.learner : null;
    if (!learner) return json(400, { error: "learner" });
    const list = Array.isArray(data.events) ? data.events : [];
    if (list.length === 0 || list.length > PER_REQUEST) return json(400, { error: "events" });
    const rows = list.map(cleanLearnEvent).filter((row): row is LearnEventRow => row !== null);
    if (rows.length === 0) return json(400, { error: "event" });
    const now = env.now();
    if (!allowed(learner, rows.length, now)) return json(429, { error: "rate" });
    await ensureSchema(db);
    const day = new Date(now).toISOString().slice(0, 10);
    for (const row of rows) {
      await db.query(
        `INSERT INTO learning_events (at, day, learner, skill, item, correct, mode, mastery, gap_days, attempt)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
        [now, day, learner, row.skill, row.item, row.correct, row.mode, row.mastery, row.gap, row.attempt],
      );
    }
    if (now - lastPrune > 3_600_000) {
      lastPrune = now;
      await db.query("DELETE FROM learning_events WHERE at < $1", [now - KEEP_DAYS * DAY]);
    }
    return json(200, { ok: true, saved: rows.length });
  }

  async function forget(request: Request): Promise<Response> {
    const data = await body(request);
    const learner = data && typeof data.learner === "string" && LEARNER.test(data.learner) ? data.learner : null;
    if (!learner) return json(400, { error: "learner" });
    await ensureSchema(db);
    const result = await db.query("DELETE FROM learning_events WHERE learner = $1", [learner]);
    return json(200, { ok: true, deleted: result.rowCount ?? 0 });
  }

  return async function handle(request: Request): Promise<Response> {
    const site = request.headers.get("sec-fetch-site");
    if (site && site !== "same-origin" && site !== "none") return json(403, { error: "origin" });
    if (request.method === "POST") return record(request);
    if (request.method === "DELETE") return forget(request);
    return json(405, { error: "method" });
  };
}
