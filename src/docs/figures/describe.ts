/**
 * Đọc mô tả hình bằng tiếng Việt thành một bản đặc tả để vẽ. Bộ đọc dùng quy tắc, không gọi
 * mạng hay dịch vụ nào, nên chạy được ngay trên máy và luôn vẽ đúng số đo đã cho.
 */
import { compileCurve, type Curve } from "../../calc/evaluate.ts";

export type TriangleKind = "thuong" | "vuong" | "can" | "deu";
export type TriangleSpec = {
  kind: "triangle";
  names: [string, string, string];
  type: TriangleKind;
  at: string | null;
  sides: Record<string, number>;
  altitude: string | null;
  median: string | null;
  bisector: string | null;
  circumcircle: boolean;
  incircle: boolean;
};
export type QuadSpec = { kind: "quad"; names: [string, string, string, string]; square: boolean; width: number; height: number; diagonals: boolean; given: boolean };
export type CircleSpec = { kind: "circle"; center: string; radius: number | null; chords: string[]; diameters: string[]; tangents: string[] };
export type GraphSpec = { kind: "graph"; formula: string; curve: Curve; from: number; to: number };
export type NumberLineSpec = { kind: "numberline"; from: number; to: number; marks: number[]; interval: { a: number; b: number; openA: boolean; openB: boolean } | null };
export type ChartSpec = { kind: "bar" | "pie"; items: Array<{ label: string; value: number }> };

export type FigureSpec = TriangleSpec | QuadSpec | CircleSpec | GraphSpec | NumberLineSpec | ChartSpec;
export type Described = { ok: true; spec: FigureSpec } | { ok: false; message: string };

export const FIGURE_EXAMPLES = [
  "tam giác ABC vuông tại A, AB = 3, AC = 4, đường cao AH",
  "tam giác ABC cân tại A, trung tuyến AM",
  "tam giác ABC, đường tròn ngoại tiếp",
  "hình chữ nhật ABCD, AB = 6, BC = 4, đường chéo",
  "đường tròn tâm O bán kính 3, đường kính AB, tiếp tuyến tại A",
  "đồ thị y = x^2 - 2x - 3 trên [-2; 4]",
  "trục số từ -3 đến 4, khoảng (-1; 2]",
  "biểu đồ cột: Toán 8, Văn 6.5, Anh 9",
  "biểu đồ tròn: Đi bộ 12, Xe đạp 18, Xe buýt 10",
];

const HELP = "Chưa hiểu mô tả này. Bàn Toán vẽ được tam giác, hình chữ nhật, hình vuông, đường tròn, đồ thị hàm số, trục số, biểu đồ cột và biểu đồ tròn. Ví dụ: \"tam giác ABC vuông tại A, AB = 3, AC = 4\".";

/** Số kiểu Việt hoặc kiểu Anh: 2,5 hay 2.5, có thể có dấu trừ. */
const NUM = "-?\\d+(?:[.,]\\d+)?";
const toNum = (text: string) => Number(text.replace(",", "."));

function triangle(text: string, raw: string): Described {
  const names = /tam\s*giác\s+(?:[^\sA-Z,]+\s+)?([A-Z])([A-Z])([A-Z])(?![A-Za-z])/.exec(raw);
  const n: [string, string, string] = names ? [names[1]!, names[2]!, names[3]!] : ["A", "B", "C"];
  const atMatch = /(vuông|cân)\s+tại\s+([A-Z])/i.exec(raw);
  const type: TriangleKind = /(^|\s)đều(?=\s|,|\.|$)/.test(text) ? "deu" : atMatch ? (atMatch[1]!.toLowerCase() === "vuông" ? "vuong" : "can") : "thuong";
  const at = atMatch && n.includes(atMatch[2]!) ? atMatch[2]! : type === "vuong" || type === "can" ? n[0] : null;
  const sides: Record<string, number> = {};
  for (const m of raw.matchAll(new RegExp(`\\b([A-Z])([A-Z])\\s*=\\s*(${NUM})`, "g"))) {
    const key = [m[1]!, m[2]!].sort().join("");
    const value = toNum(m[3]!);
    if (n.includes(m[1]!) && n.includes(m[2]!) && value > 0) sides[key] = value;
  }
  const edge = new RegExp(`cạnh\\s+(${NUM})`).exec(text);
  if (type === "deu" && edge && Object.keys(sides).length === 0) sides[[n[0], n[1]].sort().join("")] = toNum(edge[1]!);
  const pick = (word: string) => {
    const m = new RegExp(`${word}\\s+([A-Z])([A-Z])`).exec(raw);
    return m && n.includes(m[1]!) ? `${m[1]}${m[2]}` : null;
  };
  return {
    ok: true,
    spec: {
      kind: "triangle", names: n, type, at, sides,
      altitude: pick("đường\\s*cao"), median: pick("trung\\s*tuyến"), bisector: pick("phân\\s*giác"),
      circumcircle: /ngoại\s*tiếp/.test(text), incircle: /nội\s*tiếp/.test(text),
    },
  };
}

