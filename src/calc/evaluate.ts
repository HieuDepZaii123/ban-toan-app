import { slots, type Registers } from "./memory.ts";
export type CalcMode = "deg" | "rad";

export type CalcCode = "syntax" | "div0" | "sqrt" | "log" | "tan" | "overflow" | "ans" | "angle" | "integer" | "count" | "base" | "sample" | "domain" | "empty";

type CalcOutcome = { ok: true; value: number } | { ok: false; code: CalcCode };

const FUNCS = new Set(["sin", "cos", "tan", "sqrt", "abs", "ln", "log",
  "asin", "acos", "atan", "cbrt", "exp", "floor", "ceil", "round",
  "ncr", "npr", "gcd", "lcm", "hypot", "logb", "mod",
  "sum", "mean", "median", "min", "max", "sd", "stdev",
]);
const PAIRS = new Set(["ncr", "npr", "gcd", "lcm", "hypot", "logb", "mod"]);
const LISTS = new Set(["sum", "mean", "median", "min", "max", "sd", "stdev"]);

class CalcFail extends Error {
  code: CalcCode;
  constructor(code: CalcCode) {
    super(code);
    this.code = code;
  }
}

type Tok =
  | { k: "num"; v: number }
  | { k: "id"; name: string }
  | { k: "op"; op: string }
  | { k: "eof" };

type Node =
  | { t: "num"; v: number }
  | { t: "name"; name: "pi" | "e" | "ans" | "x" | "a" }
  | { t: "neg"; arg: Node }
  | { t: "bin"; op: "+" | "-" | "*" | "/" | "^"; left: Node; right: Node }
  | { t: "call"; name: string; args: Node[] };

function isDigit(ch: string | undefined): boolean {
  return ch !== undefined && ch >= "0" && ch <= "9";
}

function tokenize(source: string): Tok[] {
  const tokens: Tok[] = [];
  let i = 0;
  while (i < source.length) {
    const ch = source[i] ?? "";
    if (ch === " " || ch === "\t" || ch === "\n" || ch === "\r") {
      i += 1;
      continue;
    }
    if (isDigit(ch) || (ch === "." && isDigit(source[i + 1]))) {
      const start = i;
      while (isDigit(source[i])) i += 1;
      if (source[i] === ".") {
        i += 1;
        while (isDigit(source[i])) i += 1;
      }
      const exp = source[i];
      if ((exp === "e" || exp === "E") && (isDigit(source[i + 1]) || ((source[i + 1] === "+" || source[i + 1] === "-") && isDigit(source[i + 2])))) {
        i += 1;
        if (source[i] === "+" || source[i] === "-") i += 1;
        while (isDigit(source[i])) i += 1;
      }
      const value = Number(source.slice(start, i));
      if (!Number.isFinite(value)) throw new CalcFail("overflow");
      tokens.push({ k: "num", v: value });
      continue;
    }
    if ((ch >= "A" && ch <= "Z") || (ch >= "a" && ch <= "z") || ch === "π") {
      if (ch === "π") {
        tokens.push({ k: "id", name: "pi" });
        i += 1;
        continue;
      }
      const start = i;
      i += 1;
      while ((source[i] ?? "") >= "A" && (source[i] ?? "") <= "Z" || (source[i] ?? "") >= "a" && (source[i] ?? "") <= "z") i += 1;
      tokens.push({ k: "id", name: (source.slice(start, i)).toLowerCase() });
      continue;
    }
    if (ch === "×") { tokens.push({ k: "op", op: "*" }); i += 1; continue; }
    if (ch === "÷") { tokens.push({ k: "op", op: "/" }); i += 1; continue; }
    if ("+-*/^(),!%".includes(ch)) { tokens.push({ k: "op", op: ch }); i += 1; continue; }
    throw new CalcFail("syntax");
  }
  tokens.push({ k: "eof" });
  return tokens;
}

