/**
 * Bài giảng, phiếu bài tập và mô phỏng giáo viên tự soạn.
 *
 * Một tài liệu là một dãy khối: đoạn chữ (gõ như trang Văn bản in, có $...$ cho công thức), ảnh,
 * câu hỏi có đáp án, câu có sẵn trong ngân hàng lớp 1–12, mô phỏng tự dựng từ mẫu, hoặc một mô
 * phỏng có sẵn của Bàn Toán. Tài liệu nằm trên máy giáo viên và đi trong đường dẫn (sau dấu #),
 * nên dữ liệu đọc từ đường dẫn hay từ tệp luôn được làm sạch bằng `cleanMaterial` trước khi dùng.
 */

export const LIMITS = {
  title: 120,
  blocks: 60,
  text: 8000,
  prompt: 2000,
  option: 500,
  options: 6,
  statements: 4,
  solution: 3000,
  caption: 200,
  /** Ảnh tải lên được thu nhỏ trên máy; ảnh lớn hơn mức này bị bỏ. */
  imageChars: 400_000,
  expr: 120,
  exprs: 3,
  params: 5,
} as const;

export type ChoiceQ = { kind: "choice"; prompt: string; options: string[]; answer: number; solution: string };
/** Câu đúng/sai kiểu đề THPT từ 2025: một đề dẫn và tối đa bốn ý a), b), c), d). */
export type TrueFalseQ = { kind: "tf"; prompt: string; statements: string[]; answers: boolean[]; solution: string };
/** Câu trả lời ngắn bằng một số. `tol` là sai số cho phép (0 là phải đúng hẳn). */
export type NumberQ = { kind: "num"; prompt: string; answer: number; tol: number; solution: string };
export type Question = ChoiceQ | TrueFalseQ | NumberQ;

export const PARAM_NAMES = ["a", "b", "c", "d", "m"] as const;
export type ParamName = typeof PARAM_NAMES[number];
export type Param = { name: ParamName; min: number; max: number; step: number; value: number };

/** Đồ thị có thanh trượt: tối đa ba hàm của x, các tham số a, b, c, d, m kéo được. */
export type GraphSim = {
  type: "graph";
  exprs: string[];
  params: Param[];
  view: [xMin: number, xMax: number, yMin: number, yMax: number];
};

export type Pt = [x: number, y: number];
export const TRIANGLE_LINES = ["median", "altitude", "bisector", "perp", "circum", "incircle", "midline"] as const;
export type TriangleLine = typeof TRIANGLE_LINES[number];
export const TRIANGLE_MEASURES = ["sides", "angles", "area", "perimeter"] as const;
export type TriangleMeasure = typeof TRIANGLE_MEASURES[number];
/** Dựng hình: tam giác ABC kéo được đỉnh trên lưới 0–10, kèm các đường và số đo giáo viên chọn. */
export type TriangleSim = { type: "triangle"; points: [Pt, Pt, Pt]; lines: TriangleLine[]; measures: TriangleMeasure[]; drag: boolean; grid: boolean };

export const CHANCE_SETUPS = ["coin", "die", "dice2", "urn"] as const;
export type ChanceSetup = typeof CHANCE_SETUPS[number];
/**
 * Thí nghiệm xác suất. Biến cố tùy cách làm:
 * coin: mặt sấp; die: `rule` eq/even/ge với `k`; dice2: tổng eq/ge với `k`, hoặc rule "double";
 * urn: `red` bi đỏ, `blue` bi xanh, rút `draws` viên (1 hoặc 2, không hoàn lại), biến cố là đều đỏ.
 */
export type ChanceSim = {
  type: "chance";
  setup: ChanceSetup;
  rule: "eq" | "even" | "ge" | "double";
  k: number;
  red: number;
  blue: number;
  draws: 1 | 2;
  /** Hiện xác suất lý thuyết bên cạnh tần suất. Tắt khi muốn học sinh tự tính. */
  theory: boolean;
};

export type Sim = GraphSim | TriangleSim | ChanceSim;

export type Block =
  | { kind: "text"; text: string }
  | { kind: "image"; src: string; caption: string }
  | { kind: "q"; q: Question }
  | { kind: "bank"; id: string }
  | { kind: "sim"; sim: Sim; title: string; q?: NumberQ }
  | { kind: "lib"; id: string };

export type Material = {
  v: 1;
  /** Mã của tài liệu trên máy giáo viên. */
  id: string;
  title: string;
  /** Lớp 1–12, hoặc 0 nếu không ghi. */
  grade: number;
  blocks: Block[];
  /** Mili giây kể từ 1970, lần sửa cuối. */
  updated: number;
};

const ID_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
export function newId(length = 8, random: () => number = Math.random): string {
  let id = "";
  for (let at = 0; at < length; at += 1) id += ID_CHARS.charAt(Math.floor(random() * ID_CHARS.length));
  return id;
}

