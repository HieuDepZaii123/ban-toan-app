/**
 * Rút câu cho một đề trong thư viện đề thi. Mọi câu lấy từ nội dung đã có đáp số kiểm bằng SymPy:
 * bài tập tự chấm và ví dụ có lời giải của sách lớp 1–12, ngân hàng luyện THPT, và câu viết tay trong handwritten.ts. Cùng đề và cùng mã đề thì luôn ra cùng câu, nên đề in ra và đề làm trên máy giống nhau.
 */
import type { AskNumber, AskReducedFraction, GradeBook, GradeDrill, GradeExample } from "../content/grades/types.ts";
import { mulberry32 } from "../lib/prng.ts";
import { templateKeyOf } from "../grades/practiceGen.ts";
import type { ThptQuestion } from "../thpt/bank.ts";
import type { ExamDef, PartKind } from "./catalog.ts";
import type { HandItem } from "./handwritten.ts";

export type Source = { grade: number | null; chapterId: string; chapterTitle: string; href: string; lessonTitle?: string };

type Base = { key: string; prompt: string; answer: string; solution: string[]; source: Source; stars: number };
export type ChoiceItem = Base & { kind: "choice"; options: string[]; correct: number };
export type TrueFalseItem = Base & { kind: "truefalse"; statements: string[]; truth: boolean[]; reasons?: string[] };
export type NumberItem = Base & { kind: "number"; ask: AskNumber | AskReducedFraction };
/** Câu tự luận: học sinh làm ra giấy, nộp bài rồi đọc lời giải từng bước và tự chấm. */
export type EssayItem = Base & { kind: "essay"; steps: { claim: string; why: string }[] };
export type ExamItem = ChoiceItem | TrueFalseItem | NumberItem | EssayItem;

export type ExamPart = { kind: PartKind; points: number; each: number; items: ExamItem[] };
export type ExamPaper = { def: ExamDef; variant: number; parts: ExamPart[] };

/** Nguồn câu của một đề: sách các lớp trong phạm vi, ngân hàng THPT và câu viết tay. */
export type ExamSources = {
  books: readonly GradeBook[];
  thpt?: readonly ThptQuestion[];
  /** Câu viết tay theo phạm vi (`u/id-chủ-đề` hoặc `lớp/id-chương`). */
  hand?: Readonly<Record<string, readonly HandItem[]>>;
  /** Tên chủ đề đại học, để ghi nguồn câu. */
  topicNames?: Readonly<Record<string, string>>;
};

/** Chủ đề của ngân hàng luyện THPT, theo các chương của sách. */
const THPT_TOPIC_CHAPTERS: Record<string, string[]> = {
  "g10-tap-hop": ["10/menh-de"],
  "g10-bpt": ["10/bpt-hai-an"],
  "g10-bac-hai": ["10/ham-bac-hai", "10/bac-hai-nc"],
  "g10-tam-giac": ["10/luong-giac", "10/tam-giac-nc"],
  "g10-vecto": ["10/vecto", "10/vt-toa-do-10"],
  "g10-toa-do": ["10/toa-do", "10/duong-thang-nc", "10/duong-tron-nc"],
  "g10-to-hop": ["10/to-hop"],
  "g10-thong-ke": ["10/thong-ke", "10/thong-ke-nc"],
  "g11-luong-giac": ["11/luong-giac", "11/pt-lg-nc"],
  "g11-cap-so": ["11/day-so", "11/day-so-nc"],
  "g11-gioi-han": ["11/gioi-han"],
  "g11-mu-log": ["11/mu-log", "11/mu-log-nc"],
  "g11-dao-ham": ["11/dao-ham"],
  "g11-xac-suat": ["11/xs-11"],
  "g12-ung-dung": ["12/khao-sat", "12/ung-dung-dh", "12/do-thi-ham"],
  "g12-tiem-can": ["12/khao-sat"],
  "g12-tich-phan": ["12/tich-phan", "12/ky-thuat-tp", "12/tp-nang-cao"],
  "g12-khong-gian": ["12/oxyz", "12/pt-oxyz", "12/quan-he-oxyz", "12/mat-cau-vtt"],
  "g12-xac-suat": ["12/xs-12-nc", "12/xs-12-ud"],
};