function parse(tokens: Tok[], graph = false, registers: Registers = {}): Node {
  let at = 0;
  const peek = () => tokens[at] ?? { k: "eof" as const };
  const take = () => {
    const token = peek();
    at += 1;
    return token;
  };
  const opIs = (op: string) => peek().k === "op" && peek().k === "op" && (peek() as { op: string }).op === op;

  function eatOp(op: string): boolean {
    if (!opIs(op)) return false;
    at += 1;
    return true;
  }

  function parseExpr(): Node {
    let node = parseTerm();
    while (opIs("+") || opIs("-")) {
      const op = (take() as { op: "+" | "-" }).op;
      node = { t: "bin", op, left: node, right: parseTerm() };
    }
    return node;
  }

  function parseTerm(): Node {
    let node = parseUnary();
    while (opIs("*") || opIs("/")) {
      const op = (take() as { op: "*" | "/" }).op;
      node = { t: "bin", op, left: node, right: parseUnary() };
    }
    return node;
  }

  function parseUnary(): Node {
    if (eatOp("+")) return parseUnary();
    if (eatOp("-")) return { t: "neg", arg: parseUnary() };
    return parsePower();
  }

  function parsePower(): Node {
    let base = parsePrimary();
    if (eatOp("!")) base = { t: "call", name: "!", args: [base] };
    if (eatOp("%")) base = { t: "call", name: "%", args: [base] };
    if (!eatOp("^")) return base;
    return { t: "bin", op: "^", left: base, right: parseUnary() };
  }

  function parsePrimary(): Node {
    const token = peek();
    if (token.k === "num") {
      take();
      return { t: "num", v: token.v };
    }
    if (token.k === "id") {
      take();
      if (FUNCS.has(token.name)) {
        if (!eatOp("(")) throw new CalcFail("syntax");
        const args = [parseExpr()];
        while (eatOp(",")) args.push(parseExpr());
        if (!LISTS.has(token.name) && args.length !== (PAIRS.has(token.name) ? 2 : 1)) throw new CalcFail("syntax");
        if (!eatOp(")")) throw new CalcFail("syntax");
        return { t: "call", name: token.name, args };
      }
      const slot = slots.find(key => key.toLowerCase() === token.name);
      if (slot) {
        const v = registers[slot];
        if (v === undefined || !Number.isFinite(v)) throw new CalcFail("empty");
        return { t: "num", v };
      }
      if (graph && (token.name === "x" || token.name === "a")) return { t: "name", name: token.name };
      if (graph && token.name === "ans") throw new CalcFail("syntax");
      if (token.name === "pi" || token.name === "e" || token.name === "ans") return { t: "name", name: token.name };
      throw new CalcFail("syntax");
    }
    if (eatOp("(")) {
      const inner = parseExpr();
      if (!eatOp(")")) throw new CalcFail("syntax");
      return inner;
    }
    throw new CalcFail("syntax");
  }

  const tree = parseExpr();
  if (peek().k !== "eof") throw new CalcFail("syntax");
  return tree;
}

function singularTan(radians: number): boolean {
  const steps = radians / (Math.PI / 2);
  const nearest = Math.round(steps);
  return Math.abs(steps - nearest) < 1e-9 && Math.abs(nearest) % 2 === 1;
}

function discrete(name: string, n: number, k: number): number {
  if (name === "!" || name === "ncr" || name === "npr") {
    if (name === "!") k = n;
    if (!Number.isSafeInteger(n) || !Number.isSafeInteger(k) || k < 0 || k > n) throw new CalcFail("count");
    const choose = name === "ncr";
    if (choose) k = Math.min(k, n - k);
    let result = 1n;
    // Increasing partial products allow early exit even for huge inputs.
    for (let i = 1; i <= k; i++) {
      result *= BigInt(n - k + i);
      if (choose) result /= BigInt(i);
      if (!Number.isFinite(Number(result))) throw new CalcFail("overflow");
    }
    return Number(result);
  }
  if (!Number.isSafeInteger(n) || !Number.isSafeInteger(k)) throw new CalcFail("integer");
  if (name === "mod") {
    if (!k) throw new CalcFail("div0");
    const r = n % Math.abs(k);
    return r < 0 ? r + Math.abs(k) : r;
  }
  let a = Math.abs(n), b = Math.abs(k);
  if (!a && !b && name === "gcd") throw new CalcFail("domain");
  while (b) [a, b] = [b, a % b];
  return name === "gcd" ? a : a ? Math.abs(n / a * k) : 0;
}