function quad(text: string, raw: string): Described {
  const square = /hình\s*vuông/.test(text);
  const names = /hình\s*(?:chữ\s*nhật|vuông)\s+([A-Z])([A-Z])([A-Z])([A-Z])/.exec(raw);
  const n: [string, string, string, string] = names ? [names[1]!, names[2]!, names[3]!, names[4]!] : ["A", "B", "C", "D"];
  const side = (a: string, b: string) => {
    const m = new RegExp(`\\b(?:${a}${b}|${b}${a})\\s*=\\s*(${NUM})`).exec(raw);
    return m ? toNum(m[1]!) : null;
  };
  const edge = new RegExp(`cạnh\\s+(${NUM})`).exec(text);
  const w = side(n[0], n[1]) ?? (edge ? toNum(edge[1]!) : null);
  const h = square ? w : side(n[1], n[2]);
  const given = w !== null;
  const width = w && w > 0 ? w : square ? 4 : 6;
  const height = square ? width : h && h > 0 ? h : 4;
  return { ok: true, spec: { kind: "quad", names: n, square, width, height, diagonals: /đường\s*chéo/.test(text), given } };
}

function circle(text: string, raw: string): Described {
  const center = /tâm\s+([A-Z])/.exec(raw)?.[1] ?? "O";
  const r = new RegExp(`bán\\s*kính\\s+(?:R\\s*=\\s*)?(${NUM})`).exec(text);
  const pairs = (word: string) => [...raw.matchAll(new RegExp(`${word}\\s+([A-Z])([A-Z])`, "g"))].map((m) => `${m[1]}${m[2]}`);
  const tangents = [...raw.matchAll(/tiếp\s*tuyến\s+tại\s+([A-Z])/g)].map((m) => m[1]!);
  return { ok: true, spec: { kind: "circle", center, radius: r ? toNum(r[1]!) : null, chords: pairs("dây"), diameters: pairs("đường\\s*kính"), tangents } };
}

