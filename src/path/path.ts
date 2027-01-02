/**
 * Lộ trình học riêng cho từng người (/lo-trinh). Chạy hoàn toàn trên máy, không cần tài khoản.
 *
 * 1. Kiểm tra đầu vào ngắn: mỗi chủ đề THPT một câu (lớp 12: 12 câu, khoảng 15 phút). Có nút
 *    «Chưa biết» để không phải đoán, và nút «Chắc chắn / Đang đoán»: đoán mà đúng chỉ tính nửa.
 * 2. Ước lượng mức nắm từng chủ đề từ mọi kết quả đã có trên máy: kiểm tra đầu vào, bài luyện trong
 *    lộ trình, luyện THPT, câu đã ghi «chắc hay đoán» ở các trang khác, và điểm mất trong đề thi thử.
 *    Kết quả gần đây nặng hơn kết quả cũ.
 * 3. Lập lịch từng ngày tới ngày thi: chủ đề có trọng số thi cao mà còn yếu đứng trước, chủ đề vừa
 *    học được nghỉ vài ngày rồi quay lại (ôn giãn cách), mỗi tuần một đề thi thử, tuần cuối chỉ làm
 *    đề và ôn lỗi sai, hôm trước ngày thi chỉ xem thẻ công thức.
 * 4. Mỗi lần có kết quả mới, lịch được lập lại từ hôm nay. Bỏ một ngày thì lịch tự dồn lại, không
 *    có việc tồn đọng.
 *
 * Mọi hàm ở đây là hàm thuần (trừ đọc/ghi localStorage), để kiểm thử không cần trình duyệt.
 */
import { isRecord } from "../lib/isRecord.ts";
import { HARD_KEYS, templateKeyOf } from "../grades/practiceGen.ts";
import { thptBank, thptById, thptTopics, type ThptQuestion } from "../thpt/bank.ts";

export const PATH_KEY = "ban-toan-path-v1";
export const DAY = 86_400_000;
const MAX_ROWS = 3000;
/** Lịch dài nhất lập ra (ngày). */
export const MAX_DAYS = 366;
/** Chưa chọn ngày thi thì lập trước bốn tuần. */
export const NO_EXAM_DAYS = 28;
/** Bản miễn phí và các gói dưới Pro xem được từng này ngày. */
export const FREE_DAYS = 7;
/** Số câu mỗi bài luyện trong lộ trình. */
export const SET_SIZE = 5;

export type PathGrade = 10 | 11 | 12;
export type PathMinutes = 20 | 40 | 60;
export const PATH_GRADES: readonly PathGrade[] = [10, 11, 12];
export const PATH_MINUTES: readonly PathMinutes[] = [20, 40, 60];

/** d: kiểm tra đầu vào; p: bài luyện trong lộ trình. `sure` false là «đang đoán», không có là không chọn. */
export type PathRow = { id: string; topic: string; ok: boolean; t: number; m: "d" | "p"; sure?: boolean; skip?: boolean };

export type PathState = {
  grade: PathGrade | null;
  /** Ngày thi "YYYY-MM-DD" do người học tự nhập. */
  exam: string | null;
  minutes: PathMinutes;
  /** Bài kiểm tra đầu vào đang làm hoặc đã làm. */
  diag: { ids: string[]; started: number; done: number | null } | null;
  rows: PathRow[];
  /** Việc đã đánh dấu xong, theo ngày "YYYY-MM-DD". */
  done: Record<string, string[]>;
};