/** Mẫu câu THPT cần hình vẽ đi kèm; đề in và đề trên máy ở đây chỉ có chữ nên không dùng. */
const GRAPH_KEY = /^(dothi|bbt)/;

function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return h >>> 0;
}

export function examSeed(def: ExamDef, variant: number): number {
  return hash(`${def.kind}:${def.grade ?? "chu-de"}:${def.id}:${variant}`);
}

function shuffle<T>(items: readonly T[], rng: () => number): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j] as T, out[i] as T];
  }
  return out;
}

/** Đáp số phần trả lời ngắn chỉ có tối đa bốn chữ số, không kể dấu trừ và dấu phẩy, như trên phiếu trả lời. */
export function fitsShort(value: number): boolean {
  if (!Number.isFinite(value)) return false;
  const text = String(value);
  if (/e/i.test(text)) return false;
  return text.replace(/[-.]/g, "").length <= 4;
}

type Located = { scope: string; source: Source };

function drillItem(drill: GradeDrill, key: string, at: Located): ExamItem | null {
  const ask = drill.ask;
  if (!ask) return null;
  const base = { key, prompt: drill.prompt, answer: drill.answer, solution: [drill.why, ...(drill.hints ?? [])].filter((line): line is string => Boolean(line)), source: at.source, stars: drill.stars ?? 2 };
  if (ask.kind === "choice") return { ...base, kind: "choice", options: ask.options, correct: ask.correct };
  if (ask.kind === "truefalse") return { ...base, kind: "truefalse", statements: ask.statements, truth: ask.truth };
  return { ...base, kind: "number", ask };
}

function essayItem(example: GradeExample, key: string, at: Located): EssayItem {
  return { key, kind: "essay", prompt: example.prompt, answer: example.ket, solution: [], steps: example.steps, source: at.source, stars: 2 };
}

function thptItem(question: ThptQuestion, scope: string, books: ReadonlyMap<string, Located>): ChoiceItem | null {
  const at = books.get(scope);
  if (!at) return null;
  return {
    key: `thpt:${question.id}`,
    kind: "choice",
    prompt: question.prompt,
    options: [...question.choices],
    correct: question.answer,
    answer: question.choices[question.answer],
    solution: [...question.steps],
    source: { ...at.source, href: "/luyen-thpt" },
    stars: 2,
  };
}

/** Câu của từng chương trong phạm vi, theo từng loại phần. */
type Pools = Record<PartKind, Map<string, ExamItem[]>>;

function push(map: Map<string, ExamItem[]>, scope: string, item: ExamItem): void {
  const list = map.get(scope) ?? [];
  list.push(item);
  map.set(scope, list);
}