function statistics(name: string, data: number[]): number {
  const n = data.length;
  if (name === "min") return Math.min(...data);
  if (name === "max") return Math.max(...data);
  if (name === "median") {
    data.sort((a, b) => a - b);
    const mid = Math.floor(n / 2);
    return n % 2 ? data[mid]! : data[mid - 1]! / 2 + data[mid]! / 2;
  }
  if (name === "stdev" && n < 2) throw new CalcFail("sample");
  const sum = data.reduce((a, b) => a + b, 0);
  if (name === "sum") return sum;
  const mean = Number.isFinite(sum) ? sum / n : data.reduce((a, b) => a + b / n, 0);
  if (name === "mean") return mean;
  const scale = Math.sqrt(name === "sd" ? n : n - 1);
  const offsets = data.map(v => v - data[0]!);
  const center = offsets.reduce((a, b) => a + b, 0) / n;
  return Math.hypot(...data.map((v, i) => Number.isFinite(center)
    ? (offsets[i]! - center) / scale : v / scale - mean / scale));
}

function evalNode(node: Node, mode: CalcMode, ans: number | null, x = NaN, a = NaN): number {
  const result = compute(node, mode, ans, x, a);
  if (Number.isNaN(result)) throw new CalcFail("domain");
  if (!Number.isFinite(result)) throw new CalcFail("overflow");
  return result;
}

function compute(node: Node, mode: CalcMode, ans: number | null, x = NaN, a = NaN): number {
  if (node.t === "num") return node.v;
  if (node.t === "name") {
    if (node.name === "x") return x;
    if (node.name === "a") return a;
    if (node.name === "pi") return Math.PI;
    if (node.name === "e") return Math.E;
    if (ans === null || !Number.isFinite(ans)) throw new CalcFail("ans");
    return ans;
  }
  if (node.t === "neg") return -evalNode(node.arg, mode, ans, x, a);
  if (node.t === "bin") {
    const left = evalNode(node.left, mode, ans, x, a);
    const right = evalNode(node.right, mode, ans, x, a);
    if (node.op === "+") return left + right;
    if (node.op === "-") return left - right;
    if (node.op === "*") return left * right;
    if (node.op === "/") {
      if (right === 0) throw new CalcFail("div0");
      return left / right;
    }
    return left ** right;
  }
  const values = node.args.map(item => evalNode(item, mode, ans, x, a));
  const arg = values[0]!, second = values[1]!;
  if (LISTS.has(node.name)) return statistics(node.name, values);
  if (node.name === "hypot") return Math.hypot(arg, second);
  if (node.name === "logb") {
    if (arg <= 0 || arg === 1) throw new CalcFail("base");
    if (second <= 0) throw new CalcFail("log");
    return Math.log(second) / Math.log(arg);
  }
  if (node.name === "!" || PAIRS.has(node.name)) return discrete(node.name, arg, second);
  if (node.name === "%") return arg / 100;
  if (node.name === "asin" || node.name === "acos" || node.name === "atan") {
    if (node.name !== "atan" && Math.abs(arg) > 1) throw new CalcFail("angle");
    const angle = Math[node.name](arg);
    return mode === "deg" ? angle * 180 / Math.PI : angle;
  }
  if (node.name === "exp" || node.name === "cbrt" || node.name === "round" ||
      node.name === "floor" || node.name === "ceil") return Math[node.name](arg);
  if (node.name === "sqrt") {
    if (arg < 0) throw new CalcFail("sqrt");
    return Math.sqrt(arg);
  }
  if (node.name === "abs") return Math.abs(arg);
  if (node.name === "ln" || node.name === "log") {
    if (arg <= 0) throw new CalcFail("log");
    return node.name === "ln" ? Math.log(arg) : Math.log10(arg);
  }
  const radians = mode === "deg" ? (arg * Math.PI) / 180 : arg;
  if (node.name === "tan" && singularTan(radians)) throw new CalcFail("tan");
  if (node.name === "sin") return Math.sin(radians);
  if (node.name === "cos") return Math.cos(radians);
  return Math.tan(radians);
}

