import type { GradeAsk, GradeBook, GradeDrill } from "../content/grades/types.ts";
import { isRecord } from "./isRecord.ts";
import { mulberry32 } from "./prng.ts";

/**
 * Bám lớp: học theo đúng chỗ lớp đang học trên trường, thay cho phần "đi trước, ôn theo, kiểm tra"
 * mà học sinh thường tìm ở lớp học thêm. Mọi thứ lưu trên máy này, không cần tài khoản.
 */
export const BAM_LOP_KEY = "bt-bam-lop";

export type TestKind = "15p" | "giua-ky" | "cuoi-ky";

/** Số câu và thời gian của từng loại bài kiểm tra, gần với bài kiểm tra trên lớp. */
export const TEST_SPEC: Record<TestKind, { count: number; minutes: number }> = {
  "15p": { count: 8, minutes: 15 },
  "giua-ky": { count: 16, minutes: 45 },
  "cuoi-ky": { count: 24, minutes: 90 },
};

export type TestResult = { at: number; grade: number; kind: TestKind; score: number; chapters: string[] };

export type BamLopState = {
  grade: number | null;
  /** Các chương lớp đã học xong hoặc đang học. */
  covered: string[];
  /** Chương lớp đang học tuần này. */
  current: string | null;
  results: TestResult[];
};

export const EMPTY_STATE: BamLopState = { grade: null, covered: [], current: null, results: [] };
const KINDS: readonly TestKind[] = ["15p", "giua-ky", "cuoi-ky"];
const MAX_RESULTS = 30;

function isGrade(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= 1 && value <= 12;
}

function parseResult(value: unknown): TestResult | null {
  if (!isRecord(value)) return null;
  const { at, grade, kind, score, chapters } = value;
  if (typeof at !== "number" || !Number.isFinite(at) || !isGrade(grade)) return null;
  if (typeof kind !== "string" || !KINDS.includes(kind as TestKind)) return null;
  if (typeof score !== "number" || !Number.isFinite(score) || score < 0 || score > 10) return null;
  if (!Array.isArray(chapters) || !chapters.every((item) => typeof item === "string")) return null;
  return { at, grade, kind: kind as TestKind, score, chapters: chapters as string[] };
}

export function parseBamLop(raw: string | null): BamLopState {
  try {
    const parsed: unknown = JSON.parse(raw ?? "null");
    if (!isRecord(parsed)) return { ...EMPTY_STATE };
    const grade = isGrade(parsed.grade) ? parsed.grade : null;
    const covered = Array.isArray(parsed.covered) ? [...new Set(parsed.covered.filter((item): item is string => typeof item === "string"))] : [];
    const current = typeof parsed.current === "string" && covered.includes(parsed.current) ? parsed.current : null;
    const results = Array.isArray(parsed.results) ? parsed.results.flatMap((row) => parseResult(row) ?? []).slice(-MAX_RESULTS) : [];
    return { grade, covered, current, results };
  } catch {
    return { ...EMPTY_STATE };
  }
}

export function readBamLop(): BamLopState {
  try {
    return parseBamLop(localStorage.getItem(BAM_LOP_KEY));
  } catch {
    return { ...EMPTY_STATE };
  }
}

export function writeBamLop(state: BamLopState): void {
  try {
    localStorage.setItem(BAM_LOP_KEY, JSON.stringify(state));
  } catch {
    /* Chế độ riêng tư: vẫn dùng được trong lần mở này. */
  }
}

/** Đổi lớp thì xóa chương đã chọn của lớp cũ, giữ lại kết quả kiểm tra. */
export function withGrade(state: BamLopState, grade: number): BamLopState {
  if (state.grade === grade) return state;
  return { ...state, grade, covered: [], current: null };
}

/**
 * Chọn chương lớp đang học: chương đó và mọi chương đứng trước nó trong sách được tính là đã học.
 * Học sinh vẫn có thể bỏ chọn từng chương nếu thầy cô dạy khác thứ tự.
 */
export function withCurrent(state: BamLopState, book: GradeBook, chapterId: string): BamLopState {
  const at = book.chapters.findIndex((chapter) => chapter.id === chapterId);
  if (at < 0) return state;
  const covered = book.chapters.slice(0, at + 1).map((chapter) => chapter.id);
  return { ...state, grade: book.grade, covered, current: chapterId };
}

export function toggleCovered(state: BamLopState, chapterId: string): BamLopState {
  const has = state.covered.includes(chapterId);
  const covered = has ? state.covered.filter((id) => id !== chapterId) : [...state.covered, chapterId];
  return { ...state, covered, current: has && state.current === chapterId ? null : state.current };
}

export function withResult(state: BamLopState, result: TestResult): BamLopState {
  return { ...state, results: [...state.results, result].slice(-MAX_RESULTS) };
}

export type PlanStep =
  | { kind: "lesson"; grade: number; lessonId: string; title: string; drills: number; done: boolean }
  | { kind: "review" }
  | { kind: "test"; done: boolean };

/**
 * Các buổi tự học của chương đang học, theo nhịp của một lớp học thêm: mỗi bài một buổi (đọc lý thuyết,
 * xem ví dụ, làm bài tập trong bài), một buổi ôn câu sai, rồi một bài kiểm tra 15 phút của chương.
 */