export function emptyPath(): PathState {
  return { grade: null, exam: null, minutes: 20, diag: null, rows: [], done: {} };
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const finite = (value: unknown): value is number => typeof value === "number" && Number.isFinite(value);
const topicIds = new Set(thptTopics.map((topic) => topic.id));

/** Đọc dữ liệu đã lưu, bỏ mọi thứ hỏng hoặc trỏ tới câu không còn trong ngân hàng. */
export function readPath(raw: unknown): PathState {
  const out = emptyPath();
  if (!isRecord(raw)) return out;
  if (raw.grade === 10 || raw.grade === 11 || raw.grade === 12) out.grade = raw.grade;
  if (typeof raw.exam === "string" && ISO_DATE.test(raw.exam)) out.exam = raw.exam;
  if (raw.minutes === 20 || raw.minutes === 40 || raw.minutes === 60) out.minutes = raw.minutes;
  if (isRecord(raw.diag) && Array.isArray(raw.diag.ids) && finite(raw.diag.started)) {
    const ids = raw.diag.ids.filter((id): id is string => typeof id === "string" && thptById.has(id)).slice(0, 30);
    if (ids.length > 0) out.diag = { ids, started: raw.diag.started, done: finite(raw.diag.done) ? raw.diag.done : null };
  }
  if (Array.isArray(raw.rows)) {
    for (const row of raw.rows) {
      if (!isRecord(row) || typeof row.id !== "string" || typeof row.ok !== "boolean" || !finite(row.t)) continue;
      if (row.m !== "d" && row.m !== "p") continue;
      const question = thptById.get(row.id);
      if (!question) continue;
      out.rows.push({
        id: row.id,
        topic: question.topic,
        ok: row.ok,
        t: row.t,
        m: row.m,
        ...(typeof row.sure === "boolean" ? { sure: row.sure } : {}),
        ...(row.skip === true ? { skip: true } : {}),
      });
    }
    out.rows.sort((a, b) => a.t - b.t);
    out.rows = out.rows.slice(-MAX_ROWS);
  }
  if (isRecord(raw.done)) {
    for (const [day, ids] of Object.entries(raw.done)) {
      if (!ISO_DATE.test(day) || !Array.isArray(ids)) continue;
      const list = ids.filter((id): id is string => typeof id === "string" && id.length <= 80).slice(0, 20);
      if (list.length) out.done[day] = list;
    }
    // Chỉ giữ 60 ngày gần nhất.
    const days = Object.keys(out.done).sort();
    for (const day of days.slice(0, Math.max(0, days.length - 60))) delete out.done[day];
  }
  return out;
}

export function loadPath(storage: Pick<Storage, "getItem"> = localStorage): PathState {
  try {
    return readPath(JSON.parse(storage.getItem(PATH_KEY) || "null"));
  } catch {
    return emptyPath();
  }
}

export function savePath(state: PathState, storage: Pick<Storage, "setItem"> = localStorage): void {
  try {
    storage.setItem(PATH_KEY, JSON.stringify(state));
  } catch {
    /* bộ nhớ đầy hoặc bị chặn: lộ trình vẫn dùng được trong lần mở này */
  }
}

export function dayKey(at: number): string {
  const d = new Date(at);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function midnight(at: number): number {
  const d = new Date(at);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}

/** Nửa đêm của ngày "YYYY-MM-DD" theo giờ máy; null nếu ngày không hợp lệ. */
export function dayStart(day: string | null): number | null {
  if (!day || !ISO_DATE.test(day)) return null;
  const [y, m, d] = day.split("-").map(Number);
  const at = new Date(y!, m! - 1, d!);
  if (at.getFullYear() !== y || at.getMonth() !== m! - 1 || at.getDate() !== d) return null;
  return at.getTime();
}

function addDays(at: number, days: number): number {
  const d = new Date(at);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + days).getTime();
}

function daysBetween(from: number, to: number): number {
  return Math.round((midnight(to) - midnight(from)) / DAY);
}

/** Hàm ngẫu nhiên có hạt giống từ chữ, để cùng ngày cùng chủ đề thì cùng bộ câu. */
export function textRng(seedText: string): () => number {
  let h = 1779033703 ^ seedText.length;
  for (let i = 0; i < seedText.length; i += 1) {
    h = Math.imul(h ^ seedText.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}

/* ---------- phạm vi và trọng số thi ---------- */

export function topicGrade(topic: string): number {
  return thptTopics.find((item) => item.id === topic)?.grade ?? 0;
}

/** Chủ đề trong phạm vi ôn của người học: các lớp 10 tới lớp đang học. */
export function scopeTopics(grade: PathGrade): string[] {
  return thptTopics.filter((topic) => topic.grade <= grade).map((topic) => topic.id);
}

/**
 * Trọng số thi: chủ đề của lớp đang học nặng nhất (đề THPT chủ yếu là lớp 12), lớp dưới nhẹ dần.
 * Chủ đề của lớp trên lớp đang học không có trong phạm vi.
 */
export function examWeight(topic: string, grade: PathGrade): number {
  const g = topicGrade(topic);
  if (!g || g > grade) return 0;
  return [3, 2, 1][grade - g] ?? 1;
}

/* ---------- kiểm tra đầu vào ---------- */

/** Chủ đề của bài kiểm tra đầu vào, lớp dưới trước để khởi động nhẹ. */
export const DIAG_TOPICS: Record<PathGrade, readonly string[]> = {
  10: ["g10-tap-hop", "g10-bpt", "g10-bac-hai", "g10-tam-giac", "g10-vecto", "g10-toa-do", "g10-to-hop", "g10-thong-ke"],
  11: ["g10-bac-hai", "g10-tam-giac", "g10-toa-do", "g10-to-hop", "g11-luong-giac", "g11-cap-so", "g11-gioi-han", "g11-mu-log", "g11-dao-ham", "g11-xac-suat", "g10-vecto", "g10-thong-ke"],
  12: ["g10-to-hop", "g10-toa-do", "g11-cap-so", "g11-mu-log", "g11-dao-ham", "g11-xac-suat", "g12-ung-dung", "g12-tiem-can", "g12-tich-phan", "g12-khong-gian", "g12-xac-suat", "g12-khoi"],
};

/** Phút ước tính cho mỗi câu kiểm tra đầu vào. */
export const DIAG_MINUTES_PER_QUESTION = 1.25;

/** Mỗi chủ đề một câu không thuộc dạng khó, chọn theo hạt giống; hai câu không cùng một dạng. */
export function pickDiagnostic(grade: PathGrade, seed: string): string[] {
  const random = textRng(`diag:${grade}:${seed}`);
  const out: string[] = [];
  for (const topic of DIAG_TOPICS[grade]) {
    const pool = thptBank.filter((q) => q.topic === topic && !HARD_KEYS.has(templateKeyOf(q.id)));
    const usable = pool.length ? pool : thptBank.filter((q) => q.topic === topic);
    if (!usable.length) continue;
    out.push(usable[Math.floor(random() * usable.length)]!.id);
  }
  return out;
}

/** Câu đã trả lời trong lượt kiểm tra đầu vào hiện tại. */
export function diagAnswered(state: PathState): Set<string> {
  if (!state.diag) return new Set();
  const ids = new Set(state.diag.ids);
  return new Set(state.rows.filter((row) => row.m === "d" && row.t >= state.diag!.started && ids.has(row.id)).map((row) => row.id));
}

/* ---------- ước lượng mức nắm từng chủ đề ---------- */

export type TopicEstimate = {
  topic: string;
  /** Xác suất làm đúng một câu thường của chủ đề, 0–1. */
  p: number;
  /** Lượng bằng chứng (đã tính trọng số). */
  n: number;
  /** Điểm đã mất ở chủ đề này trong đề thi thử. */
  lost: number;
  /** Có ít nhất khoảng một câu làm gần đây. */
  measured: boolean;
};

export type Evidence = {
  rows: readonly PathRow[];
  /** Câu đã chọn ở Luyện THPT: mã câu → lựa chọn. */
  picks?: Readonly<Record<string, number>>;
  /** Câu đã ghi «chắc hay đoán» ở Ôn lỗi sai, Ôn trộn… */
  sure?: readonly { id: string; sure: boolean; right: boolean; at: number }[];
  /** Điểm mất theo chủ đề trong đề thi thử (Ôn lỗi sai). */
  lost?: Readonly<Record<string, number>>;
};

/** Trọng số theo độ mới: câu mới nhất 1, câu trước đó 0,85, rồi 0,72… */
export const RECENCY = 0.85;

export function estimateTopics(evidence: Evidence, topics: readonly string[]): Map<string, TopicEstimate> {
  type Hit = { t: number; right: number; wrong: number };
  const hits = new Map<string, Hit[]>();
  const push = (topic: string, hit: Hit) => {
    if (!topicIds.has(topic)) return;
    const list = hits.get(topic) ?? [];
    list.push(hit);
    hits.set(topic, list);
  };
  const seen = new Set<string>();
  for (const row of evidence.rows) {
    seen.add(`${row.id}@${row.t}`);
    // Đoán mà đúng chỉ tính nửa câu đúng.
    const right = row.ok ? (row.sure === false ? 0.5 : 1) : 0;
    push(row.topic, { t: row.t, right, wrong: row.ok ? (row.sure === false ? 0.5 : 0) : 1 });
  }
  for (const row of evidence.sure ?? []) {
    if (seen.has(`${row.id}@${row.at}`)) continue;
    const question = thptById.get(row.id);
    if (!question) continue;
    const right = row.right ? (row.sure ? 1 : 0.5) : 0;
    push(question.topic, { t: row.at, right, wrong: 1 - right });
  }
  const out = new Map<string, TopicEstimate>();
  for (const topic of topics) {
    let right = 0;
    let wrong = 0;
    const list = (hits.get(topic) ?? []).sort((a, b) => b.t - a.t).slice(0, 30);
    list.forEach((hit, rank) => {
      const w = RECENCY ** rank;
      right += w * hit.right;
      wrong += w * hit.wrong;
    });
    // Luyện THPT không ghi thời gian: tính nhẹ, mỗi câu nửa trọng số, tối đa 10 câu mỗi chủ đề.
    let bag = 0;
    for (const [id, choice] of Object.entries(evidence.picks ?? {})) {
      const question = thptById.get(id);
      if (!question || question.topic !== topic || bag >= 10) continue;
      bag += 1;
      if (choice === question.answer) right += 0.5;
      else wrong += 0.5;
    }
    // Mỗi 0,25 điểm mất trong đề thi thử như một câu sai, nhẹ hơn câu làm trực tiếp, tối đa 8 câu.
    const lost = Math.max(0, evidence.lost?.[topic] ?? 0);
    wrong += 0.5 * Math.min(8, Math.round(lost * 4));
    out.set(topic, {
      topic,
      p: (1 + right) / (2 + right + wrong),
      n: right + wrong,
      lost,
      measured: right + wrong >= 0.9,
    });
  }
  return out;
}

export type TopicLevel = "unmeasured" | "weak" | "rising" | "solid";

export function topicLevel(estimate: TopicEstimate | undefined): TopicLevel {
  if (!estimate || !estimate.measured) return "unmeasured";
  if (estimate.p < 0.5) return "weak";
  if (estimate.p < 0.75) return "rising";
  return "solid";
}

/** Mức cần ôn: trọng số thi × phần còn thiếu. Chủ đề chưa đo coi như nắm một nửa. */
export function need(estimate: TopicEstimate | undefined, weight: number): number {
  return weight * (1 - (estimate?.p ?? 0.5));
}

/* ---------- lịch từng ngày ---------- */

export type TaskKind = "practice" | "learn" | "review" | "mock" | "cards";
/** Vì sao chủ đề có mặt hôm đó, để hiện cho người học. */
export type Reason = "lost" | "weak" | "unmeasured" | "again" | "keep";

export type PathTask = {
  id: string;
  kind: TaskKind;
  topic?: string;
  minutes: number;
  reason?: Reason;
  /** Đề thi thử tập trung các chủ đề này. */
  focus?: string[];
};

export type DayKind = "study" | "mock" | "final" | "eve";

export type PathDay = { index: number; date: number; key: string; kind: DayKind; tasks: PathTask[] };

export type PathInput = {
  today: number;
  /** Nửa đêm ngày thi, hoặc null khi chưa chọn. */
  exam: number | null;
  grade: PathGrade;
  minutes: PathMinutes;
  estimates: ReadonlyMap<string, TopicEstimate>;
  /** Lần cuối luyện mỗi chủ đề trong lộ trình (không tính hôm nay). */
  lastStudied?: ReadonlyMap<string, number>;
  /** Chủ đề đã luyện trong lộ trình hôm nay: giữ nguyên là việc hôm nay, không đổi giữa chừng. */
  todayTopics?: readonly string[];
  /** Có gói trả phí (Ôn lỗi sai và Bài mẫu đầy đủ là quyền lợi Plus). */
  paid?: boolean;
};

/** Lý do một chủ đề có mặt trong lịch, theo mức nắm hiện có. */
export function reasonFor(estimate: TopicEstimate | undefined): Reason {
  if (!estimate?.measured) return "unmeasured";
  if (estimate.lost > 0) return "lost";
  if (estimate.p < 0.5) return "weak";
  return "keep";
}

/**
 * Hệ số giãn cách theo số ngày từ lần luyện trước: không học một chủ đề hai ngày liền, nghỉ hai ba
 * ngày thì được quay lại (ôn giãn cách giúp nhớ lâu hơn học dồn).
 */
export function spacing(gap: number): number {
  if (gap <= 1) return 0;
  if (gap === 2) return 0.5;
  if (gap === 3) return 0.8;
  return 1;
}

/** Mỗi lần luyện giả định chủ đề tiến thêm một phần năm quãng còn lại, để lịch không lặp mãi một chủ đề. */
export const EXPECTED_GAIN = 0.2;

function taskId(key: string, kind: TaskKind, topic = ""): string {
  return `${key}:${kind}${topic ? `:${topic}` : ""}`;
}

export function pathDays(today: number, exam: number | null): number {
  if (exam === null) return NO_EXAM_DAYS;
  return Math.min(MAX_DAYS, daysBetween(today, exam));
}

export function buildPath(input: PathInput): PathDay[] {
  const today = midnight(input.today);
  const total = pathDays(today, input.exam);
  if (total < 1) return [];
  const topics = scopeTopics(input.grade);
  const sim = new Map(topics.map((topic) => [topic, input.estimates.get(topic)?.p ?? 0.5]));
  const last = new Map<string, number>();
  for (const topic of topics) {
    const at = input.lastStudied?.get(topic);
    if (at !== undefined) last.set(topic, -Math.max(1, daysBetween(at, today)));
  }
  const scheduled = new Set<string>();
  const mockEvery = input.minutes === 20 ? 14 : 7;
  const perDay = input.minutes === 60 ? 2 : 1;
  const out: PathDay[] = [];

  const reasonOf = (topic: string): Reason => (scheduled.has(topic) ? "again" : reasonFor(input.estimates.get(topic)));
  const pick = (day: number, count: number, taken: readonly string[]): string[] => {
    const chosen: string[] = [];
    for (let k = 0; k < count; k += 1) {
      let best: string | null = null;
      let bestScore = -1;
      for (const topic of topics) {
        if (taken.includes(topic) || chosen.includes(topic)) continue;
        const gap = last.has(topic) ? day - last.get(topic)! : 99;
        const score = examWeight(topic, input.grade) * (1 - sim.get(topic)!) * spacing(gap);
        if (score > bestScore + 1e-9) {
          bestScore = score;
          best = topic;
        }
      }
      if (best) chosen.push(best);
    }
    return chosen;
  };
  const study = (day: number, topic: string) => {
    sim.set(topic, sim.get(topic)! + (1 - sim.get(topic)!) * EXPECTED_GAIN);
    last.set(topic, day);
    scheduled.add(topic);
  };
  const weakest = (n: number): string[] =>
    [...topics].sort((a, b) => examWeight(b, input.grade) * (1 - sim.get(b)!) - examWeight(a, input.grade) * (1 - sim.get(a)!)).slice(0, n);

  for (let d = 0; d < total; d += 1) {
    const date = addDays(today, d);
    const key = dayKey(date);
    const left = input.exam === null ? Infinity : total - d;
    const tasks: PathTask[] = [];
    let kind: DayKind = "study";
    if (left === 1) {
      kind = "eve";
      tasks.push({ id: taskId(key, "cards"), kind: "cards", minutes: 15 });
    } else if (left <= 7) {
      kind = "final";
      if ((left - 2) % 2 === 0) {
        tasks.push({ id: taskId(key, "mock"), kind: "mock", minutes: 90, focus: weakest(3) });
      } else {
        const fixed = d === 0 ? (input.todayTopics ?? []).filter((topic) => topics.includes(topic)) : [];
        for (const topic of [...fixed, ...pick(d, Math.max(0, perDay - fixed.length), fixed)]) {
          tasks.push({ id: taskId(key, "practice", topic), kind: "practice", topic, minutes: 10, reason: reasonOf(topic) });
          study(d, topic);
        }
      }
      if (input.paid) tasks.push({ id: taskId(key, "review"), kind: "review", minutes: 10 });
    } else if ((d + 1) % mockEvery === 0) {
      kind = "mock";
      tasks.push({ id: taskId(key, "mock"), kind: "mock", minutes: 90, focus: weakest(3) });
      if (input.paid) tasks.push({ id: taskId(key, "review"), kind: "review", minutes: 10 });
    } else {
      const fixed = d === 0 ? (input.todayTopics ?? []).filter((topic) => topics.includes(topic)) : [];
      const chosen = [...fixed, ...pick(d, Math.max(0, perDay - fixed.length), fixed)];
      chosen.forEach((topic, at) => {
        const reason = reasonOf(topic);
        // Từ 40 phút: chủ đề còn yếu (hoặc chưa đo) xem bài mẫu trước khi tự làm.
        if (at === 0 && input.minutes >= 40 && sim.get(topic)! < 0.6) {
          tasks.push({ id: taskId(key, "learn", topic), kind: "learn", topic, minutes: 10, reason });
        }
        tasks.push({ id: taskId(key, "practice", topic), kind: "practice", topic, minutes: 10, reason });
        study(d, topic);
      });
      if (input.minutes >= 40 && input.paid) tasks.push({ id: taskId(key, "review"), kind: "review", minutes: 10 });
    }
    if (d === 0) {
      // Bài đã bắt đầu hôm nay luôn còn trong việc hôm nay, kể cả khi hôm nay là ngày làm đề.
      for (const topic of input.todayTopics ?? []) {
        if (!topics.includes(topic) || tasks.some((task) => task.kind === "practice" && task.topic === topic)) continue;
        tasks.unshift({ id: taskId(key, "practice", topic), kind: "practice", topic, minutes: 10, reason: reasonOf(topic) });
        study(d, topic);
      }
    }
    out.push({ index: d, date, key, kind, tasks });
  }
  return out;
}

/** Tóm tắt theo tuần cho phần lịch xa: chủ đề sẽ luyện và số đề thi thử. */
export function weekSummary(days: readonly PathDay[]): { week: number; start: number; topics: string[]; mocks: number }[] {
  const out: { week: number; start: number; topics: string[]; mocks: number }[] = [];
  for (const day of days) {
    const week = Math.floor(day.index / 7);
    let row = out[out.length - 1];
    if (!row || row.week !== week) {
      row = { week, start: day.date, topics: [], mocks: 0 };
      out.push(row);
    }
    for (const task of day.tasks) {
      if (task.kind === "practice" && task.topic && !row.topics.includes(task.topic)) row.topics.push(task.topic);
      if (task.kind === "mock") row.mocks += 1;
    }
  }
  return out;
}

/* ---------- bài luyện trong lộ trình ---------- */

/**
 * Bộ câu của một chủ đề trong một ngày: cố định theo ngày (tải lại trang không đổi câu), tránh câu
 * đã làm trong 14 ngày qua. Chủ đề còn yếu thì tránh dạng khó; đã khá thì cho phép dạng khó.
 */
export function practiceSet(topic: string, key: string, state: PathState, p: number, size = SET_SIZE): ThptQuestion[] {
  const random = textRng(`path:${key}:${topic}`);
  const recent = new Set(state.rows.filter((row) => row.t >= (dayStart(key) ?? 0) - 14 * DAY && dayKey(row.t) !== key).map((row) => row.id));
  const all = thptBank.filter((q) => q.topic === topic);
  const easyFirst = p < 0.7 ? all.filter((q) => !HARD_KEYS.has(templateKeyOf(q.id))) : all;
  const fresh = (easyFirst.length ? easyFirst : all).filter((q) => !recent.has(q.id));
  const pool = fresh.length >= size ? fresh : [...fresh, ...all.filter((q) => !fresh.includes(q))];
  const shuffled = [...pool].map((q) => ({ q, r: random() })).sort((a, b) => a.r - b.r).map((item) => item.q);
  // Ưu tiên câu khác dạng nhau trong một bộ.
  const picked: ThptQuestion[] = [];
  const kinds = new Set<string>();
  for (const q of shuffled) {
    if (picked.length >= size) break;
    if (kinds.has(templateKeyOf(q.id))) continue;
    kinds.add(templateKeyOf(q.id));
    picked.push(q);
  }
  for (const q of shuffled) {
    if (picked.length >= size) break;
    if (!picked.includes(q)) picked.push(q);
  }
  return picked;
}

/** Câu trong bộ luyện hôm nay của chủ đề đã làm. */
export function answeredToday(state: PathState, topic: string, key: string): PathRow[] {
  return state.rows.filter((row) => row.m === "p" && row.topic === topic && dayKey(row.t) === key);
}

/** Chủ đề đã luyện trong lộ trình hôm nay, theo thứ tự bắt đầu. */
export function topicsStartedOn(state: PathState, key: string): string[] {
  const out: string[] = [];
  for (const row of state.rows) if (row.m === "p" && dayKey(row.t) === key && !out.includes(row.topic)) out.push(row.topic);
  return out;
}

/** Lần cuối luyện mỗi chủ đề trước hôm nay (kiểm tra đầu vào không tính là đã học). */
export function lastStudiedBefore(state: PathState, key: string): Map<string, number> {
  const out = new Map<string, number>();
  for (const row of state.rows) if (row.m === "p" && dayKey(row.t) !== key) out.set(row.topic, Math.max(out.get(row.topic) ?? 0, row.t));
  return out;
}

export function taskDone(state: PathState, task: PathTask, key: string): boolean {
  if (task.kind === "practice" && task.topic) return answeredToday(state, task.topic, key).length >= SET_SIZE;
  return (state.done[key] ?? []).includes(task.id);
}

export function markDone(state: PathState, key: string, id: string, done: boolean): PathState {
  const list = state.done[key] ?? [];
  const next = done ? (list.includes(id) ? list : [...list, id]) : list.filter((item) => item !== id);
  return { ...state, done: { ...state.done, [key]: next } };
}