export function emptyMaterial(now = Date.now()): Material {
  return { v: 1, id: newId(), title: "", grade: 0, blocks: [], updated: now };
}

// ---------- Làm sạch dữ liệu lạ (từ đường dẫn, tệp, hay máy) ----------

/** Bỏ ký tự điều khiển, giữ xuống dòng và tab, cắt độ dài. */
export function cleanText(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  let out = "";
  for (const ch of value.replace(/\r\n?/g, "\n")) {
    const code = ch.codePointAt(0) ?? 0;
    if (ch === "\n" || ch === "\t" || (code >= 32 && code !== 127 && !(code >= 0x80 && code < 0xa0))) out += ch;
  }
  return Array.from(out).slice(0, max).join("");
}

const finite = (value: unknown, fallback: number): number => (typeof value === "number" && Number.isFinite(value) ? value : fallback);
const clamp = (value: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, value));
const num = (value: unknown, fallback: number, lo: number, hi: number) => clamp(finite(value, fallback), lo, hi);
const int = (value: unknown, fallback: number, lo: number, hi: number) => Math.round(num(value, fallback, lo, hi));
const obj = (value: unknown): Record<string, unknown> | null => (value && typeof value === "object" && !Array.isArray(value) ? (value as Record<string, unknown>) : null);
const list = (value: unknown, max: number): unknown[] => (Array.isArray(value) ? value.slice(0, max) : []);

/** Ảnh chỉ nhận dạng data:image (tải lên từ máy), không nhận địa chỉ web, để mở tài liệu không gọi tới máy chủ lạ. */
export const IMAGE_SRC = /^data:image\/(?:png|jpeg|webp|gif);base64,[A-Za-z0-9+/]+={0,2}$/;

export function cleanQuestion(raw: unknown): Question | null {
  const o = obj(raw);
  if (!o) return null;
  const prompt = cleanText(o.prompt, LIMITS.prompt);
  const solution = cleanText(o.solution, LIMITS.solution);
  if (o.kind === "choice") {
    const options = list(o.options, LIMITS.options).map((item) => cleanText(item, LIMITS.option));
    if (options.length < 2) return null;
    return { kind: "choice", prompt, options, answer: int(o.answer, 0, 0, options.length - 1), solution };
  }
  if (o.kind === "tf") {
    const statements = list(o.statements, LIMITS.statements).map((item) => cleanText(item, LIMITS.option));
    if (statements.length < 1) return null;
    const answers = statements.map((_, at) => list(o.answers, LIMITS.statements)[at] === true);
    return { kind: "tf", prompt, statements, answers, solution };
  }
  if (o.kind === "num") {
    return { kind: "num", prompt, answer: num(o.answer, 0, -1e12, 1e12), tol: num(o.tol, 0, 0, 1e9), solution };
  }
  return null;
}

function cleanParam(raw: unknown): Param | null {
  const o = obj(raw);
  if (!o || !PARAM_NAMES.includes(o.name as ParamName)) return null;
  let min = num(o.min, -5, -1e6, 1e6);
  let max = num(o.max, 5, -1e6, 1e6);
  if (max < min) [min, max] = [max, min];
  if (max === min) max = min + 1;
  const step = num(o.step, 0.1, (max - min) / 10_000, max - min);
  return { name: o.name as ParamName, min, max, step, value: num(o.value, min, min, max) };
}

const cleanPoint = (raw: unknown, fallback: Pt): Pt => {
  const pair = list(raw, 2);
  return [num(pair[0], fallback[0], 0, 10), num(pair[1], fallback[1], 0, 10)];
};

export const DEFAULT_TRIANGLE: [Pt, Pt, Pt] = [[2, 2], [8, 2], [4, 7]];