function pools(def: ExamDef, sources: ExamSources, rng: () => number): Pools {
  const out: Pools = { tn: new Map(), ds: new Map(), tln: new Map(), tl: new Map() };
  const inScope = new Set(def.scope);
  const located = new Map<string, Located>();
  // Đề THPT và đề theo chủ đề chỉ có câu nhiều lựa chọn ở Phần I; đề lớp 1–9 và đề chương có cả câu điền số, câu Đúng/Sai.
  const mcqOnly = def.bo2025 === true || def.kind === "chu-de";
  const place = (item: ExamItem, scope: string) => {
    if (item.kind === "truefalse") {
      if (item.statements.length === 4) push(out.ds, scope, item);
      if (!mcqOnly) push(out.tn, scope, item);
    } else if (item.kind === "choice") {
      // Phần I của đề 2025 có bốn phương án; đề theo chủ đề nhận cả câu ba phương án.
      if (!def.bo2025 || item.options.length === 4) push(out.tn, scope, item);
    } else if (item.kind === "number") {
      if (item.ask.kind === "number" && fitsShort(item.ask.value)) push(out.tln, scope, item);
      if (!mcqOnly) push(out.tn, scope, item);
    } else push(out.tl, scope, item);
  };
  for (const book of sources.books) {
    for (const chapter of book.chapters) {
      const scope = `${book.grade}/${chapter.id}`;
      if (!inScope.has(scope)) continue;
      located.set(scope, { scope, source: { grade: book.grade, chapterId: chapter.id, chapterTitle: chapter.title, href: `/kien-thuc/${book.grade}/${chapter.lessons[0]?.id ?? ""}` } });
      for (const lesson of chapter.lessons) {
        const at: Located = { scope, source: { grade: book.grade, chapterId: chapter.id, chapterTitle: chapter.title, href: `/kien-thuc/${book.grade}/${lesson.id}`, lessonTitle: lesson.title } };
        lesson.drills.forEach((drill, index) => {
          const item = drillItem(drill, `${book.grade}/${lesson.id}/d${index}`, at);
          if (item) place(item, scope);
        });
        lesson.examples.forEach((example, index) => push(out.tl, scope, essayItem(example, `${book.grade}/${lesson.id}/v${index}`, at)));
      }
    }
  }
  for (const [scope, items] of Object.entries(sources.hand ?? {})) {
    if (!inScope.has(scope)) continue;
    const topic = scope.startsWith("u/") ? scope.slice(2) : null;
    const chapter = located.get(scope)?.source;
    if (!topic && !chapter) continue;
    const source: Source = topic ? { grade: null, chapterId: topic, chapterTitle: sources.topicNames?.[topic] ?? topic, href: `/t/${topic}` } : (chapter as Source);
    items.forEach((item, index) => {
      const base = { key: `h:${scope}/${index}`, prompt: item.prompt, answer: item.answer, source, stars: 2 };
      if (item.kind === "choice") {
        // Câu viết tay ghi phương án đúng trước; mỗi mã đề xáo lại thứ tự phương án.
        const order = shuffle(item.options.map((_, at) => at), rng);
        place({ ...base, kind: "choice", options: order.map((at) => item.options[at] as string), correct: order.indexOf(item.correct), solution: item.solution }, scope);
      } else if (item.kind === "truefalse") place({ ...base, kind: "truefalse", statements: item.statements, truth: item.truth, reasons: item.reasons, solution: [] }, scope);
      else place({ ...base, kind: "number", ask: { kind: "number", value: item.value, ...(item.tolerance ? { tolerance: item.tolerance } : {}) }, solution: item.solution }, scope);
    });
  }
  if (mcqOnly && sources.thpt) {
    for (const question of sources.thpt) {
      if (GRAPH_KEY.test(templateKeyOf(question.id))) continue;
      const scopes = (THPT_TOPIC_CHAPTERS[question.topic] ?? []).filter((scope) => inScope.has(scope));
      if (scopes.length === 0) continue;
      // Câu của một chủ đề trải trên nhiều chương thì gắn vào một chương cố định theo mã câu.
      const scope = scopes[hash(question.id) % scopes.length]!;
      const item = thptItem(question, scope, located);
      if (item) push(out.tn, scope, item);
    }
  }
  return out;
}

/** Lần lượt từng chương lấy một câu, để đề trải đều phạm vi thay vì dồn vào một chương. */
function roundRobin(pool: Map<string, ExamItem[]>, scope: readonly string[], want: number, used: Set<string>, rng: () => number): ExamItem[] {
  const lists = shuffle(scope, rng).map((id) => shuffle(pool.get(id) ?? [], rng));
  const out: ExamItem[] = [];
  let round = 0;
  while (out.length < want && lists.some((list) => list.length > round)) {
    for (const list of lists) {
      const item = list[round];
      if (!item || used.has(item.key) || out.length >= want) continue;
      used.add(item.key);
      out.push(item);
    }
    round += 1;
  }
  return out;
}