/** Số học phổ thông. Không gọi eval và không chạy chữ lạ. */
export function evaluate(source: string, mode: CalcMode, ans: number | null, registers: Registers = {}): CalcOutcome {
  try {
    const value = evalNode(parse(tokenize(source.trim()), false, registers), mode, ans);
    if (!Number.isFinite(value)) return { ok: false, code: "overflow" };
    return { ok: true, value };
  } catch (error) {
    if (error instanceof CalcFail) return { ok: false, code: error.code };
    return { ok: false, code: "syntax" };
  }
}

/** Làm tròn để 0.1+0.2 hiện 0.3, không hiện đuôi nhị phân. */
export function formatCalc(value: number): string {
  if (!Number.isFinite(value)) return "";
  if (Number.isSafeInteger(value)) return String(value);
  const rounded = Number(value.toPrecision(12));
  const text = Number.isFinite(rounded) ? rounded.toString() : value.toString();
  return text === "-0" ? "0" : text;
}

export type Curve = (x: number, a: number) => number;

export function compileCurve(source: string, mode: CalcMode, registers: Registers = {}): Curve | null {
  try {
    const tree = parse(tokenize(source), true, registers);
    return (x: number, a: number) => {
      try {
        const value = evalNode(tree, mode, null, x, a);
        return Number.isFinite(value) ? value : NaN;
      } catch {
        return NaN;
      }
    };
  } catch {
    return null;
  }
}

export type Intersection = { x: number; y: number };

/**
 * Tìm giao điểm của hai hàm trên một đoạn bằng chia đôi dấu hiệu.
 * Ghi nhận điểm bằng nhau trên lưới và xấp xỉ giao điểm giữa hai nút đổi dấu.
 * Phép dò có thể bỏ sót tiếp điểm nằm giữa hai nút.
 */
export function findIntersections(
  f: Curve,
  g: Curve,
  a: number,
  from: number,
  to: number,
  steps = 400,
): Intersection[] {
  if (!Number.isFinite(from) || !Number.isFinite(to) || from >= to ||
      !Number.isInteger(steps) || steps < 1) return [];
  const delta = (x: number) => {
    const left = f(x, a);
    const right = g(x, a);
    return Number.isFinite(left) && Number.isFinite(right) ? left - right : NaN;
  };
  const out: Intersection[] = [];
  const n = Math.min(5000, steps);
  const span = (to - from) / n;
  if (!Number.isFinite(span)) return [];
  let previousX = from;
  let previous = delta(from);
  for (let i = 1; i <= n; i += 1) {
    const x = i === n ? to : from + span * i;
    const current = delta(x);
    if (i === 1 && previous === 0 && Number.isFinite(current) && current !== 0) {
      out.push({ x: from, y: f(from, a) });
    }
    if (Number.isFinite(previous) && Number.isFinite(current) && previous !== 0) {
      // Nghiệm đúng tại nút: lấy một điểm, không lặp lại ở khoảng kế tiếp.
      if (current === 0) {
        const y = f(x, a);
        if (!out.some((point) => Math.abs(point.x - x) < span * 1e-6)) out.push({ x, y });
      } else if (Math.sign(previous) !== Math.sign(current)) {
        let lo = previousX;
        let hi = x;
        let fLo = previous;
        let fHi = current;
        let valid = true;
        for (let k = 0; k < 60; k += 1) {
          const mid = lo + (hi - lo) / 2;
          if (mid === lo || mid === hi) break;
          const fMid = delta(mid);
          if (!Number.isFinite(fMid)) { valid = false; break; }
          if (fMid === 0) { lo = hi = mid; fLo = fHi = 0; break; }
          if (Math.sign(fLo) !== Math.sign(fMid)) { hi = mid; fHi = fMid; }
          else { lo = mid; fLo = fMid; }
        }
        const root = Math.abs(fLo) <= Math.abs(fHi) ? lo : hi;
        const y = f(root, a);
        // A sign change across a pole or jump alone does not establish an intersection.
        const residual = Math.min(Math.abs(fLo), Math.abs(fHi));
        const endpointError = Math.min(Math.abs(previous), Math.abs(current));
        if (valid && Number.isFinite(y) && residual < endpointError && residual <= Math.max(Math.abs(previous), Math.abs(current)) * 1e-6 && !out.some((point) => Math.abs(point.x - root) < span * 1e-6)) {
          out.push({ x: root, y });
        }
      }
    }
    previousX = x;
    previous = current;
  }
  return out;
}