export function cleanSim(raw: unknown): Sim | null {
  const o = obj(raw);
  if (!o) return null;
  if (o.type === "graph") {
    const exprs = list(o.exprs, LIMITS.exprs).map((item) => cleanText(item, LIMITS.expr).replace(/\n/g, " ").trim()).filter(Boolean);
    const seen = new Set<string>();
    const params = list(o.params, LIMITS.params).map(cleanParam).filter((item): item is Param => {
      if (!item || seen.has(item.name)) return false;
      seen.add(item.name);
      return true;
    });
    const view = list(o.view, 4);
    let xMin = num(view[0], -5, -1e6, 1e6), xMax = num(view[1], 5, -1e6, 1e6);
    let yMin = num(view[2], -5, -1e6, 1e6), yMax = num(view[3], 5, -1e6, 1e6);
    if (xMax <= xMin) [xMin, xMax] = [-5, 5];
    if (yMax <= yMin) [yMin, yMax] = [-5, 5];
    return { type: "graph", exprs: exprs.length ? exprs : ["x"], params, view: [xMin, xMax, yMin, yMax] };
  }
  if (o.type === "triangle") {
    const pts = list(o.points, 3);
    const lines = list(o.lines, TRIANGLE_LINES.length).filter((item): item is TriangleLine => TRIANGLE_LINES.includes(item as TriangleLine));
    const measures = list(o.measures, TRIANGLE_MEASURES.length).filter((item): item is TriangleMeasure => TRIANGLE_MEASURES.includes(item as TriangleMeasure));
    return {
      type: "triangle",
      points: [cleanPoint(pts[0], DEFAULT_TRIANGLE[0]), cleanPoint(pts[1], DEFAULT_TRIANGLE[1]), cleanPoint(pts[2], DEFAULT_TRIANGLE[2])],
      lines: [...new Set(lines)],
      measures: [...new Set(measures)],
      drag: o.drag !== false,
      grid: o.grid !== false,
    };
  }
  if (o.type === "chance") {
    const setup = CHANCE_SETUPS.includes(o.setup as ChanceSetup) ? (o.setup as ChanceSetup) : "coin";
    const rules = setup === "die" ? ["eq", "even", "ge"] : setup === "dice2" ? ["eq", "ge", "double"] : ["eq"];
    const rule = (rules.includes(o.rule as string) ? o.rule : rules[0]) as ChanceSim["rule"];
    const kRange: [number, number] = setup === "dice2" ? [2, 12] : [1, 6];
    const red = int(o.red, 3, 0, 20);
    const blue = int(o.blue, 2, 0, 20);
    return {
      type: "chance", setup, rule,
      k: int(o.k, setup === "dice2" ? 7 : 6, kRange[0], kRange[1]),
      red: red + blue === 0 ? 1 : red,
      blue,
      draws: o.draws === 2 && red + blue >= 2 ? 2 : 1,
      theory: o.theory !== false,
    };
  }
  return null;
}

export function cleanBlock(raw: unknown, knownBank: (id: string) => boolean, knownLib: (id: string) => boolean): Block | null {
  const o = obj(raw);
  if (!o) return null;
  if (o.kind === "text") return { kind: "text", text: cleanText(o.text, LIMITS.text) };
  if (o.kind === "image") {
    const src = typeof o.src === "string" && o.src.length <= LIMITS.imageChars && IMAGE_SRC.test(o.src) ? o.src : "";
    return src ? { kind: "image", src, caption: cleanText(o.caption, LIMITS.caption) } : null;
  }
  if (o.kind === "q") {
    const q = cleanQuestion(o.q);
    return q ? { kind: "q", q } : null;
  }
  if (o.kind === "bank") return typeof o.id === "string" && knownBank(o.id) ? { kind: "bank", id: o.id } : null;
  if (o.kind === "lib") return typeof o.id === "string" && knownLib(o.id) ? { kind: "lib", id: o.id } : null;
  if (o.kind === "sim") {
    const sim = cleanSim(o.sim);
    if (!sim) return null;
    const q = o.q === undefined ? null : cleanQuestion(o.q);
    const block: Block = { kind: "sim", sim, title: cleanText(o.title, LIMITS.caption) };
    if (q && q.kind === "num") block.q = q;
    return block;
  }
  return null;
}

export function cleanMaterial(raw: unknown, knownBank: (id: string) => boolean, knownLib: (id: string) => boolean): Material | null {
  const o = obj(raw);
  if (!o || o.v !== 1) return null;
  const id = typeof o.id === "string" && /^[A-Z0-9]{6,12}$/.test(o.id) ? o.id : newId();
  const blocks = list(o.blocks, LIMITS.blocks).map((item) => cleanBlock(item, knownBank, knownLib)).filter((item): item is Block => item !== null);
  return { v: 1, id, title: cleanText(o.title, LIMITS.title).replace(/\n/g, " "), grade: int(o.grade, 0, 0, 12), blocks, updated: finite(o.updated, 0) };
}

/** Khối có câu hỏi được chấm: câu tự soạn, câu có sẵn, và mô phỏng có câu hỏi. */
export function isGraded(block: Block): boolean {
  return block.kind === "q" || block.kind === "bank" || (block.kind === "sim" && !!block.q);
}

/** Bỏ đáp án và lời giải, cho đường dẫn giao bài khi giáo viên không cho xem lời giải. */
export function stripAnswers(material: Material): Material {
  const hide = (q: Question): Question => {
    if (q.kind === "choice") return { ...q, answer: 0, solution: "" };
    if (q.kind === "tf") return { ...q, answers: q.statements.map(() => false), solution: "" };
    return { ...q, answer: 0, tol: 0, solution: "" };
  };
  return {
    ...material,
    blocks: material.blocks.map((block) => {
      if (block.kind === "q") return { kind: "q", q: hide(block.q) };
      if (block.kind === "sim" && block.q) return { ...block, q: hide(block.q) as NumberQ };
      return block;
    }),
  };
}