const round2 = (value: number) => Math.round(value * 100) / 100;

export function buildExam(def: ExamDef, sources: ExamSources, variant = 1): ExamPaper {
  const rng = mulberry32(examSeed(def, variant));
  const pool = pools(def, sources, rng);
  const used = new Set<string>();
  const filled = def.parts.map((spec) => {
    const items = roundRobin(pool[spec.kind], def.scope, spec.count, used, rng);
    // Trong Phần I, câu dễ đứng trước như một đề kiểm tra trên lớp.
    if (spec.kind === "tn") items.sort((a, b) => a.stars - b.stars);
    return { spec: { ...spec }, items };
  });
  // Chương ít câu trắc nghiệm thì đề thêm câu tự luận: hai câu trắc nghiệm thiếu đổi lấy một câu tự luận, điểm đi theo câu.
  const tn = filled.find((part) => part.spec.kind === "tn");
  const tl = filled.find((part) => part.spec.kind === "tl");
  if (tn && tl && tn.items.length > 0 && tn.items.length < tn.spec.count) {
    const extra = roundRobin(pool.tl, def.scope, Math.ceil((tn.spec.count - tn.items.length) / 2), used, rng);
    if (extra.length > 0) {
      const moved = round2((tn.spec.points * (tn.spec.count - tn.items.length)) / tn.spec.count);
      tn.spec.points = round2(tn.spec.points - moved);
      tl.spec.points = round2(tl.spec.points + moved);
      tl.items.push(...extra);
    }
  }
  // Phần nào không đủ câu thì chia lại điểm, để đề luôn tính trên thang 10.
  const present = filled.filter((part) => part.items.length > 0);
  const missing = filled.filter((part) => part.items.length === 0).reduce((sum, part) => sum + part.spec.points, 0);
  const kept = present.reduce((sum, part) => sum + part.spec.points, 0);
  const parts: ExamPart[] = present.map(({ spec, items }) => {
    const points = round2(kept > 0 ? spec.points + (missing * spec.points) / kept : spec.points);
    return { kind: spec.kind, points, each: round2(points / items.length), items };
  });
  return { def, variant, parts };
}

/** Phần điểm của một câu, từ 0 đến 1. Câu Đúng/Sai bốn ý chấm theo thang Phần II của đề 2025. */
export function tfRatio(right: number, of: number): number {
  if (of === 4) return [0, 0.1, 0.25, 0.5, 1][right] ?? 0;
  return of > 0 ? right / of : 0;
}

export type ExamResponse = { choice?: number; marks?: (boolean | null)[]; text?: string; self?: 0 | 0.5 | 1 };

export function itemRatio(item: ExamItem, response: ExamResponse | undefined, matches: (raw: string, ask: AskNumber | AskReducedFraction) => boolean): number {
  if (!response) return 0;
  if (item.kind === "choice") return response.choice === item.correct ? 1 : 0;
  if (item.kind === "truefalse") {
    const marks = response.marks ?? [];
    return tfRatio(item.truth.filter((truth, i) => marks[i] === truth).length, item.truth.length);
  }
  if (item.kind === "number") return typeof response.text === "string" && response.text.trim() !== "" && matches(response.text, item.ask) ? 1 : 0;
  return response.self ?? 0;
}

/** Điểm của đề trên thang 10, làm tròn đến 0,25 như cách chấm trên lớp. */
export function scoreExam(paper: ExamPaper, responses: Readonly<Record<string, ExamResponse>>, matches: (raw: string, ask: AskNumber | AskReducedFraction) => boolean): { total: number; parts: number[] } {
  const parts = paper.parts.map((part) => round2(part.items.reduce((sum, item) => sum + itemRatio(item, responses[item.key], matches) * part.each, 0)));
  const raw = parts.reduce((sum, part) => sum + part, 0);
  return { total: Math.min(10, Math.round(raw * 4) / 4), parts };
}