export function chapterPlan(book: GradeBook, chapterId: string, done: readonly string[], results: readonly TestResult[], now: number): PlanStep[] {
  const chapter = book.chapters.find((item) => item.id === chapterId);
  if (!chapter) return [];
  const lessons: PlanStep[] = chapter.lessons.map((lesson) => ({
    kind: "lesson",
    grade: book.grade,
    lessonId: lesson.id,
    title: lesson.title,
    drills: lesson.drills.length,
    done: done.includes(`${book.grade}/${lesson.id}`),
  }));
  const week = 7 * 24 * 60 * 60 * 1000;
  const tested = results.some((row) => row.grade === book.grade && row.kind === "15p" && row.chapters.includes(chapterId) && now - row.at < week && row.at <= now);
  return [...lessons, { kind: "review" }, { kind: "test", done: tested }];
}

/** Chương kế tiếp trong sách, để học trước một bài như ở lớp học thêm. */
export function nextChapter(book: GradeBook, chapterId: string): GradeBook["chapters"][number] | null {
  const at = book.chapters.findIndex((chapter) => chapter.id === chapterId);
  return at >= 0 ? book.chapters[at + 1] ?? null : null;
}

export type AskedDrill = GradeDrill & { ask: GradeAsk };

export type TestItem = {
  key: string;
  chapterId: string;
  chapterTitle: string;
  lessonId: string;
  lessonTitle: string;
  drill: AskedDrill;
};

function shuffle<T>(items: readonly T[], rng: () => number): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j] as T, out[i] as T];
  }
  return out;
}

/**
 * Đề kiểm tra từ bài tập tự chấm được của các chương đã chọn. Câu được chia đều giữa các chương
 * (lần lượt từng chương), rồi xếp từ dễ đến khó như một bài kiểm tra trên lớp. Cùng hạt giống thì ra cùng đề.
 */
export function buildTest(book: GradeBook, chapterIds: readonly string[], kind: TestKind, seed: number): TestItem[] {
  const rng = mulberry32(seed);
  const want = TEST_SPEC[kind].count;
  const pools = book.chapters
    .filter((chapter) => chapterIds.includes(chapter.id))
    .map((chapter) =>
      shuffle(
        chapter.lessons.flatMap((lesson) =>
          lesson.drills.flatMap((drill, index): TestItem[] =>
            drill.ask
              ? [{ key: `${book.grade}/${lesson.id}/${index}`, chapterId: chapter.id, chapterTitle: chapter.title, lessonId: lesson.id, lessonTitle: lesson.title, drill: drill as AskedDrill }]
              : [],
          ),
        ),
        rng,
      ),
    )
    .filter((pool) => pool.length > 0);
  const picked: TestItem[] = [];
  let round = 0;
  while (picked.length < want && pools.some((pool) => pool.length > round)) {
    for (const pool of pools) {
      const item = pool[round];
      if (item && picked.length < want) picked.push(item);
    }
    round += 1;
  }
  const stars = (item: TestItem) => item.drill.stars ?? 2;
  return picked
    .map((item, order) => ({ item, order }))
    .sort((a, b) => stars(a.item) - stars(b.item) || a.order - b.order)
    .map(({ item }) => item);
}

export type Response = { text?: string; choice?: number; marks?: (boolean | null)[] };

/** Phần điểm của một câu, từ 0 đến 1. Câu đúng/sai bốn ý dùng thang Phần II của đề thi từ 2025. */
export function scoreAsk(ask: GradeAsk, response: Response | undefined, matches: (raw: string) => boolean): number {
  if (!response) return 0;
  if (ask.kind === "choice") return response.choice === ask.correct ? 1 : 0;
  if (ask.kind === "truefalse") {
    const marks = response.marks ?? [];
    const right = ask.truth.filter((truth, index) => marks[index] === truth).length;
    if (ask.truth.length === 4) return [0, 0.1, 0.25, 0.5, 1][right] ?? 0;
    return ask.truth.length > 0 ? right / ask.truth.length : 0;
  }
  return typeof response.text === "string" && response.text.trim() !== "" && matches(response.text) ? 1 : 0;
}

/** Điểm trên thang 10, làm tròn đến 0,25 như cách chấm quen thuộc trên lớp. */
export function toTen(parts: readonly number[]): number {
  if (parts.length === 0) return 0;
  const raw = (parts.reduce((sum, part) => sum + part, 0) / parts.length) * 10;
  return Math.round(raw * 4) / 4;
}

/** Điểm theo chương, để biết chương nào cần học lại. */
export function byChapter(items: readonly TestItem[], parts: readonly number[]): { chapterId: string; title: string; got: number; of: number }[] {
  const rows = new Map<string, { chapterId: string; title: string; got: number; of: number }>();
  items.forEach((item, index) => {
    const row = rows.get(item.chapterId) ?? { chapterId: item.chapterId, title: item.chapterTitle, got: 0, of: 0 };
    row.got += parts[index] ?? 0;
    row.of += 1;
    rows.set(item.chapterId, row);
  });
  return [...rows.values()];
}