/** Chuẩn hóa công thức người dùng gõ sang cú pháp của máy tính: 2x thành 2*x, dấu phẩy thập phân. */
export function normalizeFormula(formula: string): string {
  return formula
    .replace(/(\d),(\d)/g, "$1.$2")
    .replace(/−/g, "-")
    .replace(/×|·/g, "*")
    .replace(/(\d)\s*([a-z(√])/gi, "$1*$2")
    .replace(/\)\s*\(/g, ")*(")
    .replace(/x\s*\(/g, "x*(")
    .replace(/\)\s*x/g, ")*x")
    .trim();
}

function graph(text: string, raw: string): Described {
  const m = /y\s*=\s*(.+?)(?:\s+(?:trên|từ|với)(?=\s|$)|$)/i.exec(raw);
  const formula = m?.[1]?.trim().replace(/[.,;]+$/, "");
  if (!formula) return { ok: false, message: "Hãy ghi công thức sau \"y =\", ví dụ \"đồ thị y = x^2 - 2x - 3\"." };
  const curve = compileCurve(normalizeFormula(formula), "rad");
  if (!curve) return { ok: false, message: `Không đọc được công thức "${formula}". Dùng ^ cho lũy thừa, ví dụ x^2 - 2x - 3.` };
  const range = new RegExp(`[[(]\\s*(${NUM})\\s*[;]\\s*(${NUM})\\s*[\\])]`).exec(text) ?? new RegExp(`từ\\s+(${NUM})\\s+đến\\s+(${NUM})`).exec(text);
  let from = range ? toNum(range[1]!) : -5;
  let to = range ? toNum(range[2]!) : 5;
  if (!(to > from)) [from, to] = [-5, 5];
  return { ok: true, spec: { kind: "graph", formula, curve, from, to } };
}

function numberLine(text: string): Described {
  const range = new RegExp(`từ\\s+(${NUM})\\s+đến\\s+(${NUM})`).exec(text);
  const interval = new RegExp(`([[(])\\s*(${NUM})\\s*;\\s*(${NUM})\\s*([\\])])`).exec(text);
  const marksText = /đánh\s*dấu\s+([^.]+)/.exec(text)?.[1] ?? "";
  const marks = [...marksText.matchAll(/-?\d+(?:,\d+)?(?:\/\d+)?/g)].map((m) => {
    const [p, q] = m[0].split("/");
    return q ? toNum(p!) / Number(q) : toNum(p!);
  }).filter((value) => Number.isFinite(value));
  const iv = interval ? { a: toNum(interval[2]!), b: toNum(interval[3]!), openA: interval[1] === "(", openB: interval[4] === ")" } : null;
  let from = range ? toNum(range[1]!) : Math.floor(Math.min(-5, ...(iv ? [iv.a - 1] : []), ...marks.map((v) => v - 1)));
  let to = range ? toNum(range[2]!) : Math.ceil(Math.max(5, ...(iv ? [iv.b + 1] : []), ...marks.map((v) => v + 1)));
  if (!(to > from)) [from, to] = [-5, 5];
  return { ok: true, spec: { kind: "numberline", from, to, marks, interval: iv && iv.b > iv.a ? iv : null } };
}

function chart(text: string, raw: string, kind: "bar" | "pie"): Described {
  const body = raw.split(/[:：]/).slice(1).join(":");
  const items = body.split(/[;,](?!\d)/).map((part) => {
    const m = new RegExp(`^\\s*(.*?)\\s+(${NUM})\\s*%?\\s*$`).exec(part);
    return m && m[1] ? { label: m[1].slice(0, 24), value: toNum(m[2]!) } : null;
  }).filter((item): item is { label: string; value: number } => !!item && item.value >= 0).slice(0, 10);
  if (items.length < 2) return { ok: false, message: `Hãy liệt kê ít nhất hai mục sau dấu hai chấm, ví dụ "${kind === "bar" ? "biểu đồ cột" : "biểu đồ tròn"}: Toán 8, Văn 6.5, Anh 9".` };
  if (kind === "pie" && items.every((item) => item.value === 0)) return { ok: false, message: "Biểu đồ tròn cần ít nhất một số lớn hơn 0." };
  return { ok: true, spec: { kind, items } };
}

/** Đọc một mô tả hình. Trả lời nhắc cách viết khi chưa hiểu. */
export function describeFigure(input: string): Described {
  const raw = input.replace(/\s+/g, " ").trim().slice(0, 240);
  const text = raw.toLowerCase();
  if (!raw) return { ok: false, message: HELP };
  if (/biểu\s*đồ\s*cột/.test(text)) return chart(text, raw, "bar");
  if (/biểu\s*đồ\s*tròn|biểu\s*đồ\s*quạt/.test(text)) return chart(text, raw, "pie");
  if (/đồ\s*thị|\by\s*=/.test(text)) return graph(text, raw);
  if (/trục\s*số/.test(text)) return numberLine(text);
  if (/tam\s*giác/.test(text)) return triangle(text, raw);
  if (/hình\s*(chữ\s*nhật|vuông)/.test(text)) return quad(text, raw);
  if (/đường\s*tròn/.test(text)) return circle(text, raw);
  return { ok: false, message: HELP };
}
